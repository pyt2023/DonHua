#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""盘点 DonHua 仓库素材：大小、哈希、重复、媒体参数，产出 docs/inventory。

默认按当前 HEAD 的 tree 盘点；未落到本地的稀疏/部分克隆文件用
docs/inventory/remote-tree.json 里的远端 size + blob SHA 补全。
用法：python tools/build_inventory.py
输出：docs/inventory/assets.json、docs/inventory/README.md
"""
from __future__ import annotations

import base64
import hashlib
import json
import os
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "inventory"
REMOTE_TREE = OUT / "remote-tree.json"
FFPROBE = os.environ.get("FFPROBE") or r"F:\play\ffmpeg-9.0.1-essentials_build\bin\ffprobe.exe"

IMAGE_EXT = {".png", ".jpg", ".jpeg", ".webp", ".avif", ".ico", ".psd", ".bmp", ".gif", ".tif", ".tiff"}
AUDIO_EXT = {".mp3", ".wav", ".flac", ".m4a", ".aac", ".ogg", ".opus", ".wma"}
VIDEO_EXT = {".mp4", ".mov", ".mkv", ".webm", ".avi", ".flv", ".m4v"}
DOC_EXT = {".md", ".yaml", ".yml", ".ps1", ".py", ".json", ".csv", ".txt", ".toml"}
LARGE = 20_000_000


def sha256(path: Path, chunk: int = 1 << 20) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(chunk), b""):
            h.update(block)
    return h.hexdigest()


def ffprobe(path: Path) -> dict:
    try:
        proc = subprocess.run(
            [FFPROBE, "-v", "error", "-print_format", "json", "-show_format", "-show_streams", str(path)],
            capture_output=True, text=True, timeout=60,
        )
        if proc.returncode != 0:
            return {"error": (proc.stderr or "").strip()[:300]}
        data = json.loads(proc.stdout or "{}")
    except Exception as exc:  # noqa: BLE001
        return {"error": str(exc)[:300]}

    info: dict = {}
    fmt = data.get("format") or {}
    if fmt.get("duration"):
        info["duration_s"] = round(float(fmt["duration"]), 3)
    if fmt.get("bit_rate"):
        info["bit_rate"] = int(fmt["bit_rate"])
    for stream in data.get("streams") or []:
        if stream.get("codec_type") == "video" and "width" not in info:
            info.update({
                "codec": stream.get("codec_name"),
                "width": stream.get("width"),
                "height": stream.get("height"),
                "fps": stream.get("avg_frame_rate"),
            })
        elif stream.get("codec_type") == "audio" and "audio_codec" not in info:
            info.update({
                "audio_codec": stream.get("codec_name"),
                "sample_rate": stream.get("sample_rate"),
                "channels": stream.get("channels"),
            })
    return info


def image_info(path: Path) -> dict:
    try:
        from PIL import Image
        with Image.open(path) as img:
            return {"format": img.format, "width": img.width, "height": img.height, "mode": img.mode}
    except Exception as exc:  # noqa: BLE001
        return {"error": str(exc)[:200]}


def kind_of(ext: str) -> str:
    if ext in IMAGE_EXT:
        return "image"
    if ext in AUDIO_EXT:
        return "audio"
    if ext in VIDEO_EXT:
        return "video"
    if ext in DOC_EXT:
        return "doc"
    return "other"


def name_flags(name: str) -> list[str]:
    flags: list[str] = []
    if "%" in name or re.search(r"u=\d+", name):
        flags.append("url_encoded")
    if re.fullmatch(r"[0-9a-fA-F]{16,}([-_.].*)?", Path(name).stem):
        flags.append("hash_like")
    if re.search(r"\(\d+\)", name) or re.search(r"\b\d+\.\d+\b", name):
        flags.append("versioned_copy")
    if name.startswith("~$") or name.endswith((".tmp", ".crdownload", ".part")):
        flags.append("temp_file")
    return flags


def git_tree() -> dict[str, dict]:
    proc = subprocess.run(["git", "ls-tree", "-r", "-z", "HEAD"], cwd=ROOT, capture_output=True)
    if proc.returncode != 0:
        raise SystemExit("git ls-tree 失败，确认当前目录是仓库根")
    tree: dict[str, dict] = {}
    for record in proc.stdout.decode("utf-8", "surrogateescape").split("\x00"):
        if not record:
            continue
        meta, path = record.split("\t", 1)
        mode, typ, blob = meta.split()
        tree[path] = {"mode": mode, "type": typ, "git_blob": blob}
    return tree


def remote_sizes() -> dict[str, int]:
    if not REMOTE_TREE.exists():
        return {}
    try:
        data = json.loads(REMOTE_TREE.read_text(encoding="utf-8-sig"))
    except Exception:  # noqa: BLE001
        return {}
    return {item["path"]: item.get("size", 0) for item in data.get("tree", []) if item.get("type") == "blob"}


def human(n: int) -> str:
    value = float(n)
    for unit in ("B", "KB", "MB", "GB"):
        if value < 1024 or unit == "GB":
            return f"{value:.1f} {unit}"
        value /= 1024
    return f"{value:.1f} GB"


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    tree = git_tree()
    sizes = remote_sizes()

    files = []
    for rel, meta in sorted(tree.items()):
        if meta["type"] != "blob":
            continue
        path = ROOT / rel
        ext = path.suffix.lower()
        entry = {
            "path": rel,
            "ext": ext,
            "kind": kind_of(ext),
            "git_blob": meta["git_blob"],
            "name_flags": name_flags(path.name),
            "content_probed": path.is_file(),
        }
        if path.is_file():
            entry["size"] = path.stat().st_size
            entry["sha256"] = sha256(path)
            if entry["kind"] == "image":
                entry["media"] = image_info(path)
            elif entry["kind"] in {"audio", "video"}:
                entry["media"] = ffprobe(path)
        else:
            entry["size"] = sizes.get(rel)
            entry["sha256"] = None
        files.append(entry)

    groups: dict[str, list[dict]] = {}
    for item in files:
        groups.setdefault(item["git_blob"], []).append(item)
    duplicates = []
    for digest, items in groups.items():
        if len(items) > 1:
            duplicates.append({
                "git_blob": digest,
                "size": items[0].get("size") or 0,
                "paths": sorted(i["path"] for i in items),
            })
    duplicates.sort(key=lambda g: (-g["size"], g["paths"][0]))

    total_bytes = sum(i.get("size") or 0 for i in files)
    by_kind: dict[str, dict] = {}
    for item in files:
        slot = by_kind.setdefault(item["kind"], {"count": 0, "bytes": 0})
        slot["count"] += 1
        slot["bytes"] += item.get("size") or 0

    large = sorted((i for i in files if (i.get("size") or 0) >= LARGE), key=lambda i: -(i.get("size") or 0))
    probed = [i for i in files if i["content_probed"]]
    not_probed = [i for i in files if not i["content_probed"]]
    broken = [i for i in probed if isinstance(i.get("media"), dict) and i["media"].get("error")]

    commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "repo": "pyt2023/DonHua",
        "commit": commit,
        "totals": {"files": len(files), "bytes": total_bytes, "probed": len(probed), "not_probed": len(not_probed)},
        "by_kind": by_kind,
        "files": files,
        "duplicate_groups": duplicates,
        "large_files": [i["path"] for i in large],
        "largest": [{"path": i["path"], "size": i.get("size") or 0} for i in sorted(files, key=lambda x: -(x.get("size") or 0))[:12]],
        "broken_media": [i["path"] for i in broken],
    }
    assets_text = json.dumps(payload, ensure_ascii=False, indent=2)

    lines = [
        "# 素材盘点（inventory）",
        "",
        f"- 生成时间：{payload['generated_at']}",
        f"- 提交：`{commit[:7]}`",
        f"- 文件数：{payload['totals']['files']}；总体积：{human(total_bytes)}",
        f"- 已落地探测：{len(probed)}；未落地（仅远端元数据）：{len(not_probed)}",
        f"- 重复组：{len(duplicates)}；超 20MB：{len(large)}；媒体探测失败：{len(broken)}",
        "",
        "> 本仓库按 `blob:none` 部分克隆 + 稀疏检出同步；未落地的媒体文件用 GitHub tree 的 size 与 git blob SHA-1 盘点，未做像素/时长探测。",
        "",
        "## 按类型",
        "",
        "| 类型 | 数量 | 体积 |",
        "| --- | ---: | ---: |",
    ]
    for kind, slot in sorted(by_kind.items(), key=lambda kv: -kv[1]["bytes"]):
        lines.append(f"| {kind} | {slot['count']} | {human(slot['bytes'])} |")

    lines += ["", "## 重复组", ""]
    if duplicates:
        for group in duplicates:
            lines.append(f"- `{group['git_blob'][:12]}`（{human(group['size'])}）：" + "、".join(f"`{p}`" for p in group["paths"]))
    else:
        lines.append("无")

    lines += ["", "## 超 20MB 大文件（十进制）", ""]
    if large:
        for item in large:
            lines.append(f"- `{item['path']}` — {human(item.get('size') or 0)}")
    else:
        lines.append("无（20MB 以上仅联合旗帜 3.5 紧贴阈值，见下表最大文件）")

    lines += ["", "## 最大的 12 个文件", "", "| 大小 | 路径 |", "| ---: | --- |"]
    for item in payload["largest"]:
        lines.append(f"| {human(item['size'])} | `{item['path']}` |")

    lines += ["", "## 媒体探测失败", ""]
    if broken:
        for item in broken:
            lines.append(f"- `{item['path']}` — {item['media'].get('error')}")
    else:
        lines.append("无（未落地的媒体未探测）")

    readme_text = "\n".join(lines) + "\n"
    summary = {
        "files": payload["totals"]["files"],
        "bytes": total_bytes,
        "probed": len(probed),
        "duplicates": len(duplicates),
        "large": len(large),
        "broken": len(broken),
    }
    if "--emit-stdout" in sys.argv:
        print(json.dumps({
            "assets_b64": base64.b64encode(assets_text.encode("utf-8")).decode("ascii"),
            "readme_b64": base64.b64encode(readme_text.encode("utf-8")).decode("ascii"),
            "summary": summary,
        }, ensure_ascii=True))
    else:
        (OUT / "assets.json").write_text(assets_text, encoding="utf-8")
        (OUT / "README.md").write_text(readme_text, encoding="utf-8")
        print(json.dumps(summary, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())

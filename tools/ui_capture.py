#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""用 video_tool.py 的真实 App 组件摆出界面状态，抓图后以 base64 输出。

用法：python tools/ui_capture.py --mode start|results|progress|before|after
输出：单行 CAPTURE:<base64 PNG>（2 倍图）
"""
from __future__ import annotations

import base64
import importlib.util
import io
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VT_PATH = ROOT.parent / "video_tool.py"
FIXTURES = ROOT / "docs" / "video" / "ui-captures" / "fixtures"

DISPLAY = {
    "01_ok.mp4": ("海边日落.mp4", r"D:\视频\海边日落.mp4"),
    "02_level51_bf4.mp4": ("演唱会片段.mp4", r"D:\视频\演唱会片段.mp4"),
    "03_bf1.mp4": ("旅行记录.mp4", r"D:\视频\旅行记录.mp4"),
    "04_audio44k_mono.mp4": ("手机录像.mp4", r"D:\视频\手机录像.mp4"),
    "05_nofaststart.mp4": ("下载的视频.mp4", r"D:\视频\下载的视频.mp4"),
}
ORDER = ["01_ok.mp4", "02_level51_bf4.mp4", "03_bf1.mp4", "04_audio44k_mono.mp4", "05_nofaststart.mp4"]


def load_module():
    spec = importlib.util.spec_from_file_location("video_tool", str(VT_PATH))
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


def build_records(vt, tools):
    records = []
    for name in ORDER:
        rec = vt.analyze(str(FIXTURES / name), tools)
        display, fake_path = DISPLAY[name]
        rec["name"] = display
        rec["path"] = fake_path
        records.append(rec)
    return records


def main() -> int:
    mode = "results"
    if "--mode" in sys.argv:
        mode = sys.argv[sys.argv.index("--mode") + 1]

    import tkinter as tk
    from tkinter import ttk
    from PIL import Image, ImageGrab

    vt = load_module()
    tools = vt.find_tools()
    if not tools:
        print("NO_FFMPEG", file=sys.stderr)
        return 2

    records = build_records(vt, tools) if mode != "start" else [None] * len(ORDER)
    if mode == "after":
        ok = vt.analyze(str(FIXTURES / "01_ok.mp4"), tools)
        after = []
        for display, _ in DISPLAY.values():
            rec = dict(ok)
            rec["name"] = display.replace(".mp4", "_兼容修复.mp4")
            rec["path"] = r"D:\视频\修复后" + "\\" + rec["name"]
            rec["verdict_text"] = "✓ 达标"
            after.append(rec)
        records = after

    root = tk.Tk()
    app = vt.App(root)
    app.tool_label.set("ffmpeg：已就绪")
    app.tree.column("verdict", width=250)
    app.detail.configure(height=17)
    style = ttk.Style()
    style.configure("TProgressbar", background="#2E6FE8", troughcolor="#DDE3EC")
    root.title("UI-CAPTURE-" + mode)
    root.geometry("1520x900+20+20")
    app.paths = [r"D:\视频" + "\\" + DISPLAY[n][0] for n in ORDER]
    app.records = records
    app._refresh_all()

    if mode == "start":
        app.status_var.set("已添加 5 个文件，点「检查全部」开始检查。")
    elif mode in ("results", "before"):
        app.tree.selection_set("1")
        app.on_select()
        if mode == "before":
            app.tree.selection_remove(app.tree.selection())
            app.detail.delete("1.0", tk.END)
            app.detail.insert(tk.END, vt.format_detail(None))
            app.status_var.set("未选中（共 5 个）——「一键处理选中视频」需要先选中文件")
    elif mode == "progress":
        app.tree.selection_set("1")
        app.on_select()
        app._set_busy(True)
        app.progress["value"] = 62
        app.eta_var.set("第 3/10 个 · 已用 02:31 · 剩余约 04:12 · 当前文件剩 1:05 · 速度 1.42×")
        app.status_var.set("正在处理：3/10 · 当前文件：演唱会片段_兼容修复.mp4")
    elif mode == "after":
        app.tree.selection_set("0")
        app.on_select()
        app.status_var.set("处理完成：5 个文件 · 总耗时 00:42 · 原文件均已保留")

    root.attributes("-topmost", True)
    root.lift()
    root.focus_force()
    root.update_idletasks()
    root.update()
    time.sleep(0.3)
    if mode == "progress":
        app.progress["value"] = 62
        app.eta_var.set("第 3/10 个 · 已用 02:31 · 剩余约 04:12 · 1.42×")
        app.status_var.set("正在处理：3/10 · 当前文件：演唱会片段_兼容修复.mp4")
        root.update()
    time.sleep(0.6)
    root.update()

    x, y = root.winfo_rootx(), root.winfo_rooty()
    w, h = root.winfo_width(), root.winfo_height()
    img = ImageGrab.grab(bbox=(x, y, x + w, y + h), all_screens=True)
    img = img.resize((w * 2, h * 2), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    img.save(buf, "PNG", optimize=True)
    sys.stdout.write("CAPTURE:" + base64.b64encode(buf.getvalue()).decode("ascii"))
    sys.stdout.flush()
    root.destroy()
    return 0


if __name__ == "__main__":
    sys.exit(main())

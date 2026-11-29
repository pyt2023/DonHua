import React from 'react'
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { PAPER, SURFACE, INK, DUST, STAMP, BORDER, ERROR, OK, SANS, MONO } from './theme'

const pop = (frame: number, fps: number, delay: number) =>
  spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 110, mass: 0.7 } })

const files = [
  { name: 'MOVIE_2026.mp4', codec: 'H.264', level: '5.1', bf: '4', audio: 'AAC 44.1k', moov: '尾', ok: false },
  { name: 'TRAVEL.mp4', codec: 'H.264', level: '4.0', bf: '2', audio: 'AAC 48k', moov: 'faststart', ok: true },
  { name: 'OLD_HOME.mp4', codec: 'H.264', level: '4.1', bf: '2', audio: 'AAC 48k', moov: 'faststart', ok: true },
]

export default function Scene() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const win = pop(frame, fps, 4)
  const scan = interpolate(frame, [30, 90], [0, 1], { extrapolateRight: 'clamp' })
  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: SANS, color: INK }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('builtin/grid.svg')})`, backgroundSize: '64px 64px', opacity: 0.5 }} />
      <div style={{ position: 'absolute', left: 130, right: 130, top: 90, bottom: 90, background: SURFACE, borderRadius: 24, border: `1px solid ${BORDER}`, boxShadow: '0 40px 80px rgba(15,23,42,.14)', overflow: 'hidden', opacity: win, transform: `translateY(${(1 - win) * 30}px)` }}>
        <div style={{ height: 64, background: '#F1F5F9', borderBottom: `1px solid ${BORDER}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 26px' }}>
          {[0, 1, 2].map((i) => <div key={i} style={{ width: 11, height: 11, borderRadius: 6, background: i === 0 ? '#FCA5A5' : i === 1 ? '#FCD34D' : '#86EFAC' }} />)}
          <div style={{ marginLeft: 14, fontSize: 20, fontWeight: 700 }}>视频一键处理工具</div>
          <div style={{ marginLeft: 'auto', fontSize: 16, color: DUST }}>已检查 3 个文件</div>
        </div>
        <div style={{ display: 'flex', height: 'calc(100% - 64px)' }}>
          <div style={{ width: 330, borderRight: `1px solid ${BORDER}`, padding: 26 }}>
            <div style={{ border: `2px dashed ${STAMP}`, borderRadius: 16, padding: '30px 18px', textAlign: 'center', background: '#EFF6FF' }}>
              <div style={{ fontSize: 34, color: STAMP }}>＋</div>
              <div style={{ fontSize: 20, fontWeight: 700, marginTop: 8 }}>拖入视频或文件夹</div>
              <div style={{ fontSize: 15, color: DUST, marginTop: 6 }}>批量检查，不急着转码</div>
            </div>
            <div style={{ marginTop: 24, fontSize: 17, color: DUST, lineHeight: 1.8 }}>检查项<br />编码 / Profile / Level<br />连续 B 帧 / 参考帧<br />音频 / 封装</div>
          </div>
          <div style={{ flex: 1, padding: 24 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2.2fr .9fr .7fr .6fr 1fr 1fr .8fr', gap: 10, padding: '0 14px 12px', fontSize: 16, color: DUST, fontWeight: 700 }}>
              <div>文件</div><div>编码</div><div>Level</div><div>B 帧</div><div>音频</div><div>封装</div><div>结论</div>
            </div>
            {files.map((f, i) => {
              const p = pop(frame, fps, 22 + i * 10)
              return (
                <div key={f.name} style={{ display: 'grid', gridTemplateColumns: '2.2fr .9fr .7fr .6fr 1fr 1fr .8fr', gap: 10, alignItems: 'center', padding: '16px 14px', marginBottom: 8, borderRadius: 10, background: i === 0 ? '#FEF2F2' : '#F8FAFC', border: `1px solid ${i === 0 ? '#FECACA' : BORDER}`, opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{f.name}</div>
                  <div style={{ fontSize: 17 }}>{f.codec}</div>
                  <div style={{ fontSize: 17, color: f.ok ? INK : ERROR, fontWeight: 700 }}>{f.level}</div>
                  <div style={{ fontSize: 17, color: f.ok ? INK : ERROR, fontWeight: 700 }}>{f.bf}</div>
                  <div style={{ fontSize: 16 }}>{f.audio}</div>
                  <div style={{ fontSize: 16 }}>{f.moov}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: f.ok ? OK : ERROR }}>{f.ok ? '✓' : '✗'}</div>
                </div>
              )
            })}
            <div style={{ marginTop: 18, padding: 20, borderRadius: 12, background: '#0F172A', color: '#E2E8F0', fontFamily: MONO, fontSize: 16, lineHeight: 1.8, opacity: pop(frame, fps, 62) }}>
              <div><span style={{ color: '#FCA5A5' }}>MOVIE_2026.mp4</span> 不兼容</div>
              <div>Level 5.1 &gt; 4.1 · 连续 B 帧 4 &gt; 2</div>
              <div>moov 在文件尾 · 音频 44.1k</div>
              <div style={{ color: '#93C5FD' }}>→ 选中后点「一键处理」</div>
              <div style={{ height: 3, marginTop: 10, background: 'rgba(255,255,255,.15)', borderRadius: 2 }}>
                <div style={{ width: `${scan * 100}%`, height: '100%', background: '#60A5FA', borderRadius: 2 }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  )
}

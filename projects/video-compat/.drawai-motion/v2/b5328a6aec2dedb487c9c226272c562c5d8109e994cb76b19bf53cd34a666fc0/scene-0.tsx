import React from 'react'
import { AbsoluteFill, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { PAPER, SURFACE, INK, DUST, STAMP, BORDER, ERROR, OK, SANS, MONO } from './theme'

const pop = (frame: number, fps: number, delay: number) =>
  spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 110, mass: 0.7 } })

const before = ['Level 5.1', '连续 B 帧 4', 'moov 在文件尾']
const after = ['Level 4.1', '连续 B 帧 2', 'AAC 48k', 'faststart']

export default function Scene() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const title = pop(frame, fps, 4)
  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: SANS, color: INK }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('builtin/grid.svg')})`, backgroundSize: '64px 64px', opacity: 0.5 }} />
      <div style={{ position: 'absolute', top: 100, width: '100%', textAlign: 'center', fontSize: 56, fontWeight: 800, opacity: title, transform: `translateY(${(1 - title) * 20}px)` }}>处理完，红叉变绿勾</div>
      <div style={{ position: 'absolute', left: 170, top: 280, width: 680, padding: 30, borderRadius: 20, background: SURFACE, border: `1px solid ${BORDER}`, boxShadow: '0 26px 50px rgba(15,23,42,.10)', opacity: pop(frame, fps, 16), transform: `translateX(${(1 - pop(frame, fps, 16)) * -30}px)` }}>
        <div style={{ fontSize: 20, color: DUST, fontWeight: 700, marginBottom: 18 }}>处理前</div>
        {before.map((x) => <div key={x} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', marginBottom: 10, borderRadius: 10, background: '#FEF2F2', color: '#B91C1C', fontSize: 21, fontWeight: 700 }}><span style={{ fontWeight: 800 }}>✗</span>{x}</div>)}
      </div>
      <div style={{ position: 'absolute', left: 900, top: 430, width: 120, textAlign: 'center', opacity: pop(frame, fps, 30) }}>
        <div style={{ fontSize: 54, color: STAMP, fontWeight: 800 }}>→</div>
      </div>
      <div style={{ position: 'absolute', right: 170, top: 280, width: 680, padding: 30, borderRadius: 20, background: SURFACE, border: `1px solid ${BORDER}`, boxShadow: '0 26px 50px rgba(15,23,42,.10)', opacity: pop(frame, fps, 24), transform: `translateX(${(1 - pop(frame, fps, 24)) * 30}px)` }}>
        <div style={{ fontSize: 20, color: DUST, fontWeight: 700, marginBottom: 18 }}>处理后</div>
        {after.map((x) => <div key={x} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', marginBottom: 8, borderRadius: 10, background: '#F0FDF4', color: '#15803D', fontSize: 20, fontWeight: 700 }}><span style={{ fontWeight: 800 }}>✓</span>{x}</div>)}
      </div>
      <div style={{ position: 'absolute', left: 360, right: 360, bottom: 110, padding: '24px 30px', borderRadius: 16, background: '#0F172A', color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: 18, opacity: pop(frame, fps, 64) }}>
        <div style={{ fontFamily: MONO, fontSize: 22, color: '#93C5FD' }}>MOVIE_2026_兼容修复.mp4</div>
        <div style={{ marginLeft: 'auto', fontSize: 18, color: '#94A3B8' }}>原文件不动 · 分辨率 1920×1080 不变</div>
      </div>
    </AbsoluteFill>
  )
}

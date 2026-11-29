import React from 'react'
import { AbsoluteFill, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { PAPER, SURFACE, INK, DUST, STAMP, BORDER, SANS, MONO } from './theme'

const pop = (frame: number, fps: number, delay: number) =>
  spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 110, mass: 0.7 } })

const tiles = [
  { value: 'High@4.1', label: 'Level', note: '决定解码缓冲上限' },
  { value: '连续 B 帧 = 2', label: 'B 帧', note: '老芯片的重排序缓冲' },
  { value: 'AAC 48k', label: '音频', note: '电视认的采样率与声道' },
  { value: '+faststart', label: '封装', note: 'moov 前置，边下边播' },
]

export default function Scene() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const title = pop(frame, fps, 4)
  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: SANS, color: INK }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('builtin/grid.svg')})`, backgroundSize: '64px 64px', opacity: 0.5 }} />
      <div style={{ position: 'absolute', top: 100, width: '100%', textAlign: 'center', fontSize: 56, fontWeight: 800, opacity: title, transform: `translateY(${(1 - title) * 20}px)` }}>目标参数，一张卡说清</div>
      <div style={{ position: 'absolute', left: 240, right: 240, top: 280, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
        {tiles.map((t, i) => {
          const p = pop(frame, fps, 20 + i * 12)
          return (
            <div key={t.value} style={{ padding: '34px 36px', borderRadius: 20, background: SURFACE, border: `1px solid ${BORDER}`, boxShadow: '0 24px 48px rgba(15,23,42,.09)', opacity: p, transform: `translateY(${(1 - p) * 26}px)` }}>
              <div style={{ fontSize: 17, color: STAMP, fontWeight: 700, letterSpacing: 1 }}>{t.label}</div>
              <div style={{ fontSize: 40, fontWeight: 800, marginTop: 8, fontFamily: t.value.includes('@') || t.value.includes('+') ? MONO : SANS }}>{t.value}</div>
              <div style={{ fontSize: 19, color: DUST, marginTop: 10 }}>{t.note}</div>
            </div>
          )
        })}
      </div>
      <div style={{ position: 'absolute', bottom: 100, width: '100%', textAlign: 'center', fontSize: 26, color: DUST, opacity: pop(frame, fps, 80) }}>只改不达标的那几项，画面和分辨率都不动</div>
    </AbsoluteFill>
  )
}

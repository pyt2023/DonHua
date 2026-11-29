import React from 'react'
import { AbsoluteFill, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { PAPER, SURFACE, INK, DUST, STAMP, BORDER, SANS } from './theme'

const pop = (frame: number, fps: number, delay: number) =>
  spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 110, mass: 0.7 } })

export default function Scene() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = pop(frame, fps, 4)
  const arrow = pop(frame, fps, 28)
  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: SANS, color: INK }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('builtin/grid.svg')})`, backgroundSize: '64px 64px', opacity: 0.5 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', opacity: t, transform: `translateY(${(1 - t) * 24}px)` }}>
        <div style={{ fontSize: 26, color: STAMP, fontWeight: 700, letterSpacing: 2 }}>视频一键处理工具</div>
        <div style={{ fontSize: 64, fontWeight: 800, marginTop: 14 }}>工具获取方式见简介</div>
      </div>
      <div style={{ position: 'absolute', left: '50%', bottom: 180, transform: 'translateX(-50%)', width: 360, padding: '20px 24px', borderRadius: 14, background: SURFACE, border: `1px solid ${BORDER}`, boxShadow: '0 20px 40px rgba(15,23,42,.10)', display: 'flex', alignItems: 'center', gap: 14, opacity: arrow }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: STAMP, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 22, fontWeight: 800 }}>↓</div>
        <div style={{ fontSize: 18, color: DUST }}>简介里有下载与使用说明</div>
      </div>
    </AbsoluteFill>
  )
}

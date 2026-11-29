import React from 'react'
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { PAPER, INK, DUST, STAMP, SANS, MONO } from './theme'

export default function Scene() {
  const frame = useCurrentFrame()
  const o = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' })
  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: SANS, color: INK }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('builtin/grid.svg')})`, backgroundSize: '64px 64px', opacity: 0.5 }} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: o }}>
        <div style={{ width: 72, height: 72, borderRadius: 18, background: STAMP, display: 'grid', placeItems: 'center', color: '#fff', fontSize: 34, fontWeight: 800, marginBottom: 28 }}>▶</div>
        <div style={{ fontSize: 48, fontWeight: 800 }}>视频一键处理工具</div>
        <div style={{ marginTop: 14, fontFamily: MONO, fontSize: 24, color: DUST }}>VideoCheckTool.exe</div>
        <div style={{ marginTop: 10, fontSize: 18, color: DUST }}>v1.3.0</div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

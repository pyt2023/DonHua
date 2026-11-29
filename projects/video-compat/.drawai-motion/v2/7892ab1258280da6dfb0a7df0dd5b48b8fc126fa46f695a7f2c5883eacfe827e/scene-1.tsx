import React from 'react'
import { AbsoluteFill, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { PAPER, SURFACE, INK, DUST, BORDER, ERROR, SANS } from './theme'

const pop = (frame: number, fps: number, delay: number) =>
  spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 110, mass: 0.7 } })

const rows = [
  { k: 'Level', v: '5.1', note: '超过 4.1', detail: '解码缓冲不够，硬解直接放弃' },
  { k: '连续 B 帧', v: '4', note: '超过 2', detail: '老芯片的重排序缓冲不够' },
  { k: 'moov', v: '文件尾', note: '不是 faststart', detail: '要先读完整个文件才能起播' },
]

export default function Scene() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const title = pop(frame, fps, 4)
  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: SANS, color: INK }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('builtin/grid.svg')})`, backgroundSize: '64px 64px', opacity: 0.5 }} />
      <div style={{ position: 'absolute', top: 112, width: '100%', textAlign: 'center', fontSize: 56, fontWeight: 800, opacity: title, transform: `translateY(${(1 - title) * 20}px)` }}>
        三个参数，把老电视卡在门外
      </div>
      <div style={{ position: 'absolute', left: 170, top: 280, width: 980 }}>
        {rows.map((r, i) => {
          const p = pop(frame, fps, 20 + i * 12)
          return (
            <div key={r.k} style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '26px 30px', marginBottom: 20, borderRadius: 18, background: SURFACE, border: `1px solid ${BORDER}`, boxShadow: '0 16px 34px rgba(15,23,42,.08)', opacity: p, transform: `translateX(${(1 - p) * -40}px)` }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: '#FEF2F2', color: ERROR, display: 'grid', placeItems: 'center', fontSize: 26, fontWeight: 800 }}>✗</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 30, fontWeight: 700 }}>{r.k} <span style={{ color: ERROR }}>{r.v}</span></div>
                <div style={{ fontSize: 20, color: DUST, marginTop: 6 }}>{r.detail}</div>
              </div>
              <div style={{ fontSize: 19, fontWeight: 700, color: ERROR, background: '#FEF2F2', padding: '8px 14px', borderRadius: 10 }}>{r.note}</div>
            </div>
          )
        })}
      </div>
      <div style={{ position: 'absolute', right: 170, top: 330, width: 400, textAlign: 'center', opacity: pop(frame, fps, 58) }}>
        <div style={{ width: 300, height: 200, margin: '0 auto', borderRadius: 18, background: '#0B1220', border: '10px solid #1E293B', display: 'grid', placeItems: 'center', boxShadow: '0 24px 50px rgba(15,23,42,.2)' }}>
          <div style={{ fontSize: 44, fontWeight: 800, color: '#FCA5A5', border: `3px solid ${ERROR}`, padding: '10px 22px', borderRadius: 12, transform: 'rotate(-8deg)' }}>拒播</div>
        </div>
        <div style={{ marginTop: 18, fontSize: 24, fontWeight: 700, color: ERROR }}>电视：硬解不认</div>
      </div>
      <div style={{ position: 'absolute', bottom: 96, width: '100%', textAlign: 'center', fontSize: 34, color: DUST, opacity: pop(frame, fps, 88) }}>不是格式不支持，是参数太新</div>
    </AbsoluteFill>
  )
}

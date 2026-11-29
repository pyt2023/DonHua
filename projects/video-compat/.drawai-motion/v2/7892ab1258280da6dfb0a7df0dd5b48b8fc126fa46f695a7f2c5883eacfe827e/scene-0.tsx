import React from 'react'
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { PAPER, SURFACE, INK, DUST, STAMP, BORDER, ERROR, OK, SANS } from './theme'

const pop = (frame: number, fps: number, delay: number, damping = 14) =>
  spring({ frame: frame - delay, fps, config: { damping, stiffness: 120, mass: 0.6 } })

// shot-1：同一部电影，电视报错、电脑正常播放。
// 双面板并置 + 电视错误卡弹入抖动 + 电脑进度条推进 + 标题/结论分层入场。
export default function Scene() {
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()
  const title = pop(frame, fps, 6)
  const tv = pop(frame, fps, 14)
  const pc = pop(frame, fps, 48)
  const err = pop(frame, fps, 34, 10)
  const bottom = pop(frame, fps, 92)
  const shake = frame > 34 ? Math.sin((frame - 34) * 1.7) * 7 * Math.exp(-(frame - 34) / 16) : 0
  const progress = interpolate(frame, [58, 130], [0, 0.78], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const underline = interpolate(frame, [104, 136], [0, 360], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const push = interpolate(frame, [0, durationInFrames], [1, 1.03])

  const card = { width: 620, height: 400, margin: '0 auto', borderRadius: 20, overflow: 'hidden' as const }

  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: SANS, color: INK }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('builtin/grid.svg')})`, backgroundSize: '64px 64px', opacity: 0.5 }} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div style={{ position: 'absolute', top: 108, width: '100%', textAlign: 'center', fontSize: 62, fontWeight: 800, letterSpacing: -1, opacity: title, transform: `translateY(${(1 - title) * 24}px)` }}>
          同一部电影，电视却播不了
        </div>

        <div style={{ position: 'absolute', left: 150, top: 300, width: 640, opacity: tv, transform: `translateY(${(1 - tv) * 30}px)` }}>
          <div style={{ ...card, width: 600, height: 350, background: '#0B1220', border: '12px solid #1E293B', boxShadow: '0 34px 60px rgba(15,23,42,.20)', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 40%, #172033, #0B1220 70%)' }} />
            <div style={{ position: 'absolute', left: 70, right: 70, top: 92, padding: '22px 26px', borderRadius: 14, background: 'rgba(220,38,38,.12)', border: `1px solid ${ERROR}`, opacity: err, transform: `translateY(${(1 - err) * 22}px) translateX(${shake}px)`, display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ width: 44, height: 44, borderRadius: 22, background: ERROR, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 26, fontWeight: 800 }}>!</div>
              <div>
                <div style={{ color: '#FCA5A5', fontSize: 24, fontWeight: 700 }}>不支持的视频格式</div>
                <div style={{ color: '#94A3B8', fontSize: 17, marginTop: 4 }}>USB · MOVIE_2026.mp4</div>
              </div>
            </div>
            <div style={{ position: 'absolute', right: -26, top: 250, width: 86, height: 40, borderRadius: 8, background: '#CBD5E1', boxShadow: '0 8px 16px rgba(0,0,0,.25)', transform: `translateX(${(1 - tv) * -40}px)` }}>
              <div style={{ position: 'absolute', left: -18, top: 10, width: 20, height: 20, background: '#94A3B8', borderRadius: 3 }} />
            </div>
          </div>
          <div style={{ width: 180, height: 12, margin: '0 auto', borderRadius: 6, background: '#CBD5E1' }} />
          <div style={{ textAlign: 'center', marginTop: 18, color: ERROR, fontSize: 24, fontWeight: 700 }}>电视：格式不支持</div>
        </div>

        <div style={{ position: 'absolute', left: 900, top: 470, width: 120, textAlign: 'center', opacity: tv }}>
          <div style={{ width: 64, height: 64, margin: '0 auto', borderRadius: 32, background: SURFACE, border: `1px solid ${BORDER}`, boxShadow: '0 10px 24px rgba(15,23,42,.10)', display: 'grid', placeItems: 'center', color: DUST, fontWeight: 800, fontSize: 20 }}>VS</div>
        </div>

        <div style={{ position: 'absolute', left: 1080, top: 300, width: 660, opacity: pc, transform: `translateY(${(1 - pc) * 30}px)` }}>
          <div style={{ ...card, background: SURFACE, border: `1px solid ${BORDER}`, boxShadow: '0 34px 60px rgba(15,23,42,.14)' }}>
            <div style={{ height: 46, background: '#F1F5F9', borderBottom: `1px solid ${BORDER}`, display: 'flex', alignItems: 'center', gap: 8, padding: '0 18px' }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ width: 10, height: 10, borderRadius: 5, background: i === 0 ? '#FCA5A5' : i === 1 ? '#FCD34D' : '#86EFAC' }} />)}
              <div style={{ marginLeft: 12, fontSize: 16, color: DUST }}>播放器 · MOVIE_2026.mp4</div>
            </div>
            <div style={{ position: 'relative', height: 300, background: 'linear-gradient(135deg, #0F172A, #1E3A8A 60%, #2E6FE8)' }}>
              <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${staticFile('builtin/grain.svg')})`, opacity: 0.18 }} />
              <div style={{ position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%,-50%) scale(${1 + 0.05 * Math.sin(frame / 9)})`, width: 86, height: 86, borderRadius: 43, background: 'rgba(255,255,255,.92)', display: 'grid', placeItems: 'center' }}>
                <div style={{ width: 0, height: 0, borderTop: '16px solid transparent', borderBottom: '16px solid transparent', borderLeft: '26px solid #0F172A', marginLeft: 6 }} />
              </div>
              <div style={{ position: 'absolute', left: 24, right: 24, bottom: 22 }}>
                <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,.28)' }}>
                  <div style={{ width: `${progress * 100}%`, height: '100%', borderRadius: 3, background: '#fff' }} />
                </div>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: 18, color: OK, fontSize: 24, fontWeight: 700 }}>电脑：正常播放</div>
        </div>

        <div style={{ position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', opacity: bottom, transform: `translateY(${(1 - bottom) * 20}px)` }}>
          <div style={{ fontSize: 40, fontWeight: 700 }}>不是电视坏了，是<span style={{ color: STAMP }}>参数太新</span></div>
          <div style={{ height: 6, width: underline, margin: '14px auto 0', borderRadius: 3, background: STAMP }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

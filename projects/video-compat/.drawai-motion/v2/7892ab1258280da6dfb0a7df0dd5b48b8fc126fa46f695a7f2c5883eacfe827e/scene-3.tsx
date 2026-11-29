import React from 'react'
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { PAPER, SURFACE, INK, DUST, STAMP, BORDER, OK, SANS, MONO } from './theme'

const pop = (frame: number, fps: number, delay: number) =>
  spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 110, mass: 0.7 } })

const queue = ['MOVIE_2026.mp4', 'TRAVEL.mp4', 'OLD_HOME.mp4']

export default function Scene() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const win = pop(frame, fps, 4)
  const press = pop(frame, fps, 26, 8)
  const progress = interpolate(frame, [40, 150], [0, 1], { extrapolateRight: 'clamp' })
  const done = progress > 0.99
  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: SANS, color: INK }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('builtin/grid.svg')})`, backgroundSize: '64px 64px', opacity: 0.5 }} />
      <div style={{ position: 'absolute', left: 130, right: 130, top: 100, bottom: 100, background: SURFACE, borderRadius: 24, border: `1px solid ${BORDER}`, boxShadow: '0 40px 80px rgba(15,23,42,.14)', overflow: 'hidden', opacity: win, transform: `translateY(${(1 - win) * 30}px)` }}>
        <div style={{ height: 66, background: '#F1F5F9', borderBottom: `1px solid ${BORDER}`, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 12 }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>视频一键处理工具</div>
          <div style={{ marginLeft: 'auto', fontSize: 16, color: DUST }}>只修不达标的项</div>
        </div>
        <div style={{ display: 'flex', height: 'calc(100% - 66px)' }}>
          <div style={{ flex: 1.25, padding: 30, borderRight: `1px solid ${BORDER}` }}>
            <div style={{ fontSize: 18, color: DUST, marginBottom: 16 }}>队列 · 3 个文件</div>
            {queue.map((name, i) => {
              const p = pop(frame, fps, 16 + i * 8)
              const started = frame > 34 + i * 12
              const finished = progress > 0.55 + i * 0.14
              return (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 20px', marginBottom: 10, borderRadius: 12, background: '#F8FAFC', border: `1px solid ${BORDER}`, opacity: p, transform: `translateY(${(1 - p) * 12}px)` }}>
                  <div style={{ width: 26, height: 26, borderRadius: 8, background: finished ? OK : started ? '#DBEAFE' : '#E2E8F0', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 16, fontWeight: 800 }}>{finished ? '✓' : ''}</div>
                  <div style={{ flex: 1, fontSize: 19, fontWeight: 600 }}>{name}</div>
                  <div style={{ fontSize: 15, color: finished ? OK : started ? STAMP : DUST, fontWeight: 700 }}>{finished ? '完成' : started ? '处理中' : '待处理'}</div>
                </div>
              )
            })}
            <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 18 }}>
              <div style={{ padding: '18px 40px', borderRadius: 14, background: STAMP, color: '#fff', fontSize: 22, fontWeight: 800, boxShadow: '0 12px 26px rgba(46,111,232,.3)', transform: `scale(${1 - (1 - press) * 0.12})` }}>一键处理</div>
              <div style={{ fontSize: 18, color: DUST }}>{done ? '处理完成' : '预计 18 秒'}</div>
            </div>
            <div style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, color: DUST, marginBottom: 8 }}><span>总进度</span><span>{Math.round(progress * 100)}%</span></div>
              <div style={{ height: 12, borderRadius: 6, background: '#E2E8F0', overflow: 'hidden' }}>
                <div style={{ width: `${progress * 100}%`, height: '100%', borderRadius: 6, background: STAMP }} />
              </div>
            </div>
          </div>
          <div style={{ flex: 0.75, padding: 30, background: '#0F172A', color: '#E2E8F0', fontFamily: MONO, fontSize: 16, lineHeight: 2, opacity: pop(frame, fps, 30) }}>
            <div style={{ color: '#93C5FD' }}>处理日志</div>
            <div>复制视频流…</div>
            <div>音频转 AAC 48k…</div>
            <div>moov 前置…</div>
            <div>重编码 1 个文件…</div>
            <div style={{ color: done ? '#86EFAC' : '#FCD34D' }}>{done ? '全部完成' : '处理中…'}</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  )
}

import { useEffect, useRef, useState } from 'react'
import logo from '../../assets/logo.png'
import { createStage, duration, ease } from './scene'

type Mode = 'playing' | 'paused' | 'ended' | 'static'

export default function Intro() {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [mode, setMode] = useState<Mode>('playing')
  const action = useRef<() => void>(() => {})
  useEffect(() => {
    const root = box.current!,
      surface = canvas.current!
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stage: ReturnType<typeof createStage> | undefined
    let phase: Mode = 'playing',
      time = 0,
      last = 0,
      frame = 0
    let away = window.scrollY > 48
    function status(next: Mode) {
      phase = next
      setMode(next)
    }
    function paint() {
      // Pull the geometry into register with the mark before revealing its rim.
      const reveal = ease(9.52, 11.24, time)
      const fade = ease(10.48, 11.26, time)
      const style = root.style
      style.setProperty('--art', String(fade))
      style.setProperty('--badge', String(reveal))
      style.setProperty('--pieces', String(1 - fade))
      style.setProperty('--depth', String(1 - 0.32 * ease(6, 10, time)))
      style.setProperty('--progress', String(time / duration))
      style.setProperty('--flight', String(time / duration))
      style.setProperty('--shine', String(Math.sin(Math.PI * reveal)))
      if (time < duration) stage?.draw(time)
    }
    function tick(now: number) {
      time = Math.min(duration, time + (last ? Math.max(0, now - last) / 1000 : 0))
      last = now
      paint()
      if (time === duration) status('ended')
      else frame = requestAnimationFrame(tick)
    }
    function schedule() {
      cancelAnimationFrame(frame)
      last = 0
      if (phase === 'playing' && !document.hidden && scrollY < innerHeight)
        frame = requestAnimationFrame(tick)
    }
    function play() {
      if (!stage) {
        try {
          stage = createStage(surface)
        } catch {
          finish('static')
          return
        }
      }
      time = 0
      status('playing')
      schedule()
    }
    function finish(next: Mode) {
      time = duration
      status(next)
      schedule()
      paint()
    }
    function preferences() {
      if (motion.matches) finish('ended')
      else play()
    }
    action.current = () => {
      if (phase === 'ended') play()
      else {
        status(phase === 'playing' ? 'paused' : 'playing')
        schedule()
      }
    }
    let hidden = scrollY >= innerHeight
    function scroll() {
      const off = scrollY >= innerHeight
      if (hidden !== off) {
        hidden = off
        schedule()
      }
      if (scrollY > 48) away = true
      if (away && scrollY <= 2) {
        away = false
        if (!motion.matches && phase !== 'static') play()
      }
    }
    function lost() {
      finish('static')
    }
    preferences()
    window.addEventListener('scroll', scroll, { passive: true })
    motion.addEventListener('change', preferences)
    document.addEventListener('visibilitychange', schedule)
    surface.addEventListener('webglcontextlost', lost)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scroll)
      motion.removeEventListener('change', preferences)
      document.removeEventListener('visibilitychange', schedule)
      surface.removeEventListener('webglcontextlost', lost)
      stage?.dispose()
    }
  }, [])
  const label =
    mode === 'ended' ? 'Replay animation' : mode === 'paused' ? 'Play animation' : 'Pause animation'
  return (
    <div className="intro" ref={box}>
      <div className="atmosphere" aria-hidden="true">
        <svg className="streaks" viewBox="0 0 1000 1000" fill="none">
          <defs>
            <linearGradient id="trail" x1="0" x2="1" y1="0" y2="0">
              <stop stopColor="#8de7ff" stopOpacity="0" />
              <stop offset=".32" stopColor="#9aedff" stopOpacity=".7" />
              <stop offset=".68" stopColor="#befaff" stopOpacity=".16" />
              <stop offset=".88" stopColor="#85eeff" stopOpacity=".64" />
              <stop offset="1" stopColor="#65bff1" stopOpacity="0" />
            </linearGradient>
            <filter id="blur" x="-25%" y="-100%" width="150%" height="300%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>
          <g stroke="url(#trail)">
            <path d="M-180 695Q360 850 1130 266" strokeWidth="9" filter="url(#blur)" />
            <path d="M-180 695Q360 850 1130 266" strokeWidth="1.6" />
            <path d="M-165 694Q360 881 1130 225" opacity=".6" />
            <path d="M-120 689Q360 904 1130 210" opacity=".36" />
            <path d="M-220 413Q470 34 1170 556" strokeWidth="1.25" opacity=".45" />
            <path d="M-208 414Q470 8 1176 580" opacity=".23" />
          </g>
          {Array.from({ length: 116 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 337) % 1051}
              cy={140 + ((i * i * 167) % 667)}
              r={i % 19 === 2 ? 2.6 : 0.5 + (i % 4) * 0.33}
              fill="#dcffff"
              opacity={0.16 + (i % 7) * 0.084}
            />
          ))}
        </svg>
      </div>
      <div className="plinth" />
      <div className="art">
        <div className="disc" />
        <canvas ref={canvas} aria-hidden="true" />
        <img className="seal" src={logo} alt="Midwest Cubing Association" />
      </div>
      {mode !== 'static' && (
        <div className="transport">
          <div className="track">
            <div />
          </div>
          <button type="button" aria-label={label} title={label} onClick={() => action.current()}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {mode === 'ended' ? (
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v6h6M4 10a8.4 8.4 0 1 1 .8 6"
                />
              ) : mode === 'playing' ? (
                <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
              ) : (
                <path d="m7 4 13 8-13 8z" />
              )}
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { MathFormula } from './Math'
export function LogoMotion() {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(motion.matches)
    const update = () => { setReduced(motion.matches); if (motion.matches) { video.current?.pause(); setPlaying(false) } }
    motion.addEventListener('change', update)
    return () => motion.removeEventListener('change', update)
  }, [])
  async function toggle() {
    const el = video.current
    if (!el) return
    if (playing) { el.pause(); setPlaying(false); return }
    if (el.ended) el.currentTime = 0
    try { await el.play(); setPlaying(true); setStarted(true) } catch { setPlaying(false) }
  }
  return <div className="math-artwork">
    <div className="art-grid" aria-hidden="true" />
    <svg className="orbital" viewBox="0 0 520 480" fill="none" aria-hidden="true">
      <circle cx="260" cy="230" r="169" /><circle cx="260" cy="230" r="115" strokeDasharray="3 9" />
      <ellipse cx="260" cy="230" rx="216" ry="83" transform="rotate(-32 260 230)" />
      <path d="M18 230h484M260 20v420" strokeDasharray="3 8" />
      <circle className="orbit-point" cx="402" cy="138" r="4" /><circle className="orbit-point" cx="107" cy="300" r="3" />
    </svg>
    <div className="art-formula formula-euler" aria-hidden="true"><MathFormula tex="e^{i\pi}+1=0" /></div>
    <div className="art-formula formula-integral" aria-hidden="true"><MathFormula tex="\int_a^b f(x)\,dx" /></div>
    <div className="art-formula formula-derivative" aria-hidden="true"><MathFormula tex="\frac{d}{dx}x^n=nx^{n-1}" /></div>
    <div className={'logo-stage ' + (started ? 'video-mode' : '')}>
      {!started && <img className="hero-logo" src="/brand/logo.svg" width="130" height="164" alt="Símbolo geométrico de InfiMath: diez triángulos celestes" />}
      <video ref={video} className={started ? 'is-visible' : ''} src="/brand/logo.mp4" poster="/brand/logo-poster.jpg" playsInline muted preload="none" aria-label="Animación original del logotipo InfiMath" onEnded={() => { setPlaying(false); setStarted(false) }} onPause={() => setPlaying(false)} />
    </div>
    <div className="art-bottom"><span>Una idea. Infinitas posibilidades.</span><button type="button" className="motion-control" onClick={toggle}>{playing ? <Pause size={14} /> : started ? <Play size={14} /> : <RotateCcw size={14} />}<span>{playing ? 'Pausar' : started ? 'Continuar' : 'Ver animación'}</span></button></div>
    {reduced && <span className="sr-only">La animación solo se reproduce si la activas.</span>}
  </div>
}

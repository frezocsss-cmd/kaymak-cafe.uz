import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/animation'

const seenIntro = () => {
  try { return sessionStorage.getItem('kaymak-intro') === 'seen' } catch { return false }
}

export default function Preloader() {
  const [done, setDone] = useState(() => prefersReducedMotion() || seenIntro())
  const root = useRef(null)
  const counter = useRef(null)

  useEffect(() => {
    if (done) {
      document.body.classList.add('is-loaded')
      return
    }

    const value = { count: 0 }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          try { sessionStorage.setItem('kaymak-intro', 'seen') } catch { /* storage unavailable */ }
          document.body.classList.add('is-loaded')
          setDone(true)
        },
      })

      tl.fromTo('.preloader-mark span', { yPercent: 110 }, { yPercent: 0, duration: 0.85, stagger: 0.05, ease: 'power4.out' })
        .to(value, {
          count: 100,
          duration: 1.25,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (counter.current) counter.current.textContent = String(Math.round(value.count)).padStart(3, '0')
          },
        }, 0.1)
        .fromTo('.preloader-line i', { scaleX: 0 }, { scaleX: 1, duration: 1.25, ease: 'power2.inOut' }, 0.1)
        .to('.preloader-inner', { opacity: 0, y: -20, duration: 0.45, ease: 'power2.in' }, '+=0.1')
        .to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.15')
    }, root)

    return () => ctx.revert()
  }, [done])

  if (done) return null

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="preloader-inner">
        <div className="preloader-mark"><span>KAYMAK</span><span className="preloader-dot">.</span></div>
        <div className="preloader-meta">
          <span>CAFE — TASTE BEYOND</span>
          <span ref={counter}>000</span>
        </div>
        <div className="preloader-line"><i /></div>
      </div>
    </div>
  )
}

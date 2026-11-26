import { useLayoutEffect, useRef } from 'react'
import { FiArrowDown } from 'react-icons/fi'
import { gsap } from '../../lib/animation'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import VideoBackground from '../VideoBackground'
import WordReveal from '../WordReveal'
import ArrowLink from '../ArrowLink'

export default function Hero() {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.35 })
      tl.from('.hero-eyebrow', { opacity: 0, y: 16, duration: 0.8 })
        .from('.hero-title .anim-word', { yPercent: 115, rotate: 3, duration: 1.2, stagger: 0.08 }, '-=0.5')
        .from('.hero-description', { opacity: 0, y: 22, duration: 0.8 }, '-=0.7')
        .from('.hero-actions > *', { opacity: 0, y: 18, duration: 0.75, stagger: 0.12 }, '-=0.55')
        .from('.hero-footer > *', { opacity: 0, duration: 0.8, stagger: 0.1 }, '-=0.4')
        .from('.hero-media', { scale: 1.18, duration: 2.2, ease: 'power2.out' }, 0)

      gsap.to('.hero-media', {
        yPercent: 10, scale: 1.12, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-inner', {
        yPercent: -14, opacity: 0.15, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 45%', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="hero" id="home" ref={root}>
      <div className="hero-media">
        <VideoBackground src="/videos/hero-burger.mp4" poster="/images/hero-poster.jpg" className="hero-video" />
      </div>
      <div className="hero-shade" />
      <div className="hero-grain" />

      <div className="hero-inner">
        <span className="hero-eyebrow eyebrow"><i /> TASTE BEYOND EXPECTATIONS</span>
        <h1 className="hero-title">
          <WordReveal lines={[['TASTE', { text: 'BEYOND', className: 'title-accent' }], 'EXPECTATIONS.']} />
        </h1>
        <p className="hero-description">
          Real ingredients. Real fire. A burger experience built for the moments worth keeping.
        </p>
        <div className="hero-actions">
          <ArrowLink to="/menu" variant="solid">EXPLORE MENU</ArrowLink>
          <ArrowLink to="/booking" variant="line">RESERVE A TABLE</ArrowLink>
        </div>
      </div>

      <div className="hero-footer">
        <span>KAYMAK CAFE — TASHKENT</span>
        <a href="#popular" className="hero-scroll" aria-label="Scroll to popular burgers">
          <span>SCROLL TO DISCOVER</span>
          <i><FiArrowDown /></i>
        </a>
        <span>01 / 06</span>
      </div>
    </section>
  )
}

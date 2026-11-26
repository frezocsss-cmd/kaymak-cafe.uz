import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/animation'
import { useReducedMotion } from '../hooks/useMediaQuery'
import VideoBackground from './VideoBackground'
import WordReveal from './WordReveal'

export default function PageHero({ eyebrow, lines, description, image, video, poster, index = '02' }) {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1, defaults: { ease: 'power4.out' } })
      tl.from('.page-hero .eyebrow', { opacity: 0, y: 18, duration: 0.8 })
        .from('.page-hero .anim-word', { yPercent: 112, rotate: 3, duration: 1.15, stagger: 0.075 }, '-=0.45')
        .from('.page-hero p', { opacity: 0, y: 22, duration: 0.8 }, '-=0.7')
        .from('.page-hero .page-hero-index, .page-hero .page-hero-scroll', { opacity: 0, duration: 0.8 }, '-=0.6')

      gsap.to('.page-hero-media', {
        yPercent: 12, scale: 1.12, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.page-hero-copy', {
        yPercent: -12, opacity: 0.35, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="page-hero" ref={root}>
      <div className="page-hero-media">
        {video
          ? <VideoBackground src={video} poster={poster || image} />
          : <img src={image} alt="" aria-hidden="true" />}
      </div>
      <div className="page-hero-shade" />
      <div className="page-hero-grain" />

      <div className="page-hero-copy">
        <span className="eyebrow"><i /> {eyebrow}</span>
        <h1><WordReveal lines={lines} /></h1>
        <p>{description}</p>
      </div>

      <div className="page-hero-index">{index} <i /> KAYMAK CAFE</div>
      <div className="page-hero-scroll">SCROLL ↓</div>
    </section>
  )
}

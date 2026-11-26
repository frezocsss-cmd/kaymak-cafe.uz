import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from '../../lib/animation'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import ArrowLink from '../ArrowLink'

export default function StoryTeaser() {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.story-image img', { scale: 1.2, yPercent: -4 }, {
        scale: 1, yPercent: 4, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.from('.story-copy > *', {
        y: 36, opacity: 0, duration: 0.9, stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: 'top 72%' },
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="story-teaser" id="story" ref={root}>
      <div className="story-image"><img src="/images/atmosphere.jpg" alt="Kaymak Cafe dining room" loading="lazy" /></div>
      <div className="story-shade" />
      <div className="story-copy">
        <span className="eyebrow"><i /> 03 / THE RESTAURANT</span>
        <h2>IT TASTES<br /><em>BETTER TOGETHER.</em></h2>
        <p>
          A warm room, an open grill and food made with care. Come for the burger — stay for the feeling.
        </p>
        <ArrowLink to="/about" variant="ghost">OUR STORY</ArrowLink>
        <Link to="/contact" className="story-find">FIND US ↗</Link>
      </div>
    </section>
  )
}

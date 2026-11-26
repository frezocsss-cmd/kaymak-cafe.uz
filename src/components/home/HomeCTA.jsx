import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../lib/animation'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import WordReveal from '../WordReveal'
import ArrowLink from '../ArrowLink'

export default function HomeCTA() {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.cta-title .anim-word', {
        yPercent: 110, duration: 1.1, stagger: 0.09,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
      gsap.from('.cta-note, .cta-actions', {
        y: 28, opacity: 0, duration: 0.9, stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: 'top 65%' },
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="home-cta" id="reserve" ref={root}>
      <div className="cta-halo" />
      <span className="eyebrow"><i /> 05 / YOUR TABLE IS WAITING</span>
      <h2 className="cta-title"><WordReveal lines={[['COME HUNGRY.'], [{ text: 'LEAVE HAPPY.', className: 'title-accent' }]]} /></h2>
      <p className="cta-note">Book your table in seconds. We will confirm everything on WhatsApp.</p>
      <div className="cta-actions">
        <ArrowLink to="/booking" variant="solid">RESERVE A TABLE</ArrowLink>
        <ArrowLink to="/menu" variant="line">BROWSE THE MENU</ArrowLink>
      </div>
    </section>
  )
}

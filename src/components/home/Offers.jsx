import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from '../../lib/animation'
import { useReducedMotion } from '../../hooks/useMediaQuery'

const offers = [
  {
    id: '01',
    eyebrow: 'LUNCH COMBO',
    title: 'MORE BURGER.\nLESS DECISION.',
    text: 'Signature smash, golden fries and a chilled drink — together at a better price, every day.',
    image: '/images/combo-fries.jpg',
    link: '/menu/signature-combo',
  },
  {
    id: '02',
    eyebrow: 'AFTER 6 PM',
    title: 'THE NIGHT\nSHIFT.',
    text: 'Spicy wings, cold brew and a table that stays yours as long as you like.',
    image: '/images/snack-wings.jpg',
    link: '/menu/spicy-wings',
  },
]

export default function Offers() {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      root.current.querySelectorAll('.offer-card').forEach((card, i) => {
        gsap.from(card, {
          y: 60, opacity: 0, duration: 1, delay: i * 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 72%' },
        })
        gsap.fromTo(card.querySelector('img'),
          { scale: 1.2 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: card, start: 'top 90%', end: 'bottom 40%', scrub: true } })
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="section-pad offers" id="offers" ref={root}>
      <div className="section-heading">
        <div>
          <span className="eyebrow"><i /> 02 / SPECIAL OFFERS</span>
          <h2>GOOD DAYS,<br /><em>BETTER DEALS.</em></h2>
        </div>
      </div>
      <div className="offer-grid">
        {offers.map(offer => (
          <Link to={offer.link} className="offer-card" key={offer.id}>
            <div className="offer-image"><img src={offer.image} alt={offer.eyebrow} loading="lazy" decoding="async" /></div>
            <span className="offer-overline">{offer.id} / {offer.eyebrow}</span>
            <h3>{offer.title.split('\n').map((line, i) => <span key={i}>{line}</span>)}</h3>
            <p>{offer.text}</p>
            <span className="offer-link">DISCOVER <span>↗</span></span>
          </Link>
        ))}
      </div>
    </section>
  )
}

import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import { gsap } from '../../lib/animation'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { products } from '../../data/products'
import ProductGrid from '../ProductGrid'
import WordReveal from '../WordReveal'

export default function PopularBurgers() {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.popular-head .anim-word', {
        yPercent: 110, duration: 1, stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="section-pad popular" id="popular" ref={root}>
      <div className="section-heading popular-head">
        <span className="eyebrow"><i /> 01 / MOST LOVED</span>
        <h2><WordReveal lines={[['MADE TO BE'], [{ text: 'REMEMBERED.', className: 'title-accent' }]]} /></h2>
        <Link to="/menu" className="section-link">VIEW FULL MENU <FiArrowUpRight /></Link>
      </div>
      <ProductGrid items={products.filter(p => p.category === 'Burgers').slice(0, 4)} />
    </section>
  )
}

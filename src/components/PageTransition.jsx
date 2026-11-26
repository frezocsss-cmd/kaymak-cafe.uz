import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/animation'

export default function PageTransition({ children }) {
  const { pathname } = useLocation()
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      ScrollTrigger.refresh()
      return
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(root.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', onComplete: () => ScrollTrigger.refresh() }
      )
    }, root)
    return () => ctx.revert()
  }, [pathname])

  return <div className="page-transition" ref={root} key={pathname}>{children}</div>
}

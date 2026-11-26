import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/animation'

export default function ScrollProgress() {
  const bar = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => gsap.set(bar.current, { scaleX: self.progress }),
    })
    return () => trigger.kill()
  }, [])

  return <div className="scroll-progress" aria-hidden="true"><i ref={bar} /></div>
}

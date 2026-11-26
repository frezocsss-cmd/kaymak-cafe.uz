import { useEffect, useRef } from 'react'
import { gsap } from '../lib/animation'
import { useReducedMotion } from '../hooks/useMediaQuery'

export default function Cursor() {
  const ring = useRef(null)
  const dot = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return

    const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3.out' })
    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power2.out' })
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power2.out' })

    const move = (event) => {
      ringX(event.clientX)
      ringY(event.clientY)
      dotX(event.clientX)
      dotY(event.clientY)
    }
    const over = (event) => {
      const interactive = event.target.closest('a, button, input, select, textarea, [data-cursor]')
      ring.current.classList.toggle('is-active', Boolean(interactive))
    }
    const leave = () => {
      ring.current.classList.add('is-hidden')
      dot.current.classList.add('is-hidden')
    }
    const enter = () => {
      ring.current.classList.remove('is-hidden')
      dot.current.classList.remove('is-hidden')
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    document.addEventListener('mouseleave', leave)
    document.addEventListener('mouseenter', enter)
    document.body.classList.add('has-custom-cursor')

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.removeEventListener('mouseleave', leave)
      document.removeEventListener('mouseenter', enter)
      document.body.classList.remove('has-custom-cursor')
    }
  }, [reduced])

  if (reduced) return null

  return (
    <>
      <div className="cursor-ring" ref={ring} />
      <div className="cursor-dot" ref={dot} />
    </>
  )
}

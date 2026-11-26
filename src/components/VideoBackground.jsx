import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useMediaQuery'

export default function VideoBackground({ src, poster, className = '' }) {
  const videoRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (reduced) {
      video.pause()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.02, rootMargin: '10% 0px' }
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [reduced, src])

  return (
    <video
      ref={videoRef}
      className={`bg-video ${className}`}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-hidden="true"
    />
  )
}

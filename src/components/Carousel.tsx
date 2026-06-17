import { useRef, useState, useEffect, type ReactNode } from 'react'
import { motion } from 'framer-motion'
// motion used for progress bar only

type CarouselProps = {
  children: ReactNode[]
  className?: string
}

export function Carousel({ children, className = '' }: CarouselProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(33)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth
      setProgress(max > 0 ? (el.scrollLeft / max) * 100 : 0)
    }

    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`carousel-wrap ${className}`}>
      <div ref={ref} className="carousel">
        {children}
      </div>
      <div className="carousel__progress">
        <motion.div
          className="carousel__progress-fill"
          style={{ width: `${Math.max(25, progress)}%` }}
          layout
        />
      </div>
    </div>
  )
}

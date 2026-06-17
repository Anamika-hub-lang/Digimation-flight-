import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { StarIcon } from './icons'

export type TestimonialItem = {
  quote: string
  name: string
  role: string
  img: string
}

type AutoTestimonialSliderProps = {
  items: TestimonialItem[]
  intervalMs?: number
}

export function AutoTestimonialSlider({
  items,
  intervalMs = 2000,
}: AutoTestimonialSliderProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (items.length <= 1) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [items.length, intervalMs])

  const current = items[index]

  return (
    <div className="testimonial-slider">
      <div className="testimonial-slider__viewport">
        <AnimatePresence mode="wait">
          <motion.article
            key={index}
            className="testimonial-slider__card"
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -48 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="testimonial-slider__stars" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} size={16} />
              ))}
            </div>
            <blockquote>&ldquo;{current.quote}&rdquo;</blockquote>
            <div className="testimonial-slider__author">
              <div className="testimonial-slider__avatar">
                <img src={current.img} alt="" />
              </div>
              <div>
                <strong>{current.name}</strong>
                <span>{current.role}</span>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="testimonial-slider__dots" role="tablist" aria-label="Testimonials">
        {items.map((item, i) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Review by ${item.name}`}
            className={i === index ? 'is-active' : ''}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>

      <div className="testimonial-slider__track" aria-hidden="true">
        {items.map((t, i) => (
          <div
            key={t.name}
            className={`testimonial-slider__thumb${i === index ? ' is-active' : ''}`}
          >
            <img src={t.img} alt="" />
          </div>
        ))}
      </div>
    </div>
  )
}

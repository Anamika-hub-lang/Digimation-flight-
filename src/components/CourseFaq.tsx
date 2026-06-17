import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type FaqItem = { q: string; a: string }

export function CourseFaq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="course-faq">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className={`course-faq__item${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="course-faq__trigger"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span>{item.q}</span>
              <span className="course-faq__icon" aria-hidden>
                {isOpen ? '−' : '+'}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="course-faq__panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p>{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

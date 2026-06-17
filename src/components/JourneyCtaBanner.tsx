import type { SyntheticEvent } from 'react'
import { motion } from 'framer-motion'

const PEOPLE = {
  left: '/images/journey/left.jpg',
  center: '/images/journey/center.jpg',
  right: '/images/journey/right.jpg',
}

const FALLBACK = {
  left: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=650&fit=crop',
  center:
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop&crop=faces',
  right:
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&h=650&fit=crop&crop=faces',
}

function onImgError(
  e: SyntheticEvent<HTMLImageElement>,
  fallback: string,
) {
  const el = e.currentTarget
  if (!el.src.includes('unsplash.com')) {
    el.onerror = null
    el.src = fallback
  }
}

export function JourneyCtaBanner() {
  return (
    <section className="journey-cta" aria-labelledby="journey-cta-heading">
      <div className="container">
        <div className="journey-cta__card">
          <div className="journey-cta__content">
            <h2 id="journey-cta-heading">
              Engineer on Flight Is Not Just A Batch — It&apos;s A Journey Toward
              Excellence.
            </h2>
            <p>
              Join industry-led programs, live mentorship, and placement support
              designed to turn your ambition into a career you&apos;re proud of.
              Start where you are — finish where you dream to be.
            </p>
            <motion.a
              href="#courses"
              className="journey-cta__btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
            >
              Apply Now
            </motion.a>
          </div>

          <div className="journey-cta__visual">
            <div className="journey-cta__collage">
              <div className="journey-cta__pop-circle-wrap" aria-hidden="true">
                <motion.div
                  className="journey-cta__pop-circle"
                  initial={{ scale: 0.75, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <img
                className="journey-cta__person journey-cta__person--left"
                src={PEOPLE.left}
                alt="Students collaborating"
                loading="eager"
                onError={(e) => onImgError(e, FALLBACK.left)}
              />
              <img
                className="journey-cta__person journey-cta__person--center"
                src={PEOPLE.center}
                alt="Professional mentor"
                loading="eager"
                onError={(e) => onImgError(e, FALLBACK.center)}
              />
              <img
                className="journey-cta__person journey-cta__person--right"
                src={PEOPLE.right}
                alt="Graduate professional"
                loading="eager"
                onError={(e) => onImgError(e, FALLBACK.right)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { CourseFaq } from '../components/CourseFaq'
import { Reveal, RevealStagger, RevealItem } from '../animations/Reveal'
import { JOB_FAQ, JOB_IMG_FALLBACK, JOB_LISTINGS, JOB_PERKS } from '../data/jobs'

const BRAND = 'Digimation Flight'

const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920&q=85',
  heroFallback: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=1920&q=85',
  culture: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=85',
  cultureAlt: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=85',
  process: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=85',
  faq: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=700&q=85',
  cta: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=1920&q=85',
}

const STATS = [
  { value: '80+', label: 'Team Members' },
  { value: '15+', label: 'Open Roles' },
  { value: '6', label: 'Departments' },
  { value: '4.8★', label: 'Employee Rating' },
]

const WHY_JOIN = [
  {
    title: 'Impactful Work',
    text: 'Help thousands of students launch careers in technology and transform lives every day.',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=85',
  },
  {
    title: 'Innovative Culture',
    text: 'Work with passionate educators, mentors, and builders in a fast-growing ed-tech environment.',
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&q=85',
  },
  {
    title: 'Career Growth',
    text: 'Learn continuously, take ownership, and grow into leadership roles as we scale nationwide.',
    img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=700&q=85',
  },
]

const CULTURE_POINTS = [
  { text: 'Collaborative, no-ego culture', img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&q=85' },
  { text: 'Weekly learning sessions & hackathons', img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&q=85' },
  { text: 'Recognition for impact and innovation', img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=500&q=85' },
  { text: 'Work-life balance that actually works', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=85' },
]

const APPLY_STEPS = [
  { label: 'Browse open positions', detail: 'Explore roles across academics, product, marketing, and more.' },
  { label: 'Submit your application', detail: 'Upload your resume and tell us why you want to join our mission.' },
  { label: 'Interview with our team', detail: 'Meet hiring managers through a friendly virtual interview process.' },
  { label: 'Join the crew!', detail: 'Get onboarded, meet your squad, and start making an impact from day one.' },
]

function unsplashFallback(e: React.SyntheticEvent<HTMLImageElement>, fallback: string) {
  const el = e.currentTarget
  if (!el.src.includes('unsplash')) {
    el.onerror = null
    el.src = fallback
  }
}

export function JobsPage() {
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    document.title = `Jobs | ${BRAND}`
  }, [])

  const departments = ['All', ...new Set(JOB_LISTINGS.map((j) => j.department))]
  const filtered =
    filter === 'All'
      ? JOB_LISTINGS
      : JOB_LISTINGS.filter((j) => j.department === filter)

  return (
    <>
      <Header variant="jobs" brandName={BRAND} />
      <main className="jobs-page">
        {/* Hero */}
        <section className="jobs-hero">
          <div className="jobs-hero__media" aria-hidden>
            <img
              className="jobs-hero__img"
              src={IMAGES.hero}
              alt=""
              onError={(e) => unsplashFallback(e, IMAGES.heroFallback)}
            />
            <div className="jobs-hero__overlay" />
          </div>
          <div className="container jobs-hero__content">
            <Reveal>
              <span className="jobs-hero__tag">We&apos;re Hiring</span>
              <h1>Build Careers. Build The Future.</h1>
              <p>
                Join {BRAND} and help shape the next generation of tech
                professionals across India.
              </p>
              <motion.a
                href="#openings"
                className="btn btn--yellow jobs-hero__cta"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                View Open Roles
              </motion.a>
            </Reveal>
          </div>
          <div className="jobs-stats">
            <div className="container jobs-stats__grid">
              {STATS.map((s) => (
                <div key={s.label} className="jobs-stats__item">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Join */}
        <section className="jobs-why">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>Why Work With Us?</h2>
                <p>Be part of a mission-driven team that puts learners first.</p>
              </div>
            </Reveal>
            <RevealStagger className="jobs-why__grid">
              {WHY_JOIN.map((item) => (
                <RevealItem key={item.title}>
                  <article className="jobs-why__card">
                    <div className="jobs-why__card-img">
                      <img
                        src={item.img}
                        alt=""
                        loading="lazy"
                        onError={(e) => unsplashFallback(e, JOB_IMG_FALLBACK)}
                      />
                    </div>
                    <div className="jobs-why__card-body">
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </article>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>

        {/* Culture */}
        <section className="jobs-culture">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>Life At {BRAND}</h2>
                <p>
                  A diverse team of educators, engineers, and career coaches united
                  by one goal — making quality tech education accessible.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="jobs-culture__banner">
                <div className="jobs-culture__banner-main">
                  <img
                    src={IMAGES.culture}
                    alt="Team collaborating"
                    loading="lazy"
                    onError={(e) => unsplashFallback(e, JOB_IMG_FALLBACK)}
                  />
                </div>
                <div className="jobs-culture__banner-side">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=85"
                    alt="Team planning session"
                    loading="lazy"
                    onError={(e) => unsplashFallback(e, JOB_IMG_FALLBACK)}
                  />
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=85"
                    alt="Professional at work"
                    loading="lazy"
                    onError={(e) => unsplashFallback(e, JOB_IMG_FALLBACK)}
                  />
                </div>
              </div>
            </Reveal>
            <div className="jobs-culture__grid">
              {CULTURE_POINTS.map((point, i) => (
                <Reveal key={point.text} delay={i * 0.07}>
                  <article className="jobs-culture__card">
                    <div className="jobs-culture__card-img">
                      <img
                        src={point.img}
                        alt=""
                        loading="lazy"
                        onError={(e) => unsplashFallback(e, JOB_IMG_FALLBACK)}
                      />
                      <div className="jobs-img-overlay">
                        <p>{point.text}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="jobs-openings" id="openings">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>Open Positions</h2>
                <p>Find your next opportunity and apply today.</p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="jobs-openings__filters" role="tablist" aria-label="Filter by department">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={filter === dept}
                    className={`jobs-openings__filter${filter === dept ? ' is-active' : ''}`}
                    onClick={() => setFilter(dept)}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </Reveal>
            <div className="jobs-openings__grid">
              {filtered.map((job, i) => (
                <Reveal key={job.id} delay={i * 0.06}>
                  <motion.article
                    className="jobs-card"
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="jobs-card__img">
                      <img
                        src={job.image}
                        alt=""
                        loading="lazy"
                        onError={(e) => unsplashFallback(e, JOB_IMG_FALLBACK)}
                      />
                      <span className="jobs-card__badge">{job.type}</span>
                    </div>
                    <div className="jobs-card__body">
                      <span className="jobs-card__dept">{job.department}</span>
                      <h3>{job.title}</h3>
                      <p>{job.description}</p>
                      <div className="jobs-card__meta">
                        <span>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                          {job.location}
                        </span>
                      </div>
                      <motion.button
                        type="button"
                        className="btn btn--dark jobs-card__apply"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Apply Now
                      </motion.button>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Perks */}
        <section className="jobs-perks">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>Perks &amp; Benefits</h2>
                <p>We take care of our team so they can take care of our learners.</p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="jobs-perks__banner">
                <div className="jobs-perks__banner-main">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=85"
                    alt="Team collaborating at work"
                    loading="lazy"
                    onError={(e) => unsplashFallback(e, JOB_IMG_FALLBACK)}
                  />
                  <div className="jobs-perks__banner-caption">
                    <strong>Work that matters.</strong>
                    <span>Grow with a team that invests in you.</span>
                  </div>
                </div>
                <div className="jobs-perks__banner-side">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=85"
                    alt="Team brainstorming"
                    loading="lazy"
                    onError={(e) => unsplashFallback(e, JOB_IMG_FALLBACK)}
                  />
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=85"
                    alt="Professional portrait"
                    loading="lazy"
                    onError={(e) => unsplashFallback(e, JOB_IMG_FALLBACK)}
                  />
                </div>
              </div>
            </Reveal>
            <div className="jobs-perks__grid">
              {JOB_PERKS.map((perk, i) => (
                <Reveal key={perk.title} delay={i * 0.07}>
                  <motion.article
                    className="jobs-perks__card"
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="jobs-perks__card-img">
                      <img
                        src={perk.img}
                        alt=""
                        loading="lazy"
                        onError={(e) => unsplashFallback(e, JOB_IMG_FALLBACK)}
                      />
                      <div className="jobs-img-overlay jobs-img-overlay--perk">
                        <h3>{perk.title}</h3>
                        <p>{perk.text}</p>
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* How to Apply */}
        <section className="jobs-process">
          <div className="container jobs-process__grid">
            <Reveal>
              <div className="jobs-process__visual">
                <img
                  src={IMAGES.process}
                  alt="Professional at work"
                  loading="lazy"
                  onError={(e) => unsplashFallback(e, IMAGES.culture)}
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} direction="right">
              <div className="jobs-process__copy">
                <h2>How To Apply</h2>
                <p>Your journey from browsing roles to joining our team in four steps.</p>
                <ol className="jobs-process__steps">
                  {APPLY_STEPS.map((step, i) => (
                    <li key={step.label}>
                      <span className="jobs-process__num">{i + 1}</span>
                      <div>
                        <strong>{step.label}</strong>
                        <p>{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <motion.a
                  href="#openings"
                  className="btn btn--dark jobs-process__cta"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore All Jobs
                </motion.a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="jobs-faq">
          <div className="container jobs-faq__grid">
            <Reveal>
              <div className="jobs-faq__intro">
                <div className="jobs-faq__img">
                  <img src={IMAGES.faq} alt="" loading="lazy" />
                </div>
                <h2>Job FAQs</h2>
                <h3>Any Question? Find Here</h3>
                <p>For more questions contact us at careers@engineeronflight.com</p>
                <motion.a
                  href="mailto:careers@engineeronflight.com"
                  className="btn btn--outline jobs-faq__ask"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Ask Now
                </motion.a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <CourseFaq items={JOB_FAQ} />
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="jobs-cta">
          <div className="jobs-cta__media" aria-hidden>
            <img src={IMAGES.cta} alt="" loading="lazy" />
            <div className="jobs-cta__overlay" />
          </div>
          <div className="container jobs-cta__content">
            <Reveal>
              <h2>Ready To Make An Impact?</h2>
              <p>Join our growing team and help students across India launch their dream careers.</p>
              <motion.a
                href="#openings"
                className="btn btn--yellow jobs-cta__btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Apply Now
              </motion.a>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer brandName={BRAND} />
    </>
  )
}

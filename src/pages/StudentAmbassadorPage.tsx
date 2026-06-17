import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { CourseFaq } from '../components/CourseFaq'
import { GraduationCapIcon } from '../components/icons'
import { Reveal, RevealStagger, RevealItem } from '../animations/Reveal'

const BRAND = 'Digimation Flight'

const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&q=85',
  heroFallback: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1920&q=85',
  growBrand: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&q=85',
  skillDev: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=85',
  network: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=85',
  apply: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=85',
  perks: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=85',
  certificate: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=700&q=85',
  internship: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&q=85',
  featured: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=700&q=85',
  faq: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=85',
  cta: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=1920&q=85',
}

const STATS = [
  { value: '500+', label: 'Active Ambassadors' },
  { value: '120+', label: 'Partner Colleges' },
  { value: '50K+', label: 'Students Reached' },
  { value: '4.9★', label: 'Program Rating' },
]

const WHY_CARDS = [
  {
    icon: 'graduation',
    title: 'Grow the Brand',
    text: `Represent ${BRAND} on your campus — host info sessions, share success stories, and help peers discover career-ready skilling programs.`,
    img: IMAGES.growBrand,
  },
  {
    icon: 'lightbulb',
    title: 'Skill Development',
    text: 'Master marketing, public speaking, event management, and social media strategy through real campaigns with mentor feedback.',
    img: IMAGES.skillDev,
  },
  {
    icon: 'community',
    title: 'Network & Community',
    text: 'Join a nationwide squad of campus leaders, attend exclusive meetups, and build connections that last beyond graduation.',
    img: IMAGES.network,
  },
]

const SPOTLIGHT = [
  {
    name: 'Priya Sharma',
    college: 'Delhi University',
    quote: 'Leading the ambassador squad at my college helped me land my dream internship in digital marketing.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=85',
  },
  {
    name: 'Rahul Mehta',
    college: 'VIT Vellore',
    quote: 'I organized 12 campus events in one semester and grew our student community by 300%.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=85',
  },
  {
    name: 'Ananya Reddy',
    college: 'BITS Pilani',
    quote: 'The program gave me leadership experience and a certificate that stood out on my resume.',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=85',
  },
]

const APPLY_STEPS = [
  {
    label: 'Fill out the form',
    detail: 'Share your college details, social handles, and why you want to join the squad.',
    icon: 'form',
  },
  {
    label: 'Get shortlisted',
    detail: 'Our team reviews applications within 5 business days and sends interview invites.',
    icon: 'shortlist',
  },
  {
    label: 'Attend the interview',
    detail: 'A friendly 20-minute chat about your campus presence and communication skills.',
    icon: 'interview',
  },
  {
    label: 'Welcome aboard!',
    detail: 'Get your onboarding kit, squad access, and first campaign brief.',
    icon: 'welcome',
  },
]

const ROLE_ITEMS = [
  {
    text: `Promote ${BRAND} in your college and with friends through workshops and peer sessions.`,
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&q=85',
  },
  {
    text: 'Share our brand campaigns, course launches, and career offers on Instagram, LinkedIn & WhatsApp.',
    img: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=500&q=85',
  },
  {
    text: 'Collect feedback and insights from fellow students to help us improve programs.',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=85',
  },
  {
    text: 'Participate in monthly team calls, strategy sessions, and ambassador training.',
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=85',
  },
  {
    text: 'Achieve monthly goals — new signups, event attendance, and social reach targets.',
    img: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=500&q=85',
  },
  {
    text: 'Mentor new ambassadors, lead your campus squad, and compete for top-performer awards.',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=85',
  },
]

const ROLE_BANNER = [
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=700&q=85',
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700&q=85',
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=700&q=85',
]

const REWARDS = [
  {
    title: 'Exclusive Perks',
    text: 'VIP access to workshops, branded merchandise, and invite-only networking events.',
    img: IMAGES.perks,
  },
  {
    title: 'Certificate of Excellence',
    text: 'Earn a verified certificate recognized by hiring partners upon program completion.',
    img: IMAGES.certificate,
  },
  {
    title: 'Internship Opportunities',
    text: 'Top-performing ambassadors get priority referrals to our industry partner network.',
    img: IMAGES.internship,
  },
  {
    title: 'Featured On Our Website',
    text: 'Star ambassadors are spotlighted on our site, blog, and social media channels.',
    img: IMAGES.featured,
  },
]

const GALLERY = [
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=85',
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=85',
  'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&q=85',
  'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=85',
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=85',
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=85',
]

const FAQ_ITEMS = [
  {
    q: 'Who can become a student ambassador?',
    a: 'Any enrolled college student who is passionate about technology, marketing, and community building can apply. You should be active on campus, comfortable with social media, and eager to represent our brand among your peers.',
  },
  {
    q: 'Is this a paid program?',
    a: 'The program offers performance-based rewards, exclusive perks, and internship opportunities. Top ambassadors may also receive stipends based on monthly goals and campaign performance.',
  },
  {
    q: 'How much time do I need to dedicate?',
    a: 'Most ambassadors dedicate 4–6 hours per week. This includes social media activity, campus events, team calls, and completing monthly goals. The schedule is flexible around your academic calendar.',
  },
  {
    q: 'What skills should a student ambassador have?',
    a: 'Strong communication, social media savviness, leadership potential, and enthusiasm for our brand are key. No prior marketing experience is required — we provide training and mentorship.',
  },
  {
    q: 'How do I apply?',
    a: 'Click the Apply Now button, fill out the short application form, and our team will review your submission. Shortlisted candidates will be invited for a brief interview before onboarding.',
  },
  {
    q: 'What are the benefits of joining?',
    a: 'You gain real-world marketing experience, build your professional network, earn certificates and rewards, get internship priority, and become a recognized campus leader representing a growing brand.',
  },
]

function WhyIcon({ type }: { type: string }) {
  if (type === 'graduation') return <GraduationCapIcon size={20} />
  if (type === 'lightbulb') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.5V17h8v-2.5A7 7 0 0 0 12 2z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <circle cx="9" cy="7" r="3" /><circle cx="15" cy="7" r="3" />
      <path d="M6 20v-1a6 6 0 0 1 12 0v1" strokeLinecap="round" />
    </svg>
  )
}

function StepIcon({ type }: { type: string }) {
  const paths: Record<string, string> = {
    form: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h5',
    shortlist: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M22 11l-2 2-1-1',
    interview: 'M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z',
    welcome: 'M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4 12 14.01l-3-3',
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[type] ?? paths.form} />
    </svg>
  )
}

function unsplashFallback(e: React.SyntheticEvent<HTMLImageElement>, fallback: string) {
  const el = e.currentTarget
  if (!el.src.includes('unsplash')) {
    el.onerror = null
    el.src = fallback
  }
}

export function StudentAmbassadorPage() {
  useEffect(() => {
    document.title = `Student Ambassador | ${BRAND}`
  }, [])

  return (
    <>
      <Header variant="ambassador" brandName={BRAND} />
      <main className="ambassador-page">
        {/* Hero */}
        <section className="amb-hero">
          <div className="amb-hero__media" aria-hidden>
            <img
              className="amb-hero__img"
              src={IMAGES.hero}
              alt=""
              onError={(e) => unsplashFallback(e, IMAGES.heroFallback)}
            />
            <div className="amb-hero__overlay" />
          </div>
          <div className="container amb-hero__content">
            <Reveal>
              <span className="amb-hero__tag">Campus Leadership Program</span>
              <h1>Be The Face. Lead The Change</h1>
              <p>Join The Squad, Top The Brand, And Rise As A Campus Star</p>
              <div className="amb-hero__actions">
                <motion.button
                  type="button"
                  className="btn btn--yellow amb-hero__cta"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Join Now
                </motion.button>
                <motion.a
                  href="#apply"
                  className="btn btn--outline amb-hero__cta-secondary"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  How It Works
                </motion.a>
              </div>
            </Reveal>
          </div>
          <div className="amb-stats">
            <div className="container amb-stats__grid">
              {STATS.map((s) => (
                <div key={s.label} className="amb-stats__item">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why */}
        <section className="amb-why">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>Why Become Student Ambassador?</h2>
                <p>Real experience, real network, real rewards — all while you&apos;re still in college.</p>
              </div>
            </Reveal>
            <RevealStagger className="amb-why__grid">
              {WHY_CARDS.map((card) => (
                <RevealItem key={card.title}>
                  <article className="amb-why__card">
                    <div className="amb-why__card-img">
                      <img src={card.img} alt="" loading="lazy" />
                      <span className="amb-why__icon"><WhyIcon type={card.icon} /></span>
                    </div>
                    <div className="amb-why__card-body">
                      <h3>{card.title}</h3>
                      <p>{card.text}</p>
                    </div>
                  </article>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>

        {/* Spotlight */}
        <section className="amb-spotlight">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>Meet Our Campus Stars</h2>
                <p>Ambassadors who turned campus hustle into career wins.</p>
              </div>
            </Reveal>
            <div className="amb-spotlight__grid">
              {SPOTLIGHT.map((person, i) => (
                <Reveal key={person.name} delay={i * 0.08}>
                  <motion.article
                    className="amb-spotlight__card"
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="amb-spotlight__img">
                      <img src={person.img} alt={person.name} loading="lazy" />
                    </div>
                    <div className="amb-spotlight__body">
                      <p>&ldquo;{person.quote}&rdquo;</p>
                      <footer>
                        <strong>{person.name}</strong>
                        <span>{person.college}</span>
                      </footer>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* How to Apply */}
        <section className="amb-apply" id="apply">
          <div className="container amb-apply__grid">
            <Reveal>
              <div className="amb-apply__visual">
                <img
                  src={IMAGES.apply}
                  alt="Students in a classroom"
                  loading="lazy"
                  onError={(e) => unsplashFallback(e, IMAGES.heroFallback)}
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} direction="right">
              <div className="amb-apply__copy">
                <h2>How To Apply</h2>
                <p>Four simple steps from application to your first campus campaign.</p>
                <ol className="amb-apply__steps">
                  {APPLY_STEPS.map((step, i) => (
                    <li key={step.label}>
                      <span className="amb-apply__step-badge">
                        <span className="amb-apply__step-num">{i + 1}</span>
                        <StepIcon type={step.icon} />
                      </span>
                      <div>
                        <strong>{step.label}</strong>
                        <p>{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <motion.button
                  type="button"
                  className="btn btn--dark amb-apply__cta"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Apply Now
                </motion.button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Role */}
        <section className="amb-role">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>Your Role As A Company Star</h2>
                <p>
                  As a {BRAND} ambassador, you&apos;re a brand builder, community leader,
                  and career catalyst for your peers.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="amb-role__banner">
                {ROLE_BANNER.map((src, i) => (
                  <div key={src} className={`amb-role__banner-item amb-role__banner-item--${i + 1}`}>
                    <img src={src} alt="" loading="lazy" />
                  </div>
                ))}
              </div>
            </Reveal>
            <div className="amb-role__grid">
              {ROLE_ITEMS.map((item, i) => (
                <Reveal key={item.text} delay={i * 0.06}>
                  <motion.article
                    className="amb-role__card"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="amb-role__card-img">
                      <img src={item.img} alt="" loading="lazy" />
                      <span className="amb-role__check" aria-hidden>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="11" fill="#50c878" />
                          <path d="M7 12l3 3 7-7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                    <p>{item.text}</p>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Rewards */}
        <section className="amb-rewards">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>Exciting Rewards Just For You</h2>
                <p>Work hard, play hard, and get rewarded for your efforts.</p>
              </div>
            </Reveal>
            <div className="amb-rewards__grid">
              {REWARDS.map((reward, i) => (
                <Reveal key={reward.title} delay={i * 0.07}>
                  <motion.article
                    className="amb-rewards__card"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="amb-rewards__card-img">
                      <img
                        src={reward.img}
                        alt=""
                        loading="lazy"
                        onError={(e) => unsplashFallback(e, IMAGES.heroFallback)}
                      />
                    </div>
                    <div className="amb-rewards__card-body">
                      <h3>{reward.title}</h3>
                      <p>{reward.text}</p>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <motion.button
                type="button"
                className="btn btn--yellow amb-rewards__cta"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Join Now — It&apos;s Free
              </motion.button>
            </Reveal>
          </div>
        </section>

        {/* Gallery */}
        <section className="amb-gallery">
          <div className="container">
            <Reveal>
              <div className="section-head section-head--left amb-gallery__head">
                <h2>Campus Life &amp; Events</h2>
                <p>Workshops, meetups, hackathons, and celebrations across 120+ colleges.</p>
              </div>
            </Reveal>
            <div className="amb-gallery__grid">
              {GALLERY.map((src, i) => (
                <Reveal key={src} delay={i * 0.05}>
                  <div className={`amb-gallery__item amb-gallery__item--${i + 1}`}>
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      onError={(e) => unsplashFallback(e, IMAGES.growBrand)}
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="amb-faq">
          <div className="container amb-faq__grid">
            <Reveal>
              <div className="amb-faq__intro">
                <div className="amb-faq__img">
                  <img src={IMAGES.faq} alt="" loading="lazy" />
                </div>
                <h2>Frequently Asked Questions</h2>
                <h3>Any Question? Find Here</h3>
                <p>For more questions contact us at hello@engineeronflight.com</p>
                <motion.button
                  type="button"
                  className="btn btn--outline amb-faq__ask"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Ask Now
                </motion.button>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <CourseFaq items={FAQ_ITEMS} />
            </Reveal>
          </div>
        </section>

        {/* Final CTA */}
        <section className="amb-cta">
          <div className="amb-cta__media" aria-hidden>
            <img src={IMAGES.cta} alt="" loading="lazy" />
            <div className="amb-cta__overlay" />
          </div>
          <div className="container amb-cta__content">
            <Reveal>
              <h2>Ready To Lead Your Campus?</h2>
              <p>Applications are open. Join 500+ ambassadors already making an impact.</p>
              <motion.button
                type="button"
                className="btn btn--yellow amb-cta__btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Apply Now — Join The Squad
              </motion.button>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer brandName={BRAND} />
    </>
  )
}

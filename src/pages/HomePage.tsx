import { motion } from 'framer-motion'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Carousel } from '../components/Carousel'
import { LogoMarquee } from '../components/LogoMarquee'
import { PlacementBadge } from '../components/PlacementBadge'
import { ProgramCard, type ProgramCardData } from '../components/ProgramCard'
import { SkillingProgramCard } from '../components/SkillingProgramCard'
import { COURSES } from '../data/courses'
import { AutoTestimonialSlider } from '../components/AutoTestimonialSlider'
import { JourneyCtaBanner } from '../components/JourneyCtaBanner'
import { SparkleIcon, StarIcon } from '../components/icons'
import { Reveal, RevealStagger, RevealItem } from '../animations/Reveal'

const HERO_PHOTOS = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=85',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=450&q=85',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=85',
]

const SKILLING_PROGRAMS = COURSES.map((c) => ({
  title: c.title,
  duration: c.duration,
  img: c.cardImg,
  imgFallback: c.cardImgFallback,
  linkHref: `/courses/${c.slug}`,
}))

const HIGHLIGHTS: ProgramCardData[] = [
  {
    title: 'Real-world Projects',
    meta: 'Hands-on · Portfolio',
    rating: '4.9',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
    linkHref: '#resources',
  },
  {
    title: 'Career Support',
    meta: 'Placement · Mentorship',
    rating: '4.8',
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80',
    linkHref: '#resources',
  },
  {
    title: 'Certification',
    meta: 'Industry · Recognized',
    rating: '4.9',
    img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80',
    linkHref: '#resources',
  },
  {
    title: 'Live Sessions',
    meta: 'Mentor-led · Interactive',
    rating: '4.8',
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80',
    linkHref: '#resources',
  },
]

const WHY_ITEMS = [
  {
    title: 'Industry-Led Practical Learning Modules',
    text: 'Learn from mentors who work at top tech companies with real-world projects.',
  },
  {
    title: 'Personalized Career Coaching',
    text: 'One-on-one guidance for resumes, interviews, and career roadmaps.',
  },
  {
    title: 'Affordable Course Fees',
    text: 'Flexible payment plans and scholarships to make quality education accessible.',
  },
  {
    title: 'Placement Assistance',
    text: 'Dedicated placement cell connecting you with 200+ hiring partners.',
  },
  {
    title: 'Lifetime Community Access',
    text: 'Join an alumni network for mentorship, referrals, and continuous learning.',
  },
]

const TESTIMONIALS = [
  {
    quote:
      'Engineer on Flight transformed my career. I landed a role at a top MNC within 3 months of completing the program.',
    name: 'Priya Sharma',
    role: 'Software Engineer',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  },
  {
    quote:
      'The mentors are incredibly supportive. The hands-on projects gave me confidence for technical interviews.',
    name: 'Rahul Verma',
    role: 'Data Analyst',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    quote:
      'Best investment I made. Affordable fees, quality content, and genuine placement support throughout.',
    name: 'Ananya Patel',
    role: 'Digital Marketer',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
  },
  {
    quote:
      'The live sessions and career support team helped me switch from non-tech to a product role smoothly.',
    name: 'Karan Mehta',
    role: 'Product Analyst',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  },
]

export function HomePage() {
  return (
    <>
      <Header variant="home" />
      <main>
        <section className="hero">
          <div className="container hero__grid">
            <Reveal direction="left" className="hero__copy">
              <p className="hero__eyebrow">India&apos;s #1 Career Launchpad</p>
              <h1>
                Turning Dreams Into Careers With The Best{' '}
                <span className="hero__highlight">Experts</span>
                <span className="hero__plus"> +</span>
              </h1>
              <p className="hero__desc">
                We bridge the gap between education and employment with
                industry-led training, expert mentorship, and placement support
                — so you can launch the career you deserve.
              </p>
              <div className="hero__stats">
                <div className="hero__stat">
                  <strong>100+</strong>
                  <span>Mentors</span>
                </div>
                <div className="hero__stat">
                  <strong>2k+</strong>
                  <span>Alumni</span>
                </div>
                <div className="hero__stat">
                  <strong>4.8</strong>
                  <span className="hero__stat-stars" aria-label="4.8 out of 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} size={14} />
                    ))}
                  </span>
                  <span>Trust Pilot</span>
                </div>
              </div>
              <div className="hero__cta">
                <motion.button
                  type="button"
                  className="btn btn--dark"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Explore
                </motion.button>
                <motion.button
                  type="button"
                  className="btn btn--outline"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  How it works
                </motion.button>
              </div>
            </Reveal>

            <motion.div
              className="hero__visual"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="hero__dots" aria-hidden="true" />
              <div className="hero__blob" aria-hidden="true" />
              <div className="hero__photos">
                {HERO_PHOTOS.map((src, i) => (
                  <motion.div
                    key={src}
                    className="hero__photo"
                    animate={{ y: [0, i === 1 ? 0 : 8, 0] }}
                    transition={{
                      duration: 3 + i * 0.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <img src={src} alt="" />
                  </motion.div>
                ))}
              </div>
              <PlacementBadge company="microsoft" className="hero__badge hero__badge--1" />
              <PlacementBadge company="amazon" className="hero__badge hero__badge--2" />
            </motion.div>
          </div>
        </section>

        <section className="partners">
          <div className="container">
            <Reveal>
              <h2>Major industry partners and collaboration</h2>
              <p>Trusted by leading companies worldwide</p>
            </Reveal>
            <LogoMarquee />
          </div>
        </section>

        <section className="programs programs--skilling" id="courses">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>Our Skilling Programs</h2>
                <p>
                  Let&apos;s Join Our Best Classes With Our Famous Instructor
                  &amp; Institutes
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Carousel>
                {SKILLING_PROGRAMS.map((p) => (
                  <SkillingProgramCard key={p.title} {...p} />
                ))}
              </Carousel>
            </Reveal>
          </div>
        </section>

        <section className="placement" id="placement">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>Success is Not By Chance, It&apos;s By Placement</h2>
                <p>Our students get hired at top companies across industries</p>
              </div>
              <div className="placement__logos">
                {['Capgemini', 'HSBC', 'Paytm', 'Walmart', 'MakeMyTrip'].map(
                  (name) => (
                    <span key={name}>{name}</span>
                  ),
                )}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="why">
          <div className="container why__grid">
            <Reveal direction="left">
              <div className="why__images">
                <div className="why__img why__img--1">
                  <img
                    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&q=80"
                    alt="Students learning"
                  />
                </div>
                <div className="why__img why__img--2">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80"
                    alt="Team collaboration"
                  />
                </div>
              </div>
            </Reveal>
            <Reveal direction="right">
              <h2 className="why__title">
                Why Choose Engineer on Flight
                <span className="why__title-icon" aria-hidden="true">
                  <SparkleIcon size={20} />
                </span>
              </h2>
              <ul className="why__list">
                {WHY_ITEMS.map((item, i) => (
                  <li key={item.title} className="why__item">
                    <span className="why__icon">{i + 1}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="benefits" id="resources">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>Program Highlights</h2>
                <p>Everything you need to succeed in your dream career</p>
              </div>
            </Reveal>
            <RevealStagger className="benefits__grid">
              {HIGHLIGHTS.map((item) => (
                <RevealItem key={item.title}>
                  <ProgramCard {...item} variant="grid" />
                </RevealItem>
              ))}
            </RevealStagger>
            <Reveal>
              <motion.button
                type="button"
                className="btn btn--dark benefits__cta"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                View All
              </motion.button>
            </Reveal>
          </div>
        </section>

        <Reveal>
          <JourneyCtaBanner />
        </Reveal>

        <section className="testimonials">
          <div className="container">
            <Reveal>
              <div className="section-head">
                <h2>What Our Students Say About Us</h2>
                <p>Real stories from learners who transformed their careers</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <AutoTestimonialSlider items={TESTIMONIALS} intervalMs={2000} />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer brandName="Digimation Flight" />
    </>
  )
}

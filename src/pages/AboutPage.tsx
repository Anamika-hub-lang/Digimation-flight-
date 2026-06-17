import { motion } from 'framer-motion'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { LogoIcon } from '../components/Logo'
import {
  BookIcon,
  GraduationCapIcon,
  HandshakeIcon,
  HeartIcon,
  PlaneIcon,
  ShieldIcon,
} from '../components/icons'
import { ValueImageCard } from '../components/ValueImageCard'
import { Reveal, RevealStagger, RevealItem } from '../animations/Reveal'

const PORTRAITS = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
]

const VALUES = [
  {
    Icon: ShieldIcon,
    title: 'Integrity',
    tag: 'Trust',
    text: 'We operate with transparency and honesty in every interaction with students and partners.',
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
  },
  {
    Icon: HandshakeIcon,
    title: 'Team Work',
    tag: 'Together',
    text: 'Collaboration drives innovation — learners, mentors, and staff grow together.',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
  },
  {
    Icon: HeartIcon,
    title: 'Empathy',
    tag: 'Care',
    text: 'We understand each learner\'s journey and provide support tailored to their goals.',
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4082?w=600&q=80',
  },
]

export function AboutPage() {
  return (
    <>
      <Header variant="about" brandName="Digimation Flight" />
      <main>
        <section className="about-hero">
          <span className="about-hero__deco about-hero__deco--1" aria-hidden="true">
            <BookIcon size={22} />
          </span>
          <span className="about-hero__deco about-hero__deco--2" aria-hidden="true">
            <PlaneIcon size={22} />
          </span>
          <span className="about-hero__deco about-hero__deco--3" aria-hidden="true">
            <GraduationCapIcon size={22} />
          </span>
          <div className="container">
            <Reveal>
              <h1>
                <LogoIcon /> About Digimation Flight
              </h1>
            </Reveal>
            <motion.div
              className="about-hero__portraits"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {PORTRAITS.map((src, i) => (
                <motion.div
                  key={src}
                  className="about-hero__oval"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                >
                  <img src={src} alt="" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="who">
          <div className="container who__grid">
            <Reveal direction="left">
              <div className="who__collage">
                <div className="who__img who__img--tall">
                  <img
                    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80"
                    alt=""
                  />
                </div>
                <div className="who__img">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&q=80"
                    alt=""
                  />
                </div>
                <div className="who__img">
                  <img
                    src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300&q=80"
                    alt=""
                  />
                </div>
              </div>
            </Reveal>
            <Reveal direction="right">
              <h2>Who We Are</h2>
              <p className="who__intro">
                Digimation Flight is an education platform dedicated to turning
                ambitious learners into industry-ready professionals. We combine
                practical training, expert mentorship, and placement support.
              </p>
              <div className="who__block">
                <h3>Our Mission</h3>
                <p>
                  To democratize quality career education and empower every
                  learner with skills, confidence, and opportunities to succeed.
                </p>
              </div>
              <div className="who__block">
                <h3>Our Vision</h3>
                <p>
                  To become the most trusted career launchpad for students
                  across India and beyond.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="ceo" id="team">
          <div className="container ceo__grid">
            <Reveal direction="left">
              <h2>Meet Our CEO</h2>
              <p>
                With over 15 years in ed-tech and workforce development, our CEO
                founded Digimation Flight to bridge the gap between traditional
                education and industry demands. Under their leadership, thousands
                of students have secured roles at leading companies worldwide.
              </p>
              <p>
                Their vision continues to shape our curriculum, mentor network,
                and commitment to affordable, accessible career training for all.
              </p>
              <motion.button
                type="button"
                className="btn btn--dark"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Read More
              </motion.button>
            </Reveal>
            <Reveal direction="right">
              <div className="ceo__visual">
                <motion.div
                  className="ceo__circle-bg"
                  initial={{ scale: 0, x: -40 }}
                  whileInView={{ scale: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="ceo__photo">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
                    alt="CEO portrait"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="values">
          <div className="container">
            <Reveal>
              <h2>Our Core Values</h2>
            </Reveal>
            <Reveal>
              <p className="values__sub">The principles that guide everything we do</p>
            </Reveal>
            <RevealStagger className="values__grid">
              {VALUES.map((v) => (
                <RevealItem key={v.title}>
                  <ValueImageCard {...v} />
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>

        <section className="about-cta">
          <div className="container">
            <Reveal>
              <div className="about-cta__inner">
                <div>
                  <span className="logo">
                    <LogoIcon />
                    Digimation Flight
                  </span>
                  <h2>Ready to Upgrade Your Career? Get Started Today</h2>
                  <motion.button
                    type="button"
                    className="btn btn--yellow"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Get Started Today
                  </motion.button>
                </div>
                <motion.div
                  className="about-cta__illus"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80"
                    alt="Team celebrating success"
                  />
                </motion.div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer brandName="Digimation Flight" />
    </>
  )
}

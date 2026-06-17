import { useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { CourseFaq } from '../components/CourseFaq'
import { LogoMarquee } from '../components/LogoMarquee'
import { ClockIcon, StarIcon, VideoIcon } from '../components/icons'
import { Reveal, RevealStagger, RevealItem } from '../animations/Reveal'
import { getCourseBySlug, PLACEMENT_BRANDS } from '../data/courses'

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#ffcc00" />
      <path
        d="M7 12.5l3 3 7-7"
        stroke="#0a0a0a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CoursePage() {
  const { courseSlug } = useParams<{ courseSlug: string }>()
  const course = getCourseBySlug(courseSlug)

  useEffect(() => {
    if (course) {
      document.title = `${course.title} | Engineer on Flight`
    }
  }, [course])

  if (!course) {
    return <Navigate to="/#courses" replace />
  }

  const formId = `enroll-${course.slug}`

  return (
    <>
      <Header variant="course" />
      <main className="course-page" key={course.slug}>
        <section className="course-hero">
          <div className="course-hero__media" aria-hidden>
            <img
              className="course-hero__bg-img"
              src={course.heroFallback}
              alt=""
            />
            <div className="course-hero__overlay" />
          </div>
          <div className="container course-hero__grid">
            <Reveal className="course-hero__copy">
              <h1>{course.title}</h1>
              <p>{course.description}</p>
              <div className="course-hero__rating">
                {Array.from({ length: course.rating }).map((_, i) => (
                  <StarIcon key={i} size={18} />
                ))}
                <span>{course.ratingLabel}</span>
              </div>
              <ul className="course-hero__meta">
                <li>
                  <ClockIcon size={18} />
                  Duration: {course.duration}
                </li>
                <li>
                  <VideoIcon size={18} />
                  Mode: {course.mode}
                </li>
              </ul>
              <motion.a
                href={`#${formId}`}
                className="btn btn--yellow course-hero__enroll"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                Enroll Now
              </motion.a>
            </Reveal>

            <Reveal delay={0.1} direction="right">
              <motion.div
                id={formId}
                className="course-hero__form-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
              >
                <h2>Start your {course.title} journey</h2>
                <form onSubmit={(e) => e.preventDefault()}>
                  <label htmlFor={`${course.slug}-name`}>Name</label>
                  <input
                    id={`${course.slug}-name`}
                    type="text"
                    placeholder="Your full name"
                  />
                  <label htmlFor={`${course.slug}-email`}>Email</label>
                  <input
                    id={`${course.slug}-email`}
                    type="email"
                    placeholder="you@email.com"
                  />
                  <label htmlFor={`${course.slug}-phone`}>Phone Number</label>
                  <input
                    id={`${course.slug}-phone`}
                    type="tel"
                    placeholder="+91 00000 00000"
                  />
                  <label htmlFor={`${course.slug}-status`}>Current Status</label>
                  <select id={`${course.slug}-status`} defaultValue="">
                    <option value="" disabled>
                      Select status
                    </option>
                    <option value="student">Student</option>
                    <option value="fresher">Fresher</option>
                    <option value="professional">Working Professional</option>
                    <option value="other">Other</option>
                  </select>
                  <motion.button
                    type="submit"
                    className="course-hero__submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Submit
                  </motion.button>
                </form>
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section className="course-intro">
          <div className="container course-intro__inner">
            <Reveal>
              <h2>Introduction to {course.title}</h2>
            </Reveal>
            {course.introParagraphs.map((para, i) => (
              <Reveal key={i} delay={0.05 * (i + 1)}>
                <p>{para}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="course-why">
          <div className="container course-why__grid">
            <Reveal>
              <h2>Why Choose a Career in {course.title}?</h2>
              <ul className="course-why__list">
                {course.whyChoose.map((item) => (
                  <li key={item.title}>
                    <span className="course-why__bullet" aria-hidden />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal direction="right" delay={0.1}>
              <div className="course-why__visual">
                <img src={course.whyImage} alt="" loading="lazy" />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="course-placement">
          <div className="container">
            <Reveal>
              <h2>Our students work at Big MNCs with 100% Placement</h2>
              <div className="course-placement__logos">
                {PLACEMENT_BRANDS.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="course-curriculum">
          <div className="container course-curriculum__grid">
            <Reveal>
              <div className="course-curriculum__card">
                <h2>Course Curriculum</h2>
                <ul>
                  {course.curriculum.map((topic) => (
                    <li key={topic}>
                      <CheckIcon />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
                <motion.a
                  href="#"
                  className="course-curriculum__download"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Download Syllabus
                </motion.a>
              </div>
            </Reveal>
            <Reveal direction="right" delay={0.1}>
              <div className="course-curriculum__visual">
                <img src={course.curriculumImage} alt="" loading="lazy" />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="course-partners">
          <div className="container">
            <Reveal>
              <h2>Meet our Industry Partners and Collaborators</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <LogoMarquee speed={32} />
            </Reveal>
          </div>
        </section>

        <section className="course-cert">
          <div className="container">
            <Reveal>
              <div className="course-cert__banner">
                <div className="course-cert__copy">
                  <h2>Get Industry-Recognized Certification</h2>
                  <p>{course.certDescription}</p>
                  <motion.button
                    type="button"
                    className="btn btn--yellow"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Get Certified
                  </motion.button>
                </div>
                <div className="course-cert__img">
                  <img
                    src="/images/course/certificate.png"
                    alt="Digimation Flight training certificate"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="course-testimonials">
          <div className="container">
            <Reveal>
              <h2 className="course-section-title">
                What Our Students Say About Us
              </h2>
            </Reveal>
            <RevealStagger className="course-testimonials__grid">
              {course.testimonials.map((t) => (
                <RevealItem key={t.name}>
                  <motion.article
                    className="course-testimonial-card"
                    whileHover={{ y: -4 }}
                  >
                    <div className="course-testimonial-card__stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} size={14} />
                      ))}
                    </div>
                    <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                    <footer>
                      <img src={t.img} alt="" />
                      <strong>{t.name}</strong>
                    </footer>
                  </motion.article>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>

        <section className="course-mentors">
          <div className="container">
            <Reveal>
              <h2 className="course-section-title">Meet Your Mentors</h2>
            </Reveal>
            <RevealStagger className="course-mentors__grid">
              {course.mentors.map((m) => (
                <RevealItem key={m.name}>
                  <motion.article
                    className="course-mentor-card"
                    whileHover={{ y: -6 }}
                  >
                    <img src={m.img} alt={m.name} />
                    <h3>{m.name}</h3>
                    <p className="course-mentor-card__title">{m.title}</p>
                    <p className="course-mentor-card__bio">{m.bio}</p>
                  </motion.article>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>

        <section className="course-help">
          <div className="container course-help__grid">
            <Reveal>
              <div className="course-help__cta">
                <h2>Still have some questions?</h2>
                <p>Ask Questions From Here</p>
                <motion.a
                  href="#contact"
                  className="btn btn--yellow"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact Us
                </motion.a>
              </div>
            </Reveal>
            <Reveal delay={0.1} direction="right">
              <CourseFaq items={course.faq} />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

import { motion } from 'framer-motion'
import { Header } from '../components/Header'
import { BlogFooter } from '../components/BlogFooter'
import {
  TRENDING_FEATURED,
  TRENDING_SIDE,
  WEEKLY_POSTS,
  type BlogPost,
} from '../data/blogPosts'
import { Reveal, RevealStagger, RevealItem } from '../animations/Reveal'

const HERO_BG = '/images/blog/hero.jpg'
const HERO_BG_FALLBACK =
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0e?w=1920&q=85'

function ReadMoreLink() {
  return (
    <span className="blog-read-more">
      Read More
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M5 12h14M13 6l6 6-6 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

function FeaturedCard({ post }: { post: BlogPost }) {
  return (
    <motion.article
      className="blog-featured"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
    >
      <a href={`#post-${post.slug}`} className="blog-featured__link">
        <div className="blog-featured__img">
          <img src={post.image} alt="" loading="lazy" />
        </div>
        <div className="blog-featured__body">
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <footer>
            <time dateTime="2023-03-10">{post.date}</time>
            <ReadMoreLink />
          </footer>
        </div>
      </a>
    </motion.article>
  )
}

function CompactCard({ post }: { post: BlogPost }) {
  return (
    <motion.article
      className="blog-compact"
      whileHover={{ x: 4 }}
      transition={{ duration: 0.22 }}
    >
      <a href={`#post-${post.slug}`} className="blog-compact__link">
        <div className="blog-compact__thumb">
          <img src={post.image} alt="" loading="lazy" />
        </div>
        <div className="blog-compact__body">
          <h3>{post.title}</h3>
          <footer>
            <time>{post.date}</time>
            <ReadMoreLink />
          </footer>
        </div>
      </a>
    </motion.article>
  )
}

function WeeklyCard({ post }: { post: BlogPost }) {
  return (
    <motion.article
      className="blog-weekly-card"
      whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.28 }}
    >
      <a href={`#post-${post.slug}`} className="blog-weekly-card__link">
        <div className="blog-weekly-card__img">
          <img src={post.image} alt="" loading="lazy" />
        </div>
        <div className="blog-weekly-card__body">
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <footer>
            <time>{post.date}</time>
            <ReadMoreLink />
          </footer>
        </div>
      </a>
    </motion.article>
  )
}

export function BlogPage() {
  return (
    <div className="blog-page">
      <Header variant="blog" brandName="Digitalize Flight" />

      <section className="blog-hero">
        <div className="blog-hero__media" aria-hidden>
          <img
            className="blog-hero__bg-img"
            src={HERO_BG}
            alt=""
            onError={(e) => {
              const el = e.currentTarget
              if (!el.src.includes('unsplash')) {
                el.onerror = null
                el.src = HERO_BG_FALLBACK
              }
            }}
          />
          <div className="blog-hero__overlay" />
        </div>
        <div className="container blog-hero__grid">
          <Reveal className="blog-hero__copy">
            <span className="blog-hero__label">Our Blog</span>
            <h1>Your Gateway to Smarter Learning</h1>
            <p>
              Discover interactive courses designed to enhance your skills and
              knowledge effortlessly.
            </p>
            <motion.button
              type="button"
              className="btn btn--yellow blog-hero__cta"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
            >
              Get Started
            </motion.button>
          </Reveal>

          <Reveal delay={0.12} direction="right" className="blog-hero__form-wrap">
            <motion.div
              className="blog-hero__glass"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2>
                Enroll in our Programs And for{' '}
                <span className="blog-hero__accent">organizations</span>
              </h2>
              <form onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="blog-email">Email</label>
                <input
                  id="blog-email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                />
                <label htmlFor="blog-phone">#Contact Number</label>
                <input
                  id="blog-phone"
                  type="tel"
                  placeholder="+91 00000 00000"
                  autoComplete="tel"
                />
                <motion.button
                  type="submit"
                  className="blog-hero__submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Started
                </motion.button>
              </form>
            </motion.div>
          </Reveal>
        </div>
      </section>

      <section className="blog-trending">
        <div className="container">
          <Reveal>
            <h2 className="blog-section-title">Trending Topics</h2>
          </Reveal>
          <div className="blog-trending__grid">
            <Reveal delay={0.05}>
              <FeaturedCard post={TRENDING_FEATURED} />
            </Reveal>
            <RevealStagger className="blog-trending__side">
              {TRENDING_SIDE.map((post) => (
                <RevealItem key={post.id}>
                  <CompactCard post={post} />
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </div>
      </section>

      <section className="blog-weekly">
        <div className="container">
          <Reveal>
            <h2 className="blog-section-title blog-section-title--muted">
              Weekly Topics
            </h2>
          </Reveal>
          <RevealStagger className="blog-weekly__grid">
            {WEEKLY_POSTS.map((post) => (
              <RevealItem key={post.id}>
                <WeeklyCard post={post} />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <BlogFooter />
    </div>
  )
}

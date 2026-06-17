import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo } from './Logo'

const homeLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/student-ambassador', label: 'Student Ambassador' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/blog', label: 'Blog' },
  { to: '/#contact', label: 'Contact Us' },
]

const aboutLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/#programs', label: 'What we do for you?' },
  { to: '/blog', label: 'Blog' },
  { to: '/#team', label: 'Team' },
]

const blogLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'Our Story' },
  { to: '/student-ambassador', label: 'Student Ambassador' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/blog', label: 'Blog', end: true },
]

const ambassadorLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'Our Story' },
  { to: '/student-ambassador', label: 'Student Ambassador', end: true },
  { to: '/jobs', label: 'Jobs' },
  { to: '/blog', label: 'Blog' },
]

const jobsLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'Our Story' },
  { to: '/student-ambassador', label: 'Student Ambassador' },
  { to: '/jobs', label: 'Jobs', end: true },
  { to: '/blog', label: 'Blog' },
]

type HeaderProps = {
  variant?: 'home' | 'about' | 'blog' | 'course' | 'ambassador' | 'jobs'
  brandName?: string
}

export function Header({ variant = 'home', brandName }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const links =
    variant === 'jobs'
      ? jobsLinks
      : variant === 'ambassador'
        ? ambassadorLinks
        : variant === 'blog'
          ? blogLinks
          : variant === 'about'
            ? aboutLinks
            : homeLinks
  const name =
    brandName ??
    (variant === 'blog' ? 'Digitalize Flight' : 'Digimation Flight')

  return (
    <header
      className={`header${variant === 'blog' ? ' header--blog' : ''}${variant === 'course' ? ' header--course' : ''}${variant === 'ambassador' ? ' header--ambassador' : ''}${variant === 'jobs' ? ' header--jobs' : ''}`}
    >
      <div className="container header__inner">
        <Link to="/" onClick={() => setOpen(false)}>
          <Logo name={name} />
        </Link>

        <nav className="nav" aria-label="Main">
          {links.map((link) =>
            link.to.startsWith('/#') ? (
              <a key={link.to} href={link.to}>
                {link.label}
              </a>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={'end' in link ? link.end : false}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {link.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="header__actions">
          {variant === 'about' ? (
            <>
              <a href="tel:+911234567890" className="link-btn">
                Call Us
              </a>
              <button type="button" className="btn btn--dark">
                Login
              </button>
            </>
          ) : variant === 'blog' ? (
            <>
              <button type="button" className="link-btn">
                Sign Up
              </button>
              <button type="button" className="btn btn--dark">
                Login
              </button>
            </>
          ) : variant === 'ambassador' || variant === 'jobs' ? (
            <>
              <button type="button" className="link-btn">
                Log In
              </button>
              <button type="button" className="btn btn--dark">
                Join
              </button>
            </>
          ) : (
            <>
              <button type="button" className="link-btn">
                Login
              </button>
              <button type="button" className="btn btn--dark">
                Sign Up
              </button>
            </>
          )}
          <button
            type="button"
            className="menu-btn"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((link) =>
              link.to.startsWith('/#') ? (
                <a key={link.to} href={link.to} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              ) : (
                <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              ),
            )}
            <div className="mobile-menu__actions">
              {variant === 'about' ? (
                <>
                  <a
                    href="tel:+911234567890"
                    className="btn btn--outline"
                    onClick={() => setOpen(false)}
                  >
                    Call Us
                  </a>
                  <button type="button" className="btn btn--dark">
                    Login
                  </button>
                </>
              ) : variant === 'blog' ? (
                <>
                  <button type="button" className="btn btn--outline">
                    Sign Up
                  </button>
                  <button type="button" className="btn btn--dark">
                    Login
                  </button>
                </>
              ) : variant === 'ambassador' || variant === 'jobs' ? (
                <>
                  <button type="button" className="btn btn--outline">
                    Log In
                  </button>
                  <button type="button" className="btn btn--dark">
                    Join
                  </button>
                </>
              ) : (
                <>
                  <button type="button" className="btn btn--outline">
                    Login
                  </button>
                  <button type="button" className="btn btn--dark">
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

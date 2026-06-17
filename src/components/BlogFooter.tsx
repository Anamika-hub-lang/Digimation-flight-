import { Link } from 'react-router-dom'
import { Reveal } from '../animations/Reveal'
import { Logo } from './Logo'

const PROGRAMS = [
  'Cyber Security',
  'Data Science',
  'Digital Marketing',
  'Graphic Designing',
  'Web Development',
  'Cloud Computing',
  'AI & Machine Learning',
  'Business Analytics',
]

export function BlogFooter() {
  return (
    <footer className="blog-footer">
      <div className="container">
        <Reveal>
          <div className="blog-footer__grid">
            <div className="blog-footer__brand">
              <Link to="/">
                <Logo name="Digitalize Flight" />
              </Link>
              <form
                className="blog-footer__newsletter"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  aria-label="Email for newsletter"
                />
                <button type="submit">Send</button>
              </form>
            </div>

            <div>
              <h4>Community Service</h4>
              <ul>
                <li><Link to="/about">About Us</Link></li>
                <li><a href="#ambassador">Student Ambassador</a></li>
                <li><a href="#events">Events</a></li>
                <li><a href="#mentors">Mentors</a></li>
              </ul>
            </div>

            <div>
              <h4>Career Support</h4>
              <ul>
                <li><a href="#placement">Placement</a></li>
                <li><a href="#resume">Resume Building</a></li>
                <li><a href="#interview">Interview Prep</a></li>
                <li><a href="/jobs">Job Portal</a></li>
              </ul>
            </div>

            <div>
              <h4>Pages</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4>Programs</h4>
              <ul className="blog-footer__programs">
                {PROGRAMS.map((name) => (
                  <li key={name}>
                    <a href="#courses">{name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="blog-footer__contact">
              <h4>Contact</h4>
              <p>
                <span className="blog-footer__icon" aria-hidden="true">☎</span>
                +91 98765 43210
              </p>
              <p>
                <span className="blog-footer__icon" aria-hidden="true">✉</span>
                hello@digitalizeflight.com
              </p>
              <div className="blog-footer__socials">
                <a href="#" aria-label="Facebook">f</a>
                <a href="#" aria-label="Twitter">𝕏</a>
                <a href="#" aria-label="LinkedIn">in</a>
                <a href="#" aria-label="Instagram">ig</a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="blog-footer__bar">
          <div className="blog-footer__bar-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Conditions</a>
          </div>
          <span>Digitalize Flight, LLC | All rights reserved</span>
        </div>
      </div>
    </footer>
  )
}

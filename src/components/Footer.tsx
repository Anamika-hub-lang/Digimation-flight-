import { Link } from 'react-router-dom'
import { Reveal } from '../animations/Reveal'
import { Logo } from './Logo'

type FooterProps = {
  brandName?: string
}

export function Footer({ brandName = 'Digimation Flight' }: FooterProps) {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <Reveal>
          <div className="footer__grid">
            <div className="footer__brand">
              <Link to="/">
                <Logo name={brandName} />
              </Link>
              <p>
                Empowering learners with industry-led mentorship, practical
                skills, and placement support to launch successful careers.
              </p>
              <form
                className="newsletter"
                onSubmit={(e) => e.preventDefault()}
              >
                <input type="email" placeholder="Enter your email" aria-label="Email" />
                <button type="submit">Join</button>
              </form>
            </div>

            <div>
              <h4>Community Center</h4>
              <ul>
                <li><Link to="/about">About Us</Link></li>
                <li><a href="#team">Mentors</a></li>
                <li><a href="#courses">Courses</a></li>
                <li><a href="#resources">Events</a></li>
              </ul>
            </div>

            <div>
              <h4>Career Support</h4>
              <ul>
                <li><a href="#placement">Placement</a></li>
                <li><a href="#resources">Resume Building</a></li>
                <li><a href="#resources">Interview Prep</a></li>
                <li><Link to="/jobs">Job Portal</Link></li>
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

            <div className="footer__contact">
              <h4>Resources</h4>
              <ul>
                <li><a href="#resources">Blogs</a></li>
                <li><a href="#resources">Free Courses</a></li>
                <li><a href="#resources">Downloads</a></li>
              </ul>
              <h4 style={{ marginTop: 20 }}>Contact</h4>
              <p>+91 98765 43210</p>
              <p>hello@engineeronflight.com</p>
              <div className="socials">
                <a href="#" aria-label="Facebook">f</a>
                <a href="#" aria-label="Twitter">𝕏</a>
                <a href="#" aria-label="LinkedIn">in</a>
                <a href="#" aria-label="Instagram">ig</a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="footer__bar">
          <span>© 2026 {brandName}. All rights reserved.</span>
          <div className="footer__bar-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

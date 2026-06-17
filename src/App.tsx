import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { BlogPage } from './pages/BlogPage'
import { CoursePage } from './pages/CoursePage'
import { StudentAmbassadorPage } from './pages/StudentAmbassadorPage'
import { JobsPage } from './pages/JobsPage'
import { PageTransition } from './animations/PageTransition'
import './styles/site.css'
import './styles/home.css'
import './styles/skilling-programs.css'
import './styles/journey-cta.css'
import './styles/about.css'
import './styles/responsive.css'
import './styles/blog.css'
import './styles/course.css'
import './styles/student-ambassador.css'
import './styles/jobs.css'

function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <AboutPage />
            </PageTransition>
          }
        />
        <Route
          path="/blog"
          element={
            <PageTransition>
              <BlogPage />
            </PageTransition>
          }
        />
        <Route
          path="/courses/:courseSlug"
          element={
            <PageTransition>
              <CoursePage />
            </PageTransition>
          }
        />
        <Route
          path="/student-ambassador"
          element={
            <PageTransition>
              <StudentAmbassadorPage />
            </PageTransition>
          }
        />
        <Route
          path="/jobs"
          element={
            <PageTransition>
              <JobsPage />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

export default App

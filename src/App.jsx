
import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import Loader from './components/Loader'

import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import JourneyPage from './pages/JourneyPage'
import VenturesPage from './pages/VenturesPage'
import AchievementsPage from './pages/AchievementsPage'
import ServicesPage from './pages/ServicesPage'
import WorkPage from './pages/WorkPage'
import Contact from './sections/Contact'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    let tries = 0

    const timer = setInterval(() => {
      const el = document.getElementById(id)
      tries += 1

      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        clearInterval(timer)
      } else if (tries > 15) {
        clearInterval(timer)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [pathname, hash])

  return null
}

function PageLayout({ children, page }) {
  return (
    <div
      data-page={page}
      className="relative isolate min-h-screen w-full bg-bg text-ink"
    >
      {children}
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && (
        <Loader onComplete={() => setLoading(false)} />
      )}

      {!loading && (
        <>
          <ScrollManager />

          <Navbar />

          <Cursor />

          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/about"
              element={
                <PageLayout page="about">
                  <AboutPage />
                </PageLayout>
              }
            />

            <Route path="/journey" element={<JourneyPage />} />

            <Route
              path="/ventures"
              element={
                <PageLayout page="ventures">
                  <VenturesPage />
                </PageLayout>
              }
            />

            <Route
              path="/achievements"
              element={
                <PageLayout page="achievements">
                  <AchievementsPage />
                </PageLayout>
              }
            />

            <Route path="/services" element={<ServicesPage />} />

            <Route path="/work" element={<WorkPage />} />

            <Route
              path="/contact"
              element={
                <PageLayout page="contact">
                  <Contact />
                </PageLayout>
              }
            />
          </Routes>
        </>
      )}
    </>
  )
}

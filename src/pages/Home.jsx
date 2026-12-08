import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'

// import Loaderr from '../components/Loaderr'
// import PointCloud from '../components/PointCloud'   // coin / dots background (disabled)
import Footer from '../components/Footer'

import Hero from '../sections/Hero'
// import About from '../sections/About'
import Journey from '../sections/Journey'
import Ventures from '../sections/Ventures'
import Achievements from '../sections/Achievements'
import Projects from '../sections/Projects'

export default function Home() {
  const [ready, setReady] = useState(false)

  const done = useCallback(() => {
    setReady(true)
  }, [])

  return (
    <>
      {/* Intro Loader */}
      {/* <AnimatePresence>
        {!ready && <Loaderr onDone={done} />}
      </AnimatePresence> */}

      {/* Dots / coin background (disabled) */}
      {/* <PointCloud ready={ready} /> */}

      <main className="relative z-[2]">
        <Hero ready={ready} />
        {/* <About /> */}
        <Journey />
        <Ventures />
        <Achievements />
        <Projects />
      </main>

      <Footer />
    </>
  )
}
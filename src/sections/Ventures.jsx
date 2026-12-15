
import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import Eyebrow from '../components/Eyebrow'

const imageFiles = import.meta.glob(
  '../assets/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, import: 'default' }
)

const imagesByNumber = {}

Object.entries(imageFiles).forEach(([path, src]) => {
  const filename = path.split('/').pop()
  const match = filename.match(/^proj[\s_-]*(\d+)/i)

  if (match) {
    imagesByNumber[Number(match[1])] = src
  }
})

const ventures = [
  {
    number: '01',
    name: 'EasyHoja',
    category: 'Digital Platform',
    description: 'A digital platform project.',
    url: 'https://www.easyhoja.com',
    initial: 'E',
  },
  {
    number: '02',
    name: 'Skill Seeva',
    category: 'Skills & Learning',
    description: 'A skills and learning-focused project.',
    url: 'https://www.skillseeva.com',
    initial: 'S',
  },
  {
    number: '03',
    name: 'Falaflow',
    category: 'Digital Venture',
    description: 'A digital venture project.',
    url: 'https://www.falahflow.com',
    initial: 'F',
  },
  {
    number: '04',
    name: 'Pakistan Legend Community',
    category: 'Community',
    description: 'A community initiative.',
    url: 'https://www.plcpvt.com',
    initial: 'P',
  },
  {
    number: '05',
    name: 'Vishdrop',
    category: 'Digital Venture',
    description: 'A digital venture project.',
    url: 'https://www.wishesdrop.com',
    initial: 'V',
  },
  {
    number: '06',
    name: 'Borders.pk',
    category: 'Digital Platform',
    description: 'A digital platform project.',
    url: 'https://borders.pk',
    initial: 'B',
  },
]

/* ---------------- PROJECT CARD ---------------- */

function ProjectCard({ venture, index }) {
  const image = imagesByNumber[index + 1]

  return (
    <article
      className="group relative flex h-full w-[calc(100vw-2.5rem)] max-w-[780px] shrink-0 flex-col overflow-hidden rounded-xl border border-gold/25 bg-[rgb(var(--surface))] sm:w-[82vw] sm:rounded-2xl md:w-[68vw] lg:w-[760px]"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[rgb(var(--surface-soft))]">
        {image ? (
          <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-5 md:p-7">
            <img
              src={image}
              alt={`${venture.name} project`}
              loading="lazy"
              className="block h-full w-full object-contain object-center"
            />
          </div>
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="font-serif text-7xl text-gold/40 sm:text-8xl">
              {venture.initial}
            </span>
          </div>
        )}

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgb(var(--bg) / 0.48), transparent 55%)',
          }}
        />

        <span className="absolute left-4 top-4 text-[10px] tracking-[0.3em] text-ink sm:left-6 sm:top-6 sm:text-xs">
          {venture.number}
        </span>

        <span className="absolute bottom-4 left-4 max-w-[85%] text-[9px] uppercase tracking-[0.2em] text-gold sm:bottom-6 sm:left-6 sm:text-[10px] sm:tracking-[0.25em]">
          {venture.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:gap-7 sm:p-6 md:flex-row md:items-end md:p-8">
        <div className="min-w-0 max-w-lg">
          <h3 className="break-words font-serif text-2xl text-ink transition-colors duration-300 group-hover:text-gold sm:text-3xl md:text-4xl">
            {venture.name}
          </h3>

          <p className="mt-3 text-[13px] leading-6 text-mute sm:text-sm sm:leading-7">
            {venture.description}
          </p>
        </div>

        <a
          href={venture.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-gold transition-all duration-300 hover:gap-5 sm:text-xs sm:tracking-[0.2em]"
        >
          Visit website <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
    </article>
  )
}

/* ---------------- HORIZONTAL PROJECTS ---------------- */

function HorizontalProjects() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  const reduceMotion = useReducedMotion()
  const [travel, setTravel] = useState(0)

  useEffect(() => {
    const updateTravel = () => {
      if (!trackRef.current) return

      const trackWidth = trackRef.current.scrollWidth
      const viewportWidth = window.innerWidth

      setTravel(Math.max(0, trackWidth - viewportWidth))
    }

    updateTravel()

    const observer = new ResizeObserver(updateTravel)

    if (trackRef.current) {
      observer.observe(trackRef.current)
    }

    window.addEventListener('resize', updateTravel)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateTravel)
    }
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    mass: 0.25,
  })

  const x = useTransform(
    smoothProgress,
    [0, 1],
    [0, -travel]
  )

  const progressWidth = useTransform(
    smoothProgress,
    [0, 1],
    ['0%', '100%']
  )

  const sectionHeight = `calc(100svh + ${Math.max(travel, 1)}px)`

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: sectionHeight }}
    >
      <div
        className="sticky top-0 flex h-[100svh] min-h-[580px] flex-col justify-center overflow-hidden py-8 sm:min-h-[650px] sm:py-12"
        style={{ backgroundColor: 'rgb(var(--surface))' }}
      >
        {/* CENTERED HEADING */}

        <div className="mx-auto w-full max-w-7xl px-5 text-center sm:px-8 lg:px-14">
          <div className="mb-7 flex flex-col items-center sm:mb-10">
            <div className="flex justify-center">
              <Eyebrow>SELECTED VENTURES</Eyebrow>
            </div>

            <h2 className="mt-4 w-full text-center font-serif text-3xl leading-tight text-ink sm:mt-5 sm:text-4xl md:text-5xl">
              Ideas, becoming{' '}
              <span className="italic text-gold">real.</span>
            </h2>
          </div>
        </div>

        {/* HORIZONTAL PROJECT CARDS */}

        <motion.div
          ref={trackRef}
          style={reduceMotion ? {} : { x }}
          className="flex w-max gap-4 pl-5 pr-5 sm:gap-6 sm:pl-8 sm:pr-8 lg:gap-8 lg:pl-[max(56px,calc((100vw-1280px)/2))] lg:pr-14"
        >
          {ventures.map((venture, index) => (
            <ProjectCard
              key={venture.number}
              venture={venture}
              index={index}
            />
          ))}
        </motion.div>

        {/* PROGRESS BAR */}

        <div className="mx-auto mt-7 w-full max-w-7xl px-5 sm:mt-9 sm:px-8 lg:px-14">
          <div className="h-px w-full overflow-hidden bg-gold/20">
            <motion.div
              style={
                reduceMotion
                  ? { width: '100%' }
                  : { width: progressWidth }
              }
              className="h-full bg-gold"
            />
          </div>

          <div className="mt-3 flex justify-between gap-3 text-[8px] tracking-[0.15em] text-mute sm:text-[10px] sm:tracking-[0.2em]">
            <span>01 — 06</span>
            <span>VENTURE COLLECTION</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- MAIN COMPONENT ---------------- */

export default function Ventures() {
  return (
    <section
      style={{
        backgroundColor: 'rgb(var(--surface))',
        color: 'rgb(var(--ink))',
      }}
    >
      <HorizontalProjects />
    </section>
  )
}

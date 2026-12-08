
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useInView,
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

const ease = [0.22, 1, 0.36, 1]

/* ---------------- PROJECT CARD ---------------- */

function ProjectCard({ venture, index }) {
  const image = imagesByNumber[index + 1]

  return (
    <article className="group relative flex h-full w-[82vw] max-w-[780px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#d8b878]/20 bg-[#171612] md:w-[68vw] lg:w-[760px]">

      {/* PROJECT IMAGE */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#171612]">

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
            <span className="font-serif text-8xl text-[#d8b878]/40">
              {venture.initial}
            </span>
          </div>
        )}

        {/* Subtle overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11100e]/45 via-transparent to-transparent" />

        {/* Project Number */}
        <span className="absolute left-6 top-6 text-xs tracking-[0.3em] text-[#f0dfbd]">
          {venture.number}
        </span>

        {/* Category */}
        <span className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.25em] text-[#e4c991]">
          {venture.category}
        </span>
      </div>

      {/* PROJECT INFORMATION */}
      <div className="flex flex-1 flex-col justify-between gap-7 p-6 md:flex-row md:items-end md:p-8">

        <div className="max-w-lg">
          <h3 className="font-serif text-3xl text-[#f3eee4] transition-colors duration-300 group-hover:text-[#d8b878] md:text-4xl">
            {venture.name}
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#aaa49a]">
            {venture.description}
          </p>
        </div>

        <a
          href={venture.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#d8b878] transition-all duration-300 hover:gap-5"
        >
          Visit website <span aria-hidden="true">↗</span>
        </a>
      </div>

      {/* Bottom Hover Line */}
      <div className="absolute bottom-0 left-0 h-px w-0 bg-[#d8b878] transition-all duration-700 group-hover:w-full" />
    </article>
  )
}

/* ---------------- HORIZONTAL PROJECTS ---------------- */

function HorizontalProjects() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()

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
    ['0%', '-82%']
  )

  const progressWidth = useTransform(
    smoothProgress,
    [0, 1],
    ['0%', '100%']
  )

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: '400vh' }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden bg-[#11100e] py-12">

        {/* SECTION HEADING */}
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-14">
          <div className="mb-10 flex items-end justify-between gap-5">

            <div>
              <Eyebrow>SELECTED VENTURES</Eyebrow>

              <h2 className="mt-5 font-serif text-4xl text-[#f3eee4] sm:text-5xl">
                Ideas, becoming{' '}
                <span className="italic text-[#d8b878]">real.</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-6 text-[#aaa49a]">
                Explore the ventures and initiatives through the journey.
              </p>
            </div>

            <span className="hidden text-xs uppercase tracking-[0.2em] text-[#d8b878]/70 sm:block">
              Scroll to explore ↓
            </span>
          </div>
        </div>

        {/* HORIZONTAL CARDS */}
        <motion.div
          style={reduceMotion ? {} : { x }}
          className="flex w-max gap-5 pl-5 pr-[18vw] sm:gap-8 sm:pl-8 lg:pl-[max(56px,calc((100vw-1280px)/2))]"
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
        <div className="mx-auto mt-9 w-full max-w-7xl px-5 sm:px-8 lg:px-14">

          <div className="h-px w-full overflow-hidden bg-[#d8b878]/15">
            <motion.div
              style={
                reduceMotion
                  ? { width: '100%' }
                  : { width: progressWidth }
              }
              className="h-full bg-[#d8b878]"
            />
          </div>

          <div className="mt-3 flex justify-between text-[10px] tracking-[0.2em] text-[#aaa49a]">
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
  const ref = useRef(null)

  const inView = useInView(ref, {
    once: true,
    amount: 0.15,
  })

  return (
    <section className="bg-[#11100e]">

      <HorizontalProjects />

      {/* BOTTOM CTA */}
      <div
        ref={ref}
        className="relative overflow-hidden px-5 py-24 text-center sm:px-8 lg:py-32"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
        >
          <Eyebrow>MORE TO EXPLORE</Eyebrow>

          <h2 className="mx-auto mt-6 max-w-2xl font-serif text-4xl text-[#f3eee4] sm:text-5xl">
            Every idea has a{' '}
            <span className="italic text-[#d8b878]">journey.</span>
          </h2>

          <Link
            to="/ventures"
            className="mt-9 inline-flex items-center gap-4 border-b border-[#d8b878]/40 pb-3 text-xs uppercase tracking-[0.2em] text-[#d8b878] transition-all duration-300 hover:gap-6 hover:border-[#d8b878]"
          >
            Explore ventures <span aria-hidden="true">↗</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

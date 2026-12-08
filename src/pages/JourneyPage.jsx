
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Eyebrow from '../components/Eyebrow'
import Footer from '../components/Footer'

const ease = [0.22, 1, 0.36, 1]

const chapters = [
  {
    number: '01',
    title: 'Education',
    subtitle: 'Academic foundation',
    description:
      'An academic foundation shaped by accounting, finance, analytical thinking and an interest in understanding how businesses work.',
    location: 'The Islamia University of Bahawalpur',
    tags: ['Accounting & Finance', 'Financial Analysis', 'Business'],
    href: '/about#about-education',
    visual: 'education',
  },
  {
    number: '02',
    title: 'Professional Experience',
    subtitle: 'Learning through practice',
    description:
      'Exposure to professional environments, financial operations, business processes and organizational work.',
    location: 'Professional & organizational exposure',
    tags: ['Finance', 'Operations', 'Documentation'],
    href: '/journey#professional-experience',
    visual: 'experience',
  },
  {
    number: '03',
    title: 'Ventures & Entrepreneurship',
    subtitle: 'Ideas into possibilities',
    description:
      'Exploring business ideas, digital platforms and entrepreneurial opportunities with an interest in building useful solutions.',
    location: 'Entrepreneurial journey',
    tags: ['Entrepreneurship', 'Digital Business', 'Innovation'],
    href: '/ventures',
    visual: 'ventures',
  },
  {
    number: '04',
    title: 'International Exposure',
    subtitle: 'A wider perspective',
    description:
      'Experiences beyond familiar surroundings, connecting with new perspectives through international events and opportunities.',
    location: 'Türkiye · United Arab Emirates · Saudi Arabia',
    tags: ['Türkiye', 'UAE', 'Saudi Arabia'],
    href: '/achievements',
    visual: 'international',
  },
]

/* -------------------- REVEAL -------------------- */

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : delay,
        ease,
      }}
    >
      {children}
    </motion.div>
  )
}

/* -------------------- HERO LEDGER -------------------- */

function LedgerVisual() {
  const rows = [
    ['Assets', '01'],
    ['Financial Analysis', '02'],
    ['Business Planning', '03'],
    ['New Opportunities', '04'],
  ]

  return (
    <div className="relative mx-auto max-w-md">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease }}
        className="border border-[#c8a45a]/20 bg-[#11120f] p-6 sm:p-8"
      >
        <div className="flex items-start justify-between border-b border-white/10 pb-6">
          <div>
            <p className="text-[9px] tracking-[0.25em] text-[#c8a45a]">
              FINANCIAL RECORDS
            </p>
            <h3 className="mt-3 font-serif text-3xl text-[#eee8dc]">
              General Journal
            </h3>
          </div>
          <span className="font-serif text-3xl text-[#c8a45a]">S.</span>
        </div>

        <div className="mt-6 grid grid-cols-[1fr_55px] border-b border-[#c8a45a]/30 pb-3 text-[9px] tracking-[0.2em] text-[#c8a45a]">
          <span>ACCOUNT</span>
          <span className="text-right">ENTRY</span>
        </div>

        {rows.map(([name, number], index) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.15, duration: 0.5 }}
            className="grid grid-cols-[1fr_55px] items-center border-b border-white/[0.06] py-5 text-xs"
          >
            <span className="text-[#d6d0c5]">{name}</span>
            <span className="text-right text-[#c8a45a]">{number}</span>
          </motion.div>
        ))}

        <div className="mt-6 flex justify-between text-[9px] tracking-[0.18em] text-[#8f897d]">
          <span>LEARNING</span>
          <span>BUILDING</span>
          <span>GROWING</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-5 -left-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#c8a45a]/40 bg-[#171711] font-serif text-xl text-[#c8a45a]"
      >
        ₹
      </motion.div>
    </div>
  )
}

/* -------------------- EDUCATION -------------------- */

function EducationVisual() {
  const sides = [
    {
      title: 'DEBIT',
      items: ['Assets', 'Expenses', 'Drawings'],
    },
    {
      title: 'CREDIT',
      items: ['Liabilities', 'Income', 'Equity'],
    },
  ]

  return (
    <div className="flex min-h-[290px] flex-col justify-center p-7 sm:p-10">
      <p className="text-[9px] tracking-[0.25em] text-[#c8a45a]">
        ACCOUNTING PRINCIPLE
      </p>

      <h3 className="mt-4 font-serif text-3xl text-[#eee8dc]">
        The T-Account
      </h3>

      <div className="mt-9 grid grid-cols-2">
        {sides.map((side, index) => (
          <div
            key={side.title}
            className={`border-t border-[#c8a45a]/60 pt-5 ${
              index === 0
                ? 'border-r border-[#c8a45a]/40 pr-5'
                : 'pl-5'
            }`}
          >
            <p className="text-xs tracking-[0.2em] text-[#c8a45a]">
              {side.title}
            </p>

            {side.items.map((item, itemIndex) => (
              <motion.p
                key={item}
                initial={{ opacity: 0, x: index === 0 ? -10 : 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: itemIndex * 0.12 }}
                className="mt-5 text-sm text-[#c7c0b4]"
              >
                {item}
              </motion.p>
            ))}
          </div>
        ))}
      </div>

      <p className="mt-8 text-[10px] tracking-wider text-[#8f897d]">
        UNDERSTANDING THE LANGUAGE OF BUSINESS
      </p>
    </div>
  )
}

/* -------------------- EXPERIENCE -------------------- */

function ExperienceVisual() {
  const areas = [
    'Financial Operations',
    'Documentation',
    'Business Processes',
    'Organizational Learning',
  ]

  return (
    <div className="flex min-h-[290px] flex-col justify-center p-7 sm:p-10">
      <p className="text-[9px] tracking-[0.25em] text-[#c8a45a]">
        PROFESSIONAL DEVELOPMENT
      </p>

      <h3 className="mt-4 font-serif text-3xl text-[#eee8dc]">
        Learning in Practice
      </h3>

      <div className="mt-9 space-y-6">
        {areas.map((area, index) => (
          <div key={area}>
            <div className="flex items-center gap-4">
              <span className="text-[10px] text-[#c8a45a]">
                0{index + 1}
              </span>
              <span className="text-sm text-[#c7c0b4]">{area}</span>
            </div>

            <div className="ml-8 mt-3 h-px bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.12,
                  ease,
                }}
                className="h-px bg-[#c8a45a]/70"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* -------------------- VENTURES -------------------- */

function VenturesVisual() {
  const items = [
    { symbol: '✦', title: 'IDEAS' },
    { symbol: '↗', title: 'STRATEGY' },
    { symbol: '⌘', title: 'TECHNOLOGY' },
    { symbol: '◇', title: 'SOLUTIONS' },
  ]

  return (
    <div className="flex min-h-[290px] flex-col justify-center p-7 sm:p-10">
      <p className="text-[9px] tracking-[0.25em] text-[#c8a45a]">
        ENTREPRENEURIAL THINKING
      </p>

      <h3 className="mt-4 font-serif text-3xl text-[#eee8dc]">
        From Ideas to Action
      </h3>

      <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8">
        {items.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12, duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#c8a45a]/40 font-serif text-lg text-[#c8a45a]">
              {item.symbol}
            </span>
            <span className="text-[10px] tracking-[0.12em] text-[#d6d0c5]">
              {item.title}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 h-px w-full bg-gradient-to-r from-[#c8a45a]/70 to-transparent" />

      <p className="mt-4 text-[10px] text-[#8f897d]">
        THINK · EXPLORE · CREATE
      </p>
    </div>
  )
}

/* -------------------- INTERNATIONAL -------------------- */

function InternationalVisual() {
  const countries = [
    { symbol: '₺', name: 'TÜRKIYE' },
    { symbol: 'د.إ', name: 'UAE' },
    { symbol: '﷼', name: 'SAUDI ARABIA' },
  ]

  return (
    <div className="flex min-h-[310px] flex-col justify-center p-7 sm:p-10">
      <p className="text-[9px] tracking-[0.25em] text-[#c8a45a]">
        INTERNATIONAL EXPOSURE
      </p>

      <h3 className="mt-4 font-serif text-3xl text-[#eee8dc]">
        Beyond Borders
      </h3>

      <div
        className="mt-12 grid grid-cols-3 gap-3"
        style={{ perspective: '800px' }}
      >
        {countries.map((country, index) => (
          <div key={country.name} className="flex flex-col items-center">
            <motion.div
              animate={{ rotateY: [0, 360] }}
              transition={{
                duration: 5 + index * 1.5,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#c8a45a]/70 bg-gradient-to-br from-[#c8a45a]/20 to-[#171711] shadow-[0_0_25px_rgba(200,164,90,0.12)] sm:h-20 sm:w-20"
            >
              <span className="font-serif text-2xl text-[#c8a45a] sm:text-3xl">
                {country.symbol}
              </span>
            </motion.div>

            <span className="mt-5 text-center text-[8px] tracking-[0.12em] text-[#c7c0b4] sm:text-[9px]">
              {country.name}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t border-white/10 pt-5 text-center">
        <p className="text-xs text-[#aaa397]">
          Different places. Wider perspectives.
        </p>
      </div>
    </div>
  )
}

/* -------------------- VISUAL SELECTOR -------------------- */

function ChapterVisual({ type }) {
  const visuals = {
    education: <EducationVisual />,
    experience: <ExperienceVisual />,
    ventures: <VenturesVisual />,
    international: <InternationalVisual />,
  }

  return (
    <div className="relative border-y border-[#c8a45a]/20 bg-[#11120f]">
      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-[#c8a45a]/40 to-transparent" />
      {visuals[type]}
    </div>
  )
}

/* -------------------- CHAPTER -------------------- */

function Chapter({ chapter, index }) {
  const reverse = index % 2 !== 0

  return (
    <section className="grid items-center gap-12 border-b border-white/[0.07] py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
      <Reveal
        delay={0.1}
        className={reverse ? 'lg:order-2' : ''}
      >
        <div className="mb-7 flex items-center gap-4">
          <span className="font-serif text-5xl text-[#c8a45a]">
            {chapter.number}
          </span>

          <span className="h-px w-12 bg-[#c8a45a]/50" />

          <span className="text-[9px] tracking-[0.22em] text-[#8f897d]">
            {chapter.subtitle.toUpperCase()}
          </span>
        </div>

        <h2 className="max-w-xl font-serif text-4xl leading-tight text-[#eee8dc] sm:text-5xl">
          {chapter.title}
        </h2>

        <p className="mt-7 max-w-lg text-sm leading-8 text-[#aaa397]">
          {chapter.description}
        </p>

        <p className="mt-6 text-xs leading-6 text-[#d6d0c5]">
          <span className="mr-2 text-[#c8a45a]">↗</span>
          {chapter.location}
        </p>

        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3">
          {chapter.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] tracking-wider text-[#c8a45a]"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          to={chapter.href}
          className="group mt-9 inline-flex items-center gap-4 text-[10px] tracking-[0.2em] text-[#eee8dc] transition-colors hover:text-[#c8a45a]"
        >
          EXPLORE MORE
          <span className="transition-transform group-hover:translate-x-2">
            →
          </span>
        </Link>
      </Reveal>

      <Reveal
        delay={0.25}
        className={reverse ? 'lg:order-1' : ''}
      >
        <ChapterVisual type={chapter.visual} />

        <p className="mt-4 text-right text-[8px] tracking-[0.2em] text-[#77736a]">
          CHAPTER {chapter.number}
        </p>
      </Reveal>
    </section>
  )
}

/* -------------------- TICKER -------------------- */

function Ticker() {
  const items = [
    'FINANCE',
    'ACCOUNTING',
    'ENTREPRENEURSHIP',
    'INNOVATION',
    'BUSINESS',
  ]

  return (
    <div className="overflow-hidden border-y border-[#c8a45a]/15 py-5">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="flex w-max"
      >
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-10 px-8 text-[9px] tracking-[0.25em] text-[#c8a45a]/80"
          >
            {item}
            <span className="text-[#8f897d]">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/* -------------------- MAIN PAGE -------------------- */

export default function JourneyPage() {
  const reduceMotion = useReducedMotion()

  return (
    <main className="min-h-screen overflow-hidden bg-[#0c0d0b] text-[#eee8dc]">

      {/* HERO */}

      <section className="relative flex min-h-[85vh] items-center px-5 pb-20 pt-32 sm:px-10 lg:px-16">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_center,rgba(200,164,90,0.07),transparent_65%)]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow>THE JOURNEY SO FAR</Eyebrow>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
              className="mt-8 font-serif text-6xl leading-[1.04] sm:text-7xl lg:text-[84px]"
            >
              Built on
              <br />
              <span className="italic text-[#c8a45a]">knowledge.</span>
              <br />
              Driven by
              <br />
              <span className="italic text-[#c8a45a]">possibility.</span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-8 max-w-lg text-sm leading-8 text-[#aaa397]"
            >
              Every chapter brings a new perspective — from academic
              foundations and professional exposure to entrepreneurship and
              experiences beyond borders.
            </motion.p>

            <motion.a
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              href="#journey-chapters"
              className="mt-10 inline-flex items-center gap-4 text-[10px] tracking-[0.2em] text-[#c8a45a] transition-colors hover:text-[#eee8dc]"
            >
              EXPLORE THE JOURNEY <span>↓</span>
            </motion.a>
          </div>

          <LedgerVisual />
        </div>
      </section>

      {/* TICKER */}

      <Ticker />

      {/* INTRODUCTION */}

      <section className="px-5 py-24 text-center sm:px-10">
        <Reveal className="mx-auto max-w-3xl">
          <Eyebrow>FOUR CHAPTERS</Eyebrow>

          <h2 className="mt-7 font-serif text-4xl leading-tight sm:text-6xl">
            Every experience
            <br />
            <span className="italic text-[#c8a45a]">
              adds a new perspective.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#aaa397]">
            A journey shaped by learning, practical exposure, entrepreneurial
            thinking and opportunities to explore the world.
          </p>
        </Reveal>
      </section>

      {/* CHAPTERS */}

      <section id="journey-chapters" className="px-5 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          {chapters.map((chapter, index) => (
            <Chapter
              key={chapter.number}
              chapter={chapter}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* CLOSING */}

      <section className="px-5 py-28 text-center sm:px-10">
        <Reveal className="mx-auto max-w-3xl">
          <Eyebrow>WHAT COMES NEXT</Eyebrow>

          <h2 className="mt-7 font-serif text-5xl leading-tight sm:text-7xl">
            The next chapter
            <br />
            <span className="italic text-[#c8a45a]">is being written.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[#aaa397]">
            Learning, exploring and building — with every experience adding
            something new to the journey.
          </p>

          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-5 border border-[#c8a45a]/50 px-8 py-4 text-[10px] tracking-[0.2em] text-[#c8a45a] transition-all duration-300 hover:bg-[#c8a45a] hover:text-[#0c0d0b]"
          >
            LET'S CONNECT <span>→</span>
          </Link>
        </Reveal>
      </section>

      <Footer />
    </main>
  )
}

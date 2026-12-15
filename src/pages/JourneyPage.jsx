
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
        className="border border-gold/20 bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start justify-between border-b border-line pb-6">
          <div>
            <p className="text-[9px] tracking-[0.25em] text-gold">
              FINANCIAL RECORDS
            </p>
            <h3 className="mt-3 font-serif text-3xl">
              General Journal
            </h3>
          </div>
          <span className="font-serif text-3xl text-gold">S.</span>
        </div>

        <div className="mt-6 grid grid-cols-[1fr_55px] border-b border-gold/30 pb-3 text-[9px] tracking-[0.2em] text-gold">
          <span>ACCOUNT</span>
          <span className="text-right">ENTRY</span>
        </div>

        {rows.map(([name, number], index) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.15, duration: 0.5 }}
            className="grid grid-cols-[1fr_55px] items-center border-b border-line py-5 text-xs"
          >
            <span className="text-ink/80">{name}</span>
            <span className="text-right text-gold">{number}</span>
          </motion.div>
        ))}

        <div className="mt-6 flex justify-between text-[9px] tracking-[0.18em] text-ink/45">
          <span>LEARNING</span>
          <span>BUILDING</span>
          <span>GROWING</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-5 -left-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-surface-soft font-serif text-xl text-gold"
      >
        ₹
      </motion.div>
    </div>
  )
}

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
      <p className="text-[9px] tracking-[0.25em] text-gold">
        ACCOUNTING PRINCIPLE
      </p>

      <h3 className="mt-4 font-serif text-3xl">
        The T-Account
      </h3>

      <div className="mt-9 grid grid-cols-2">
        {sides.map((side, index) => (
          <div
            key={side.title}
            className={`border-t border-gold/60 pt-5 ${
              index === 0
                ? 'border-r border-gold/40 pr-5'
                : 'pl-5'
            }`}
          >
            <p className="text-xs tracking-[0.2em] text-gold">
              {side.title}
            </p>

            {side.items.map((item, itemIndex) => (
              <motion.p
                key={item}
                initial={{ opacity: 0, x: index === 0 ? -10 : 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: itemIndex * 0.12 }}
                className="mt-5 text-sm text-ink/75"
              >
                {item}
              </motion.p>
            ))}
          </div>
        ))}
      </div>

      <p className="mt-8 text-[10px] tracking-wider text-ink/45">
        UNDERSTANDING THE LANGUAGE OF BUSINESS
      </p>
    </div>
  )
}

function ExperienceVisual() {
  const areas = [
    'Financial Operations',
    'Documentation',
    'Business Processes',
    'Organizational Learning',
  ]

  return (
    <div className="flex min-h-[290px] flex-col justify-center p-7 sm:p-10">
      <p className="text-[9px] tracking-[0.25em] text-gold">
        PROFESSIONAL DEVELOPMENT
      </p>

      <h3 className="mt-4 font-serif text-3xl">
        Learning in Practice
      </h3>

      <div className="mt-9 space-y-6">
        {areas.map((area, index) => (
          <div key={area}>
            <div className="flex items-center gap-4">
              <span className="text-[10px] text-gold">
                0{index + 1}
              </span>
              <span className="text-sm text-ink/75">{area}</span>
            </div>

            <div className="ml-8 mt-3 h-px bg-line">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.12,
                  ease,
                }}
                className="h-px bg-gold/70"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function VenturesVisual() {
  const items = [
    { symbol: '✦', title: 'IDEAS' },
    { symbol: '↗', title: 'STRATEGY' },
    { symbol: '⌘', title: 'TECHNOLOGY' },
    { symbol: '◇', title: 'SOLUTIONS' },
  ]

  return (
    <div className="flex min-h-[290px] flex-col justify-center p-7 sm:p-10">
      <p className="text-[9px] tracking-[0.25em] text-gold">
        ENTREPRENEURIAL THINKING
      </p>

      <h3 className="mt-4 font-serif text-3xl">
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
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 font-serif text-lg text-gold">
              {item.symbol}
            </span>
            <span className="text-[10px] tracking-[0.12em] text-ink/80">
              {item.title}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 h-px w-full bg-gradient-to-r from-gold/70 to-transparent" />

      <p className="mt-4 text-[10px] text-ink/45">
        THINK · EXPLORE · CREATE
      </p>
    </div>
  )
}

function InternationalVisual() {
  const countries = [
    { symbol: '₺', name: 'TÜRKIYE' },
    { symbol: 'د.إ', name: 'UAE' },
    { symbol: '﷼', name: 'SAUDI ARABIA' },
  ]

  return (
    <div className="flex min-h-[310px] flex-col justify-center p-7 sm:p-10">
      <p className="text-[9px] tracking-[0.25em] text-gold">
        INTERNATIONAL EXPOSURE
      </p>

      <h3 className="mt-4 font-serif text-3xl">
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
              className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold/70 bg-surface-soft shadow-[0_0_25px_rgba(200,164,90,0.12)] sm:h-20 sm:w-20"
            >
              <span className="font-serif text-2xl text-gold sm:text-3xl">
                {country.symbol}
              </span>
            </motion.div>

            <span className="mt-5 text-center text-[8px] tracking-[0.12em] text-ink/75 sm:text-[9px]">
              {country.name}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t border-line pt-5 text-center">
        <p className="text-xs text-ink/65">
          Different places. Wider perspectives.
        </p>
      </div>
    </div>
  )
}

function ChapterVisual({ type }) {
  const visuals = {
    education: <EducationVisual />,
    experience: <ExperienceVisual />,
    ventures: <VenturesVisual />,
    international: <InternationalVisual />,
  }

  return (
    <div className="relative border-y border-gold/20 bg-surface">
      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
      {visuals[type]}
    </div>
  )
}

function Chapter({ chapter, index }) {
  const reverse = index % 2 !== 0

  return (
    <section className="grid items-center gap-12 border-b border-line py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
      <Reveal
        delay={0.1}
        className={reverse ? 'lg:order-2' : ''}
      >
        <div className="mb-7 flex items-center gap-4">
          <span className="font-serif text-5xl text-gold">
            {chapter.number}
          </span>

          <span className="h-px w-12 bg-gold/50" />

          <span className="text-[9px] tracking-[0.22em] text-ink/45">
            {chapter.subtitle.toUpperCase()}
          </span>
        </div>

        <h2 className="max-w-xl font-serif text-4xl leading-tight sm:text-5xl">
          {chapter.title}
        </h2>

        <p className="mt-7 max-w-lg text-sm leading-8 text-ink/65">
          {chapter.description}
        </p>

        <p className="mt-6 text-xs leading-6 text-ink/80">
          <span className="mr-2 text-gold">↗</span>
          {chapter.location}
        </p>

        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3">
          {chapter.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] tracking-wider text-gold"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          to={chapter.href}
          className="group mt-9 inline-flex items-center gap-4 text-[10px] tracking-[0.2em] text-ink transition-colors hover:text-gold"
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

        <p className="mt-4 text-right text-[8px] tracking-[0.2em] text-ink/40">
          CHAPTER {chapter.number}
        </p>
      </Reveal>
    </section>
  )
}

function Ticker() {
  const items = [
    'FINANCE',
    'ACCOUNTING',
    'ENTREPRENEURSHIP',
    'INNOVATION',
    'BUSINESS',
  ]

  return (
    <div className="overflow-hidden border-y border-gold/15 py-5">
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
            className="flex items-center gap-10 px-8 text-[9px] tracking-[0.25em] text-gold/80"
          >
            {item}
            <span className="text-ink/45">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function JourneyPage() {
  const reduceMotion = useReducedMotion()

  return (
    <main className="min-h-screen overflow-hidden bg-bg text-ink">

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
              <span className="italic text-gold">knowledge.</span>
              <br />
              Driven by
              <br />
              <span className="italic text-gold">possibility.</span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-8 max-w-lg text-sm leading-8 text-ink/65"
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
              className="mt-10 inline-flex items-center gap-4 text-[10px] tracking-[0.2em] text-gold transition-colors hover:text-ink"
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
            <span className="italic text-gold">
              adds a new perspective.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-ink/65">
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
            <span className="italic text-gold">is being written.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-ink/65">
            Learning, exploring and building — with every experience adding
            something new to the journey.
          </p>

          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-5 border border-gold/50 px-8 py-4 text-[10px] tracking-[0.2em] text-gold transition-all duration-300 hover:bg-gold hover:text-bg"
          >
            LET'S CONNECT <span>→</span>
          </Link>
        </Reveal>
      </section>

      <Footer />
    </main>
  )
}

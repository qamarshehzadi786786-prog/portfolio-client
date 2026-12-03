import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Eyebrow from '../components/Eyebrow'
import { site } from '../data/site'

const ease = [0.22, 1, 0.36, 1]
const DURATION = 6 // seconds per stage (autoplay)

const stages = [
  {
    number: '01',
    title: 'Education',
    category: 'ACADEMIC FOUNDATION',
    symbol: 'ED',
    icon: '▤',
    subtitle: 'Building the foundation',
    description:
      'An academic foundation in Accounting and Finance, developing an understanding of financial systems, business principles and analytical thinking.',
    detail: `${site.education.degree} · ${site.education.university} · ${site.education.year}`,
    link: '/journey',
  },
  {
    number: '02',
    title: 'Experience',
    category: 'PROFESSIONAL DEVELOPMENT',
    symbol: 'EX',
    icon: '✧',
    subtitle: 'Learning through practice',
    description:
      'Professional exposure across financial services, accounting, social impact, technology and business environments.',
    detail:
      'UBL · National Savings Centre · Zahid Jameel & Co. · Kare Kamal NGO · Vertex IT Soft Pvt. Ltd. · Business Incubation Center IUB',
    link: '/journey',
  },
  {
    number: '03',
    title: 'Ventures',
    category: 'ENTREPRENEURSHIP',
    symbol: 'VN',
    icon: '◇',
    subtitle: 'Turning ideas into possibilities',
    description:
      'Exploring entrepreneurial initiatives, business concepts and opportunities across different fields.',
    detail: 'EasyHoja · Skill Seeva · Falaflow · Pakistan Legend Community · Vishdrop · Borders.pk',
    link: '/ventures',
  },
  {
    number: '04',
    title: 'Beyond Borders',
    category: 'GLOBAL EXPOSURE',
    symbol: 'GL',
    icon: '◎',
    subtitle: 'Expanding perspectives',
    description:
      'International experiences and participation in opportunities that broaden perspectives beyond local boundaries.',
    detail: 'Türkiye · United Arab Emirates · Saudi Arabia',
    link: '/journey',
  },
]

// node centres on the orbit (% of the orbit square)
const pos = [
  { x: 50, y: 4 },
  { x: 96, y: 50 },
  { x: 50, y: 96 },
  { x: 4, y: 50 },
]

function Orbit({ index, setIndex, paused, onNext }) {
  const reduce = useReducedMotion()
  const s = stages[index]
  const still = paused || reduce

  return (
    <div className="mx-auto w-full max-w-[430px] p-10 sm:p-12">
      <div className="relative aspect-square">
        <motion.div
          aria-hidden="true"
          className="absolute inset-[8%] rounded-full bg-gold/[0.1] blur-[60px]"
          animate={reduce ? {} : { scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* orbit path + satellite */}
        <div className="absolute inset-[4%] rounded-full border border-dashed border-gold/35" />
        <motion.div
          aria-hidden="true"
          className="absolute inset-[18%] rounded-full border border-gold/25"
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        >
          <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_16px_5px_rgba(201,164,92,0.55)]" />
        </motion.div>

        {/* line to active node */}
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <motion.line
            key={index}
            x1="50"
            y1="50"
            x2={pos[index].x}
            y2={pos[index].y}
            stroke="#C9A45C"
            strokeWidth="0.4"
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease }}
          />
        </svg>

        {/* centre disc: spinning gold edge + autoplay ring */}
        <div className="absolute left-1/2 top-1/2 z-20 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2">
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <motion.div
              className="absolute -inset-[40%]"
              style={{ background: 'conic-gradient(from 0deg, transparent 0 65%, #C9A45C 90%, transparent)' }}
              animate={reduce ? {} : { rotate: 360 }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            />
          </div>
          <svg viewBox="0 0 100 100" className="absolute -inset-[9%] h-[118%] w-[118%] -rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" className="text-line" strokeWidth="1" />
            {still ? (
              <circle cx="50" cy="50" r="48" fill="none" stroke="#C9A45C" strokeOpacity="0.45" strokeWidth="1.2" />
            ) : (
              <motion.circle
                key={index}
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="#C9A45C"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: DURATION, ease: 'linear' }}
                onAnimationComplete={onNext}
              />
            )}
          </svg>
          <div className="absolute inset-[2px] rounded-full bg-bg" />
          <AnimatePresence mode="wait">
            <motion.div
              key={s.symbol}
              initial={reduce ? false : { opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={reduce ? {} : { opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.4, ease }}
              className="relative h-full w-full"
            >
              <Link
                to={s.link}
                aria-label={`Explore ${s.title}`}
                className="flex h-full w-full flex-col items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span className="font-serif text-5xl font-light leading-none text-gold sm:text-6xl">{s.symbol}</span>
                <span className="mt-2 text-[9px] uppercase tracking-[0.22em] text-mute">{s.title}</span>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* nodes */}
        {stages.map((st, i) => {
          const on = i === index
          return (
            <div
              key={st.number}
              className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%` }}
            >
              <motion.button
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={on}
                aria-label={st.title}
                whileHover={reduce ? {} : { scale: 1.12 }}
                whileTap={reduce ? {} : { scale: 0.94 }}
                className={`relative flex h-12 w-12 items-center justify-center rounded-full border text-xl transition-colors duration-300 sm:h-14 sm:w-14 ${
                  on
                    ? 'border-gold bg-gold text-bg shadow-[0_0_30px_rgba(201,164,92,0.5)]'
                    : 'border-gold/40 bg-bg text-gold hover:border-gold'
                }`}
              >
                {on && !reduce && (
                  <motion.span
                    className="absolute inset-0 rounded-full border border-gold"
                    animate={{ scale: [1, 1.8], opacity: [0.7, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
                <span className="relative">{st.icon}</span>
              </motion.button>
              <span
                className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  i === 0 ? 'bottom-full mb-3' : 'top-full mt-3'
                } ${on ? 'text-gold' : 'text-mute'}`}
              >
                {st.title}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Panel({ index }) {
  const reduce = useReducedMotion()
  const s = stages[index]
  return (
    <div className="relative min-h-[360px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={s.number}
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? {} : { opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-8 select-none font-serif text-[9rem] leading-none text-transparent"
            style={{ WebkitTextStroke: '1px rgba(201,164,92,.18)' }}
          >
            {s.number}
          </span>

          <span className="relative inline-flex items-center gap-3 rounded-full border border-gold/40 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {s.category}
          </span>

          <h3 className="relative mt-6 overflow-hidden pb-1 font-serif text-4xl leading-[1.1] tracking-tight md:text-5xl">
            <motion.span
              className="block"
              initial={reduce ? false : { y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
            >
              {s.subtitle}
            </motion.span>
          </h3>

          <p className="relative mt-5 max-w-md text-sm leading-7 text-mute">{s.description}</p>

          <div className="relative mt-6 flex flex-wrap gap-2">
            {s.detail.split(' · ').map((c, i) => (
              <motion.span
                key={c}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.06, duration: 0.5, ease }}
                className="rounded-full border border-line px-3 py-1.5 text-xs text-ink/80 transition-colors duration-300 hover:border-gold/60 hover:text-gold"
              >
                {c}
              </motion.span>
            ))}
          </div>

          <Link
            to={s.link}
            className="group relative mt-8 inline-flex items-center gap-4 overflow-hidden border border-gold/60 px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] text-gold transition-colors duration-500 hover:text-bg focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <span className="relative">Explore {s.title}</span>
            <span className="relative transition-transform duration-300 group-hover:translate-x-2">→</span>
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default function Journey() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  return (
    <section id="journey" data-s className="relative isolate overflow-hidden bg-bg/90 py-20 text-ink md:py-24">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/2 -z-10 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-gold/[0.06] blur-[120px]"
        animate={reduce ? {} : { x: [0, 80, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
          className="text-center"
        >
          <Eyebrow>THE JOURNEY SO FAR</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">
            Every stage. <span className="text-gold">One journey.</span>
          </h2>
        </motion.div>

        <div
          className="mt-10 grid items-center gap-6 lg:grid-cols-2 lg:gap-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Orbit index={index} setIndex={setIndex} paused={paused} onNext={() => setIndex((i) => (i + 1) % stages.length)} />
          <Panel index={index} />
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import Eyebrow from '../components/Eyebrow'
import { site } from '../data/site'

const ease = [0.22, 1, 0.36, 1]

const stages = [
  {
    number: '01',
    title: 'Education',
    category: 'ACADEMIC FOUNDATION',
    symbol: 'ED',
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
    subtitle: 'Turning ideas into possibilities',
    description:
      'Exploring entrepreneurial initiatives, business concepts and opportunities across different fields.',
    detail:
      'EasyHoja · Skill Seeva · Falaflow · Pakistan Legend Community · Vishdrop · Borders.pk',
    link: '/ventures',
  },
  {
    number: '04',
    title: 'Beyond Borders',
    category: 'GLOBAL EXPOSURE',
    symbol: 'GL',
    subtitle: 'Expanding perspectives',
    description:
      'International experiences and participation in opportunities that broaden perspectives beyond local boundaries.',
    detail: 'Türkiye · United Arab Emirates · Saudi Arabia',
    link: '/journey',
  },
]

/* ------------------------------------------------------------------ */

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const fn = () => setDesktop(mq.matches)

    fn()
    mq.addEventListener('change', fn)

    return () => mq.removeEventListener('change', fn)
  }, [])

  return desktop
}

function CountUp({ to, reduce }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!inView || reduce) return

    const c = animate(0, to, {
      duration: 1.6,
      ease,
      onUpdate: (v) => setVal(Math.round(v)),
    })

    return () => c.stop()
  }, [inView, to, reduce])

  return <span ref={ref}>{String(val).padStart(2, '0')}</span>
}

/* ------------------------------------------------------------------ */
/* Accounting visuals                                                   */
/* ------------------------------------------------------------------ */

function LedgerVisual({ reduce }) {
  const rows = [
    ['Financial systems', 86],
    ['Business principles', 72],
    ['Analytical thinking', 94],
  ]

  return (
    <div className="w-full max-w-[280px]">
      <p className="text-center font-serif text-xl text-gold">
        Knowledge A/c
      </p>

      <motion.div
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease }}
        className="mt-3 h-px origin-center bg-gold/60"
      />

      {rows.map(([label, pct], i) => (
        <div key={label} className="border-b border-gold/15 py-4">
          <div className="flex items-baseline justify-between gap-3 text-[9px] uppercase tracking-[0.15em] sm:text-[10px] sm:tracking-[0.2em]">
            <span className="text-ink/75">{label}</span>
            <span className="shrink-0 font-serif text-sm normal-case tracking-normal text-gold">
              Dr
            </span>
          </div>

          <span className="mt-3 block h-[3px] bg-gold/15">
            <motion.span
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: pct / 100 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 1.1,
                delay: 0.3 + i * 0.25,
                ease,
              }}
              className="block h-full origin-left bg-gold"
            />
          </span>
        </div>
      ))}

      <motion.span
        aria-hidden="true"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, delay: 1.3, ease }}
        className="mt-5 block h-[5px] origin-left border-y border-gold/60"
      />
    </div>
  )
}

function BarsVisual({ reduce }) {
  const heights = [34, 52, 44, 70, 62, 88]

  return (
    <div className="w-full max-w-[280px]">
      <p className="font-serif text-5xl font-light leading-none text-gold sm:text-6xl">
        <CountUp to={6} reduce={reduce} />
      </p>

      <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-mute">
        Organisations
      </p>

      <div className="mt-6 flex h-32 items-end gap-2 border-b border-gold/50 sm:h-36 sm:gap-3">
        {heights.map((h, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 1.1,
              delay: 0.3 + i * 0.12,
              ease,
            }}
            className="flex-1 border-t border-gold bg-gradient-to-t from-gold/10 to-gold/60"
          />
        ))}
      </div>

      <div className="mt-2 flex gap-2 sm:gap-3">
        {heights.map((_, i) => (
          <span
            key={i}
            className="flex-1 text-center text-[8px] tracking-[0.15em] text-mute sm:tracking-[0.2em]"
          >
            0{i + 1}
          </span>
        ))}
      </div>
    </div>
  )
}

function GrowthVisual({ reduce }) {
  const pts = [
    [20, 138],
    [75, 112],
    [125, 118],
    [180, 78],
    [235, 52],
    [285, 24],
  ]

  const line = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]} ${p[1]}`)
    .join(' ')

  const area = `${line} L285 150 L20 150 Z`

  return (
    <div className="w-full max-w-[300px]">
      <p className="font-serif text-5xl font-light leading-none text-gold sm:text-6xl">
        <CountUp to={6} reduce={reduce} />
      </p>

      <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-mute">
        Ventures
      </p>

      <svg
        viewBox="0 0 300 160"
        className="mt-4 w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="homeGrowthFill"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="rgb(201 164 92 / 0.35)" />
            <stop offset="100%" stopColor="rgb(201 164 92 / 0)" />
          </linearGradient>
        </defs>

        {[30, 70, 110, 150].map((y) => (
          <line
            key={y}
            x1="10"
            x2="295"
            y1={y}
            y2={y}
            stroke="rgb(201 164 92 / 0.18)"
            strokeDasharray="3 5"
          />
        ))}

        <motion.path
          d={area}
          fill="url(#homeGrowthFill)"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, delay: 1.4 }}
        />

        <motion.path
          d={line}
          fill="none"
          stroke="rgb(var(--gold))"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.8, ease }}
        />

        {pts.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r="3.5"
            fill="rgb(var(--surface))"
            stroke="rgb(var(--gold))"
            strokeWidth="1.5"
            initial={reduce ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.3 + i * 0.3, duration: 0.4 }}
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
            }}
          />
        ))}
      </svg>
    </div>
  )
}

function BordersVisual({ reduce }) {
  const nodes = [
    { l: 'Türkiye', a: 0 },
    { l: 'UAE', a: 120 },
    { l: 'Saudi Arabia', a: 240 },
  ]

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[290px]">
      <div className="absolute inset-[6%] rounded-full border border-dashed border-gold/30" />
      <div className="absolute inset-[30%] rounded-full border border-gold/20" />

      <motion.div
        aria-hidden="true"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-[6%]"
      >
        {nodes.map((n) => (
          <div
            key={n.l}
            className="absolute inset-0"
            style={{ transform: `rotate(${n.a}deg)` }}
          >
            <motion.span
              animate={
                reduce
                  ? { rotate: -n.a }
                  : { rotate: [-n.a, -n.a - 360] }
              }
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap border border-gold/40 bg-bg px-2 py-1 text-[7px] uppercase tracking-[0.16em] text-gold sm:px-2.5 sm:text-[8px] sm:tracking-[0.22em]"
            >
              {n.l}
            </motion.span>
          </div>
        ))}
      </motion.div>

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-serif text-5xl font-light italic text-gold sm:text-6xl">
          <CountUp to={3} reduce={reduce} />
        </span>
      </div>

      <p className="absolute inset-x-0 bottom-[30%] text-center text-[8px] uppercase tracking-[0.3em] text-mute">
        Countries
      </p>
    </div>
  )
}

const visuals = [
  LedgerVisual,
  BarsVisual,
  GrowthVisual,
  BordersVisual,
]

/* ------------------------------------------------------------------ */
/* Stacking card                                                        */
/* ------------------------------------------------------------------ */

function StageCard({ s, i, total, progress, desktop, reduce }) {
  const Visual = visuals[i]
  const stacking = !reduce

  const target = 1 - (total - 1 - i) * 0.05

  const scale = useTransform(
    progress,
    [i / total, 1],
    [1, target],
  )

  const dim = useTransform(
    progress,
    [i / total, (i + 1) / total],
    [0, 0.55],
  )

  const stickyTop = desktop ? i * 26 : 76 + i * 12

  return (
    <div
      className="sticky flex w-full min-w-0 items-start lg:top-0 lg:h-screen lg:items-center"
      style={{
        top: desktop ? `${i * 26}px` : `${stickyTop}px`,
        zIndex: i + 1,
      }}
    >
      <motion.article
        style={{
          scale: stacking ? scale : 1,
          transformOrigin: 'top center',
          backgroundColor: 'rgb(var(--surface))',
          color: 'rgb(var(--ink))',
        }}
        initial={reduce ? false : { opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease }}
        className="relative grid w-full min-w-0 overflow-hidden rounded-xl border border-gold/25 sm:rounded-2xl lg:min-h-[500px] lg:grid-cols-[0.82fr_1.18fr]"
      >
        {/* Visual side */}
        <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden border-b border-gold/15 px-5 py-8 sm:min-h-[320px] sm:px-8 sm:py-12 lg:min-h-0 lg:border-b-0 lg:border-r">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(rgb(var(--gold) / 0.7) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--gold) / 0.7) 1px, transparent 1px)',
              backgroundSize: '38px 38px',
            }}
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -left-2 select-none font-serif text-[8rem] leading-none text-transparent sm:text-[10rem] lg:text-[13rem]"
            style={{
              WebkitTextStroke: '1px rgb(var(--gold) / 0.16)',
            }}
          >
            {s.number}
          </span>

          <div className="relative z-10 flex w-full justify-center">
            <Visual reduce={reduce} />
          </div>
        </div>

        {/* Content side */}
        <div className="relative flex min-w-0 flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/40 px-3 py-2 text-[8px] uppercase tracking-[0.16em] text-gold sm:gap-3 sm:px-4 sm:text-[10px] sm:tracking-[0.25em]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              {s.category}
            </span>

            <span className="shrink-0 font-serif text-base italic text-gold/70 sm:text-lg">
              {s.number}
              <span className="text-mute"> / 0{total}</span>
            </span>
          </div>

          <h3 className="mt-7 break-words font-serif text-3xl leading-[1.08] tracking-tight text-ink sm:mt-8 sm:text-4xl md:text-5xl">
            {s.subtitle}
          </h3>

          <p className="mt-4 max-w-md text-[13px] leading-7 text-mute sm:mt-5 sm:text-sm">
            {s.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
            {s.detail.split(' · ').map((c, k) => (
              <motion.span
                key={c}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.3 + k * 0.06,
                  duration: 0.5,
                  ease,
                }}
                className="max-w-full break-words rounded-full border border-line px-3 py-1.5 text-[11px] text-ink/80 transition-colors duration-300 hover:border-gold/60 hover:text-gold sm:text-xs"
              >
                {c}
              </motion.span>
            ))}
          </div>

          <Link
            to={s.link}
            className="group relative mt-7 inline-flex w-fit max-w-full items-center gap-3 overflow-hidden border border-gold/60 px-4 py-3 text-[9px] uppercase tracking-[0.15em] text-gold transition-colors duration-500 hover:text-bg focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold sm:mt-9 sm:gap-4 sm:px-6 sm:py-3.5 sm:text-[11px] sm:tracking-[0.2em]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-500 ease-out group-hover:translate-x-0" />

            <span className="relative">
              Explore {s.title}
            </span>

            <span className="relative transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>

        {stacking && (
          <motion.span
            aria-hidden="true"
            style={{ opacity: dim }}
            className="pointer-events-none absolute inset-0 bg-bg"
          />
        )}
      </motion.article>
    </div>
  )
}

/* ------------------------------------------------------------------ */

export default function Journey() {
  const reduce = useReducedMotion()
  const desktop = useIsDesktop()

  const stackRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  })

  const rail = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
  })

  return (
    <section
      id="journey"
      data-s
      className="relative isolate overflow-clip bg-bg/90 py-16 text-ink sm:py-20 md:py-24"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/3 -z-10 h-[300px] w-[300px] rounded-full bg-gold/[0.06] blur-[100px] sm:h-[500px] sm:w-[500px] sm:blur-[120px]"
        animate={reduce ? {} : { x: [0, 80, 0] }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12 lg:px-20">
        {/* Heading */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
          className="text-center"
        >
          <Eyebrow>THE JOURNEY SO FAR</Eyebrow>

          <h2 className="mt-5 font-serif text-3xl leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-6xl">
            Every stage. <span className="text-gold">One journey.</span>
          </h2>

          <motion.span
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease }}
            className="mx-auto mt-7 block h-[5px] w-24 origin-center border-y border-gold/60 sm:mt-8"
          />
        </motion.div>

        {/* Stacking cards */}
        <div
          ref={stackRef}
          className="relative mt-10 space-y-6 pb-20 sm:mt-14 sm:space-y-8 sm:pb-24 lg:mt-20 lg:space-y-0 lg:pb-0"
        >
          {/* Progress rail — desktop */}
          <div className="pointer-events-none absolute -left-8 bottom-0 top-0 hidden w-px bg-line lg:block xl:-left-12">
            <motion.span
              style={reduce ? { scaleY: 1 } : { scaleY: rail }}
              className="absolute inset-0 origin-top bg-gold"
            />
          </div>

          {stages.map((s, i) => (
            <StageCard
              key={s.number}
              s={s}
              i={i}
              total={stages.length}
              progress={scrollYProgress}
              desktop={desktop}
              reduce={reduce}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

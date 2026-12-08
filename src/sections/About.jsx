import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Link } from 'react-router-dom'
import Eyebrow from '../components/Eyebrow'

const ease = [0.22, 1, 0.36, 1]

const focusAreas = [
  { n: '01', label: 'Finance' },
  { n: '02', label: 'Entrepreneurship' },
  { n: '03', label: 'Innovation' },
]

/* Headline words: [text, isGold] */
const headline = [
  [['Think', false]],
  [['beyond.', true]],
  [
    ['Build', false],
    ['with', false],
    ['purpose.', false],
  ],
]

/* ------------------------------------------------------------------ */
/* Scroll-filled headline word                                          */
/* ------------------------------------------------------------------ */

function FillWord({ children, gold, progress, range, reduce }) {
  const from = gold ? 'rgba(201,164,92,0.14)' : 'rgba(238,233,223,0.12)'
  const to = gold ? '#c9a45c' : '#eee9df'
  const color = useTransform(progress, range, [from, to])

  return (
    <motion.span
      style={reduce ? { color: to } : { color }}
      className={`mr-[0.22em] inline-block ${gold ? 'italic' : ''}`}
    >
      {children}
    </motion.span>
  )
}

/* ------------------------------------------------------------------ */
/* Count-up                                                             */
/* ------------------------------------------------------------------ */

function CountYear({ to, from = 2000, reduce }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const [val, setVal] = useState(reduce ? to : from)

  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(from, to, {
      duration: 1.8,
      ease,
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => c.stop()
  }, [inView, to, from, reduce])

  return <span ref={ref}>{val}</span>
}

/* ------------------------------------------------------------------ */
/* Timeline entry                                                       */
/* ------------------------------------------------------------------ */

function Entry({ no, label, children, reduce }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease }}
      className="relative pb-20 pl-12 last:pb-0 md:pl-16"
    >
      {/* node */}
      <motion.span
        aria-hidden="true"
        initial={reduce ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15, ease }}
        className="absolute left-0 top-0 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-[#c9a45c] bg-[#11100e]"
      >
        <motion.span
          initial={reduce ? false : { scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.5, ease }}
          className="h-[9px] w-[9px] rounded-full bg-[#c9a45c]"
        />
      </motion.span>

      <div className="flex items-center gap-4">
        <span className="font-serif text-sm italic text-[#c9a45c]/70">{no}</span>
        <span className="h-px w-8 bg-[#c9a45c]/40" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#c9a45c]">
          {label}
        </span>
      </div>

      <div className="mt-7">{children}</div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* SECTION                                                              */
/* ------------------------------------------------------------------ */

export default function About() {
  const reduce = useReducedMotion()

  /* headline fill follows the whole grid */
  const gridRef = useRef(null)
  const { scrollYProgress: gridProgress } = useScroll({
    target: gridRef,
    offset: ['start 0.65', 'end 0.75'],
  })

  /* timeline line follows the right column */
  const tlRef = useRef(null)
  const { scrollYProgress: tlProgress } = useScroll({
    target: tlRef,
    offset: ['start 0.6', 'end 0.7'],
  })
  const lineScale = useSpring(tlProgress, { stiffness: 90, damping: 22 })

  const underline = useTransform(gridProgress, [0.55, 0.9], [0, 1])

  const total = headline.flat().length
  let idx = 0

  return (
    <section
      id="about"
      data-s
      className="relative isolate overflow-clip bg-[#11100e] px-6 py-24 text-[#eee9df] md:px-12 md:py-32 lg:px-20"
    >
      {/* ledger paper: ruled lines + margin rules */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,164,92,.7) 1px, transparent 1px)',
          backgroundSize: '100% 56px',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[6%] top-0 -z-10 hidden w-px bg-[#c9a45c]/[0.08] lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[6%] top-0 -z-10 hidden w-px bg-[#c9a45c]/[0.08] lg:block"
      />

      <div className="mx-auto max-w-7xl">
        {/* header */}
        <div className="relative pb-5">
          <div className="flex items-center justify-between">
            <Eyebrow>01 · ABOUT ME</Eyebrow>
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/35">
              The perspective
            </span>
          </div>
          <motion.span
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease }}
            className="absolute bottom-0 left-0 h-px w-full origin-left bg-white/15"
          />
        </div>

        <div
          ref={gridRef}
          className="grid gap-16 pt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24 lg:pt-24"
        >
          {/* LEFT — sticky headline */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a45c]">
              A different perspective
            </p>

            <h2 className="mt-8 font-serif text-[clamp(3.2rem,6.4vw,6.4rem)] leading-[0.98] tracking-[-0.045em]">
              {headline.map((line, li) => (
                <span key={li} className="block">
                  {line.map(([word, gold]) => {
                    const i = idx++
                    const span = 0.7 / total
                    return (
                      <FillWord
                        key={word}
                        gold={gold}
                        progress={gridProgress}
                        range={[i * span, i * span + span * 1.4]}
                        reduce={reduce}
                      >
                        {word}
                      </FillWord>
                    )
                  })}
                </span>
              ))}
            </h2>

            {/* accounting "total" double line */}
            <div className="mt-10 max-w-sm">
              <motion.div
                style={reduce ? { scaleX: 1 } : { scaleX: underline }}
                className="h-px origin-left bg-[#c9a45c]"
              />
              <motion.div
                style={reduce ? { scaleX: 1 } : { scaleX: underline }}
                className="mt-1 h-px origin-left bg-[#c9a45c]/60"
              />
            </div>

            <Link
              to="/about"
              className="group mt-12 inline-flex w-fit items-center gap-4 text-[10px] uppercase tracking-[0.25em] text-[#c9a45c]"
            >
              <span className="relative pb-2">
                Discover my story
                <span className="absolute bottom-0 left-0 h-px w-full bg-[#c9a45c]/40" />
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#c9a45c] transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>

          {/* RIGHT — timeline of entries */}
          <div ref={tlRef} className="relative">
            {/* track + drawn line */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[11px] top-[11px] w-px bg-white/10"
            />
            <motion.span
              aria-hidden="true"
              style={reduce ? { scaleY: 1 } : { scaleY: lineScale }}
              className="absolute bottom-0 left-[11px] top-[11px] w-px origin-top bg-[#c9a45c]"
            />

            <Entry no="01" label="Who I am" reduce={reduce}>
              <p className="font-serif text-2xl leading-[1.5] text-[#eee9df] md:text-3xl">
                A foundation in finance. A curiosity for business.
                An interest in innovation.
              </p>

              <p className="mt-6 max-w-lg text-sm leading-8 text-white/50">
                M Asif Sahil has an academic background in Accounting
                and Finance, with interests in entrepreneurship,
                business development and technology. His focus is
                on learning, exploring opportunities and creating
                meaningful value.
              </p>
            </Entry>

            <Entry no="02" label="Academic foundation" reduce={reduce}>
              <div className="border border-[#c9a45c]/25 bg-[#c9a45c]/[0.03] p-6 md:p-8">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-serif text-2xl leading-snug text-[#eee9df] md:text-3xl">
                      BS Accounting &amp; Finance
                    </h3>
                    <p className="mt-3 text-xs leading-6 text-white/40">
                      The Islamia University of Bahawalpur
                    </p>
                  </div>

                  <span className="font-serif text-4xl italic text-[#c9a45c] md:text-5xl">
                    <CountYear to={2026} reduce={reduce} />
                  </span>
                </div>

                <motion.span
                  aria-hidden="true"
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.3, ease }}
                  className="mt-7 block h-[5px] origin-left border-y border-[#c9a45c]/50"
                />
              </div>
            </Entry>

            <Entry no="03" label="Focus" reduce={reduce}>
              <ul>
                {focusAreas.map((f, i) => (
                  <motion.li
                    key={f.label}
                    initial={reduce ? false : { opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.12, ease }}
                    className="group relative flex items-baseline gap-5 py-5"
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={reduce ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.12, ease }}
                      className="absolute left-0 top-0 h-px w-full origin-left bg-[#c9a45c]/40"
                    />

                    <span className="font-serif text-sm italic text-[#c9a45c]/70">
                      {f.n}
                    </span>

                    <span className="font-serif text-3xl text-[#eee9df]/90 transition-all duration-500 group-hover:translate-x-3 group-hover:text-[#c9a45c] md:text-4xl">
                      {f.label}
                    </span>
                  </motion.li>
                ))}

                <li className="relative h-[5px] border-y border-[#c9a45c]/50" />
              </ul>
            </Entry>
          </div>
        </div>

        {/* footer line */}
        <div className="relative mt-24 flex items-center justify-between pt-5">
          <motion.span
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease }}
            className="absolute left-0 top-0 h-px w-full origin-left bg-white/15"
          />
          <span className="text-[9px] uppercase tracking-[0.25em] text-white/30">
            Finance · Entrepreneurship · Innovation
          </span>
          <span className="font-serif italic text-[#c9a45c]/70">01</span>
        </div>
      </div>
    </section>
  )
}
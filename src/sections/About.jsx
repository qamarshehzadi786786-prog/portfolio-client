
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

const headline = [
  [['Think', false]],
  [['beyond.', true]],
  [
    ['Build', false],
    ['with', false],
    ['purpose.', false],
  ],
]

function FillWord({ children, gold, progress, range, reduce }) {
  const from = gold
    ? 'rgb(var(--gold) / 0.18)'
    : 'rgb(var(--ink) / 0.16)'

  const to = gold
    ? 'rgb(var(--gold))'
    : 'rgb(var(--ink))'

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

function Entry({ no, label, children, reduce }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease }}
      className="relative pb-16 pl-10 last:pb-0 sm:pb-20 sm:pl-12 md:pl-16"
    >
      <motion.span
        aria-hidden="true"
        initial={reduce ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15, ease }}
        className="absolute left-0 top-0 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-[rgb(var(--gold))] bg-[rgb(var(--surface))]"
      >
        <motion.span
          initial={reduce ? false : { scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.5, ease }}
          className="h-[9px] w-[9px] rounded-full bg-[rgb(var(--gold))]"
        />
      </motion.span>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="font-serif text-sm italic text-[rgb(var(--gold)/0.75)]">
          {no}
        </span>

        <span className="h-px w-8 bg-[rgb(var(--gold)/0.4)]" />

        <span className="text-[10px] uppercase tracking-[0.25em] text-[rgb(var(--gold))] sm:tracking-[0.3em]">
          {label}
        </span>
      </div>

      <div className="mt-6 sm:mt-7">{children}</div>
    </motion.div>
  )
}

export default function About() {
  const reduce = useReducedMotion()

  const gridRef = useRef(null)
  const { scrollYProgress: gridProgress } = useScroll({
    target: gridRef,
    offset: ['start 0.65', 'end 0.75'],
  })

  const tlRef = useRef(null)
  const { scrollYProgress: tlProgress } = useScroll({
    target: tlRef,
    offset: ['start 0.6', 'end 0.7'],
  })

  const lineScale = useSpring(tlProgress, {
    stiffness: 90,
    damping: 22,
  })

  const underline = useTransform(gridProgress, [0.55, 0.9], [0, 1])

  const total = headline.flat().length
  let idx = 0

  return (
    <section
      id="about"
      data-s
      className="relative isolate overflow-clip px-5 py-20 sm:px-6 sm:py-24 md:px-12 md:py-32 lg:px-20"
      style={{
        backgroundColor: 'rgb(var(--surface))',
        color: 'rgb(var(--ink))',
      }}
    >
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(rgb(var(--gold) / 0.7) 1px, transparent 1px)',
          backgroundSize: '100% 56px',
        }}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[6%] top-0 -z-10 hidden w-px bg-[rgb(var(--gold)/0.08)] lg:block"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[6%] top-0 -z-10 hidden w-px bg-[rgb(var(--gold)/0.08)] lg:block"
      />

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="relative pb-5">
          <div className="flex items-center justify-between gap-4">
            <Eyebrow>01 · ABOUT ME</Eyebrow>

            <span className="text-right text-[8px] uppercase tracking-[0.2em] text-[rgb(var(--mute))] sm:text-[9px] sm:tracking-[0.3em]">
              The perspective
            </span>
          </div>

          <motion.span
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease }}
            className="absolute bottom-0 left-0 h-px w-full origin-left bg-[rgb(var(--ink)/0.15)]"
          />
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-14 pt-12 sm:gap-16 sm:pt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24 lg:pt-24"
        >
          {/* LEFT — Sticky headline */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[9px] uppercase tracking-[0.25em] text-[rgb(var(--gold))] sm:text-[10px] sm:tracking-[0.3em]">
              A different perspective
            </p>

            <h2 className="mt-6 break-words font-serif text-[clamp(3rem,10vw,6.4rem)] leading-[0.98] tracking-[-0.045em] sm:mt-8 sm:text-[clamp(3.5rem,8vw,6.4rem)]">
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

            <div className="mt-8 max-w-sm sm:mt-10">
              <motion.div
                style={reduce ? { scaleX: 1 } : { scaleX: underline }}
                className="h-px origin-left bg-[rgb(var(--gold))]"
              />

              <motion.div
                style={reduce ? { scaleX: 1 } : { scaleX: underline }}
                className="mt-1 h-px origin-left bg-[rgb(var(--gold)/0.6)]"
              />
            </div>

            <Link
              to="/about"
              className="group mt-9 inline-flex w-fit items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[rgb(var(--gold))] sm:mt-12 sm:gap-4 sm:text-[10px] sm:tracking-[0.25em]"
            >
              <span className="relative pb-2">
                Discover my story
                <span className="absolute bottom-0 left-0 h-px w-full bg-[rgb(var(--gold)/0.4)]" />
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[rgb(var(--gold))] transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </span>

              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>

          {/* RIGHT — Timeline */}
          <div ref={tlRef} className="relative min-w-0">
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[11px] top-[11px] w-px bg-[rgb(var(--ink)/0.12)]"
            />

            <motion.span
              aria-hidden="true"
              style={reduce ? { scaleY: 1 } : { scaleY: lineScale }}
              className="absolute bottom-0 left-[11px] top-[11px] w-px origin-top bg-[rgb(var(--gold))]"
            />

            <Entry no="01" label="Who I am" reduce={reduce}>
              <p className="font-serif text-xl leading-[1.5] text-[rgb(var(--ink))] sm:text-2xl md:text-3xl">
                A foundation in finance. A curiosity for business.
                An interest in innovation.
              </p>

              <p className="mt-5 max-w-lg text-[13px] leading-7 text-[rgb(var(--mute))] sm:mt-6 sm:text-sm sm:leading-8">
                M Asif Sahil has an academic background in Accounting
                and Finance, with interests in entrepreneurship,
                business development and technology. His focus is
                on learning, exploring opportunities and creating
                meaningful value.
              </p>
            </Entry>

            <Entry no="02" label="Academic foundation" reduce={reduce}>
              <div
                className="border p-5 sm:p-6 md:p-8"
                style={{
                  borderColor: 'rgb(var(--gold) / 0.3)',
                  backgroundColor: 'rgb(var(--gold) / 0.045)',
                }}
              >
                <div className="flex flex-col gap-4 min-[420px]:flex-row min-[420px]:items-start min-[420px]:justify-between min-[420px]:gap-5">
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl leading-snug text-[rgb(var(--ink))] sm:text-2xl md:text-3xl">
                      BS Accounting &amp; Finance
                    </h3>

                    <p className="mt-3 max-w-[240px] text-xs leading-6 text-[rgb(var(--mute))] sm:max-w-none">
                      The Islamia University of Bahawalpur
                    </p>
                  </div>

                  <span className="w-fit shrink-0 font-serif text-4xl italic text-[rgb(var(--gold))] sm:text-5xl">
                    <CountYear to={2026} reduce={reduce} />
                  </span>
                </div>

                <motion.span
                  aria-hidden="true"
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.3, ease }}
                  className="mt-7 block h-[5px] origin-left border-y border-[rgb(var(--gold)/0.5)]"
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
                    className="group relative flex items-baseline gap-4 py-5 sm:gap-5"
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={reduce ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                        delay: 0.2 + i * 0.12,
                        ease,
                      }}
                      className="absolute left-0 top-0 h-px w-full origin-left bg-[rgb(var(--gold)/0.4)]"
                    />

                    <span className="shrink-0 font-serif text-sm italic text-[rgb(var(--gold)/0.75)]">
                      {f.n}
                    </span>

                    <span className="min-w-0 break-words font-serif text-2xl text-[rgb(var(--ink)/0.9)] transition-all duration-500 group-hover:translate-x-3 group-hover:text-[rgb(var(--gold))] sm:text-3xl md:text-4xl">
                      {f.label}
                    </span>
                  </motion.li>
                ))}

                <li className="relative h-[5px] border-y border-[rgb(var(--gold)/0.5)]" />
              </ul>
            </Entry>
          </div>
        </div>

        {/* Footer line */}
        <div className="relative mt-16 flex items-center justify-between gap-4 pt-5 sm:mt-24">
          <motion.span
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease }}
            className="absolute left-0 top-0 h-px w-full origin-left bg-[rgb(var(--ink)/0.15)]"
          />

          <span className="text-[8px] uppercase tracking-[0.15em] text-[rgb(var(--mute))] sm:text-[9px] sm:tracking-[0.25em]">
            Finance · Entrepreneurship · Innovation
          </span>

          <span className="shrink-0 font-serif italic text-[rgb(var(--gold)/0.75)]">
            01
          </span>
        </div>
      </div>
    </section>
  )
}

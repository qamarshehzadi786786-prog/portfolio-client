
import { Link } from 'react-router-dom'
import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'
import Footer from '../components/Footer'
import { site } from '../data/site'

const moments = [
  {
    number: '01',
    label: 'Awards',
    subtitle: 'Recognition & Achievements',
    symbol: '✦',
    style: 'award',
  },
  {
    number: '02',
    label: 'International Competitions',
    subtitle: 'Global Participation',
    symbol: '◎',
    style: 'global',
  },
  {
    number: '03',
    label: 'Conferences',
    subtitle: 'Ideas & Knowledge',
    symbol: '◈',
    style: 'conference',
  },
  {
    number: '04',
    label: 'Startup Events',
    subtitle: 'Entrepreneurship & Innovation',
    symbol: '↗',
    style: 'startup',
  },
]

const pillars = [
  {
    n: '01',
    title: 'Education',
    text: 'A formal foundation in accounting and finance, built through BS studies at The Islamia University of Bahawalpur.',
    to: '/about#about-education',
  },
  {
    n: '02',
    title: 'Professional Experience',
    text: 'Hands-on exposure to real financial and business environments, from banks and audit desks to working teams.',
    to: '/journey',
  },
  {
    n: '03',
    title: 'Entrepreneurship',
    text: 'Building ventures and practical solutions at the intersection of finance, business and technology.',
    to: '/ventures',
  },
  {
    n: '04',
    title: 'International Exposure',
    text: 'Competitions, conferences and programmes beyond borders that widened perspective and ambition.',
    to: '/achievements',
  },
  {
    n: '05',
    title: 'Leadership',
    text: 'Leading and collaborating in teams, events and initiatives with a focus on results and trust.',
    to: '/achievements',
  },
  {
    n: '06',
    title: 'Projects & Research',
    text: 'Curiosity about financial management, innovation and digital transformation, turned into practical projects.',
    to: '/work',
  },
]

const interests = [
  'Financial management',
  'Business development',
  'Innovation & entrepreneurship',
  'Digital transformation',
  'Fintech & business technology',
]

const headline = [
  { w: 'Finance' },
  { w: 'by' },
  { w: 'training.' },
  { w: 'Builder', em: true },
  { w: 'by' },
  { w: 'instinct.' },
]

const ease = [0.22, 1, 0.36, 1]

function ProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-40 h-[2px] origin-left bg-gold"
    />
  )
}

function Float({ className = '', delay = 0, rotate = 10, children }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      animate={
        reduce
          ? undefined
          : { y: [0, -18, 0], rotate: [0, rotate, 0] }
      }
      transition={{
        duration: 7 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}

function Marquee({ items }) {
  const reduce = useReducedMotion()
  const row = [...items, ...items]

  return (
    <div className="overflow-hidden border-y border-line py-6">
      <motion.div
        className="flex w-max"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{
          duration: 35,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {row.map((t, i) => (
          <span
            key={i}
            className="flex items-center whitespace-nowrap px-8 font-serif text-[clamp(1.6rem,3vw,2.6rem)] font-light italic"
          >
            {t}
            <span className="ml-16 text-sm not-italic text-gold">
              ✦
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

function TiltCard({ to, children }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)

  const rotateX = useSpring(
    useTransform(my, [0, 1], [7, -7]),
    { stiffness: 180, damping: 18 }
  )

  const rotateY = useSpring(
    useTransform(mx, [0, 1], [-7, 7]),
    { stiffness: 180, damping: 18 }
  )

  const px = useTransform(mx, (v) => `${v * 100}%`)
  const py = useTransform(my, (v) => `${v * 100}%`)

  const glow = useMotionTemplate`
    radial-gradient(260px circle at ${px} ${py},
    rgba(201,162,39,.18), transparent 70%)
  `

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }

  const leave = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        onMouseMove={reduce ? undefined : move}
        onMouseLeave={reduce ? undefined : leave}
        style={reduce ? undefined : { rotateX, rotateY }}
        className="group relative h-full rounded-2xl"
      >
        <motion.div
          aria-hidden
          style={{ background: glow }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <Link
          to={to}
          className="relative flex h-full flex-col justify-between gap-10 rounded-2xl border border-line p-8 transition-colors duration-300 group-hover:border-gold/60"
        >
          {children}
        </Link>
      </motion.div>
    </div>
  )
}

function MomentCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease,
      }}
      className={`group relative min-h-[340px] overflow-hidden border border-line bg-bg p-7 transition-all duration-500 hover:border-gold/60 md:p-9 ${
        index % 2 === 1 ? 'md:mt-14' : ''
      }`}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-gold/10 transition-transform duration-700 group-hover:scale-125" />

      <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-dashed border-gold/20 transition-transform duration-1000 group-hover:rotate-45" />

      <div className="relative flex h-full min-h-[280px] flex-col justify-between">
        <div className="flex items-start justify-between">
          <span className="text-xs tracking-[0.3em] text-gold">
            {item.number}
          </span>

          <span className="font-serif text-5xl text-gold/70 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
            {item.symbol}
          </span>
        </div>

        <div>
          <p className="mb-4 text-[.6rem] uppercase tracking-[.24em] text-gold/80">
            {item.subtitle}
          </p>

          <h3 className="max-w-[340px] font-serif text-3xl font-light leading-tight md:text-4xl">
            {item.label}
          </h3>

          <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
            <span className="text-[.6rem] uppercase tracking-[.22em] text-ink/50">
              Milestones & Moments
            </span>

            <span className="text-lg text-gold transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gold transition-all duration-700 group-hover:w-full" />
    </motion.div>
  )
}

export default function AboutPage() {
  const e = site.education
  const reduce = useReducedMotion()

  const portraitRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start'],
  })

  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [50, -50]
  )

  return (
    <>
      <ProgressBar />

      <main>
        {/* HERO */}
        <section
          id="about-intro"
          data-s
          className="relative grid min-h-screen items-center gap-14 overflow-hidden px-[clamp(22px,6vw,96px)] pb-24 pt-36 md:grid-cols-[1.15fr_.85fr]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[560px] w-[560px] rounded-full bg-gold/10 blur-3xl"
          />

          <Float className="right-[8%] top-[22%]" delay={0} rotate={20}>
            <div className="h-10 w-10 rotate-45 border border-gold/50" />
          </Float>

          <Float className="bottom-[16%] left-[5%]" delay={1.5} rotate={-15}>
            <div className="h-24 w-24 rounded-full border border-gold/30" />
          </Float>

          <Float className="bottom-[10%] right-[34%]" delay={0.8} rotate={12}>
            <svg
              width="46"
              height="40"
              viewBox="0 0 46 40"
              fill="none"
              stroke="currentColor"
              className="text-gold/60"
            >
              <path d="M23 2 44 38H2L23 2Z" strokeWidth="1" />
            </svg>
          </Float>

          <div>
            <Reveal>
              <Eyebrow>About</Eyebrow>
            </Reveal>

            <h1 className="font-serif text-[clamp(2.8rem,7vw,6.4rem)] font-light leading-[.98] tracking-[-.02em]">
              {headline.map((h, i) => (
                <span
                  key={i}
                  className="mr-[.25em] inline-block overflow-hidden pb-[.12em] align-bottom"
                >
                  <motion.span
                    className={`inline-block ${h.em ? 'italic text-gold' : ''}`}
                    initial={reduce ? false : { y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.15 + i * 0.09,
                      ease,
                    }}
                  >
                    {h.w}
                  </motion.span>
                </span>
              ))}
            </h1>

            <Reveal delay={400}>
              <p className="mt-8 max-w-[600px] font-serif text-[clamp(1.2rem,2.2vw,1.9rem)] font-light leading-[1.4]">
                I am M Asif Sahil, a finance graduate and entrepreneur
                interested in financial management, business development,
                innovation and digital transformation.
              </p>
            </Reveal>

            <Reveal delay={500}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="rounded-full bg-gold px-7 py-3 text-[.7rem] uppercase tracking-[.22em] text-bg transition hover:opacity-90"
                >
                  Contact me
                </Link>
              </div>
            </Reveal>
          </div>

          {/* PORTRAIT */}
          <div
            ref={portraitRef}
            className="relative mx-auto w-full max-w-[400px]"
          >
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-10 rounded-full border border-dashed border-gold/30"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{
                duration: 50,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
            </motion.div>

            <motion.div style={{ y: portraitY }} className="relative">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-b-2xl rounded-t-[999px] border border-gold/60"
              />

              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3, ease }}
                className="relative"
              >
                {/* Sir's portrait can be added here later */}
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            aria-hidden
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[.55rem] uppercase tracking-[.3em] text-ink/50 md:flex"
            animate={reduce ? undefined : { y: [0, 8, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            Scroll
            <span className="h-8 w-px bg-gold/60" />
          </motion.div>
        </section>

        {/* MARQUEE */}
        <Marquee items={interests} />

        {/* STORY */}
        <section
          id="about-story"
          data-s
          className="relative grid gap-14 px-[clamp(22px,6vw,96px)] py-32 md:grid-cols-[1fr_1.3fr]"
        >
          <div className="md:sticky md:top-32 md:self-start">
            <Reveal>
              <Eyebrow>I — The story</Eyebrow>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="font-serif text-[clamp(2.2rem,5vw,4.2rem)] font-light leading-[1] tracking-[-.02em]">
                Every great story starts with a{' '}
                <em className="text-gold">coin.</em>
              </h2>
            </Reveal>
          </div>

          <div className="space-y-8 text-[1.08rem] leading-[1.85] opacity-90">
            <Reveal delay={100}>
              <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[.8] first-letter:text-gold">
                My journey began with numbers. Studying Accounting and
                Finance gave me a disciplined way of looking at the world:
                how value is created, measured and protected.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p>
                Over time that foundation grew into something wider:
                professional experience, entrepreneurship and
                international exposure. Each step reinforced the same
                belief, that good finance and good ideas work best together.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <p>
                Today I am passionate about building practical solutions
                through finance, entrepreneurship and technology, and
                about working with people who want to turn ideas into
                sustainable results.
              </p>
            </Reveal>
          </div>
        </section>

        {/* PILLARS */}
        <section
          id="about-pillars"
          data-s
          className="relative px-[clamp(22px,6vw,96px)] py-28"
        >
          <Reveal>
            <Eyebrow>II — The path</Eyebrow>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="max-w-[800px] font-serif text-[clamp(2.2rem,5vw,4.2rem)] font-light leading-[1] tracking-[-.02em]">
              Six threads that shape <em className="text-gold">my work.</em>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <TiltCard to={p.to}>
                  <div>
                    <small className="text-[.6rem] uppercase tracking-[.26em] text-gold">
                      {p.n}
                    </small>

                    <h3 className="mt-4 font-serif text-2xl font-light">
                      {p.title}
                    </h3>

                    <p className="mt-3 text-[.95rem] leading-[1.7] opacity-80">
                      {p.text}
                    </p>
                  </div>

                  <span className="text-[.65rem] uppercase tracking-[.24em] text-gold transition-transform duration-300 group-hover:translate-x-1">
                    Learn more →
                  </span>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* REDESIGNED MOMENTS */}
        <section
          id="about-moments"
          data-s
          className="relative overflow-hidden px-[clamp(22px,6vw,96px)] py-28"
        >
          <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-gold/[0.04] blur-[100px]" />

          <div className="relative">
            <Reveal>
              <Eyebrow>III — Moments</Eyebrow>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <h2 className="max-w-[800px] font-serif text-[clamp(2.2rem,5vw,4.2rem)] font-light leading-[1] tracking-[-.02em]">
                  A few <em className="text-gold">milestones</em> along the way.
                </h2>

                <p className="max-w-xs text-sm leading-7 opacity-60">
                  Moments of learning, recognition, collaboration and
                  entrepreneurial exploration.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {moments.map((item, index) => (
                <MomentCard
                  key={item.number}
                  item={item}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section
          id="about-education"
          data-s
          className="relative overflow-hidden px-[clamp(22px,6vw,96px)] py-28"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 select-none font-serif text-[clamp(8rem,22vw,20rem)] font-light leading-none text-gold opacity-[.07]"
          >
            {e.year}
          </span>

          <Reveal>
            <Eyebrow>IV — Education</Eyebrow>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative mt-6 grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-3">
              <div>
                <small className="block text-[.6rem] uppercase tracking-[.26em] text-gold">
                  Degree
                </small>
                <span className="mt-2 block font-serif text-2xl font-light">
                  {e.degree}
                </span>
              </div>

              <div>
                <small className="block text-[.6rem] uppercase tracking-[.26em] text-gold">
                  University
                </small>
                <span className="mt-2 block font-serif text-2xl font-light">
                  {e.university}
                </span>
              </div>

              <div>
                <small className="block text-[.6rem] uppercase tracking-[.26em] text-gold">
                  Graduation
                </small>
                <span className="mt-2 block font-serif text-2xl font-light">
                  {e.year}
                </span>
              </div>
            </div>
          </Reveal>
        </section>

        {/* INTERESTS & GOALS */}
        <section
          id="about-goals"
          data-s
          className="relative grid gap-16 px-[clamp(22px,6vw,96px)] py-28 md:grid-cols-2"
        >
          <div>
            <Reveal>
              <Eyebrow>V — Interests</Eyebrow>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.05]">
                What I like to <em className="text-gold">explore.</em>
              </h2>
            </Reveal>

            <Reveal delay={200}>
              <ul className="mt-8 flex flex-wrap gap-3">
                {interests.map((t) => (
                  <motion.li
                    key={t}
                    whileHover={reduce ? undefined : { y: -3 }}
                    className="rounded-full border border-line px-5 py-2 text-[.8rem] transition-colors hover:border-gold hover:text-gold"
                  >
                    {t}
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <Eyebrow>VI — Looking ahead</Eyebrow>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.05]">
                Where I am <em className="text-gold">heading.</em>
              </h2>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-8 text-[1.05rem] leading-[1.8] opacity-90">
                My goal is to keep growing as a finance professional and
                entrepreneur: pursuing further study and research, building
                ventures that solve real problems, and collaborating with
                institutions, employers and partners who share a long-term view.
              </p>
            </Reveal>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section
          id="about-cta"
          data-s
          className="relative overflow-hidden px-[clamp(22px,6vw,96px)] py-36 text-center"
        >
          <Float className="left-[10%] top-[20%]" delay={0.5} rotate={25}>
            <div className="h-8 w-8 rotate-45 border border-gold/50" />
          </Float>

          <Float className="bottom-[18%] right-[12%]" delay={2} rotate={-20}>
            <div className="h-16 w-16 rounded-full border border-gold/30" />
          </Float>

          <Reveal>
            <h2 className="mx-auto max-w-[820px] font-serif text-[clamp(2.2rem,5.5vw,5rem)] font-light leading-[1] tracking-[-.02em]">
              Let's build something{' '}
              <em className="text-gold">worthwhile</em> together.
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-4 rounded-full bg-gold px-8 py-3.5 text-[.7rem] uppercase tracking-[.22em] text-bg transition-all duration-300 hover:gap-6 hover:opacity-90"
            >
              Get in touch
              <span>→</span>
            </Link>
          </Reveal>
        </section>
      </main>

      <Footer />
    </>
  )
}

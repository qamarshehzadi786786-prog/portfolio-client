
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion'

import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'
import Footer from '../components/Footer'
import { site } from '../data/site'

const ease = [0.22, 1, 0.36, 1]

const pillars = [
  {
    number: '01',
    title: 'Education',
    description: 'Building a strong foundation in accounting, finance and business understanding.',
    detail: 'Academic learning has shaped the way I approach financial decisions, analyse information and understand organisations.',
    to: '/about#about-education',
    symbol: 'A',
  },
  {
    number: '02',
    title: 'Professional Experience',
    description: 'Learning through exposure to different professional environments.',
    detail: 'Experiences across financial institutions, business environments, non-profit work and technology have broadened my perspective.',
    to: '/journey',
    symbol: 'P',
  },
  {
    number: '03',
    title: 'Entrepreneurship',
    description: 'Exploring ideas and turning possibilities into practical solutions.',
    detail: 'My interest in entrepreneurship comes from understanding problems, exploring opportunities and developing useful ideas.',
    to: '/ventures',
    symbol: 'E',
  },
  {
    number: '04',
    title: 'International Exposure',
    description: 'Learning beyond borders through events and competitions.',
    detail: 'International experiences have offered new perspectives, connections and opportunities to learn.',
    to: '/achievements',
    symbol: 'G',
  },
  {
    number: '05',
    title: 'Leadership',
    description: 'Growing through teamwork, collaboration and responsibility.',
    detail: 'Participation in different initiatives has helped develop communication, collaboration and problem-solving perspectives.',
    to: '/achievements',
    symbol: 'L',
  },
  {
    number: '06',
    title: 'Projects & Research',
    description: 'Connecting academic knowledge with practical challenges.',
    detail: 'An ongoing interest in financial management, digital transformation and business innovation.',
    to: '/work',
    symbol: 'R',
  },
]

const experience = [
  'United Bank Limited (UBL)',
  'National Savings Centre',
  'Zahid Jameel & Co.',
  'Kare Kamal NGO',
  'Vertex IT Soft Pvt. Ltd.',
  'Business Incubation Center, IUB',
]

const ventures = [
  'EasyHoja',
  'Skill Seeva',
  'Falaflow',
  'Pakistan Legend Community',
  'Wishdrop',
  'Botters.pk',
]

const skills = [
  {
    title: 'Finance & Accounting',
    description: 'Financial accounting, budgeting, planning, reporting and cost analysis.',
    number: '01',
  },
  {
    title: 'Audit & Compliance',
    description: 'Stock auditing, inventory reconciliation, KYC and documentation.',
    number: '02',
  },
  {
    title: 'Digital & Business Tools',
    description: 'Excel, Word, PowerPoint, QuickBooks and business planning.',
    number: '03',
  },
  {
    title: 'Business & Digital Growth',
    description: 'Business development, financial projections, SEO and digital marketing.',
    number: '04',
  },
]

const interests = [
  'Financial Management',
  'Business Development',
  'Entrepreneurship',
  'Digital Transformation',
  'Fintech',
]

const orbitItems = [
  'FINANCE',
  'BUSINESS',
  'INNOVATION',
  'TECHNOLOGY',
  'STRATEGY',
  'ENTREPRENEURSHIP',
]

function ProgressBar() {
  const { scrollYProgress } = useScroll()

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gold"
    />
  )
}

function SectionTitle({ number, eyebrow, title, accent, description }) {
  return (
    <div className="mb-10 sm:mb-12 lg:mb-14">
      <Reveal>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <span className="text-xs tracking-[.2em] text-gold">{number}</span>
          <span className="h-px w-8 sm:w-10 bg-gold/50" />
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <h2 className="mt-5 max-w-4xl font-serif text-[clamp(2.35rem,5.5vw,5rem)] font-light leading-[1.02] tracking-[-.035em] sm:mt-6">
          {title} <em className="text-gold">{accent}</em>
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={180}>
          <p className="mt-5 max-w-xl text-sm leading-7 text-ink/55 sm:mt-6 sm:text-base sm:leading-8">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}

function OrbitVisual({ reduce }) {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[520px]"
      style={{ containerType: 'inline-size' }}
    >
      <div className="absolute inset-[5%] rounded-full border border-gold/[0.12]" />
      <div className="absolute inset-[17%] rounded-full border border-gold/[0.18]" />
      <div className="absolute inset-[29%] rounded-full border border-gold/[0.24]" />

      <motion.div
        className="absolute inset-0"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 65, repeat: Infinity, ease: 'linear' }}
      >
        {orbitItems.map((item, index) => {
          const angle = (360 / orbitItems.length) * index

          return (
            <div
              key={item}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `rotate(${angle}deg) translateY(calc(-50cqw + 40px)) rotate(-${angle}deg)`,
              }}
            >
              <div className="flex h-[66px] w-[66px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-surface px-1.5 text-center shadow-[0_0_30px_rgba(216,184,120,.08)] min-[375px]:h-[76px] min-[375px]:w-[76px] sm:h-[90px] sm:w-[90px]">
                <span className="text-[8px] leading-3 tracking-[.1em] text-gold min-[375px]:text-[9px] min-[375px]:leading-4 md:text-[10px]">
                  {item}
                </span>
              </div>
            </div>
          )
        })}
      </motion.div>

      <motion.div
        className="absolute inset-[17%]"
        animate={reduce ? undefined : { rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_20px_rgba(216,184,120,.8)]" />
        <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold/60" />
      </motion.div>

      <div className="absolute left-1/2 top-1/2 flex h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-gold/50 bg-surface text-center shadow-[0_0_70px_rgba(216,184,120,.09)] min-[375px]:h-[135px] min-[375px]:w-[135px] sm:h-[170px] sm:w-[170px]">
        <span className="font-serif text-3xl italic text-gold min-[375px]:text-4xl md:text-5xl">
          AS
        </span>
        <span className="mt-2 text-[8px] tracking-[.2em] text-ink/60 sm:text-[9px] sm:tracking-[.25em]">
          MY JOURNEY
        </span>
      </div>

      <div className="absolute left-[4%] top-[25%] h-2 w-2 rounded-full bg-gold/60" />
      <div className="absolute bottom-[15%] right-[8%] h-2 w-2 rounded-full bg-gold/60" />
    </div>
  )
}

function PillarExplorer({ reduce }) {
  const [active, setActive] = useState(0)
  const current = pillars[active]

  return (
    <div className="grid gap-8 sm:gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
      <div className="grid grid-cols-2 gap-2.5 min-[375px]:gap-3 sm:grid-cols-3 lg:grid-cols-2">
        {pillars.map((item, index) => (
          <button
            key={item.number}
            onClick={() => setActive(index)}
            className={`group relative min-h-[135px] overflow-hidden border p-3.5 text-left transition-all duration-500 min-[375px]:min-h-[145px] min-[375px]:p-4 sm:min-h-[175px] sm:p-6 md:p-7 ${
              active === index
                ? 'border-gold/60 bg-gold/[0.07]'
                : 'border-line hover:border-gold/40'
            }`}
          >
            <span className={`text-xs tracking-widest ${active === index ? 'text-gold' : 'text-ink/35'}`}>
              {item.number}
            </span>

            <span className="absolute right-3 top-3 font-serif text-3xl italic text-gold/[0.13] transition-all duration-500 group-hover:text-gold/30 sm:right-5 sm:top-4 sm:text-4xl">
              {item.symbol}
            </span>

            <h3 className={`mt-6 font-serif text-base font-light leading-tight min-[375px]:text-lg sm:mt-7 md:text-xl ${active === index ? 'text-gold' : 'text-ink/75'}`}>
              {item.title}
            </h3>

            <span className={`absolute bottom-0 left-0 h-[2px] bg-gold transition-all duration-500 ${active === index ? 'w-full' : 'w-0'}`} />
          </button>
        ))}
      </div>

      <div className="relative flex min-h-[320px] flex-col justify-center border-y border-line py-8 sm:min-h-[360px] sm:py-10 lg:border-y-0 lg:border-l lg:py-0 lg:pl-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.number}
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -15 }}
            transition={{ duration: 0.45, ease }}
          >
            <span className="font-serif text-6xl font-light text-gold/20 sm:text-7xl">
              {current.number}
            </span>

            <h3 className="mt-4 font-serif text-3xl font-light leading-tight sm:mt-5 sm:text-5xl">
              {current.title}
            </h3>

            <p className="mt-4 max-w-md text-sm leading-7 text-ink/55 sm:mt-5 sm:text-base sm:leading-8">
              {current.description}
            </p>

            <p className="mt-4 max-w-md text-sm leading-7 text-ink/75 sm:mt-5">
              {current.detail}
            </p>

            <Link
              to={current.to}
              className="mt-7 inline-flex items-center gap-4 text-xs uppercase tracking-[.2em] text-gold transition-all hover:gap-6 sm:mt-9"
            >
              Explore more <span>↗</span>
            </Link>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex gap-2 sm:mt-10">
          {pillars.map((item, index) => (
            <button
              key={item.number}
              aria-label={`Show ${item.title}`}
              onClick={() => setActive(index)}
              className={`h-[3px] transition-all duration-300 ${active === index ? 'w-10 bg-gold' : 'w-4 bg-line hover:bg-gold/50'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function ExperienceTimeline() {
  return (
    <div className="relative">
      <div className="absolute bottom-4 left-[7px] top-4 w-px bg-line" />

      <div className="space-y-0">
        {experience.map((item, index) => (
          <Reveal key={item} delay={index * 70}>
            <div className="group relative flex min-w-0 items-start gap-3 border-b border-line py-5 pl-8 sm:gap-5 sm:py-6 sm:pl-9">
              <span className="absolute left-0 top-[27px] h-[15px] w-[15px] shrink-0 rounded-full border border-gold/60 bg-bg transition-all duration-300 group-hover:bg-gold group-hover:shadow-[0_0_16px_rgba(216,184,120,.4)] sm:top-[31px]" />

              <span className="shrink-0 pt-1 text-xs text-gold/60">
                0{index + 1}
              </span>

              <h3 className="min-w-0 flex-1 break-words font-serif text-lg font-light leading-snug transition-colors group-hover:text-gold sm:text-xl md:text-2xl">
                {item}
              </h3>

              <span className="hidden shrink-0 pt-1 text-gold opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 sm:block">
                ↗
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function MovingWords({ reduce }) {
  const words = [...interests, ...interests]

  return (
    <div className="overflow-hidden border-y border-line py-5 sm:py-7">
      <motion.div
        className="flex w-max"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
      >
        {words.map((word, index) => (
          <div key={`${word}-${index}`} className="flex items-center gap-6 px-5 sm:gap-10 sm:px-7">
            <span className="whitespace-nowrap font-serif text-xl font-light italic text-ink/70 sm:text-2xl md:text-4xl">
              {word}
            </span>
            <span className="text-sm text-gold">✦</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default function AboutPage() {
  const education = site.education
  const reduce = useReducedMotion()

  return (
    <>
      <ProgressBar />

      <main className="overflow-hidden">
        {/* HERO */}
        <section
          id="about-intro"
          className="relative min-h-screen overflow-hidden px-[clamp(22px,6vw,96px)] pb-16 pt-28 sm:pb-20 sm:pt-32"
        >
          <div className="pointer-events-none absolute -right-40 top-10 h-[600px] w-[600px] rounded-full bg-gold/[0.045] blur-[100px]" />

          <div className="relative mx-auto grid min-h-[75vh] max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-5">
            <div className="relative z-10">
              <Reveal>
                <Eyebrow>THE STORY BEHIND THE NAME</Eyebrow>
              </Reveal>

              <motion.h1
                initial={reduce ? false : { opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease }}
                className="mt-6 font-serif text-[clamp(3.3rem,8vw,7.5rem)] font-light leading-[.91] tracking-[-.05em] sm:mt-8"
              >
                Finance
                <br />
                meets
                <br />
                <em className="text-gold">ambition.</em>
              </motion.h1>

              <Reveal delay={250}>
                <p className="mt-6 max-w-xl text-sm leading-7 text-ink/60 sm:mt-8 sm:text-base sm:leading-8 md:text-lg">
                  I am M Asif Sahil, a finance graduate and entrepreneur
                  interested in financial management, business development,
                  innovation and digital transformation.
                </p>
              </Reveal>

              <Reveal delay={350}>
                <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-9 sm:gap-6">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-4 rounded-full bg-gold px-6 py-3.5 text-[.65rem] uppercase tracking-[.2em] text-bg transition-all duration-300 hover:gap-6 sm:px-7 sm:text-[.68rem]"
                  >
                    Get in touch <span>↗</span>
                  </Link>

                  <span className="text-[10px] leading-5 tracking-[.12em] text-ink/40 sm:text-xs sm:tracking-[.15em]">
                    FINANCE · BUSINESS · INNOVATION
                  </span>
                </div>
              </Reveal>
            </div>

            <div className="relative mx-auto w-full max-w-[480px] lg:max-w-none">
              <Reveal delay={250}>
                <OrbitVisual reduce={reduce} />
              </Reveal>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
            <span className="text-[9px] uppercase tracking-[.3em] text-ink/40">
              Discover
            </span>
            <motion.div
              animate={reduce ? undefined : { scaleY: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-10 w-px origin-top bg-gold/60"
            />
          </div>
        </section>

        {/* MOVING INTERESTS */}
        <MovingWords reduce={reduce} />

        {/* STORY */}
        <section
          id="about-story"
          className="px-[clamp(22px,7vw,110px)] py-20 sm:py-24 lg:py-40"
        >
          <div className="mx-auto grid max-w-7xl gap-9 sm:gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <div>
              <Reveal>
                <Eyebrow>01 — THE STORY</Eyebrow>
              </Reveal>

              <Reveal delay={100}>
                <h2 className="mt-5 font-serif text-[clamp(2.5rem,5.5vw,5rem)] font-light leading-[1.02] sm:mt-6">
                  Beyond the
                  <br />
                  <em className="text-gold">numbers.</em>
                </h2>
              </Reveal>

              <Reveal delay={200}>
                <p className="mt-6 text-xs uppercase tracking-[.22em] text-ink/40 sm:mt-7">
                  A journey of learning and building
                </p>
              </Reveal>
            </div>

            <div className="space-y-6 text-sm leading-[1.9] text-ink/65 sm:space-y-8 sm:text-base md:text-lg">
              <Reveal>
                <p>
                  My journey began with numbers. Studying Accounting and
                  Finance gave me a disciplined way of looking at the world:
                  how value is created, measured and protected.
                </p>
              </Reveal>

              <Reveal delay={100}>
                <p>
                  Over time, that foundation grew into something wider:
                  professional experience, entrepreneurship and international
                  exposure. Each step reinforced the belief that good finance
                  and good ideas work best together.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <p>
                  Today, I am interested in building practical solutions
                  through finance, entrepreneurship and technology, while
                  continuing to learn, collaborate and grow.
                </p>
              </Reveal>

              <Reveal delay={250}>
                <div className="border-l border-gold py-2 pl-5 sm:pl-6">
                  <p className="font-serif text-xl italic text-gold sm:text-2xl md:text-3xl">
                    Think clearly. Build meaningfully.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* INTERACTIVE PILLARS */}
        <section
          id="about-pillars"
          className="bg-surface-soft px-[clamp(22px,7vw,110px)] py-20 sm:py-24 lg:py-40"
        >
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              number="02"
              eyebrow="THE FOUNDATION"
              title="What shapes"
              accent="my direction."
              description="Six dimensions that continue to influence how I think, learn and work."
            />

            <PillarExplorer reduce={reduce} />
          </div>
        </section>

        {/* EDUCATION */}
        <section
          id="about-education"
          className="px-[clamp(22px,7vw,110px)] py-20 sm:py-24 lg:py-40"
        >
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              number="03"
              eyebrow="EDUCATION"
              title="Where the"
              accent="foundation began."
            />

            <Reveal>
              <div className="relative overflow-hidden border-y border-line py-9 sm:py-12 md:py-16">
                <span className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 font-serif text-[clamp(7rem,25vw,21rem)] leading-none text-gold/[0.06]">
                  {education.year}
                </span>

                <div className="relative grid gap-7 sm:gap-10 md:grid-cols-[1fr_auto] md:items-end">
                  <div className="min-w-0">
                    <span className="text-[.65rem] uppercase tracking-[.24em] text-gold">
                      Academic qualification
                    </span>

                    <h3 className="mt-5 max-w-3xl break-words font-serif text-2xl font-light leading-tight sm:mt-6 sm:text-3xl md:text-5xl">
                      {education.degree}
                    </h3>

                    <p className="mt-4 max-w-2xl break-words text-sm leading-7 text-ink/55 sm:mt-5 sm:text-base">
                      {education.university}
                    </p>
                  </div>

                  <div className="relative">
                    <p className="text-[.65rem] uppercase tracking-[.2em] text-ink/40">
                      Graduation
                    </p>
                    <p className="mt-2 font-serif text-5xl font-light text-gold sm:text-6xl md:text-7xl">
                      {education.year}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="about-exposure"
          className="bg-surface-soft px-[clamp(22px,7vw,110px)] py-20 sm:py-24 lg:py-40"
        >
          <div className="mx-auto grid max-w-7xl gap-10 sm:gap-16 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <div>
              <SectionTitle
                number="04"
                eyebrow="PROFESSIONAL EXPOSURE"
                title="Learning through"
                accent="experience."
                description="Exposure across financial, business, non-profit and technology environments."
              />

              <Reveal delay={150}>
                <p className="mt-8 text-[.65rem] uppercase tracking-[.23em] text-gold sm:mt-12">
                  International exposure
                </p>

                <p className="mt-4 font-serif text-xl font-light leading-relaxed sm:mt-5 sm:text-2xl">
                  Türkiye <span className="text-gold">·</span> UAE
                  <span className="text-gold"> · </span> Saudi Arabia
                </p>
              </Reveal>
            </div>

            <div className="min-w-0">
              <Reveal>
                <Eyebrow>ORGANISATIONS & ENVIRONMENTS</Eyebrow>
              </Reveal>
              <div className="mt-4 sm:mt-5">
                <ExperienceTimeline />
              </div>

              <Reveal delay={200}>
                <Link
                  to="/journey"
                  className="mt-7 inline-flex items-center gap-4 text-xs uppercase tracking-[.2em] text-gold transition-all hover:gap-6 sm:mt-9"
                >
                  Explore full journey <span>↗</span>
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        {/* VENTURES */}
        <section
          id="about-ventures"
          className="px-[clamp(22px,7vw,110px)] py-20 sm:py-24 lg:py-40"
        >
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              number="05"
              eyebrow="ENTREPRENEURSHIP"
              title="Curiosity turned"
              accent="into ideas."
              description="A collection of venture names associated with my entrepreneurial interests."
            />

            <div className="grid gap-x-14 sm:grid-cols-2">
              {ventures.map((name, index) => (
                <Reveal key={name} delay={index * 60}>
                  <div className="group flex min-w-0 items-center justify-between gap-3 border-t border-line py-6 sm:py-7">
                    <div className="flex min-w-0 items-center gap-3 sm:gap-5">
                      <span className="shrink-0 text-xs text-gold/60">
                        0{index + 1}
                      </span>
                      <h3 className="break-words font-serif text-lg font-light transition-colors duration-300 group-hover:text-gold sm:text-xl md:text-2xl">
                        {name}
                      </h3>
                    </div>

                    <span className="shrink-0 text-lg text-ink/30 transition-all duration-300 group-hover:translate-x-2 group-hover:text-gold">
                      ↗
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            <p className="mt-5 max-w-xl text-xs leading-6 text-ink/40">
              Venture names are listed for reference. Individual roles,
              ownership and operating status should be confirmed before
              publication.
            </p>

            <Link
              to="/ventures"
              className="mt-7 inline-flex items-center gap-4 text-xs uppercase tracking-[.2em] text-gold hover:gap-6 sm:mt-8"
            >
              Explore ventures <span>↗</span>
            </Link>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="about-capabilities"
          className="bg-surface-soft px-[clamp(22px,7vw,110px)] py-20 sm:py-24 lg:py-40"
        >
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              number="06"
              eyebrow="CAPABILITIES"
              title="Knowledge meets"
              accent="practice."
              description="Areas of knowledge and tools developed through academic learning and practical exposure."
            />

            <div className="grid gap-x-16 md:grid-cols-2">
              {skills.map((skill, index) => (
                <Reveal key={skill.number} delay={index * 80}>
                  <div className="group border-t border-line py-7 sm:py-9">
                    <div className="flex items-center justify-between">
                      <span className="text-xs tracking-widest text-gold">
                        {skill.number}
                      </span>
                      <span className="h-px w-10 bg-gold/40 transition-all duration-500 group-hover:w-20" />
                    </div>

                    <h3 className="mt-5 break-words font-serif text-xl font-light transition-colors group-hover:text-gold sm:mt-6 sm:text-2xl md:text-3xl">
                      {skill.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-7 text-ink/55 sm:mt-4">
                      {skill.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <div className="mt-10 border-l border-gold py-2 pl-5 sm:mt-16 sm:pl-7 md:ml-auto md:max-w-2xl">
                <span className="text-[.65rem] uppercase tracking-[.22em] text-gold">
                  Research in progress
                </span>

                <h3 className="mt-4 break-words font-serif text-xl font-light leading-snug sm:mt-5 sm:text-2xl md:text-3xl">
                  Do Digital Payment Trails Reduce Credit Self-Rationing
                  among Pakistani SMEs?
                </h3>

                <p className="mt-3 text-sm leading-7 text-ink/55 sm:mt-4">
                  An unpublished research draft exploring the relationship
                  between digital payment records and access to credit for
                  small and medium-sized enterprises in Pakistan.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* INTERESTS */}
        <section className="px-[clamp(22px,7vw,110px)] py-20 sm:py-24 lg:py-40">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <SectionTitle
                number="07"
                eyebrow="AREAS OF INTEREST"
                title="Always"
                accent="exploring."
              />

              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                {interests.map((item, index) => (
                  <Reveal key={item} delay={index * 60}>
                    <span className="inline-flex rounded-full border border-line px-4 py-2.5 text-xs text-ink/65 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:text-gold sm:px-5 sm:py-3">
                      {item}
                    </span>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <SectionTitle
                number="08"
                eyebrow="LOOKING AHEAD"
                title="The journey"
                accent="continues."
              />

              <Reveal delay={150}>
                <p className="text-sm leading-7 text-ink/60 sm:text-base sm:leading-8">
                  My goal is to keep growing as a finance professional and
                  entrepreneur: pursuing further study and research, building
                  ventures that solve real problems, and collaborating with
                  institutions, employers and partners who share a long-term
                  view.
                </p>
              </Reveal>

              <Reveal delay={250}>
                <Link
                  to="/achievements"
                  className="mt-7 inline-flex items-center gap-4 text-xs uppercase tracking-[.2em] text-gold transition-all hover:gap-6 sm:mt-8"
                >
                  Explore achievements <span>↗</span>
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          id="about-cta"
          className="relative overflow-hidden border-t border-line px-5 py-24 text-center sm:px-6 sm:py-36 md:py-44"
        >
          <motion.div
            aria-hidden
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/[0.08] sm:h-[460px] sm:w-[460px]"
          />

          <div className="relative mx-auto max-w-4xl">
            <Reveal>
              <Eyebrow>THE NEXT CHAPTER</Eyebrow>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="mt-6 font-serif text-[clamp(2.5rem,7vw,6.5rem)] font-light leading-[1] tracking-[-.04em] sm:mt-8">
                Let's make
                <br />
                <em className="text-gold">ideas happen.</em>
              </h2>
            </Reveal>

            <Reveal delay={200}>
              <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-ink/55 sm:mt-7">
                Open to meaningful conversations, fresh perspectives and
                opportunities to build something worthwhile.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-4 rounded-full bg-gold px-7 py-3.5 text-[.65rem] uppercase tracking-[.2em] text-bg transition-all duration-300 hover:gap-7 sm:mt-10 sm:gap-5 sm:px-9 sm:py-4 sm:text-[.68rem]"
              >
                Start a conversation <span>↗</span>
              </Link>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

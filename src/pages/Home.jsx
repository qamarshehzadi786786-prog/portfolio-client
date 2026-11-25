
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'

import Header from '../components/Header'
import Hero from '../components/Hero'
import LiquidScene from '../components/LiquidScene'

const slides = [
  {
    number: '01',
    category: 'RECOGNITION & MILESTONES',
    title: 'Moments that',
    accent: 'define a journey.',
    description:
      'Every achievement represents dedication, learning and the courage to move forward.',
    visual: 'from-[#26374A] via-[#17263A] to-[#0B1221]',
    symbol: '01',
  },
  {
    number: '02',
    category: 'GLOBAL EXPOSURE',
    title: 'Beyond familiar',
    accent: 'horizons.',
    description:
      'Experiences, perspectives and opportunities that inspire a broader vision.',
    visual: 'from-[#39404A] via-[#242D3C] to-[#101725]',
    symbol: '02',
  },
  {
    number: '03',
    category: 'ENTREPRENEURSHIP',
    title: 'Ideas into',
    accent: 'possibilities.',
    description:
      'Exploring opportunities, connecting people and building meaningful solutions.',
    visual: 'from-[#453A2C] via-[#292B31] to-[#101725]',
    symbol: '03',
  },
]

function AchievementGallery() {
  const [active, setActive] = useState(0)
  const current = slides[active]

  const next = () => setActive((value) => (value + 1) % slides.length)
  const previous = () =>
    setActive((value) => (value - 1 + slides.length) % slides.length)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % slides.length)
    }, 7000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-[#080D1A] px-6 py-28 text-white sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#D6B36A]" />
              <span className="text-[9px] uppercase tracking-[0.35em] text-[#D6B36A]">
                The journey so far
              </span>
            </div>

            <h2 className="text-4xl font-light tracking-tight sm:text-6xl">
              A collection of
              <span className="ml-3 font-serif italic text-[#D6B36A]">
                moments.
              </span>
            </h2>
          </div>

          <p className="max-w-xs text-xs leading-7 text-white/40">
            Experiences and milestones that tell a story of ambition,
            exploration and continuous growth.
          </p>
        </div>

        <div className="relative min-h-[520px] overflow-hidden bg-[#121D2D] sm:min-h-[650px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.number}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65 }}
              className={`absolute inset-0 bg-gradient-to-br ${current.visual}`}
            >
              <div className="absolute inset-0 overflow-hidden">
                <motion.div
                  initial={{ scale: 1.12, rotate: -5 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 7, ease: 'easeOut' }}
                  className="absolute -right-[5%] top-[-20%] h-[110%] w-[75%]"
                >
                  <div className="absolute inset-[10%] rotate-12 rounded-[48%] border border-[#D6B36A]/20" />
                  <div className="absolute inset-[20%] -rotate-12 rounded-[45%] border border-white/10" />
                  <div className="absolute inset-[30%] rounded-full bg-[#D6B36A]/[0.07] blur-[80px]" />
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-r from-[#080D1A]/95 via-[#080D1A]/65 to-[#080D1A]/10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A]/70 via-transparent to-transparent" />

                <span className="absolute right-[8%] top-[8%] font-serif text-[35vw] font-light leading-none text-white/[0.035]">
                  {current.symbol}
                </span>

                <div className="absolute bottom-[18%] right-[12%] hidden h-[230px] w-[230px] rotate-45 border border-[#D6B36A]/20 lg:block">
                  <div className="absolute inset-5 border border-white/10" />
                </div>
              </div>

              <div className="absolute inset-0 flex items-end px-7 pb-12 sm:px-14 sm:pb-16 lg:px-20 lg:pb-20">
                <div className="relative z-10 max-w-3xl">
                  <p className="mb-7 flex items-center gap-3 text-[9px] font-medium tracking-[0.32em] text-[#D6B36A]">
                    <span className="h-px w-8 bg-[#D6B36A]" />
                    {current.category}
                  </p>

                  <h3 className="text-[clamp(3rem,7vw,7rem)] font-light leading-[0.98] tracking-[-0.065em]">
                    {current.title}
                    <span className="block font-serif italic text-[#D6B36A]">
                      {current.accent}
                    </span>
                  </h3>

                  <p className="mt-7 max-w-md text-xs leading-7 text-white/55 sm:text-sm">
                    {current.description}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute right-6 top-6 z-20 flex gap-2 sm:right-10 sm:top-10">
            <button
              onClick={previous}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition hover:border-[#D6B36A] hover:text-[#D6B36A]"
            >
              <ArrowLeft size={17} />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition hover:border-[#D6B36A] hover:text-[#D6B36A]"
            >
              <ArrowRight size={17} />
            </button>
          </div>

          <span className="absolute right-8 top-24 z-10 font-serif text-sm text-white/50 sm:right-12">
            0{active + 1}{' '}
            <span className="text-white/20">/ 0{slides.length}</span>
          </span>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-6 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
          <div className="flex gap-7 sm:gap-12">
            {slides.map((slide, index) => (
              <button
                key={slide.number}
                onClick={() => setActive(index)}
                className="group text-left"
              >
                <span
                  className={`mb-3 block h-px transition-all duration-500 ${
                    active === index
                      ? 'w-full bg-[#D6B36A]'
                      : 'w-7 bg-white/20 group-hover:w-full group-hover:bg-white/50'
                  }`}
                />
                <span
                  className={`text-[8px] uppercase tracking-[0.18em] transition-colors sm:text-[9px] ${
                    active === index ? 'text-[#D6B36A]' : 'text-white/35'
                  }`}
                >
                  {slide.category}
                </span>
              </button>
            ))}
          </div>

          <span className="text-[8px] tracking-[0.2em] text-white/30">
            M ASIF SAHIL · PERSONAL JOURNEY
          </span>
        </div>
      </div>
    </section>
  )
}

function AboutPreview() {
  const focusAreas = [
    { number: '01', title: 'Finance', detail: 'Knowledge & strategy' },
    { number: '02', title: 'Business', detail: 'Ideas & entrepreneurship' },
    { number: '03', title: 'Technology', detail: 'Innovation & transformation' },
  ]

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0B1221] px-6 py-28 text-white sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute -left-48 top-20 h-[500px] w-[500px] rounded-full bg-blue-500/[0.05] blur-[150px]" />

      <div className="relative mx-auto max-w-[1600px]">
        {/* Section intro */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#D6B36A]" />
              <span className="text-[9px] uppercase tracking-[0.35em] text-[#D6B36A]">
                A little about me
              </span>
            </div>

            <h2 className="max-w-4xl text-5xl font-light leading-[1.08] tracking-[-0.055em] sm:text-7xl">
              More than a
              <span className="font-serif italic text-[#D6B36A]">
                {' '}qualification.
              </span>
              <br />
              A mindset.
            </h2>
          </div>

          <span className="hidden pb-2 font-serif text-7xl italic text-white/[0.07] lg:block">
            AS.
          </span>
        </motion.div>

        {/* Main editorial content */}
        <div className="grid gap-12 border-t border-white/10 pt-10 lg:grid-cols-[1fr_0.8fr] lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="max-w-3xl text-2xl font-light leading-[1.55] text-white/85 sm:text-4xl">
              I am interested in bringing
              <span className="font-serif italic text-[#D6B36A]">
                {' '}finance, business
              </span>
              {' '}and technology together to explore meaningful
              opportunities.
            </p>

            <div className="mt-12 flex items-center gap-4">
              <span className="h-px w-12 bg-[#D6B36A]" />
              <span className="text-[9px] uppercase tracking-[0.3em] text-white/35">
                My perspective
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-between"
          >
            <div>
              <p className="text-sm leading-8 text-white/50">
                An Accounting & Finance graduate, entrepreneur and
                business and technology enthusiast, with an interest in
                financial management, business development and digital
                innovation.
              </p>

              <p className="mt-5 text-sm leading-8 text-white/50">
                I enjoy learning, exploring ideas and understanding how
                practical solutions can create value. My focus is on
                continuous growth, collaboration and turning knowledge
                into meaningful work.
              </p>
            </div>

            <a
              href="#contact"
              className="group mt-9 inline-flex w-fit items-center gap-4 border-b border-[#D6B36A]/50 pb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D6B36A] transition-colors hover:text-white"
            >
              Discover my journey
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>

        {/* Focus areas */}
        <div className="mt-24 grid border-t border-white/10 sm:grid-cols-3">
          {focusAreas.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group flex items-center justify-between gap-5 border-b border-white/10 py-7 sm:border-b-0 sm:border-r sm:px-7 sm:first:pl-0 sm:last:border-r-0"
            >
              <div>
                <span className="text-[9px] tracking-[0.2em] text-[#D6B36A]">
                  {item.number}
                </span>
                <h3 className="mt-3 text-xl font-light transition-colors group-hover:text-[#D6B36A] sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-[10px] tracking-wide text-white/35">
                  {item.detail}
                </p>
              </div>

              <Sparkles
                size={18}
                strokeWidth={1}
                className="text-[#D6B36A]/40 transition-all group-hover:rotate-45 group-hover:text-[#D6B36A]"
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-end">
          <a
            href="#experience"
            className="flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-white/35 transition-colors hover:text-[#D6B36A]"
          >
            Continue exploring
            <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <LiquidScene />
        <Hero />
        <AchievementGallery />
        <AboutPreview />
      </main>
    </>
  )
}

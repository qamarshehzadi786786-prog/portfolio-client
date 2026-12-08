
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { achievements } from '../data/achievements'
import Eyebrow from '../components/Eyebrow'

const ease = [0.22, 1, 0.36, 1]

export default function Achievements() {
  const [active, setActive] = useState(0)
  const reduceMotion = useReducedMotion()

  const current = achievements[active]

  if (!achievements.length) return null

  return (
    <section
      id="achievements"
      data-s
      className="relative overflow-hidden bg-[#11100e] px-[clamp(22px,6vw,96px)] py-28 text-[#f3eee4] md:py-36"
    >
      {/* Background details */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full border border-[#d8b878]/[0.07]" />
      <div className="pointer-events-none absolute -right-20 top-40 h-[360px] w-[360px] rounded-full border border-[#d8b878]/[0.07]" />
      <div className="pointer-events-none absolute left-0 top-1/2 h-px w-1/3 bg-gradient-to-r from-transparent via-[#d8b878]/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Eyebrow>IV — ACHIEVEMENTS &amp; AWARDS</Eyebrow>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
              className="mt-7 max-w-3xl font-serif text-[clamp(3rem,7vw,6.8rem)] font-light leading-[.95]"
            >
              Moments that
              <br />
              <span className="italic text-[#d8b878]">matter.</span>
            </motion.h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-[#aaa49a] md:pb-2">
            Competitions, recognitions and milestones that mark
            the journey of learning and growth.
          </p>
        </div>

        {/* Main showcase */}
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Achievement selector */}
          <div className="relative">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#aaa49a]">
                The collection
              </span>
              <span className="font-serif text-lg text-[#d8b878]">
                {String(active + 1).padStart(2, '0')}
                <span className="text-[#777168]">
                  {' / '}
                  {String(achievements.length).padStart(2, '0')}
                </span>
              </span>
            </div>

            <div className="relative">
              <div className="absolute bottom-5 left-[13px] top-5 w-px bg-[#d8b878]/20" />

              {achievements.map((item, index) => {
                const selected = active === index

                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActive(index)}
                    className="group relative flex w-full items-center gap-5 py-5 text-left"
                    aria-pressed={selected}
                  >
                    <span
                      className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        selected
                          ? 'border-[#d8b878] bg-[#d8b878] text-[#11100e]'
                          : 'border-[#d8b878]/30 bg-[#11100e] text-[#aaa49a] group-hover:border-[#d8b878]'
                      }`}
                    >
                      <span className="text-[9px]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={`block font-serif text-xl transition-colors duration-300 md:text-2xl ${
                          selected
                            ? 'text-[#d8b878]'
                            : 'text-[#d0cbc1] group-hover:text-[#f3eee4]'
                        }`}
                      >
                        {item.title}
                      </span>

                      <span className="mt-1 block text-[9px] uppercase tracking-[0.2em] text-[#888176]">
                        {item.tag}
                      </span>
                    </span>

                    <span
                      className={`text-lg transition-all duration-300 ${
                        selected
                          ? 'translate-x-0 text-[#d8b878] opacity-100'
                          : '-translate-x-2 text-[#d8b878] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                    >
                      →
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Featured achievement */}
          <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden border border-[#d8b878]/20 bg-[#171612] p-7 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#d8b878]/[0.07] blur-3xl" />

            <div className="relative flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#d8b878]">
                Featured recognition
              </span>

              <span className="font-serif text-5xl text-[#d8b878]/20">
                0{active + 1}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? {} : { opacity: 0, y: -15 }}
                transition={{ duration: 0.45, ease }}
                className="relative my-12"
              >
                <div className="mb-6 h-px w-16 bg-[#d8b878]" />

                <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[#aaa49a]">
                  Achievement / {String(active + 1).padStart(2, '0')}
                </p>

                <h3 className="max-w-xl font-serif text-4xl font-light leading-[1.1] text-[#f3eee4] sm:text-5xl lg:text-6xl">
                  {current.title}
                </h3>

                <p className="mt-6 max-w-md text-sm leading-7 text-[#aaa49a]">
                  {current.tag}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="relative flex items-center justify-between border-t border-[#d8b878]/20 pt-6">
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#888176]">
                Learning · Effort · Progress
              </span>

              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous achievement"
                  onClick={() =>
                    setActive((active - 1 + achievements.length) % achievements.length)
                  }
                  className="flex h-10 w-10 items-center justify-center border border-[#d8b878]/30 text-[#d8b878] transition-colors hover:bg-[#d8b878] hover:text-[#11100e]"
                >
                  ←
                </button>

                <button
                  type="button"
                  aria-label="Next achievement"
                  onClick={() =>
                    setActive((active + 1) % achievements.length)
                  }
                  className="flex h-10 w-10 items-center justify-center border border-[#d8b878]/30 text-[#d8b878] transition-colors hover:bg-[#d8b878] hover:text-[#11100e]"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer link */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#d8b878]/15 pt-8">
          <p className="text-xs tracking-wide text-[#888176]">
            Every milestone is part of a bigger journey.
          </p>

          <Link
            to="/achievements"
            className="group inline-flex items-center gap-4 border-b border-[#d8b878]/40 pb-2 text-[10px] uppercase tracking-[0.22em] text-[#d8b878] transition-all hover:gap-6 hover:border-[#d8b878]"
          >
            Explore all achievements
            <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

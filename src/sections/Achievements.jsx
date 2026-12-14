
import { useState } from 'react'
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion'
import { achievements } from '../data/achievements'
import Eyebrow from '../components/Eyebrow'

const ease = [0.22, 1, 0.36, 1]

export default function Achievements() {
  const [active, setActive] = useState(0)
  const reduceMotion = useReducedMotion()

  if (!achievements.length) return null

  const current = achievements[active]

  return (
    <section
      id="achievements"
      data-s
      className="relative isolate overflow-hidden bg-[#11100e] px-5 pt-16 pb-14 text-[#f3eee4] sm:px-8 sm:pt-20 sm:pb-16 md:px-12 lg:px-[clamp(48px,6vw,96px)] lg:pt-24 lg:pb-20"
    >
      {/* Background details */}

      <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full border border-[#d8b878]/[0.07]" />

      <div className="pointer-events-none absolute -right-20 top-40 h-[360px] w-[360px] rounded-full border border-[#d8b878]/[0.07]" />

      <div className="pointer-events-none absolute left-0 top-1/2 h-px w-1/3 bg-gradient-to-r from-transparent via-[#d8b878]/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl">

        {/* CENTERED HEADER */}

        <div className="mb-10 text-center sm:mb-12 md:mb-14">

          <div className="flex justify-center">
            <Eyebrow>IV — ACHIEVEMENTS &amp; AWARDS</Eyebrow>
          </div>

          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="mx-auto mt-5 w-full text-center font-serif text-[clamp(2.7rem,7vw,6.8rem)] font-light leading-[.98] tracking-tight"
          >
            Moments that
            <br />
            <span className="italic text-[#d8b878]">
              matter.
            </span>
          </motion.h2>

        </div>

        {/* MAIN SHOWCASE */}

        <div className="grid min-w-0 grid-cols-1 gap-8 md:gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch lg:gap-14 xl:gap-20">

          {/* ACHIEVEMENT SELECTOR */}

          <div className="relative min-w-0">

            <div className="mb-5 flex items-center justify-between sm:mb-6">

              <span className="text-[9px] uppercase tracking-[0.25em] text-[#aaa49a] sm:text-[10px]">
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
                    aria-pressed={selected}
                    className="group relative flex w-full min-w-0 items-center gap-4 py-4 text-left transition-colors duration-300 sm:gap-5 sm:py-5"
                  >

                    {/* Number indicator */}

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

                    {/* Achievement title */}

                    <span className="min-w-0 flex-1">

                      <span
                        className={`block break-words font-serif text-lg transition-colors duration-300 sm:text-xl md:text-2xl ${
                          selected
                            ? 'text-[#d8b878]'
                            : 'text-[#d0cbc1] group-hover:text-[#f3eee4]'
                        }`}
                      >
                        {item.title}
                      </span>

                      <span className="mt-1 block break-words text-[8px] uppercase tracking-[0.16em] text-[#888176] sm:text-[9px] sm:tracking-[0.2em]">
                        {item.tag}
                      </span>

                    </span>

                    {/* Arrow */}

                    <span
                      className={`shrink-0 text-lg transition-all duration-300 ${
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

          {/* FEATURED ACHIEVEMENT */}

          <div className="relative flex min-h-[340px] min-w-0 flex-col justify-between overflow-hidden border border-[#d8b878]/20 bg-[#171612] p-5 sm:min-h-[390px] sm:p-8 md:p-10 lg:min-h-[460px] lg:p-12">

            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#d8b878]/[0.07] blur-3xl" />

            {/* Card top */}

            <div className="relative flex items-center justify-between gap-3">

              <span className="text-[9px] uppercase tracking-[0.2em] text-[#d8b878] sm:text-[10px] sm:tracking-[0.25em]">
                Featured recognition
              </span>

              <span className="shrink-0 font-serif text-4xl text-[#d8b878]/20 sm:text-5xl">
                {String(active + 1).padStart(2, '0')}
              </span>

            </div>

            {/* Animated content */}

            <AnimatePresence mode="wait">

              <motion.div
                key={current.title}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? {} : { opacity: 0, y: -15 }}
                transition={{ duration: 0.45, ease }}
                className="relative my-10 sm:my-12"
              >

                <div className="mb-5 h-px w-16 bg-[#d8b878] sm:mb-6" />

                <p className="mb-4 text-[9px] uppercase tracking-[0.2em] text-[#aaa49a] sm:mb-5 sm:text-[10px] sm:tracking-[0.25em]">
                  Achievement / {String(active + 1).padStart(2, '0')}
                </p>

                <h3 className="max-w-xl break-words font-serif text-3xl font-light leading-[1.1] text-[#f3eee4] sm:text-4xl md:text-5xl lg:text-6xl">
                  {current.title}
                </h3>

                <p className="mt-5 max-w-md break-words text-[13px] leading-6 text-[#aaa49a] sm:mt-6 sm:text-sm sm:leading-7">
                  {current.tag}
                </p>

              </motion.div>

            </AnimatePresence>

            {/* Card bottom controls */}

            <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-[#d8b878]/20 pt-5 sm:pt-6">

              <span className="text-[8px] uppercase tracking-[0.15em] text-[#888176] sm:text-[9px] sm:tracking-[0.2em]">
                Learning · Effort · Progress
              </span>

              <div className="flex shrink-0 gap-2">

                <button
                  type="button"
                  aria-label="Previous achievement"
                  onClick={() =>
                    setActive(
                      (active - 1 + achievements.length) %
                        achievements.length
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center border border-[#d8b878]/30 text-[#d8b878] transition-colors duration-300 hover:bg-[#d8b878] hover:text-[#11100e] sm:h-10 sm:w-10"
                >
                  ←
                </button>

                <button
                  type="button"
                  aria-label="Next achievement"
                  onClick={() =>
                    setActive((active + 1) % achievements.length)
                  }
                  className="flex h-9 w-9 items-center justify-center border border-[#d8b878]/30 text-[#d8b878] transition-colors duration-300 hover:bg-[#d8b878] hover:text-[#11100e] sm:h-10 sm:w-10"
                >
                  →
                </button>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

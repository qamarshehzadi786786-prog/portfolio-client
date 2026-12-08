
import { motion, useReducedMotion } from 'framer-motion'
import { projects } from '../data/projects'
import { site } from '../data/site'
import Eyebrow from '../components/Eyebrow'

const ease = [0.22, 1, 0.36, 1]

export default function Projects() {
  const reduceMotion = useReducedMotion()
  const services = site.services || []

  const items = [
    ...projects.map((item, index) => ({
      title: item.title,
      detail: item.kind || 'Selected Project',
      number: String(index + 1).padStart(2, '0'),
    })),
    ...services.map((item, index) => ({
      title: typeof item === 'string'
        ? item
        : item.title || item.name || item.label,
      detail: 'Area of Expertise',
      number: String(projects.length + index + 1).padStart(2, '0'),
    })),
  ].filter(item => item.title)

  const firstRing = items.slice(0, Math.ceil(items.length / 2))
  const secondRing = items.slice(Math.ceil(items.length / 2))

  return (
    <section className="overflow-hidden bg-[#11100e] text-[#eee9df]">

      <div className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <div className="mb-16">
          <Eyebrow>SELECTED WORK & EXPERTISE</Eyebrow>
          <h2 className="mt-5 text-4xl font-light md:text-6xl">
            Ideas into <span className="text-[#d8b878]">impact.</span>
          </h2>
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Rotating circles */}
          <div className="relative mx-auto aspect-square w-full max-w-[540px]">

            <div className="absolute inset-[5%] rounded-full border border-[#d8b878]/20" />
            <div className="absolute inset-[18%] rounded-full border border-[#d8b878]/30" />
            <div className="absolute inset-[32%] rounded-full border border-[#d8b878]/20" />

            <motion.div
              animate={reduceMotion ? {} : { rotate: 360 }}
              transition={{
                duration: 55,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0"
            >
              {firstRing.map((item, index) => {
                const angle = (360 / Math.max(firstRing.length, 1)) * index

                return (
                  <div
                    key={item.number}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `rotate(${angle}deg) translateY(-215px) rotate(-${angle}deg)`,
                    }}
                  >
                    <div className="flex h-[105px] w-[105px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#d8b878]/50 bg-[#171510] p-3 text-center shadow-[0_0_25px_rgba(216,184,120,0.07)] md:h-[118px] md:w-[118px]">
                      <span className="text-[10px] text-[#d8b878]">
                        {item.number}
                      </span>
                      <span className="mt-1 line-clamp-2 text-xs font-medium leading-4">
                        {item.title}
                      </span>
                    </div>
                  </div>
                )
              })}
            </motion.div>

            <motion.div
              animate={reduceMotion ? {} : { rotate: -360 }}
              transition={{
                duration: 70,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-[17%]"
            >
              {secondRing.map((item, index) => {
                const angle = (360 / Math.max(secondRing.length, 1)) * index

                return (
                  <div
                    key={item.number}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `rotate(${angle}deg) translateY(-150px) rotate(-${angle}deg)`,
                    }}
                  >
                    <div className="flex h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/20 bg-[#1c1a15] p-2 text-center md:h-[98px] md:w-[98px]">
                      <span className="text-[10px] text-[#d8b878]">
                        {item.number}
                      </span>
                      <span className="mt-1 line-clamp-2 text-[11px] leading-4">
                        {item.title}
                      </span>
                    </div>
                  </div>
                )
              })}
            </motion.div>

            {/* Center */}
            <div className="absolute left-1/2 top-1/2 flex h-[125px] w-[125px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#d8b878]/60 bg-[#11100e] text-center shadow-[0_0_40px_rgba(216,184,120,0.08)] md:h-[145px] md:w-[145px]">
              <span className="text-[10px] tracking-[0.25em] text-[#d8b878]">
                EXPLORE
              </span>
              <span className="mt-2 text-lg font-light">
                My Work
              </span>
            </div>
          </div>

          {/* Description */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
            className="lg:pl-10"
          >
            <Eyebrow>FINANCE · BUSINESS · TECHNOLOGY</Eyebrow>

            <h3 className="mt-6 text-3xl font-light leading-tight md:text-5xl">
              Different ideas.
              <br />
              <span className="text-[#d8b878]">One vision.</span>
            </h3>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#aaa49a]">
              A collection of projects, experiences and capabilities
              reflecting an interest in financial thinking, business
              development and technology.
            </p>

            <div className="mt-10 flex gap-10 border-t border-white/10 pt-7">
              <div>
                <p className="text-3xl font-light text-[#d8b878]">
                  {projects.length.toString().padStart(2, '0')}
                </p>
                <p className="mt-2 text-xs tracking-wider text-[#999187]">
                  PROJECTS
                </p>
              </div>

              <div>
                <p className="text-3xl font-light text-[#d8b878]">
                  {services.length.toString().padStart(2, '0')}
                </p>
                <p className="mt-2 text-xs tracking-wider text-[#999187]">
                  SERVICES
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

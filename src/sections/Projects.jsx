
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
      title:
        typeof item === 'string'
          ? item
          : item.title || item.name || item.label,
      detail: 'Area of Expertise',
      number: String(projects.length + index + 1).padStart(2, '0'),
    })),
  ].filter((item) => item.title)

  const firstRing = items.slice(0, Math.ceil(items.length / 2))
  const secondRing = items.slice(Math.ceil(items.length / 2))

  return (
    <section
      className="overflow-hidden text-ink"
      style={{ backgroundColor: 'rgb(var(--surface))' }}
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24">

        {/* HEADING */}

        <div className="mb-12 text-center sm:mb-14 md:mb-16">
          <Eyebrow>SELECTED WORK &amp; EXPERTISE</Eyebrow>

          <h2 className="mt-5 text-3xl font-light leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Ideas into <span className="text-gold">impact.</span>
          </h2>
        </div>

        <div className="grid min-w-0 items-center gap-12 sm:gap-14 lg:grid-cols-2 lg:gap-10 xl:gap-14">

          {/* ROTATING CIRCLES */}

          <div
            className="relative mx-auto aspect-square w-full max-w-[540px]"
            style={{ containerType: 'inline-size' }}
          >
            <div className="absolute inset-[5%] rounded-full border border-gold/20" />
            <div className="absolute inset-[18%] rounded-full border border-gold/30" />
            <div className="absolute inset-[32%] rounded-full border border-gold/20" />

            {/* FIRST ROTATING RING */}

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
                const angle =
                  (360 / Math.max(firstRing.length, 1)) * index

                return (
                  <div
                    key={item.number}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `rotate(${angle}deg) translateY(calc(-50cqw + 11.1cqw)) rotate(-${angle}deg)`,
                    }}
                  >
                    <div
                      className="flex h-[19cqw] w-[19cqw] min-h-[62px] min-w-[62px] max-h-[118px] max-w-[118px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-gold/50 p-[2cqw] text-center shadow-[0_0_25px_rgba(154,116,37,0.08)]"
                      style={{ backgroundColor: 'rgb(var(--surface-soft))' }}
                    >
                      <span className="text-[clamp(8px,1.8cqw,10px)] text-gold">
                        {item.number}
                      </span>

                      <span className="mt-1 line-clamp-2 text-[clamp(8px,2.1cqw,12px)] font-medium leading-tight text-ink">
                        {item.title}
                      </span>
                    </div>
                  </div>
                )
              })}
            </motion.div>

            {/* SECOND ROTATING RING */}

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
                const angle =
                  (360 / Math.max(secondRing.length, 1)) * index

                return (
                  <div
                    key={item.number}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `rotate(${angle}deg) translateY(-28cqw) rotate(-${angle}deg)`,
                    }}
                  >
                    <div
                      className="flex h-[16cqw] w-[16cqw] min-h-[54px] min-w-[54px] max-h-[98px] max-w-[98px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-gold/30 p-[1.5cqw] text-center"
                      style={{ backgroundColor: 'rgb(var(--surface-soft))' }}
                    >
                      <span className="text-[clamp(8px,1.8cqw,10px)] text-gold">
                        {item.number}
                      </span>

                      <span className="mt-1 line-clamp-2 text-[clamp(8px,1.9cqw,11px)] leading-tight text-ink">
                        {item.title}
                      </span>
                    </div>
                  </div>
                )
              })}
            </motion.div>

            {/* CENTER */}

            <div
              className="absolute left-1/2 top-1/2 flex h-[23cqw] w-[23cqw] min-h-[82px] min-w-[82px] max-h-[145px] max-w-[145px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-gold/60 text-center shadow-[0_0_40px_rgba(154,116,37,0.08)]"
              style={{ backgroundColor: 'rgb(var(--surface))' }}
            >
              <span className="text-[clamp(7px,1.8cqw,10px)] tracking-[0.2em] text-gold">
                EXPLORE
              </span>

              <span className="mt-2 text-[clamp(12px,3.3cqw,18px)] font-light text-ink">
                My Work
              </span>
            </div>
          </div>

          {/* DESCRIPTION */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
            className="flex min-w-0 flex-col items-center text-center lg:px-6 xl:px-10"
          >
            <Eyebrow>FINANCE · BUSINESS · TECHNOLOGY</Eyebrow>

            <h3 className="mt-5 text-3xl font-light leading-tight sm:mt-6 sm:text-4xl md:text-5xl">
              Different ideas.
              <br />
              <span className="text-gold">One vision.</span>
            </h3>

            <p className="mt-5 max-w-md text-center text-sm leading-7 text-mute sm:mt-6 sm:leading-8">
              A collection of projects, experiences and capabilities
              reflecting an interest in financial thinking, business
              development and technology.
            </p>

            {/* COUNTERS */}

            <div className="mt-8 flex w-full justify-center gap-10 border-t border-gold/20 pt-6 sm:mt-10 sm:gap-14 sm:pt-7">
              <div className="text-center">
                <p className="text-3xl font-light text-gold sm:text-4xl">
                  {projects.length.toString().padStart(2, '0')}
                </p>

                <p className="mt-2 text-[10px] tracking-wider text-mute sm:text-xs">
                  PROJECTS
                </p>
              </div>

              <div className="text-center">
                <p className="text-3xl font-light text-gold sm:text-4xl">
                  {services.length.toString().padStart(2, '0')}
                </p>

                <p className="mt-2 text-[10px] tracking-wider text-mute sm:text-xs">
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

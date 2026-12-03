
import { motion, useReducedMotion } from 'framer-motion'
import { projects } from '../data/projects'
import { site } from '../data/site'
import Eyebrow from '../components/Eyebrow'

const ease = [0.22, 1, 0.36, 1]

export default function Projects() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="projects"
      data-s
      className="relative overflow-hidden px-[clamp(22px,6vw,96px)] py-24 md:py-32"
    >
      <div className="relative z-10">
        {/* Heading */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>V — Selected Work</Eyebrow>

            <h2 className="mt-6 font-serif text-[clamp(3.5rem,8vw,7rem)] font-light leading-[.9] tracking-[-.055em]">
              Work in
              <em className="ml-3 text-gold">motion.</em>
            </h2>
          </div>

          <span className="pb-2 text-[.65rem] uppercase tracking-[.22em] text-mute">
            Projects &amp; Solutions
          </span>
        </div>

        {/* Projects */}
        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={reduceMotion ? false : { opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease,
              }}
              className="group min-w-0"
            >
              <div className="flex items-center justify-between">
                <span className="text-[.62rem] tracking-[.25em] text-gold">
                  0{index + 1}
                </span>

                <span className="text-[.6rem] uppercase tracking-[.18em] text-mute">
                  {project.kind}
                </span>
              </div>

              <motion.h3
                whileHover={reduceMotion ? {} : { x: 7 }}
                className="mt-6 break-words font-serif text-[clamp(1.7rem,3vw,2.8rem)] font-light leading-tight transition-colors duration-500 group-hover:text-gold"
              >
                {project.title}
              </motion.h3>
            </motion.div>
          ))}
        </div>

        {/* Services */}
        <div className="mt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-serif text-3xl font-light md:text-4xl">
              Professional <em className="text-gold">services.</em>
            </h3>

            <span className="text-[.6rem] uppercase tracking-[.2em] text-mute">
              Areas of focus
            </span>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-4">
            {site.services.map((service, index) => (
              <motion.span
                key={service}
                initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  ease,
                }}
                className="font-serif text-lg font-light text-ink/75 transition-colors duration-300 hover:text-gold md:text-xl"
              >
                {service}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

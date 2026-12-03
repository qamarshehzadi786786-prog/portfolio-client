
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'

import Cursor from '../components/Cursor'
import Footer from '../components/Footer'
import Eyebrow from '../components/Eyebrow'

const ease = [0.22, 1, 0.36, 1]

const services = [
  {
    number: '01',
    code: 'CORPORATE / 01',
    title: 'Corporate & Registration',
    subtitle: 'Build on a stronger foundation.',
    description:
      'Structured support for businesses navigating registration, documentation and essential corporate processes.',
    services: [
      'Company registration',
      'SECP-related services',
      'CDC-related facilitation',
      'Tax registration',
      'Tax filing',
      'Corporate documentation',
      'Business registration assistance',
    ],
    deliverables: [
      'Registration guidance',
      'Documentation support',
      'Process coordination',
      'Filing assistance',
    ],
    note:
      'Regulated and compliance-related work is subject to confirmed scope and appropriate professional authorization.',
    symbol: '§',
    words: ['STRUCTURE', 'COMPLIANCE', 'GROWTH'],
  },
  {
    number: '02',
    code: 'FINANCE / 02',
    title: 'Financial & Business',
    subtitle: 'Make decisions with clarity.',
    description:
      'Practical financial insights and business planning support to help turn ideas into structured decisions.',
    services: [
      'Financial planning',
      'Budget preparation',
      'Financial projections',
      'Business plans',
      'Cost analysis',
      'Profitability analysis',
      'Financial reporting',
      'Business documentation',
    ],
    deliverables: [
      'Financial models',
      'Budget reports',
      'Business plans',
      'Analysis and documentation',
    ],
    note:
      'The exact deliverables and level of financial support are defined according to each engagement.',
    symbol: '∑',
    words: ['ANALYSE', 'PLAN', 'DECIDE'],
  },
  {
    number: '03',
    code: 'DEVELOPMENT / 03',
    title: 'Website & Application Development',
    subtitle: 'Turn ideas into digital experiences.',
    description:
      'Digital experiences and software solutions designed around business needs, usability and long-term growth.',
    services: [
      'Website development',
      'Web application development',
      'Mobile application development',
      'E-commerce solutions',
      'Custom software solutions',
    ],
    deliverables: [
      'Responsive website',
      'Application interface',
      'E-commerce experience',
      'Custom development solution',
    ],
    note:
      'Development scope, technology and team involvement are agreed before work begins.',
    symbol: '⌘',
    words: ['DESIGN', 'BUILD', 'LAUNCH'],
  },
  {
    number: '04',
    code: 'DIGITAL / 04',
    title: 'Digital Marketing & SEO',
    subtitle: 'Make your work easier to discover.',
    description:
      'Digital strategies that improve online visibility, strengthen brand communication and support measurable growth.',
    services: [
      'Search Engine Optimization',
      'Social media marketing',
      'Google Ads',
      'Meta Ads',
      'TikTok Ads',
      'Digital advertising campaigns',
      'Content strategy',
    ],
    deliverables: [
      'SEO recommendations',
      'Campaign planning',
      'Content strategy',
      'Performance reporting',
    ],
    note:
      'Campaign objectives, advertising budgets and reporting requirements are confirmed individually.',
    symbol: '↗',
    words: ['REACH', 'CONNECT', 'GROW'],
  },
  {
    number: '05',
    code: 'INTELLIGENCE / 05',
    title: 'AI & Automation',
    subtitle: 'Make technology work smarter.',
    description:
      'Intelligent tools and automated workflows that help businesses simplify repetitive processes and explore new possibilities.',
    services: [
      'AI agents',
      'AI chatbots',
      'Business process automation',
      'YouTube automation services',
      'AI-powered business solutions',
    ],
    deliverables: [
      'Automation workflow',
      'Chatbot solution',
      'AI integration plan',
      'Process documentation',
    ],
    note:
      'Technical feasibility, integrations and expected outcomes are assessed before implementation.',
    symbol: '✳',
    words: ['INTELLIGENCE', 'AUTOMATION', 'IMPACT'],
  },
]

const steps = [
  {
    number: '01',
    title: 'Understand',
    text: 'Clarify the requirement, objectives and expected outcomes.',
  },
  {
    number: '02',
    title: 'Define',
    text: 'Agree on the scope, deliverables, timeline and responsibilities.',
  },
  {
    number: '03',
    title: 'Deliver',
    text: 'Work through the agreed delivery model and review the outcome.',
  },
]

function OrbitalVisual({ service, reducedMotion }) {
  return (
    <div className="group/visual relative flex min-h-[260px] items-center justify-center overflow-hidden border border-[#C8A96A]/15 bg-[#14120F] sm:min-h-[310px]">
      {/* Fine grid */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Warm radial light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,169,106,0.16),transparent_65%)]" />

      {/* Outer rotating ring */}
      <motion.div
        animate={reducedMotion ? {} : { rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
        className="absolute h-56 w-56 rounded-full border border-[#C8A96A]/30 sm:h-64 sm:w-64"
      >
        <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#C8A96A] shadow-[0_0_18px_#C8A96A]" />
        <span className="absolute bottom-5 right-5 h-1.5 w-1.5 rounded-full bg-[#C8A96A]/70" />
      </motion.div>

      {/* Inner rotating ring */}
      <motion.div
        animate={reducedMotion ? {} : { rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="absolute h-40 w-40 rounded-full border border-dashed border-[#C8A96A]/35 sm:h-48 sm:w-48"
      >
        <span className="absolute bottom-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#C8A96A]/80" />
      </motion.div>

      {/* Center glow */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : { scale: [0.85, 1.2, 0.85], opacity: [0.2, 0.5, 0.2] }
        }
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute h-32 w-32 rounded-full bg-[#C8A96A]/20 blur-3xl"
      />

      {/* Center symbol */}
      <motion.div
        animate={reducedMotion ? {} : { y: [0, -8, 0], rotateY: [0, 12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex flex-col items-center"
      >
        <span className="font-serif text-7xl text-[#D8BC83] drop-shadow-[0_0_25px_rgba(200,169,106,0.25)] sm:text-8xl">
          {service.symbol}
        </span>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {service.words.map((word) => (
            <span
              key={word}
              className="border border-[#C8A96A]/20 bg-black/20 px-2 py-1 text-[8px] tracking-[0.2em] text-white/50"
            >
              {word}
            </span>
          ))}
        </div>
      </motion.div>

      <span className="absolute bottom-5 left-5 text-[9px] tracking-[0.2em] text-white/30">
        FIELD OF EXPERTISE
      </span>

      <span className="absolute right-5 top-5 font-serif text-2xl text-[#C8A96A]/30">
        {service.number}
      </span>
    </div>
  )
}

function ServiceSection({ service, index, reducedMotion }) {
  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 55 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.85, ease }}
      style={{ transformPerspective: 1200 }}
      whileHover={reducedMotion ? {} : { rotateX: -0.35 }}
      className="group relative isolate py-14 sm:py-20"
    >
      {/* Inset hover frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 inset-y-3 z-0 rounded-[2px] border border-transparent transition-colors duration-500 group-hover:border-[#C8A96A]/30 sm:inset-x-5 sm:inset-y-4"
      />

      <div className="relative z-10 grid gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 sm:px-8">
        {/* SERVICE INTRO */}
        <div className="relative">
          <div className="mb-8 flex items-center justify-between">
            <span className="text-[10px] tracking-[0.24em] text-[#C8A96A]">
              {service.code}
            </span>

            <span className="font-serif text-6xl text-white/[0.07] transition-colors duration-500 group-hover:text-[#C8A96A]/25">
              {service.number}
            </span>
          </div>

          <h2 className="max-w-xl font-serif text-4xl leading-[1.12] text-[#F1EDE4] transition-colors duration-500 group-hover:text-white sm:text-5xl lg:text-6xl">
            {service.title}
          </h2>

          <p className="mt-5 font-serif text-xl italic text-[#C8A96A]">
            {service.subtitle}
          </p>

          <p className="mt-6 max-w-lg text-sm leading-8 text-white/50">
            {service.description}
          </p>

          <Link
            to={`/contact?service=${encodeURIComponent(service.title)}`}
            className="group/link mt-9 inline-flex items-center gap-4 border-b border-[#C8A96A]/40 pb-3 text-[10px] tracking-[0.18em] text-[#C8A96A] transition-all duration-300 hover:border-[#E8D2A5] hover:text-[#E8D2A5]"
          >
            DISCUSS THIS SERVICE
            <span className="text-base transition-transform duration-300 group-hover/link:translate-x-2">
              ↗
            </span>
          </Link>
        </div>

        {/* VISUAL + DETAILS */}
        <div>
          <motion.div
            whileHover={
              reducedMotion
                ? {}
                : { scale: 1.015, rotateY: 1.5, rotateX: -1 }
            }
            transition={{ duration: 0.6, ease }}
            style={{ transformPerspective: 1000 }}
            className="relative"
          >
            <OrbitalVisual
              service={service}
              reducedMotion={reducedMotion}
            />
          </motion.div>

          <div className="mt-9 grid gap-9 sm:grid-cols-2">
            <div>
              <span className="text-[10px] tracking-[0.22em] text-[#C8A96A]">
                WHAT'S INCLUDED
              </span>

              <ul className="mt-5 space-y-3">
                {service.services.map((item, itemIndex) => (
                  <motion.li
                    key={item}
                    initial={reducedMotion ? false : { opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: itemIndex * 0.04,
                      ease,
                    }}
                    className="flex items-start gap-3 text-sm leading-6 text-white/65 transition-colors hover:text-[#E8D2A5]"
                  >
                    <span className="mt-0.5 text-xs text-[#C8A96A]">↗</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-[10px] tracking-[0.22em] text-[#C8A96A]">
                EXPECTED DELIVERABLES
              </span>

              <ul className="mt-5 space-y-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-6 text-white/65"
                  >
                    <span className="mt-0.5 text-xs text-[#C8A96A]">✦</span>
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-l border-[#C8A96A]/45 pl-4 text-xs leading-6 text-white/40">
                {service.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function ServicesPage() {
  const reducedMotion = useReducedMotion()
  const heroRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2])

  return (
    <>
      <Cursor />

      <main className="overflow-hidden bg-[#090908] text-[#F1EDE4]">
        {/* HERO */}
        <section
          ref={heroRef}
          className="relative flex min-h-[85vh] items-center overflow-hidden border-b border-white/10 px-5 pb-24 pt-36 sm:px-10 lg:min-h-screen lg:px-16"
        >
          <motion.div
            style={reducedMotion ? {} : { y: heroY, opacity: heroOpacity }}
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -right-40 top-10 h-[560px] w-[560px] rounded-full border border-[#C8A96A]/10" />
            <div className="absolute -right-20 top-28 h-[420px] w-[420px] rounded-full border border-[#C8A96A]/15" />
            <div className="absolute right-10 top-52 h-64 w-64 rounded-full bg-[#C8A96A]/10 blur-[110px]" />

            <motion.div
              animate={reducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              className="absolute right-[12%] top-[24%] hidden h-72 w-72 rounded-full border border-dashed border-[#C8A96A]/30 lg:block"
            >
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[#C8A96A] shadow-[0_0_20px_#C8A96A]" />
            </motion.div>

            <motion.div
              animate={reducedMotion ? {} : { rotate: -360 }}
              transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
              className="absolute right-[15%] top-[28%] hidden h-60 w-60 rounded-full border border-[#C8A96A]/10 lg:block"
            />
          </motion.div>

          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
            >
              <Eyebrow>15 / PROFESSIONAL SERVICES</Eyebrow>
            </motion.div>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.1, ease }}
              className="mt-9 max-w-5xl font-serif text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.98] tracking-tight"
            >
              Ideas into
              <br />
              <span className="italic text-[#C8A96A]">action.</span>
            </motion.h1>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease }}
              className="mt-12 flex flex-col justify-between gap-8 border-t border-white/10 pt-7 sm:flex-row sm:items-end"
            >
              <p className="max-w-xl text-sm leading-8 text-white/50 sm:text-base">
                From business foundations to digital innovation, explore
                professional services designed to support ideas, operations
                and growth.
              </p>

              <a
                href="#service-list"
                className="group inline-flex w-fit items-center gap-4 text-[10px] tracking-[0.2em] text-[#C8A96A]"
              >
                EXPLORE SERVICES
                <span className="transition-transform duration-300 group-hover:translate-y-2">
                  ↓
                </span>
              </a>
            </motion.div>
          </div>

          <span className="absolute bottom-9 right-10 hidden text-[9px] tracking-[0.22em] text-white/30 lg:block">
            FINANCE / BUSINESS / TECHNOLOGY
          </span>
        </section>

        {/* MOVING TEXT */}
        <section className="overflow-hidden border-b border-white/10 bg-[#100F0C] py-5">
          <motion.div
            animate={reducedMotion ? {} : { x: ['0%', '-50%'] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="flex w-max gap-10 whitespace-nowrap"
          >
            {[0, 1].map((repeat) => (
              <div key={repeat} className="flex items-center gap-10">
                {[
                  'BUSINESS STRATEGY',
                  'FINANCIAL THINKING',
                  'DIGITAL DEVELOPMENT',
                  'CREATIVE GROWTH',
                  'INTELLIGENT AUTOMATION',
                ].map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-10 text-[10px] tracking-[0.25em] text-white/35"
                  >
                    {item}
                    <span className="text-[#C8A96A]">✳</span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </section>

        {/* INTRO */}
        <section className="bg-[#0D0C0A] px-5 py-24 sm:px-10 lg:px-16 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.7fr_1.3fr] md:items-start">
            <Eyebrow>THE APPROACH</Eyebrow>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
            >
              <h2 className="max-w-4xl font-serif text-4xl leading-[1.2] text-[#F1EDE4] sm:text-5xl lg:text-6xl">
                Different challenges.
                <br />
                <span className="italic text-[#C8A96A]">
                  One clear direction.
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-sm leading-8 text-white/45">
                Every engagement begins with understanding the requirement,
                defining the scope and agreeing on the right delivery approach.
                The focus is on clear communication and purposeful execution.
              </p>
            </motion.div>
          </div>
        </section>

        {/* SERVICES */}
        <section
          id="service-list"
          className="scroll-mt-20 bg-[#100F0D] px-5 py-10 sm:px-10 lg:px-16"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 py-12 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>WHAT CAN BE BUILT TOGETHER</Eyebrow>

                <h2 className="mt-5 font-serif text-4xl text-[#F1EDE4] sm:text-5xl">
                  Areas of <span className="italic text-[#C8A96A]">expertise.</span>
                </h2>
              </div>

              <span className="text-[10px] tracking-[0.2em] text-white/35">
                05 SERVICE AREAS
              </span>
            </div>

            {services.map((service, index) => (
              <ServiceSection
                key={service.number}
                service={service}
                index={index}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="relative overflow-hidden border-y border-white/10 bg-[#0B0A09] px-5 py-24 sm:px-10 lg:px-16 lg:py-32">
          <motion.div
            animate={reducedMotion ? {} : { rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full border border-[#C8A96A]/10"
          />

          <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-[#C8A96A]/10 blur-[110px]" />

          <div className="relative mx-auto max-w-7xl">
            <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <Eyebrow>HOW WE WORK</Eyebrow>

                <h2 className="mt-7 max-w-xl font-serif text-5xl leading-tight text-[#F1EDE4] sm:text-6xl">
                  The right people.
                  <br />
                  <span className="italic text-[#C8A96A]">The right process.</span>
                </h2>

                <p className="mt-7 max-w-md text-sm leading-8 text-white/45">
                  A clear process keeps expectations aligned and gives every
                  project a defined direction from the beginning.
                </p>
              </div>

              <div>
                {steps.map((step, index) => (
                  <motion.div
                    key={step.number}
                    initial={reducedMotion ? false : { opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.12,
                      ease,
                    }}
                    className="group flex gap-7 border-b border-white/10 py-8 first:pt-0"
                  >
                    <span className="font-serif text-3xl text-[#C8A96A]/50 transition-colors duration-300 group-hover:text-[#C8A96A]">
                      {step.number}
                    </span>

                    <div>
                      <h3 className="font-serif text-2xl text-[#F1EDE4] transition-colors group-hover:text-[#C8A96A] sm:text-3xl">
                        {step.title}
                      </h3>

                      <p className="mt-3 max-w-md text-sm leading-7 text-white/45">
                        {step.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <p className="mt-12 max-w-4xl border-l border-[#C8A96A]/50 pl-5 text-xs leading-7 text-white/40">
              Depending on the service and agreed scope, work may be owner-led
              or delivered with an associated specialist or development team.
              The delivery arrangement is confirmed before engagement.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#090908] px-5 py-24 sm:px-10 lg:px-16 lg:py-36">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 55 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
            className="group relative mx-auto max-w-7xl overflow-hidden border border-[#C8A96A]/20 bg-[#12100D] px-7 py-16 sm:px-14 sm:py-24"
          >
            {/* Decorative rotating circles */}
            <motion.div
              animate={reducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -right-24 -top-36 h-[430px] w-[430px] rounded-full border border-[#C8A96A]/15"
            />

            <motion.div
              animate={reducedMotion ? {} : { rotate: -360 }}
              transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -right-10 -top-24 h-[330px] w-[330px] rounded-full border border-dashed border-[#C8A96A]/20"
            />

            <div className="pointer-events-none absolute -right-10 top-10 h-64 w-64 rounded-full bg-[#C8A96A]/10 blur-[100px]" />

            <div className="relative z-10 mx-auto max-w-3xl text-center">
              <Eyebrow>HAVE A PROJECT IN MIND?</Eyebrow>

              <h2 className="mt-8 font-serif text-4xl leading-tight text-[#F1EDE4] sm:text-6xl lg:text-7xl">
                Let's make your
                <br />
                <span className="italic text-[#C8A96A]">next move.</span>
              </h2>

              <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-white/45">
                Share your goals and requirements. Let's explore the right
                direction for your next project.
              </p>

              <Link
                to="/contact"
                className="group/button mt-10 inline-flex items-center gap-5 border border-[#C8A96A] bg-[#C8A96A] px-8 py-4 text-[10px] tracking-[0.18em] text-[#090908] transition-all duration-500 hover:bg-transparent hover:text-[#C8A96A]"
              >
                START A CONVERSATION
                <span className="transition-transform duration-300 group-hover/button:translate-x-2">
                  ↗
                </span>
              </Link>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  )
}

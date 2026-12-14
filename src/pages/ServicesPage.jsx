
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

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

const floaters = [
  { s: '§', x: '8%', y: '22%', d: 7 },
  { s: '∑', x: '48%', y: '14%', d: 9 },
  { s: '⌘', x: '56%', y: '78%', d: 8 },
  { s: '↗', x: '14%', y: '72%', d: 10 },
  { s: '✳', x: '92%', y: '18%', d: 6 },
]

const marqueeWords = [
  'BUSINESS STRATEGY',
  'FINANCIAL THINKING',
  'DIGITAL DEVELOPMENT',
  'CREATIVE GROWTH',
  'INTELLIGENT AUTOMATION',
]

/* ---------- REUSABLE COMPONENTS ---------- */

function Ring({
  className = '',
  duration = 30,
  reverse = false,
  dashed = false,
}) {
  return (
    <motion.div
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
      className={`absolute rounded-full border ${
        dashed ? 'border-dashed' : ''
      } border-[#C8A96A]/30 ${className}`}
    >
      <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#C8A96A] shadow-[0_0_18px_#C8A96A]" />
    </motion.div>
  )
}

function Glow({ className = '' }) {
  return (
    <motion.div
      animate={{
        scale: [0.85, 1.25, 0.85],
        opacity: [0.25, 0.6, 0.25],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`pointer-events-none absolute rounded-full bg-[#C8A96A]/25 blur-3xl ${className}`}
    />
  )
}

function Cube({ size = 150, duration = 22, reverse = false }) {
  const half = size / 2

  const faces = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(270deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ]

  const turn = reverse ? -360 : 360

  return (
    <div
      style={{
        perspective: 900,
        width: size,
        height: size,
      }}
    >
      <motion.div
        animate={{ rotateX: turn, rotateY: turn }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          transformStyle: 'preserve-3d',
          width: size,
          height: size,
          position: 'relative',
        }}
      >
        {faces.map((transform) => (
          <div
            key={transform}
            style={{
              transform,
              width: size,
              height: size,
              position: 'absolute',
              backfaceVisibility: 'visible',
            }}
            className="border border-[#C8A96A]/60 bg-[#C8A96A]/[0.06]"
          />
        ))}
      </motion.div>
    </div>
  )
}

function SplitText({ text, delay = 0, className = '' }) {
  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom"
          aria-hidden="true"
        >
          <motion.span
            initial={{ y: '115%', rotate: 8 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{
              duration: 0.9,
              delay: delay + i * 0.045,
              ease,
            }}
            className="inline-block"
          >
            {ch === ' ' ? '\u00A0' : ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.9,
        delay,
        ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ---------- HERO 3D VISUAL ---------- */

function HeroVisual() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center sm:max-w-[500px] lg:max-w-none">
      <Glow className="h-48 w-48 sm:h-64 sm:w-64 lg:h-72 lg:w-72" />

      <Ring
        className="h-[88%] w-[88%]"
        duration={50}
      />

      <Ring
        className="h-[68%] w-[68%]"
        duration={34}
        reverse
        dashed
      />

      <Ring
        className="h-[48%] w-[48%]"
        duration={25}
      />

      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 3, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative flex items-center justify-center"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        <Cube
          size={typeof window !== 'undefined' && window.innerWidth < 640 ? 85 : 145}
          duration={24}
        />

        <div className="absolute">
          <Cube
            size={typeof window !== 'undefined' && window.innerWidth < 640 ? 48 : 82}
            duration={15}
            reverse
          />
        </div>
      </motion.div>

      <motion.span
        animate={{ y: [0, -12, 0], opacity: [0.5, 1, 0.5] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute right-[17%] top-[18%] h-3 w-3 rounded-full bg-[#C8A96A] shadow-[0_0_20px_#C8A96A]"
      />

      <motion.span
        animate={{ y: [0, 12, 0], opacity: [0.4, 1, 0.4] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-[18%] left-[12%] h-3 w-3 rounded-full bg-[#C8A96A] shadow-[0_0_20px_#C8A96A]"
      />

      <span className="absolute right-[5%] top-[5%] font-serif text-3xl text-[#C8A96A]/25 sm:text-5xl">
        ✳
      </span>

      <span className="absolute bottom-[8%] left-[5%] font-serif text-3xl text-[#C8A96A]/25 sm:text-5xl">
        §
      </span>
    </div>
  )
}

/* ---------- SERVICE 3D VISUAL ---------- */

function TiltVisual({ service }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const rx = useSpring(
    useTransform(my, [-0.5, 0.5], [12, -12]),
    { stiffness: 140, damping: 16 }
  )

  const ry = useSpring(
    useTransform(mx, [-0.5, 0.5], [-14, 14]),
    { stiffness: 140, damping: 16 }
  )

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()

    if (!r.width || !r.height) return

    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const leave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div
      className="w-full min-w-0"
      style={{ perspective: 1100 }}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      <motion.div
        style={{
          rotateX: rx,
          rotateY: ry,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex min-h-[240px] w-full items-center justify-center overflow-hidden border border-[#C8A96A]/25 bg-[#14120F] sm:min-h-[300px] md:min-h-[340px]"
      >
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)',
            backgroundSize: '34px 34px',
          }}
        />

        <Glow className="h-32 w-32 sm:h-40 sm:w-40" />

        <Ring
          className="h-44 w-44 sm:h-60 sm:w-60 md:h-72 md:w-72"
          duration={28}
        />

        <Ring
          className="h-36 w-36 sm:h-44 sm:w-44 md:h-52 md:w-52"
          duration={18}
          reverse
          dashed
        />

        <Ring
          className="h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32"
          duration={12}
        />

        <motion.div
          style={{ transform: 'translateZ(60px)' }}
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative z-10 flex max-w-full flex-col items-center"
        >
          <motion.span
            initial={{ scale: 0.4, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease }}
            className="font-serif text-6xl text-[#E8D2A5] drop-shadow-[0_0_30px_rgba(200,169,106,0.45)] sm:text-8xl md:text-9xl"
          >
            {service.symbol}
          </motion.span>

          <div className="mt-5 flex max-w-full flex-wrap justify-center gap-2 px-3">
            {service.words.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.3 + i * 0.1,
                  duration: 0.5,
                  ease,
                }}
                className="border border-[#C8A96A]/30 bg-black/30 px-2 py-1 text-[7px] tracking-[0.12em] text-white/60 sm:text-[8px] sm:tracking-[0.2em]"
              >
                {word}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <span className="absolute right-3 top-3 font-serif text-xl text-[#C8A96A]/35 sm:right-5 sm:top-4 sm:text-3xl">
          {service.number}
        </span>

        <span className="absolute bottom-3 left-3 text-[7px] tracking-[0.15em] text-white/30 sm:bottom-4 sm:left-5 sm:text-[9px] sm:tracking-[0.2em]">
          FIELD OF EXPERTISE
        </span>
      </motion.div>
    </div>
  )
}

/* ---------- INTERACTIVE SERVICE EXPLORER ---------- */

function ServiceExplorer() {
  const [active, setActive] = useState(0)
  const s = services[active]

  return (
    <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14 xl:gap-16">

      {/* ALL SERVICE OPTIONS */}

      <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 lg:gap-0">
          {services.map((item, i) => {
            const on = i === active

            return (
              <motion.button
                key={item.number}
                type="button"
                onClick={() => setActive(i)}
                className={`group relative flex min-h-[76px] w-full min-w-0 items-center border-b px-3 py-4 text-left transition-all duration-300 sm:px-4 lg:min-h-[88px] lg:py-5 lg:pl-5 ${
                  on
                    ? 'border-[#C8A96A]/60 bg-[#C8A96A]/[0.06]'
                    : 'border-white/10 hover:bg-white/[0.03]'
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="rail"
                    className="absolute inset-y-0 left-0 w-[2px] bg-[#C8A96A] shadow-[0_0_14px_#C8A96A]"
                    transition={{ duration: 0.5, ease }}
                  />
                )}

                <span
                  className={`shrink-0 font-serif text-xl transition-colors sm:text-2xl ${
                    on
                      ? 'text-[#C8A96A]'
                      : 'text-white/25 group-hover:text-white/50'
                  }`}
                >
                  {item.number}
                </span>

                <span
                  className={`ml-4 min-w-0 flex-1 font-serif text-base leading-snug transition-all sm:text-lg lg:text-xl xl:text-2xl ${
                    on
                      ? 'text-[#F1EDE4] lg:translate-x-2'
                      : 'text-white/45 group-hover:text-white/80'
                  }`}
                >
                  {item.title}
                </span>

                <motion.span
                  animate={{
                    opacity: on ? 1 : 0.35,
                    x: on ? 0 : -5,
                  }}
                  className="ml-2 shrink-0 text-[#C8A96A]"
                >
                  ↗
                </motion.span>
              </motion.button>
            )
          })}
        </div>

        <p className="mt-4 text-[9px] tracking-[0.16em] text-white/25">
          SELECT A SERVICE TO EXPLORE
        </p>
      </div>

      {/* SELECTED SERVICE DETAILS */}

      <div className="min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={s.number}
            initial={{
              opacity: 0,
              y: 30,
              filter: 'blur(8px)',
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
            }}
            exit={{
              opacity: 0,
              y: -20,
              filter: 'blur(6px)',
            }}
            transition={{ duration: 0.5, ease }}
            className="min-w-0"
          >
            <span className="text-[10px] tracking-[0.24em] text-[#C8A96A]">
              {s.code}
            </span>

            <h3 className="mt-4 max-w-full break-words font-serif text-[clamp(1.8rem,6vw,3.5rem)] leading-tight">
              {s.title}
            </h3>

            <p className="mt-3 font-serif text-base italic text-[#C8A96A] sm:text-xl">
              {s.subtitle}
            </p>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/55 sm:leading-8">
              {s.description}
            </p>

            <div className="mt-7 sm:mt-8">
              <TiltVisual service={s} />
            </div>

            {/* INCLUDED SERVICES */}

            <div className="mt-8 sm:mt-9">
              <span className="text-[10px] tracking-[0.22em] text-[#C8A96A]">
                WHAT'S INCLUDED
              </span>

              <div className="mt-4 flex flex-wrap gap-2">
                {s.services.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{
                      opacity: 0,
                      scale: 0.8,
                      y: 12,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: 0.15 + i * 0.05,
                      duration: 0.45,
                      ease,
                    }}
                    whileHover={{
                      y: -4,
                      scale: 1.04,
                      borderColor: '#C8A96A',
                      color: '#E8D2A5',
                    }}
                    className="max-w-full cursor-default break-words border border-white/15 bg-white/[0.03] px-3 py-2 text-xs text-white/70 sm:px-3.5"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* DELIVERABLES */}

            <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-9 sm:grid-cols-2">
              {s.deliverables.map((d, i) => (
                <motion.div
                  key={d}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.3 + i * 0.08,
                    duration: 0.5,
                    ease,
                  }}
                  whileHover={{ y: -5 }}
                  className="flex min-w-0 items-start gap-3 border border-[#C8A96A]/15 bg-[#14120F] p-4 text-sm text-white/70 transition-colors hover:border-[#C8A96A]/50"
                >
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="shrink-0 text-[#C8A96A]"
                  >
                    ✦
                  </motion.span>

                  <span className="break-words">{d}</span>
                </motion.div>
              ))}
            </div>

            <p className="mt-7 border-l border-[#C8A96A]/45 pl-4 text-xs leading-6 text-white/40 sm:mt-8">
              {s.note}
            </p>

            <Link
              to={`/contact?service=${encodeURIComponent(s.title)}`}
              className="group/link mt-8 inline-flex max-w-full items-center gap-3 border-b border-[#C8A96A]/40 pb-3 text-[9px] tracking-[0.14em] text-[#C8A96A] transition-all hover:border-[#E8D2A5] hover:text-[#E8D2A5] sm:mt-9 sm:gap-4 sm:text-[10px] sm:tracking-[0.18em]"
            >
              DISCUSS THIS SERVICE

              <span className="text-base transition-transform duration-300 group-hover/link:translate-x-2">
                ↗
              </span>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ---------- MAIN SERVICES PAGE ---------- */

export default function ServicesPage() {
  const heroRef = useRef(null)

  const { scrollYProgress: page } = useScroll()

  const bar = useSpring(page, {
    stiffness: 120,
    damping: 24,
  })

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.1])

  const sx = useMotionValue(50)
  const sy = useMotionValue(40)

  const spot = useMotionTemplate`
    radial-gradient(
      520px circle at ${sx}% ${sy}%,
      rgba(200,169,106,0.2),
      transparent 65%
    )
  `

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()

    if (!r.width || !r.height) return

    sx.set(((e.clientX - r.left) / r.width) * 100)
    sy.set(((e.clientY - r.top) / r.height) * 100)
  }

  return (
    <>
      {/* SCROLL PROGRESS */}

      <motion.div
        style={{ scaleX: bar }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[#C8A96A] shadow-[0_0_12px_#C8A96A]"
      />

      <motion.main
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.7, ease }}
        className="w-full max-w-full overflow-x-clip bg-[#090908] text-[#F1EDE4]"
      >

        {/* HERO */}

        <section
          ref={heroRef}
          onMouseMove={onMove}
          className="relative flex min-h-screen items-center overflow-hidden border-b border-white/10 px-4 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32 md:px-10 lg:px-16 lg:pt-36"
        >
          <motion.div
            style={{ background: spot }}
            className="pointer-events-none absolute inset-0"
          />

          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="pointer-events-none absolute inset-0"
          >
            {floaters.map((f, i) => (
              <motion.span
                key={i}
                style={{ left: f.x, top: f.y }}
                animate={{
                  y: [0, -30, 0],
                  rotate: [0, 15, 0],
                }}
                transition={{
                  duration: f.d,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.6,
                }}
                className="absolute font-serif text-2xl text-[#C8A96A]/20 sm:text-5xl lg:text-7xl"
              >
                {f.s}
              </motion.span>
            ))}
          </motion.div>

          <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-4 xl:gap-8">

            {/* LEFT CONTENT */}

            <div className="relative z-10 min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease }}
              >
                <Eyebrow>15 / PROFESSIONAL SERVICES</Eyebrow>
              </motion.div>

              <h1 className="mt-7 max-w-full font-serif text-[clamp(2.8rem,9vw,7.5rem)] leading-[1.02] tracking-tight sm:mt-9 lg:text-[clamp(4rem,7vw,7.5rem)]">
                <span className="block pb-2">
                  <SplitText text="Ideas into" delay={0.2} />
                </span>

                <span className="block overflow-hidden pb-3">
                  <motion.span
                    initial={{ y: '110%' }}
                    animate={{
                      y: 0,
                      backgroundPosition: ['0% 50%', '200% 50%'],
                    }}
                    transition={{
                      y: {
                        duration: 1.1,
                        delay: 0.8,
                        ease,
                      },
                      backgroundPosition: {
                        duration: 5,
                        repeat: Infinity,
                        ease: 'linear',
                      },
                    }}
                    className="inline-block bg-gradient-to-r from-[#C8A96A] via-[#F6E7C1] to-[#C8A96A] bg-[length:200%_100%] bg-clip-text italic text-transparent"
                  >
                    action.
                  </motion.span>
                </span>
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 1.1,
                  ease,
                }}
                className="mt-8 flex w-full max-w-3xl flex-col justify-between gap-6 border-t border-white/10 pt-6 sm:mt-12 sm:flex-row sm:items-end sm:gap-8 sm:pt-7"
              >
                <p className="max-w-md text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
                  From business foundations to digital innovation, explore
                  professional services designed to support ideas, operations
                  and growth.
                </p>

                <a
                  href="#service-list"
                  className="inline-flex w-fit shrink-0 items-center gap-4 text-[10px] tracking-[0.2em] text-[#C8A96A]"
                >
                  EXPLORE SERVICES

                  <motion.span
                    animate={{ y: [0, 8, 0] }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                    }}
                  >
                    ↓
                  </motion.span>
                </a>
              </motion.div>
            </div>

            {/* RIGHT 3D VISUAL */}

            <motion.div
              initial={{ opacity: 0, scale: 0.85, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{
                duration: 1.2,
                delay: 0.4,
                ease,
              }}
              className="relative z-0 mx-auto w-full min-w-0 max-w-[480px] lg:max-w-none"
            >
              <HeroVisual />
            </motion.div>
          </div>
        </section>

        {/* MARQUEE */}

        <section className="overflow-hidden border-b border-white/10 bg-[#100F0C] py-4 sm:py-5">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 26,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="flex w-max whitespace-nowrap"
          >
            {[0, 1].map((r) => (
              <div
                key={r}
                className="flex items-center gap-7 pr-7 sm:gap-10 sm:pr-10"
              >
                {marqueeWords.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-7 text-[8px] tracking-[0.16em] text-white/40 sm:gap-10 sm:text-[10px] sm:tracking-[0.25em]"
                  >
                    {t}

                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      className="text-[#C8A96A]"
                    >
                      ✳
                    </motion.span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </section>

        {/* INTRO */}

        <section className="relative overflow-hidden bg-[#0D0C0A] px-4 py-16 sm:px-8 sm:py-20 md:px-10 md:py-24 lg:px-16 lg:py-32">
          <Ring
            className="-left-40 top-10 h-96 w-96"
            duration={70}
            dashed
          />

          <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 sm:gap-10 md:grid-cols-[0.7fr_1.3fr]">
            <Eyebrow>THE APPROACH</Eyebrow>

            <Reveal>
              <h2 className="max-w-4xl font-serif text-3xl leading-[1.2] sm:text-5xl lg:text-6xl">
                Different challenges.
                <br />
                <span className="italic text-[#C8A96A]">
                  One clear direction.
                </span>
              </h2>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.2,
                  delay: 0.3,
                  ease,
                }}
                className="mt-8 h-px w-40 origin-left bg-[#C8A96A]"
              />

              <p className="mt-7 max-w-2xl text-sm leading-7 text-white/45 sm:leading-8">
                Every engagement begins with understanding the requirement,
                defining the scope and agreeing on the right delivery approach.
                The focus is on clear communication and purposeful execution.
              </p>
            </Reveal>
          </div>
        </section>

        {/* AREAS OF EXPERTISE */}

        <section
          id="service-list"
          className="scroll-mt-20 overflow-hidden bg-[#100F0D] px-4 py-14 sm:px-8 sm:py-16 md:px-10 lg:px-16 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-10 flex min-w-0 flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:mb-14 sm:flex-row sm:items-end sm:pb-10">
              <div className="min-w-0">
                <Eyebrow>WHAT CAN BE BUILT TOGETHER</Eyebrow>

                <h2 className="mt-5 font-serif text-3xl sm:text-5xl">
                  Areas of{' '}
                  <span className="italic text-[#C8A96A]">
                    expertise.
                  </span>
                </h2>
              </div>

              <span className="shrink-0 text-[9px] tracking-[0.2em] text-white/35 sm:text-[10px]">
                05 SERVICE AREAS
              </span>
            </Reveal>

            <ServiceExplorer />
          </div>
        </section>

        {/* PROCESS */}

        <section className="relative overflow-hidden border-y border-white/10 bg-[#0B0A09] px-4 py-16 sm:px-8 sm:py-20 md:px-10 md:py-24 lg:px-16 lg:py-32">
          <Ring
            className="-right-32 top-10 h-96 w-96"
            duration={60}
            dashed
          />

          <div className="relative mx-auto max-w-7xl">
            <Eyebrow>HOW WE WORK</Eyebrow>

            <Reveal>
              <h2 className="mt-7 max-w-2xl font-serif text-3xl leading-tight sm:text-5xl lg:text-6xl">
                The right people.
                <br />
                <span className="italic text-[#C8A96A]">
                  The right process.
                </span>
              </h2>
            </Reveal>

            <div className="relative mt-10 grid grid-cols-1 gap-4 sm:mt-16 sm:gap-5 md:grid-cols-3 md:gap-6">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease }}
                className="absolute inset-x-0 top-0 hidden h-px origin-left bg-gradient-to-r from-[#C8A96A] to-transparent md:block"
              />

              {steps.map((st, i) => (
                <motion.div
                  key={st.number}
                  initial={{
                    opacity: 0,
                    y: 60,
                    rotateX: -15,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.15,
                    ease,
                  }}
                  whileHover={{ y: -10 }}
                  className="group min-w-0 border border-white/10 bg-[#100F0C] p-5 pt-7 transition-colors duration-500 hover:border-[#C8A96A]/50 sm:p-8 sm:pt-10"
                >
                  <span className="font-serif text-5xl text-[#C8A96A]/40 transition-colors duration-500 group-hover:text-[#C8A96A]">
                    {st.number}
                  </span>

                  <h3 className="mt-6 font-serif text-2xl sm:text-3xl">
                    {st.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/45">
                    {st.text}
                  </p>
                </motion.div>
              ))}
            </div>

            <p className="mt-8 max-w-4xl border-l border-[#C8A96A]/50 pl-5 text-xs leading-7 text-white/40 sm:mt-12">
              Depending on the service and agreed scope, work may be owner-led
              or delivered with an associated specialist or development team.
              The delivery arrangement is confirmed before engagement.
            </p>
          </div>
        </section>

        {/* CTA */}

        <section className="bg-[#090908] px-4 py-16 sm:px-8 sm:py-20 md:px-10 md:py-24 lg:px-16 lg:py-36">
          <motion.div
            initial={{ opacity: 0, y: 55, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
            className="relative mx-auto max-w-7xl overflow-hidden border border-[#C8A96A]/25 bg-[#12100D] px-4 py-12 sm:px-8 sm:py-16 md:px-14 md:py-24"
          >
            <Ring
              className="-right-24 -top-36 h-[430px] w-[430px]"
              duration={55}
            />

            <Ring
              className="-bottom-36 -left-24 h-[360px] w-[360px]"
              duration={45}
              reverse
              dashed
            />

            <Glow className="left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2" />

            <div className="relative z-10 mx-auto max-w-3xl text-center">
              <Eyebrow>HAVE A PROJECT IN MIND?</Eyebrow>

              <h2 className="mt-7 font-serif text-[clamp(2.2rem,8vw,4.5rem)] leading-tight sm:mt-8 sm:text-6xl lg:text-7xl">
                Let's make your
                <br />
                <span className="italic text-[#C8A96A]">
                  next move.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/45 sm:mt-7 sm:leading-8">
                Share your goals and requirements. Let's explore the right
                direction for your next project.
              </p>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mt-9 inline-block sm:mt-10"
              >
                <motion.div
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Link
                    to="/contact"
                    className="group/button inline-flex max-w-full items-center justify-center gap-3 border border-[#C8A96A] bg-[#C8A96A] px-4 py-4 text-center text-[9px] tracking-[0.12em] text-[#090908] transition-all duration-500 hover:bg-transparent hover:text-[#C8A96A] sm:gap-5 sm:px-8 sm:text-[10px] sm:tracking-[0.18em]"
                  >
                    START A CONVERSATION

                    <span className="transition-transform duration-300 group-hover/button:translate-x-2">
                      ↗
                    </span>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </motion.main>

      <Footer />
    </>
  )
}

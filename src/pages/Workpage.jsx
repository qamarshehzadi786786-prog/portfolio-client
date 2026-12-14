import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
// import Cursor from '../components/Cursor'
import Footer from '../components/Footer'

const ease = [0.22, 1, 0.36, 1]

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const focusAreas = [
  {
    title: 'Finance',
    line: 'Read value before the market does.',
    text: 'Numbers tell the truth to anyone who asks hard questions. I study how capital moves, how risk gets priced, and how disciplined decisions compound into lasting growth.',
    tags: ['Financial thinking', 'Analysis', 'Strategy'],
    visual: 'bars',
  },
  {
    title: 'Entrepreneurship',
    line: 'Ideas are cheap. Execution is rare.',
    text: 'The moment a concept becomes a commitment is where real understanding starts. Build it, test it, break it, ship it. Everything else is theory.',
    tags: ['Business', 'Initiative', 'Growth'],
    visual: 'steps',
  },
  {
    title: 'Innovation',
    line: 'Break the pattern. Build the next one.',
    text: 'The obvious answer is already taken. I look for the angle nobody is watching and turn bold perspectives into progress that holds up.',
    tags: ['Research', 'Ideas', 'Possibilities'],
    visual: 'orbit',
  },
]

const principles = [
  {
    word: 'Curious',
    icon: 'search',
    text: 'Ask sharper questions. Chase the unfamiliar. Treat every field as a teacher.',
  },
  {
    word: 'Contrarian',
    icon: 'split',
    text: 'What everyone accepts is where the biggest openings hide. Challenge it.',
  },
  {
    word: 'Committed',
    icon: 'target',
    text: 'Conviction without action is noise. Turn direction into work, and work into results.',
  },
]

const statement =
  'Most people pick one field and stay there. I work where finance, enterprise and invention overlap, because that is where the unfair advantages are made.'
const goldWords = ['finance,', 'enterprise', 'invention', 'unfair', 'advantages']

/* ------------------------------------------------------------------ */
/* Shared reveals                                                      */
/*                                                                     */
/* NOTE: the in-view trigger is always attached to a wrapper that is   */
/* NOT translated or clipped. Observing the moved element itself made  */
/* it invisible to the observer, so it never revealed.                 */
/* ------------------------------------------------------------------ */

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 40, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

function MaskLine({ children, delay = 0, className = '', inView = false }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.3 })
  const show = inView ? seen : true
  return (
    <span ref={ref} className="block overflow-hidden pb-[0.1em]">
      <motion.span
        className={`block ${className}`}
        initial={reduce ? false : { y: '112%', rotate: 3 }}
        animate={show ? { y: 0, rotate: 0 } : { y: '112%', rotate: 3 }}
        transition={{ duration: 1.15, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function SplitLetters({ text, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.4 })
  return (
    <span ref={ref} className={`inline-block ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: '120%', rotate: 8 }}
            animate={seen ? { y: 0, rotate: 0 } : { y: '120%', rotate: 8 }}
            transition={{ duration: 0.9, delay: delay + i * 0.045, ease }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

function Shimmer({ children }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className="bg-clip-text text-transparent"
      style={{
        backgroundImage: 'linear-gradient(90deg,#C9A45C 0%,#F3E3B8 50%,#C9A45C 100%)',
        backgroundSize: '200% 100%',
      }}
      animate={reduce ? {} : { backgroundPosition: ['0% 0%', '200% 0%'] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
    >
      {children}
    </motion.span>
  )
}

/* ------------------------------------------------------------------ */
/* Hero: a growth curve that draws itself, with the three fields       */
/* plotted as points on it                                             */
/* ------------------------------------------------------------------ */

const curve =
  'M0 450 C150 450 250 400 400 360 C550 320 650 300 780 220 C900 150 1020 110 1160 50'

const nodes = [
  { name: 'Finance', x: 400, y: 360, at: 1.1 },
  { name: 'Entrepreneurship', x: 780, y: 220, at: 1.9 },
  { name: 'Innovation', x: 1160, y: 50, at: 2.7 },
]

function GrowthCurve() {
  const reduce = useReducedMotion()
  return (
    <div className="relative w-full" style={{ aspectRatio: '1200 / 500' }}>
      <svg viewBox="0 0 1200 500" fill="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C9A45C" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#C9A45C" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[100, 200, 300, 400].map((y) => (
          <line
            key={y}
            x1="0"
            x2="1200"
            y1={y}
            y2={y}
            stroke="currentColor"
            className="text-line"
            strokeDasharray="2 8"
          />
        ))}

        <motion.path
          d={`${curve} L1160 500 L0 500 Z`}
          fill="url(#areaFill)"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 1.8, ease }}
        />
        <motion.path
          d={curve}
          stroke="#C9A45C"
          strokeWidth="2"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3.1, delay: 0.5, ease: [0.45, 0, 0.2, 1] }}
        />

        {nodes.map((n) => (
          <g key={n.name}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="7"
              fill="#C9A45C"
              initial={reduce ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              style={{ transformOrigin: `${n.x}px ${n.y}px` }}
              transition={{ delay: n.at, type: 'spring', stiffness: 260, damping: 14 }}
            />
            {!reduce && (
              <motion.circle
                cx={n.x}
                cy={n.y}
                r="7"
                stroke="#C9A45C"
                strokeWidth="1"
                fill="none"
                style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                animate={{ scale: [1, 3.4], opacity: [0.7, 0] }}
                transition={{ delay: n.at + 0.4, duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
              />
            )}
          </g>
        ))}
      </svg>

      {nodes.map((n) => (
        <motion.span
          key={n.name}
          initial={reduce ? false : { opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: n.at + 0.15, duration: 0.8, ease }}
          className="absolute -translate-y-full whitespace-nowrap pb-3 pr-4 font-serif text-sm text-ink md:text-2xl"
          style={{ right: `${100 - (n.x / 1200) * 100}%`, top: `${(n.y / 500) * 100}%` }}
        >
          {n.name}
        </motion.span>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Scroll-lit statement                                                */
/* ------------------------------------------------------------------ */

function Word({ children, range, progress, gold }) {
  const reduce = useReducedMotion()
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <motion.span style={{ opacity: reduce ? 1 : opacity }} className={gold ? 'text-gold' : ''}>
      {children}{' '}
    </motion.span>
  )
}

function Statement() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = statement.split(' ')
  return (
    <section ref={ref} className="px-6 py-32 md:px-12 md:py-48 lg:px-20">
      <p className="mx-auto max-w-5xl font-serif text-4xl leading-[1.15] tracking-tight md:text-6xl lg:text-7xl">
        {words.map((w, i) => (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[i / words.length, Math.min((i + 1.5) / words.length, 1)]}
            gold={goldWords.includes(w)}
          >
            {w}
          </Word>
        ))}
      </p>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Accordion of fields                                                 */
/* ------------------------------------------------------------------ */

function Visual({ type }) {
  const reduce = useReducedMotion()
  const common = { className: 'h-full w-full', viewBox: '0 0 200 140', fill: 'none', 'aria-hidden': true }

  if (type === 'bars') {
    const h = [40, 62, 50, 88, 120]
    return (
      <svg {...common}>
        {h.map((v, i) => (
          <motion.rect
            key={i}
            x={14 + i * 36}
            width="22"
            rx="2"
            fill="#C9A45C"
            fillOpacity={0.25 + i * 0.15}
            initial={reduce ? false : { y: 140, height: 0 }}
            animate={{ y: 140 - v, height: v }}
            transition={{ duration: 0.9, delay: 0.25 + i * 0.1, ease }}
          />
        ))}
      </svg>
    )
  }

  if (type === 'steps') {
    return (
      <svg {...common}>
        <motion.path
          d="M10 130 H50 V100 H90 V70 H130 V40 H170 V10"
          stroke="#C9A45C"
          strokeWidth="2"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, delay: 0.25, ease }}
        />
        <motion.circle
          cx="170"
          cy="10"
          r="6"
          fill="#C9A45C"
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          style={{ transformOrigin: '170px 10px' }}
          transition={{ delay: 1.4, type: 'spring', stiffness: 260, damping: 14 }}
        />
      </svg>
    )
  }

  return (
    <svg {...common}>
      {[24, 46, 68].map((r, i) => (
        <motion.circle
          key={r}
          cx="100"
          cy="70"
          r={r}
          stroke="#C9A45C"
          strokeOpacity={0.5 - i * 0.12}
          initial={reduce ? false : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={{ transformOrigin: '100px 70px' }}
          transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease }}
        />
      ))}
      <motion.g
        style={{ transformOrigin: '100px 70px' }}
        animate={reduce ? {} : { rotate: 360 }}
        transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="168" cy="70" r="5" fill="#C9A45C" />
      </motion.g>
      <circle cx="100" cy="70" r="4" fill="#C9A45C" />
    </svg>
  )
}

function FieldRow({ item, open, onToggle }) {
  const reduce = useReducedMotion()
  return (
    <div className="border-b border-line">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-6 py-8 text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold md:py-12"
      >
        <span
          className={`font-serif text-5xl tracking-tight transition-all duration-500 md:text-8xl ${
            open ? 'translate-x-0 text-gold' : 'text-ink/40 group-hover:translate-x-3 group-hover:text-ink'
          }`}
        >
          {item.title}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.5, ease }}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 text-2xl text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-bg"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? {} : { height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            className="overflow-hidden"
          >
            <div className="grid gap-10 pb-14 md:grid-cols-[1.2fr_1fr_.6fr] md:items-end">
              <div>
                <p className="font-serif text-2xl leading-snug text-ink md:text-4xl">{item.line}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {item.tags.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease }}
                      className="rounded-full border border-gold/40 px-4 py-2 text-xs text-gold"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
              <p className="max-w-md text-base leading-8 text-mute">{item.text}</p>
              <div className="h-32 w-full max-w-[220px] md:justify-self-end">
                <Visual type={item.visual} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* PRINCIPLES (premium)                                                */
/* ------------------------------------------------------------------ */

function RuleIcon({ type }) {
  const reduce = useReducedMotion()
  const draw = (delay) => ({
    initial: reduce ? false : { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 1.4, delay, ease },
  })
  const p = { stroke: '#C9A45C', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }

  return (
    <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
      {type === 'search' && (
        <>
          <motion.circle cx="34" cy="34" r="20" {...p} {...draw(0.3)} />
          <motion.path d="M49 49 L70 70" {...p} {...draw(0.9)} />
        </>
      )}
      {type === 'split' && (
        <>
          <motion.path d="M8 40 H34" {...p} {...draw(0.3)} />
          <motion.path d="M34 40 L68 14 M58 14 H68 V24" {...p} {...draw(0.8)} />
          <motion.path d="M34 40 L68 66 M58 66 H68 V56" {...p} {...draw(1)} />
        </>
      )}
      {type === 'target' && (
        <>
          <motion.circle cx="40" cy="40" r="32" {...p} {...draw(0.2)} />
          <motion.circle cx="40" cy="40" r="19" {...p} {...draw(0.5)} />
          <motion.circle cx="40" cy="40" r="6" {...p} fill="#C9A45C" {...draw(0.8)} />
        </>
      )}
    </svg>
  )
}

function RuleCard({ item, index }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mx}% ${my}%, rgba(201,164,92,0.18), transparent 70%)`
  const onMove = (e) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 100)
    my.set(((e.clientY - r.top) / r.height) * 100)
  }

  return (
    <motion.article
      onMouseMove={onMove}
      initial={reduce ? false : { opacity: 0, y: 90, rotateX: 16 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, delay: index * 0.18, ease }}
      whileHover={reduce ? {} : { y: -12 }}
      style={{ transformPerspective: 1000 }}
      className={`group relative ${index === 1 ? 'md:mt-14' : ''}`}
    >
      {/* animated gold edge */}
      <div className="relative overflow-hidden bg-line p-px">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <motion.div
            className="h-[760px] w-[760px] shrink-0 opacity-40 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0%, transparent 72%, #C9A45C 88%, transparent 100%)',
            }}
            animate={reduce ? {} : { rotate: 360 }}
            transition={{ duration: 7 + index * 1.5, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        <div className="relative flex min-h-[470px] flex-col overflow-hidden bg-bg p-8 md:p-10">
          {/* spotlight */}
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: spotlight }}
          />
          {/* shine sweep on hover */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent transition-transform duration-[1100ms] ease-out group-hover:translate-x-[450%]" />

          {/* icon */}
          <div className="relative h-20 w-20">
            {!reduce && (
              <motion.span
                className="absolute inset-0 rounded-full border border-gold/40"
                animate={{ scale: [1, 1.7], opacity: [0.6, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut', delay: index * 0.4 }}
              />
            )}
            <motion.div
              className="h-full w-full rounded-full border border-gold/30 p-4"
              animate={reduce ? {} : { rotate: [0, 6, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <RuleIcon type={item.icon} />
            </motion.div>
          </div>

          <div className="relative mt-auto pt-20">
            <h3 className="font-serif text-4xl leading-none tracking-tight text-ink transition-colors duration-500 group-hover:text-gold md:text-5xl">
              <SplitLetters text={item.word} delay={0.2 + index * 0.18} />
            </h3>
            <motion.span
              className="mt-5 block h-px origin-left bg-gold"
              initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.6 + index * 0.18, ease }}
            />
            <p className="mt-5 max-w-xs text-base leading-7 text-mute">{item.text}</p>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

function Principles() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgX = useTransform(scrollYProgress, [0, 1], ['10%', '-35%'])
  const blobY = useTransform(scrollYProgress, [0, 1], [-80, 80])

  return (
    <section ref={ref} className="relative overflow-hidden border-y border-line px-6 py-28 md:px-12 md:py-40 lg:px-20">
      {/* aurora */}
      <motion.div
        aria-hidden="true"
        style={reduce ? {} : { y: blobY }}
        className="pointer-events-none absolute -left-40 top-10 h-[480px] w-[480px] rounded-full bg-gold/[0.06] blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-gold/[0.05] blur-3xl"
        animate={reduce ? {} : { scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* giant parallax word */}
      <motion.div
        aria-hidden="true"
        style={reduce ? {} : { x: bgX }}
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-serif text-[26vw] leading-none text-transparent"
      >
        <span style={{ WebkitTextStroke: '1px rgba(201,164,92,.12)' }}>RULES · RULES · RULES</span>
      </motion.div>

      <div className="relative mx-auto max-w-7xl">
        <h2 className="max-w-4xl font-serif text-4xl leading-[1.1] tracking-tight md:text-7xl">
          <MaskLine inView>How I work:</MaskLine>
          <MaskLine inView delay={0.15}>
            <Shimmer>three rules, no exceptions.</Shimmer>
          </MaskLine>
        </h2>
        <motion.span
          className="mt-8 block h-px origin-left bg-gradient-to-r from-gold via-gold/40 to-transparent"
          initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.5, ease }}
        />

        <div className="mt-16 grid gap-6 md:mt-24 lg:grid-cols-3" style={{ perspective: 1200 }}>
          {principles.map((p, i) => (
            <RuleCard key={p.word} item={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* CLOSING (premium)                                                   */
/* ------------------------------------------------------------------ */

function MagneticCTA() {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 14 })
  const sy = useSpring(y, { stiffness: 180, damping: 14 })

  const onMove = (e) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div className="inline-block p-6" onMouseMove={onMove} onMouseLeave={reset}>
      <motion.div style={{ x: sx, y: sy }} className="relative h-64 w-64 md:h-72 md:w-72">
        {/* rotating text ring */}
        <motion.div
          className="absolute inset-0"
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        >
          <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
            <defs>
              <path id="ctaRing" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text fill="#C9A45C" fillOpacity="0.8" fontSize="9.5" letterSpacing="3">
              <textPath href="#ctaRing" textLength="510" lengthAdjust="spacing">
                LET’S BUILD SOMETHING BOLD • LET’S BUILD SOMETHING BOLD •
              </textPath>
            </text>
          </svg>
        </motion.div>

        {/* centre button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Link
            to="/contact"
            className="group relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border border-gold/70 text-center text-sm font-medium text-gold transition-colors duration-500 hover:text-bg focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold md:h-40 md:w-40"
          >
            <span className="absolute inset-0 translate-y-full rounded-full bg-gold transition-transform duration-500 ease-out group-hover:translate-y-0" />
            <span className="relative px-5 leading-snug">Start a conversation</span>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

function Closing() {
  const reduce = useReducedMotion()
  return (
    <section className="relative overflow-hidden px-6 py-32 text-center md:px-12 md:py-48 lg:px-20">
      {/* aurora */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/3 h-[420px] w-[420px] rounded-full bg-gold/[0.07] blur-3xl"
        animate={reduce ? {} : { x: [0, 80, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-[380px] w-[380px] rounded-full bg-gold/[0.05] blur-3xl"
        animate={reduce ? {} : { x: [0, -70, 0], y: [0, 50, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* orbit rings with travelling dots */}
      {[620, 900].map((size, i) => (
        <motion.div
          key={size}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-gold/10"
          style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
          animate={reduce ? {} : { rotate: i === 0 ? 360 : -360 }}
          transition={{ duration: 40 + i * 20, repeat: Infinity, ease: 'linear' }}
        >
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
        </motion.div>
      ))}

      <div className="relative mx-auto max-w-5xl">
        <h2 className="font-serif text-5xl leading-[1.02] tracking-tight md:text-[8rem]">
          <MaskLine inView>Bring me the</MaskLine>
          <MaskLine inView delay={0.15}>
            <Shimmer>hard problem.</Shimmer>
          </MaskLine>
        </h2>
        <Reveal delay={0.3}>
          <p className="mx-auto mt-8 max-w-md text-base leading-8 text-mute">
            Open to bold ideas, sharp feedback and people who build.
          </p>
          <div className="mt-8">
            <MagneticCTA />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Ticker                                                              */
/* ------------------------------------------------------------------ */

function Ticker() {
  const reduce = useReducedMotion()
  const items = ['Finance', 'Entrepreneurship', 'Innovation']
  return (
    <div className="overflow-hidden border-y border-line py-6" aria-hidden="true">
      <motion.div
        className="flex w-max gap-12 whitespace-nowrap"
        animate={reduce ? {} : { x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex gap-12">
            {items.map((w) => (
              <span
                key={w}
                className="font-serif text-4xl italic text-transparent md:text-6xl"
                style={{ WebkitTextStroke: '1px rgba(201,164,92,.5)' }}
              >
                {w}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function WorkPage() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(0)

  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const curveY = useTransform(scrollYProgress, [0, 1], [0, 60])

  return (
    <>
      {/* <Cursor /> */}

      <main className="min-w-0 overflow-hidden bg-bg text-ink">
        {/* HERO */}
        <section ref={heroRef} className="relative px-6 pb-16 pt-36 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <motion.h1
              style={reduce ? {} : { y: textY }}
              className="font-serif text-[clamp(3.6rem,11vw,10.5rem)] leading-[.9] tracking-[-.045em]"
            >
              <MaskLine delay={0.1}>Value is made.</MaskLine>
              <MaskLine delay={0.28} className="text-gold">
                Not found.
              </MaskLine>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease }}
              className="mt-8 max-w-xl text-lg leading-8 text-mute md:text-xl"
            >
              Finance, entrepreneurship and innovation. Three disciplines I use
              to turn curiosity into compounding results.
            </motion.p>

            <motion.div style={reduce ? {} : { y: curveY }} className="mt-12 md:mt-6">
              <GrowthCurve />
            </motion.div>
          </div>
        </section>

        <Ticker />

        <Statement />

        {/* FIELDS */}
        <section id="focus" className="scroll-mt-24 px-6 pb-32 md:px-12 md:pb-44 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="font-serif text-4xl tracking-tight md:text-6xl">
                Three fields. <span className="text-gold">One edge.</span>
              </h2>
              <p className="max-w-xs text-sm leading-7 text-mute">
                Select a field to see how I think about it.
              </p>
            </Reveal>

            <div className="border-t border-line">
              {focusAreas.map((item, i) => (
                <FieldRow
                  key={item.title}
                  item={item}
                  open={open === i}
                  onToggle={() => setOpen(open === i ? -1 : i)}
                />
              ))}
            </div>
          </div>
        </section>

        <Principles />

        <Closing />
      </main>

      <Footer />
    </>
  )
}
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import Eyebrow from '../components/Eyebrow'

const ease = [0.22, 1, 0.36, 1]

/* ------------------------------------------------------------------ */
/* IMAGE: the first "img" file in src/assets (img1 / img 1 / Img-1...) */
/* is picked automatically, in any sub-folder of src/assets.           */
/* ------------------------------------------------------------------ */

const found = import.meta.glob(
  ['../assets/**/[iI][mM][gG]*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}'],
  { eager: true, import: 'default' }
)

const portrait = Object.entries(found)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src)[0]

// "About me" button destination (change if your route is different)
const ABOUT_LINK = '/about'

const focus = ['Finance', 'Entrepreneurship', 'Innovation']
const bandWords = ['M Asif Sahil', 'Finance', 'Entrepreneurship', 'Innovation']

/* ------------------------------------------------------------------ */
/* Square portrait                                                     */
/* ------------------------------------------------------------------ */

function Corner({ className, delay }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden="true"
      className={`absolute h-7 w-7 border-gold ${className}`}
      initial={reduce ? false : { opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay, ease }}
    />
  )
}

function SquarePortrait() {
  const reduce = useReducedMotion()

  // soft 3D tilt that follows the cursor
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotY = useSpring(mx, { stiffness: 110, damping: 16 })
  const rotX = useSpring(my, { stiffness: 110, damping: 16 })
  const onMove = (e) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 14)
    my.set(-((e.clientY - r.top) / r.height - 0.5) * 14)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div
      className="relative mx-auto aspect-square"
      style={{ width: 'min(60vh, 500px)', perspective: 1000 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.div
        className="relative h-full w-full"
        style={reduce ? {} : { rotateX: rotX, rotateY: rotY }}
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3, ease }}
      >
        {/* glow */}
        <motion.div
          aria-hidden="true"
          className="absolute -inset-[10%] rounded-full bg-gold/[0.15] blur-[80px]"
          animate={reduce ? {} : { scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* offset echo frame that drifts */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl border border-gold/40"
          initial={reduce ? false : { opacity: 0, x: 0, y: 0 }}
          animate={reduce ? { opacity: 1, x: 16, y: 16 } : { opacity: 1, x: [14, 24, 14], y: [14, 24, 14] }}
          transition={reduce ? {} : { opacity: { duration: 1, delay: 0.8 }, x: { duration: 7, repeat: Infinity, ease: 'easeInOut' }, y: { duration: 7, repeat: Infinity, ease: 'easeInOut' } }}
        />

        {/* photo */}
        <motion.div
          className="relative h-full w-full overflow-hidden rounded-2xl border border-gold/30 bg-bg"
          initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
          animate={{ clipPath: 'inset(0 0% 0 0)' }}
          transition={{ duration: 1.3, delay: 0.4, ease }}
        >
          {portrait ? (
            <motion.img
              src={portrait}
              alt="M Asif Sahil"
              draggable={false}
              className="h-full w-full object-cover object-top"
              initial={reduce ? false : { scale: 1.3 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, delay: 0.4, ease }}
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              style={{ background: 'radial-gradient(circle at 50% 35%, rgba(201,164,92,.28), transparent 60%), #0b0b0b' }}
            >
              <span className="font-serif text-8xl text-gold/50">AS</span>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/80 to-transparent" />
          <div className="absolute inset-0 bg-gold/[0.04] mix-blend-soft-light" />

          {/* scanning line that sweeps down now and then */}
          {!reduce && (
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-0 h-px bg-gold shadow-[0_0_18px_4px_rgba(201,164,92,0.55)]"
              initial={{ top: '-2%', opacity: 0 }}
              animate={{ top: ['-2%', '102%'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3.2, delay: 1.8, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
            />
          )}
        </motion.div>

        {/* gold corner brackets */}
        <Corner className="-left-2 -top-2 border-l-2 border-t-2" delay={1.0} />
        <Corner className="-right-2 -top-2 border-r-2 border-t-2" delay={1.1} />
        <Corner className="-bottom-2 -left-2 border-b-2 border-l-2" delay={1.2} />
        <Corner className="-bottom-2 -right-2 border-b-2 border-r-2" delay={1.3} />

        {/* dot travelling around the frame */}
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute -ml-1 -mt-1 h-2 w-2 rounded-full bg-gold shadow-[0_0_14px_4px_rgba(201,164,92,0.6)]"
            animate={{ left: ['0%', '100%', '100%', '0%', '0%'], top: ['0%', '0%', '100%', '100%', '0%'] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          />
        )}
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Name letters: spring in, lift on hover, and drift with the scroll   */
/* ------------------------------------------------------------------ */

function LetterChar({ ch, i, delay, progress }) {
  const reduce = useReducedMotion()
  const dir = i % 2 ? 1 : -1
  const y = useTransform(progress, [0, 1], [0, dir * (26 + (i % 3) * 16)])
  const rotate = useTransform(progress, [0, 1], [0, dir * 12])

  return (
    <motion.span
      aria-hidden="true"
      className="inline-block cursor-default"
      initial={reduce ? false : { opacity: 0, y: 80, rotate: 10 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 130, damping: 14, delay: delay + i * 0.06 }}
      whileHover={reduce ? {} : { y: -12, color: '#C9A45C', transition: { duration: 0.25, delay: 0 } }}
    >
      {/* inner layer carries the scroll movement so it never fights the hover */}
      <motion.span className="inline-block" style={reduce ? {} : { y, rotate }}>
        {ch}
      </motion.span>
    </motion.span>
  )
}

function Letters({ text, delay = 0, progress }) {
  return (
    <span aria-label={text}>
      {text.split('').map((ch, i) =>
        ch === ' ' ? (
          <span key={i} className="inline-block w-[0.28em]" aria-hidden="true" />
        ) : (
          <LetterChar key={i} ch={ch} i={i} delay={delay} progress={progress} />
        )
      )}
    </span>
  )
}

function RotatingFocus() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((v) => (v + 1) % focus.length), 2600)
    return () => clearInterval(t)
  }, [reduce])

  return (
    <p className="flex flex-wrap items-baseline gap-x-4 text-[11px] uppercase tracking-[0.3em] text-mute">
      <span>Currently exploring</span>
      <span className="relative inline-block h-9 overflow-hidden align-bottom font-serif text-3xl normal-case italic tracking-normal text-gold">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={focus[i]}
            className="block"
            initial={reduce ? false : { y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? {} : { y: '-100%', opacity: 0 }}
            transition={{ duration: 0.55, ease }}
          >
            {focus[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  )
}

/* clean, quiet band of names along the bottom */
function Band() {
  const reduce = useReducedMotion()
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-line py-4"
      style={{
        WebkitMaskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
        maskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
      }}
    >
      <motion.div
        className="flex w-max items-center whitespace-nowrap"
        animate={reduce ? {} : { x: ['0%', '-50%'] }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center">
            {bandWords.map((w, i) => (
              <span key={w} className="flex items-center">
                <span
                  className={`px-8 text-xs uppercase tracking-[0.4em] md:px-12 md:text-[13px] ${
                    i === 0 ? 'text-ink' : 'text-mute'
                  }`}
                >
                  {w}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ */

export default function Hero() {
  const reduce = useReducedMotion()
  const heroRef = useRef(null)

  // 0 at the top of the page, 1 when the hero has scrolled away
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const lineLeft = useTransform(scrollYProgress, [0, 1], [0, -160])
  const lineRight = useTransform(scrollYProgress, [0, 1], [0, 160])

  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  })

  return (
    <section
      ref={heroRef}
      className="relative isolate h-[100svh] min-h-[600px] w-full overflow-hidden px-6 md:px-12 lg:px-20"
    >
      {/* background: glow + giant outlined name sliding slowly */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[520px] w-[520px] rounded-full bg-gold/[0.07] blur-[120px]"
        animate={reduce ? {} : { x: [0, 90, 0], y: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[34%] -z-10 overflow-hidden">
        <motion.div
          className="flex w-max whitespace-nowrap font-serif text-[18vw] leading-none text-transparent"
          style={{ WebkitTextStroke: '1px rgba(201,164,92,.09)' }}
          animate={reduce ? {} : { x: ['-50%', '0%'] }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        >
          {[0, 1].map((k) => (
            <span key={k}>M ASIF SAHIL · M ASIF SAHIL · </span>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto grid h-full w-full max-w-7xl items-center gap-6 pb-20 pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        {/* LEFT */}
        <div>
          <motion.div {...fade(0)}>
            <Eyebrow>ACCOUNTING &amp; FINANCE · ENTREPRENEUR</Eyebrow>
          </motion.div>

          <h1 className="mt-5 font-serif leading-[0.92] tracking-[-0.04em]">
            <motion.span
              {...fade(0.15)}
              className="block text-[clamp(1.1rem,2.4vw,1.7rem)] font-light italic tracking-normal text-mute"
            >
              Hello, I’m
            </motion.span>

            {/* each line slides sideways as you scroll */}
            <motion.span
              style={reduce ? {} : { x: lineLeft }}
              className="mt-1 block text-[clamp(3rem,min(9.5vw,14vh),8.5rem)]"
            >
              <Letters text="M Asif" delay={0.25} progress={scrollYProgress} />
            </motion.span>
            <motion.span
              style={reduce ? {} : { x: lineRight }}
              className="block text-[clamp(3rem,min(9.5vw,14vh),8.5rem)] text-gold [text-shadow:0_0_40px_rgba(201,164,92,0.25)]"
            >
              <Letters text="Sahil." delay={0.65} progress={scrollYProgress} />
            </motion.span>
          </h1>

          <motion.div {...fade(1.0)} className="mt-5">
            <RotatingFocus />
          </motion.div>

          <motion.p {...fade(1.1)} className="mt-4 max-w-lg text-sm leading-7 text-mute md:text-base md:leading-8">
            I turn financial thinking into real ventures: six initiatives
            built, experience across financial services, technology and
            social impact, and a view shaped beyond borders.
          </motion.p>

          <motion.div {...fade(1.25)} className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to={ABOUT_LINK}
              className="group relative inline-flex items-center gap-4 overflow-hidden bg-gold px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-bg transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(201,164,92,0.45)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 ease-out group-hover:translate-x-0" />
              <span className="relative">About me</span>
              <span className="relative transition-transform duration-300 group-hover:translate-x-2">→</span>
            </Link>

            <Link
              to="/ventures"
              className="group inline-flex items-center gap-4 border border-gold/50 px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] text-gold transition-colors duration-500 hover:border-gold hover:bg-gold/10 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              View ventures
              <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
            </Link>
          </motion.div>
        </div>

        {/* RIGHT */}
        <div className="hidden lg:block">
          <SquarePortrait />
        </div>
      </div>

      {/* on small screens the portrait sits quietly behind the text */}
      <div className="pointer-events-none absolute inset-0 -z-[5] flex items-center justify-end opacity-25 lg:hidden">
        <div className="-mr-20 w-[75%]">
          <SquarePortrait />
        </div>
      </div>

      <Band />
    </section>
  )
}
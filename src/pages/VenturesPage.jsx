import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import Eyebrow from '../components/Eyebrow'
import Footer from '../components/Footer'

const ease = [0.22, 1, 0.36, 1]

/* ------------------------------------------------------------------ */
/* Data (unchanged: fill the empty fields whenever details are ready)  */
/* ------------------------------------------------------------------ */

const empty = {
  description: '',
  problem: '',
  solution: '',
  vision: '',
  mission: '',
  role: '',
  products: [],
  businessModel: '',
  milestones: [],
  images: [],
  documents: [],
}

const ventures = [
  { id: 'easyhoja', number: '01', name: 'EasyHoja', website: 'https://www.easyhoja.com', ...empty },
  { id: 'skill-seeva', number: '02', name: 'Skill Seeva', website: 'https://www.skillseeva.com', ...empty },
  { id: 'falaflow', number: '03', name: 'Falaflow', website: 'https://www.falahflow.com', ...empty },
  { id: 'plc', number: '04', name: 'Pakistan Legend Community', website: 'https://www.plcpvt.com', ...empty },
  { id: 'Wishdrop', number: '05', name: 'Wishdrop', website: 'https://www.wishesdrop.com', ...empty },
  { id: 'Botters.pk', number: '06', name: 'Botters.pk', website: 'https://www.botters.pk', ...empty },
]

const hasContent = (value) => {
  if (Array.isArray(value)) return value.length > 0
  return Boolean(value && value.trim())
}

/* ------------------------------------------------------------------ */
/* Shared animation helpers                                            */
/* (in-view triggers sit on a stable wrapper, never on a clipped one)  */
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 36, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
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
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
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

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-gold/0 via-gold to-gold/70"
    />
  )
}

/* ------------------------------------------------------------------ */
/* Hero orbit: six ventures on a ring, hover to read the name          */
/* ------------------------------------------------------------------ */

function HeroOrbit() {
  const reduce = useReducedMotion()
  const [hover, setHover] = useState(null)
  const current = hover !== null ? ventures[hover] : null

  return (
    <div className="mx-auto aspect-square w-full max-w-[470px] p-4">
      <div className="relative h-full w-full">
        <motion.div
          aria-hidden="true"
          className="absolute inset-[12%] rounded-full bg-gold/[0.1] blur-[60px]"
          animate={reduce ? {} : { scale: [1, 1.18, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          aria-hidden="true"
          className="absolute inset-[6%] rounded-full border border-dashed border-gold/35"
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        />
        <div aria-hidden="true" className="absolute inset-[24%] rounded-full border border-line" />

        <motion.div
          aria-hidden="true"
          className="absolute inset-[24%] rounded-full"
          animate={reduce ? {} : { rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        >
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_16px_5px_rgba(201,164,92,0.55)]" />
        </motion.div>

        {/* centre */}
        <div className="absolute inset-[31%] z-10 flex items-center justify-center rounded-full border border-gold/40 bg-bg/85 text-center shadow-[0_0_50px_rgba(201,164,92,0.15)] backdrop-blur-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current ? current.id : 'all'}
              initial={reduce ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? {} : { opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.3, ease }}
              className="px-3"
            >
              {current ? (
                <>
                  <span className="text-[10px] tracking-[0.25em] text-gold">{current.number}</span>
                  <span className="mt-1 block font-serif text-base leading-tight text-ink sm:text-lg">
                    {current.name}
                  </span>
                </>
              ) : (
                <>
                  <span className="block font-serif text-5xl leading-none text-gold sm:text-6xl">
                    {String(ventures.length).padStart(2, '0')}
                  </span>
                  <span className="mt-2 block text-[9px] uppercase tracking-[0.28em] text-mute">Ventures</span>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* six nodes */}
        {ventures.map((v, i) => {
          const angle = (i * 60 - 90) * (Math.PI / 180)
          const left = 50 + 44 * Math.cos(angle)
          const top = 50 + 44 * Math.sin(angle)
          const on = hover === i
          return (
            <div
              key={v.id}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <motion.a
                href={`#${v.id}`}
                aria-label={v.name}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                initial={reduce ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={reduce ? {} : { scale: 1.18 }}
                transition={{ delay: 0.6 + i * 0.1, type: 'spring', stiffness: 240, damping: 16 }}
                className={`relative flex h-11 w-11 items-center justify-center rounded-full border text-xs transition-colors duration-300 sm:h-12 sm:w-12 sm:text-sm ${
                  on
                    ? 'border-gold bg-gold text-bg shadow-[0_0_28px_rgba(201,164,92,0.5)]'
                    : 'border-gold/40 bg-bg text-gold'
                }`}
              >
                {on && !reduce && (
                  <motion.span
                    className="absolute inset-0 rounded-full border border-gold"
                    animate={{ scale: [1, 1.8], opacity: [0.7, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
                <span className="relative">{v.number}</span>
              </motion.a>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Ticker + list rows                                                  */
/* ------------------------------------------------------------------ */

function Ticker() {
  const reduce = useReducedMotion()
  return (
    <div className="overflow-hidden border-y border-line py-6" aria-hidden="true">
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap"
        animate={reduce ? {} : { x: ['0%', '-50%'] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center gap-10">
            {ventures.map((v) => (
              <span key={v.id} className="flex items-center gap-10">
                <span
                  className="font-serif text-4xl italic text-transparent md:text-6xl"
                  style={{ WebkitTextStroke: '1px rgba(201,164,92,.5)' }}
                >
                  {v.name}
                </span>
                <span className="text-gold">✳</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function VentureRow({ item, index }) {
  return (
    <Reveal delay={(index % 2) * 0.1}>
      <a
        href={`#${item.id}`}
        className="group relative flex items-center gap-5 overflow-hidden border-b border-line px-2 py-7 focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold"
      >
        <span className="absolute inset-0 origin-left scale-x-0 bg-gold/[0.07] transition-transform duration-500 ease-out group-hover:scale-x-100" />
        <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-700 ease-out group-hover:scale-x-100" />
        <span className="relative font-serif text-sm text-gold/60">{item.number}</span>
        <span className="relative min-w-0 flex-1 font-serif text-xl text-ink transition-all duration-500 group-hover:translate-x-3 group-hover:text-gold md:text-3xl">
          {item.name}
        </span>
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-bg">
          ↗
        </span>
      </a>
    </Reveal>
  )
}

/* ------------------------------------------------------------------ */
/* Profiles                                                            */
/* ------------------------------------------------------------------ */

function ProfileSection({ title, content, index }) {
  if (!hasContent(content)) return null
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.05, ease }}
      className="border-t border-line py-6"
    >
      <h4 className="text-[10px] uppercase tracking-[0.22em] text-gold">{title}</h4>
      {Array.isArray(content) ? (
        <ul className="mt-4 space-y-3">
          {content.map((entry, i) => (
            <li key={`${title}-${i}`} className="flex items-start gap-3 text-sm leading-7 text-mute">
              <span className="mt-3 h-1 w-1 shrink-0 rounded-full bg-gold" />
              {entry}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm leading-8 text-mute">{content}</p>
      )}
    </motion.div>
  )
}

function PendingPanel() {
  const reduce = useReducedMotion()
  const rows = [
    ['Overview', 'What this venture is and does'],
    ['Problem & Solution', 'The gap it addresses and how'],
    ['Vision & Mission', 'Where it is headed and why'],
    ['Products & Progress', 'What has been built so far'],
  ]
  return (
    <div className="relative overflow-hidden border border-line">
      <p className="border-b border-line px-6 py-4 text-[10px] uppercase tracking-[0.22em] text-gold md:px-8">
        Profile information
      </p>
      {rows.map(([title, hint], i) => (
        <motion.div
          key={title}
          initial={reduce ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: i * 0.1, ease }}
          className="flex items-center justify-between gap-4 border-b border-line px-6 py-5 last:border-b-0 md:px-8"
        >
          <div>
            <p className="font-serif text-xl text-ink md:text-2xl">{title}</p>
            <p className="mt-1 text-xs text-mute">{hint}</p>
          </div>
          <span className="flex shrink-0 items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-gold">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-gold"
              animate={reduce ? {} : { opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />
            To be added
          </span>
        </motion.div>
      ))}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-gold/[0.07] to-transparent"
          animate={{ x: ['-150%', '450%'] }}
          transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
        />
      )}
    </div>
  )
}

function VentureProfile({ item }) {
  const sections = [
    { title: 'Overview', content: item.description },
    { title: 'Problem', content: item.problem },
    { title: 'Solution', content: item.solution },
    { title: 'Vision', content: item.vision },
    { title: 'Mission', content: item.mission },
    { title: "Owner's Role", content: item.role },
    { title: 'Products & Services', content: item.products },
    { title: 'Business Model', content: item.businessModel },
    { title: 'Milestones & Progress', content: item.milestones },
  ]
  const hasDetails = sections.some((s) => hasContent(s.content))

  return (
    <article id={item.id} className="relative scroll-mt-28 border-t border-line py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* identity */}
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 right-0 select-none font-serif text-[8rem] leading-none text-transparent md:text-[11rem]"
            style={{ WebkitTextStroke: '1px rgba(201,164,92,.16)' }}
          >
            {item.number}
          </span>

          <Reveal className="relative">
            <span className="inline-flex items-center gap-3 rounded-full border border-gold/40 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Venture {item.number} / {String(ventures.length).padStart(2, '0')}
            </span>
          </Reveal>

          <h2 className="relative mt-8 break-words font-serif text-4xl leading-[1.08] tracking-tight md:text-6xl">
            <MaskLine inView>{item.name}</MaskLine>
          </h2>

          <Reveal delay={0.1} className="relative">
            <p className="mt-5 max-w-md text-sm leading-8 text-mute">
              {hasContent(item.description)
                ? item.description
                : 'The venture profile will be expanded with verified information and approved brand content.'}
            </p>

            {hasContent(item.role) && (
              <div className="mt-8 border-l border-gold/60 pl-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">Owner’s Role</p>
                <p className="mt-3 text-sm leading-7 text-mute">{item.role}</p>
              </div>
            )}

            {item.website && (
              <a
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative mt-9 inline-flex items-center gap-4 overflow-hidden border border-gold/60 px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] text-gold transition-colors duration-500 hover:text-bg focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative">Visit website</span>
                <span className="relative transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
              </a>
            )}

            <p className="mt-4 max-w-sm text-[10px] leading-5 text-ink/30">
              Website links are provisional and should be verified before publication.
            </p>
          </Reveal>
        </div>

        {/* information */}
        <div>
          {hasDetails ? (
            sections.map((s, i) => <ProfileSection key={s.title} title={s.title} content={s.content} index={i} />)
          ) : (
            <Reveal>
              <PendingPanel />
            </Reveal>
          )}

          {item.images.length > 0 && (
            <div className="mt-10">
              <h3 className="mb-5 text-[10px] uppercase tracking-[0.22em] text-gold">Venture gallery</h3>
              <div className="grid grid-cols-2 gap-4">
                {item.images.map((image, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <div className="group overflow-hidden border border-line">
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {item.documents.length > 0 && (
            <div className="mt-10 border-t border-line pt-6">
              <h3 className="text-[10px] uppercase tracking-[0.22em] text-gold">Relevant documentation</h3>
              <div className="mt-5 space-y-4">
                {item.documents.map((doc, i) => (
                  <a
                    key={i}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 text-sm text-mute transition-colors hover:text-gold"
                  >
                    <span>{doc.title}</span>
                    <span>↗</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function VenturesPage() {
  const reduce = useReducedMotion()

  return (
    <div className="min-h-screen overflow-x-clip bg-bg text-ink">
      <ScrollProgress />

      <main>
        {/* HERO */}
        <section className="relative flex min-h-[88vh] items-center px-6 pb-20 pt-32 md:px-12 lg:px-20">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-gold/[0.06] blur-[130px]"
            animate={reduce ? {} : { x: [0, -60, 0], y: [0, 40, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Reveal>
                <Eyebrow>ENTREPRENEURSHIP · INNOVATION · INITIATIVES</Eyebrow>
              </Reveal>

              <h1 className="mt-8 font-serif text-6xl leading-[1.02] tracking-tight md:text-8xl xl:text-9xl">
                <MaskLine delay={0.1}>Beyond</MaskLine>
                <MaskLine delay={0.25}>
                  <Shimmer>the idea.</Shimmer>
                </MaskLine>
              </h1>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.7, ease }}
                className="mt-8 max-w-xl text-sm leading-8 text-mute md:text-base"
              >
                Ventures and initiatives built by M Asif Sahil: proof that
                interest in entrepreneurship, business development and
                innovation can become real work.
              </motion.p>

              <motion.a
                href="#venture-collection"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.9, ease }}
                className="group mt-10 inline-flex items-center gap-4 border-b border-gold/60 pb-3 text-[11px] uppercase tracking-[0.22em] text-gold"
              >
                Explore ventures
                <motion.span
                  animate={reduce ? {} : { y: [0, 6, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  ↓
                </motion.span>
              </motion.a>
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease }}
            >
              <HeroOrbit />
            </motion.div>
          </div>
        </section>

        <Ticker />

        {/* INTRO */}
        <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.7fr_1.3fr] md:items-center">
            <Reveal>
              <Eyebrow>INDEPENDENT INITIATIVES</Eyebrow>
            </Reveal>

            <div>
              <h2 className="max-w-3xl font-serif text-3xl leading-snug tracking-tight md:text-5xl">
                <MaskLine inView>Different ideas.</MaskLine>
                <MaskLine inView delay={0.12} className="text-gold">
                  Different journeys.
                </MaskLine>
              </h2>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-2xl text-sm leading-8 text-mute">
                  Each venture has its own identity, direction and story.
                  Open a profile below for verified details on its purpose,
                  work and progress.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* COLLECTION */}
        <section id="venture-collection" className="scroll-mt-24 px-6 pb-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <Eyebrow>THE VENTURE COLLECTION</Eyebrow>
              <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <h2 className="font-serif text-4xl tracking-tight md:text-6xl">
                  Selected <span className="text-gold">ventures.</span>
                </h2>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
                  {String(ventures.length).padStart(2, '0')} profiles
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-x-12 border-t border-line md:grid-cols-2">
              {ventures.map((item, index) => (
                <VentureRow key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* PROFILES */}
        <section className="px-6 pb-20 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-4">
              <Eyebrow>INDIVIDUAL PROFILES</Eyebrow>
              <h2 className="mt-5 font-serif text-4xl tracking-tight md:text-6xl">
                Behind each <span className="text-gold">venture.</span>
              </h2>
            </Reveal>

            {ventures.map((item) => (
              <VentureProfile key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* CLOSING */}
        <section className="relative overflow-hidden px-6 py-28 text-center md:px-12 md:py-40">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10"
            animate={reduce ? {} : { scale: [1, 1.12, 1], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="relative mx-auto max-w-7xl">
            <Reveal>
              <Eyebrow>BUILDING WHAT COMES NEXT</Eyebrow>
            </Reveal>

            <h2 className="mx-auto mt-7 max-w-4xl font-serif text-4xl leading-tight tracking-tight md:text-7xl">
              <MaskLine inView>Every new chapter</MaskLine>
              <MaskLine inView delay={0.12}>
                begins with <Shimmer>an idea.</Shimmer>
              </MaskLine>
            </h2>

            <Reveal delay={0.25}>
              <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-mute">
                For business discussions, collaborations and professional
                inquiries, get in touch.
              </p>

              <Link
                to="/contact"
                className="group relative mt-10 inline-flex items-center gap-5 overflow-hidden border border-gold/60 px-8 py-5 text-[11px] uppercase tracking-[0.2em] text-gold transition-colors duration-500 hover:text-bg focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative">Start a conversation</span>
                <span className="relative transition-transform duration-300 group-hover:translate-x-2">→</span>
              </Link>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
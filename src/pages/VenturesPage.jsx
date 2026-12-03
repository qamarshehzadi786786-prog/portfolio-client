
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Eyebrow from '../components/Eyebrow'
import Footer from '../components/Footer'

const ease = [0.22, 1, 0.36, 1]

const ventures = [
  {
    id: 'easyhoja',
    number: '01',
    name: 'EasyHoja',
    category: 'Digital Venture',
    icon: 'layers',
    keyword: 'DIGITAL',
    description:
      'An entrepreneurial initiative included in the portfolio. Its concept, services and operational details are awaiting confirmation.',
    role: 'Owner’s role to be confirmed.',
    website: 'https://www.easyhoja.com',
  },
  {
    id: 'skill-seeva',
    number: '02',
    name: 'Skill Seeva',
    category: 'Skills & Development',
    icon: 'graduation',
    keyword: 'LEARNING',
    description:
      'An initiative included in the entrepreneurial portfolio. Its purpose, activities and development details are awaiting confirmation.',
    role: 'Owner’s role to be confirmed.',
   website: 'https://www.skillseeva.com',
  },
  {
    id: 'falaflow',
    number: '03',
    name: 'Falaflow',
    category: 'Innovation',
    icon: 'activity',
    keyword: 'INNOVATION',
    description:
      'A venture listed in the portfolio. Its concept, activities and current status require confirmation.',
    role: 'Owner’s role to be confirmed.',
    website: 'https://www.falahflow.com',
  },
  {
    id: 'pakistan-legend-community',
    number: '04',
    name: 'Pakistan Legend Community',
    category: 'Community Initiative',
    icon: 'users',
    keyword: 'COMMUNITY',
    description:
      'A community initiative listed in the portfolio. Its structure, activities and organizational details need verification.',
    role: 'Owner’s role and legal relationship to be confirmed.',
    website: 'https://www.plcpvt.com',
  },
  {
    id: 'vishdrop',
    number: '05',
    name: 'Vishdrop',
    category: 'Emerging Venture',
    icon: 'spark',
    keyword: 'POSSIBILITY',
    description:
      'An initiative included in the portfolio. Its purpose and operational details are pending confirmation.',
    role: 'Owner’s role to be confirmed.',
    website: 'https://www.wishesdrop.com',
  },
  {
    id: 'borders-pk',
    number: '06',
    name: 'Borders.pk',
    category: 'Digital Platform',
    icon: 'globe',
    keyword: 'GLOBAL',
    description:
      'A venture listed in the portfolio. Its focus, services and current operational status need confirmation.',
    role: 'Owner’s role to be confirmed.',
    website: 'https://www.botters.pk',
  },
]

function VentureIcon({ type, className = '' }) {
  const paths = {
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 16 9 5 9-5" />
      </>
    ),
    graduation: (
      <>
        <path d="m2 10 10-5 10 5-10 5-10-5Z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
        <path d="M22 10v6" />
      </>
    ),
    activity: <path d="M3 12h4l3-8 4 16 3-8h4" />,
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z" />
        <path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a15 15 0 0 1 0 18" />
        <path d="M12 3a15 15 0 0 0 0 18" />
      </>
    ),
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[type] || paths.spark}
    </svg>
  )
}

function VentureCard({ item, index }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={{ opacity: 0, y: reduceMotion ? 0 : 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : (index % 3) * 0.12,
        ease,
      }}
      whileHover={reduceMotion ? {} : { y: -8 }}
      className="group relative flex min-h-[390px] flex-col overflow-hidden border border-[#D8B878]/15 bg-[#151515] p-7 transition-colors duration-500 hover:border-[#D8B878]/50 md:p-9"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#D8B878]/[0.06] blur-[85px] transition-all duration-700 group-hover:bg-[#D8B878]/[0.14]" />

      <div className="relative flex items-center justify-between">
        <span className="font-serif text-5xl text-[#D8B878]/25 transition-colors duration-500 group-hover:text-[#D8B878]/55">
          {item.number}
        </span>

        <span className="border border-white/10 px-3 py-2 text-[8px] uppercase tracking-[0.2em] text-white/45">
          {item.category}
        </span>
      </div>

      <div className="relative my-9 flex items-center gap-5">
        <motion.div
          whileHover={reduceMotion ? {} : { rotate: 8, scale: 1.08 }}
          transition={{ duration: 0.4 }}
          className="flex h-[76px] w-[76px] shrink-0 items-center justify-center border border-[#D8B878]/25 bg-[#D8B878]/[0.06] text-[#D8B878] shadow-[0_0_30px_rgba(216,184,120,0.04)] transition-all duration-500 group-hover:border-[#D8B878]/50 group-hover:shadow-[0_0_35px_rgba(216,184,120,0.12)]"
        >
          <VentureIcon type={item.icon} className="h-9 w-9" />
        </motion.div>

        <div>
          <p className="text-[9px] tracking-[0.25em] text-[#D8B878]">
            {item.keyword}
          </p>
          <div className="mt-3 h-px w-12 bg-[#D8B878]/40 transition-all duration-500 group-hover:w-20 group-hover:bg-[#D8B878]" />
        </div>
      </div>

      <div className="relative mt-auto">
        <h3 className="font-serif text-3xl leading-tight text-[#F4F0E8] transition-colors duration-300 group-hover:text-[#D8B878] md:text-4xl">
          {item.name}
        </h3>

        <p className="mt-4 max-w-sm text-xs leading-7 text-[#AAA49A]">
          {item.description}
        </p>

        <a
          href={`#${item.id}`}
          className="mt-8 inline-flex items-center gap-4 border-b border-[#D8B878]/50 pb-3 text-[9px] uppercase tracking-[0.22em] text-[#D8B878] transition-all duration-300 hover:gap-6 hover:border-[#D8B878]"
        >
          Discover venture <span>↗</span>
        </a>
      </div>
    </motion.article>
  )
}

function VentureProfile({ item, index }) {
  const reduceMotion = useReducedMotion()
  const reverse = index % 2 !== 0

  const details = [
    {
      number: '01',
      title: 'The Concept',
      text: 'The venture’s background and concept will be presented here once confirmed.',
    },
    {
      number: '02',
      title: 'The Purpose',
      text: 'Its objectives and intended audience will be added after verification.',
    },
    {
      number: '03',
      title: 'The Contribution',
      text: item.role,
    },
    {
      number: '04',
      title: 'The Progress',
      text: 'Verified milestones, achievements and current status will be added here.',
    },
  ]

  return (
    <motion.article
      id={item.id}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reduceMotion ? 0 : 0.8, ease }}
      className="scroll-mt-28 border-t border-white/10 py-16 md:py-24"
    >
      <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className={reverse ? 'lg:order-2' : 'lg:order-1'}>
          <div className="flex h-20 w-20 items-center justify-center border border-[#D8B878]/25 bg-[#D8B878]/[0.06] text-[#D8B878]">
            <VentureIcon type={item.icon} className="h-10 w-10" />
          </div>

          <p className="mt-8 text-[9px] uppercase tracking-[0.25em] text-[#D8B878]">
            {item.number} / {item.category}
          </p>

          <h2 className="mt-4 break-words font-serif text-4xl leading-tight text-[#F4F0E8] md:text-6xl">
            {item.name}
          </h2>

          <p className="mt-6 max-w-md text-sm leading-8 text-[#AAA49A]">
            {item.description}
          </p>

          <div className="mt-9 border-l border-[#D8B878]/60 pl-5">
            <p className="text-[9px] uppercase tracking-[0.2em] text-[#D8B878]">
              Owner’s Role
            </p>
            <p className="mt-3 text-sm leading-7 text-[#AAA49A]">
              {item.role}
            </p>
          </div>

          {item.website ? (
            <a
              href={item.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#D8B878]/60 pb-3 text-[9px] uppercase tracking-[0.2em] text-[#D8B878] transition-all hover:gap-5"
            >
              Visit Official Website <span>↗</span>
            </a>
          ) : (
            <p className="mt-9 text-[9px] uppercase tracking-[0.15em] text-white/30">
              Official website link pending confirmation
            </p>
          )}
        </div>

        <div
          className={`grid gap-4 sm:grid-cols-2 ${
            reverse ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          {details.map((detail, detailIndex) => (
            <motion.div
              key={detail.number}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : detailIndex * 0.1,
                ease,
              }}
              whileHover={reduceMotion ? {} : { y: -5 }}
              className="group border border-white/[0.08] bg-[#151515] p-7 transition-colors duration-500 hover:border-[#D8B878]/40 md:p-8"
            >
              <span className="text-[10px] tracking-[0.2em] text-[#D8B878]">
                {detail.number}
              </span>

              <h3 className="mt-6 font-serif text-2xl text-[#F4F0E8] transition-colors duration-300 group-hover:text-[#D8B878]">
                {detail.title}
              </h3>

              <p className="mt-4 text-xs leading-7 text-[#AAA49A]">
                {detail.text}
              </p>

              <div className="mt-7 h-px w-8 bg-[#D8B878]/40 transition-all duration-500 group-hover:w-16 group-hover:bg-[#D8B878]" />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function VenturesPage() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="min-h-screen overflow-hidden bg-[#0D0D0D] text-[#F4F0E8]">
      <main>
        {/* Hero */}
        <section className="relative flex min-h-[82vh] items-center overflow-hidden px-6 pb-20 pt-32 md:px-12 lg:px-20">
          <div className="pointer-events-none absolute -right-40 top-0 h-[550px] w-[550px] rounded-full bg-[#D8B878]/[0.07] blur-[130px]" />
          <div className="pointer-events-none absolute -bottom-40 left-0 h-[450px] w-[450px] rounded-full bg-[#D8B878]/[0.035] blur-[120px]" />

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease }}
            >
              <Eyebrow>IDEAS · INITIATIVES · POSSIBILITIES</Eyebrow>

              <h1 className="mt-8 font-serif text-6xl leading-[1.04] md:text-8xl xl:text-9xl">
                Beyond
                <br />
                <span className="text-[#D8B878]">the idea.</span>
              </h1>

              <p className="mt-9 max-w-lg text-sm leading-8 text-[#AAA49A] md:text-base">
                A collection of entrepreneurial initiatives, evolving
                concepts and possibilities — each representing a different
                chapter in the journey of building something meaningful.
              </p>

              <a
                href="#venture-collection"
                className="mt-10 inline-flex items-center gap-4 border-b border-[#D8B878]/60 pb-3 text-[10px] uppercase tracking-[0.22em] text-[#D8B878] transition-all hover:gap-6"
              >
                Explore the ventures <span>↓</span>
              </a>
            </motion.div>

            {/* Animated visual */}
            <motion.div
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease }}
              className="relative mx-auto flex aspect-square w-full max-w-[470px] items-center justify-center"
            >
              <div className="absolute inset-[7%] rounded-full border border-[#D8B878]/20" />
              <div className="absolute inset-[19%] rounded-full border border-[#D8B878]/10" />
              <div className="absolute inset-[31%] rounded-full border border-white/10" />

              <motion.div
                animate={reduceMotion ? {} : { rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[7%] rounded-full"
              >
                <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[#D8B878] shadow-[0_0_22px_5px_rgba(216,184,120,0.35)]" />
              </motion.div>

              <motion.div
                animate={reduceMotion ? {} : { rotate: -360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[19%] rounded-full"
              >
                <span className="absolute right-[6%] top-[20%] h-2.5 w-2.5 rounded-full bg-[#D8B878]/70 shadow-[0_0_15px_rgba(216,184,120,0.4)]" />
              </motion.div>

              <motion.div
                animate={reduceMotion ? {} : { y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-[#D8B878]/40 bg-[#171717] shadow-[0_0_80px_rgba(216,184,120,0.10)] md:h-48 md:w-48"
              >
                <VentureIcon type="spark" className="h-12 w-12 text-[#D8B878]" />
                <span className="mt-5 text-[9px] uppercase tracking-[0.3em] text-white/65">
                  The vision
                </span>
                <span className="mt-2 text-[8px] uppercase tracking-[0.2em] text-[#D8B878]">
                  Think · Create · Build
                </span>
              </motion.div>

              <span className="absolute left-[9%] top-[27%] text-[9px] uppercase tracking-[0.25em] text-[#D8B878]/70">
                THINK
              </span>
              <span className="absolute bottom-[25%] right-[2%] text-[9px] uppercase tracking-[0.25em] text-[#D8B878]">
                CREATE
              </span>
              <span className="absolute bottom-[7%] left-[28%] text-[9px] uppercase tracking-[0.25em] text-white/40">
                BUILD
              </span>
            </motion.div>
          </div>
        </section>

        {/* Collection */}
        <section
          id="venture-collection"
          className="scroll-mt-24 px-6 pb-28 md:px-12 lg:px-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div>
                <Eyebrow>THE VENTURE COLLECTION</Eyebrow>
                <h2 className="mt-5 font-serif text-4xl md:text-6xl">
                  Ideas into
                  <br />
                  <span className="text-[#D8B878]">action.</span>
                </h2>
              </div>

              <p className="text-[10px] uppercase tracking-[0.2em] text-[#D8B878]">
                06 Initiatives · Explore below
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ventures.map((item, index) => (
                <VentureCard key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Alternating venture profiles */}
        <section className="px-6 pb-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 border-t border-white/10 pt-12">
              <Eyebrow>BEHIND EVERY IDEA</Eyebrow>
              <h2 className="mt-5 font-serif text-4xl md:text-6xl">
                The stories behind them.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-8 text-[#AAA49A]">
                Explore each initiative and its developing story.
              </p>
            </div>

            {ventures.map((item, index) => (
              <VentureProfile
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* Closing */}
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div className="mx-auto max-w-7xl border-t border-white/10 pt-16 text-center">
            <Eyebrow>THE NEXT IDEA STARTS HERE</Eyebrow>

            <h2 className="mx-auto mt-7 max-w-5xl font-serif text-4xl md:text-7xl">
              Let's build something meaningful.
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#AAA49A]">
              Every meaningful collaboration starts with a conversation.
            </p>

            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-4 border-b border-[#D8B878] pb-3 text-xs uppercase tracking-[0.2em] text-[#D8B878] transition-all hover:gap-6"
            >
              Start a conversation <span>→</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

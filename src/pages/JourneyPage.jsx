
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Eyebrow from '../components/Eyebrow'
import Footer from '../components/Footer'

const ease = [0.22, 1, 0.36, 1]

const journey = [
  {
    number: '01',
    period: '2026',
    category: 'ACADEMIC FOUNDATION',
    title: 'Education',
    subtitle: 'The foundation of everything.',
    description:
      'An academic journey focused on understanding financial systems, accounting principles and business fundamentals.',
    organization: 'The Islamia University of Bahawalpur',
    qualification: 'BS Accounting & Finance',
    tags: ['Accounting', 'Finance', 'Business'],
    symbol: 'ED',
  },
  {
    number: '02',
    period: 'PROFESSIONAL',
    category: 'INDUSTRY EXPOSURE',
    title: 'Experience',
    subtitle: 'Learning beyond the classroom.',
    description:
      'Exposure to different professional environments across banking, financial services, accounting, social impact and technology.',
    organization:
      'UBL · National Savings Centre · Zahid Jameel & Co. · Kare Kamal NGO · Vertex IT Soft Pvt. Ltd. · Business Incubation Center IUB',
    qualification: 'Professional Development',
    tags: ['Banking', 'Finance', 'Technology'],
    symbol: 'EX',
  },
  {
    number: '03',
    period: 'ENTREPRENEURSHIP',
    category: 'IDEAS INTO ACTION',
    title: 'Ventures',
    subtitle: 'Exploring possibilities.',
    description:
      'Engagement with entrepreneurial concepts and initiatives across different areas, reflecting an interest in innovation and business development.',
    organization:
      'EasyHoja · Skill Seeva · Falaflow · Pakistan Legend Community · Vishdrop · Borders.pk',
    qualification: 'Entrepreneurial Exploration',
    tags: ['Innovation', 'Startups', 'Business'],
    symbol: 'VN',
  },
  {
    number: '04',
    period: 'INTERNATIONAL',
    category: 'GLOBAL PERSPECTIVE',
    title: 'Beyond Borders',
    subtitle: 'A wider perspective.',
    description:
      'International exposure and participation in opportunities that connect learning, collaboration and new perspectives.',
    organization: 'Türkiye · United Arab Emirates · Saudi Arabia',
    qualification: 'International Exposure',
    tags: ['Global Learning', 'Exposure', 'Growth'],
    symbol: 'GL',
  },
]

function JourneyPreview() {
  const reduceMotion = useReducedMotion()

  const chapters = [
    { number: '01', title: 'Education', detail: 'Academic foundation' },
    { number: '02', title: 'Experience', detail: 'Professional exposure' },
    { number: '03', title: 'Ventures', detail: 'Ideas into action' },
    { number: '04', title: 'Beyond Borders', detail: 'Global perspective' },
  ]

  return (
    <div className="relative mx-auto w-full max-w-[420px] py-8 lg:ml-auto lg:mr-0">
      <div className="absolute left-[27px] top-10 h-[calc(100%-80px)] w-px bg-gradient-to-b from-gold/70 via-gold/30 to-transparent" />

      <motion.div
        animate={reduceMotion ? {} : { y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-3 -top-2 h-40 w-40 rounded-full bg-gold/[0.07] blur-3xl"
      />

      <div className="relative space-y-8">
        {chapters.map((chapter, index) => (
          <motion.div
            key={chapter.number}
            initial={{ opacity: 0, x: reduceMotion ? 0 : 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: reduceMotion ? 0 : 0.25 + index * 0.15,
              ease,
            }}
            className="group relative flex items-center gap-6"
          >
            <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-[#111a2b] shadow-[0_0_25px_rgba(214,168,92,0.08)] transition-all duration-500 group-hover:border-gold group-hover:shadow-[0_0_30px_rgba(214,168,92,0.2)]">
              <span className="font-serif text-lg text-gold">
                {chapter.number}
              </span>
            </div>

            <div className="border-b border-white/10 pb-5 transition-all duration-500 group-hover:border-gold/40">
              <p className="font-serif text-2xl text-ink transition-colors duration-300 group-hover:text-gold">
                {chapter.title}
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] opacity-45">
                {chapter.detail}
              </p>
            </div>

            <span className="ml-auto text-[10px] tracking-widest text-gold/50">
              0{index + 1}
            </span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="mt-10 flex items-center gap-3 pl-2"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_12px_rgba(214,168,92,0.8)]" />
        <span className="text-[9px] uppercase tracking-[0.3em] text-gold/70">
          An evolving journey
        </span>
      </motion.div>
    </div>
  )
}

function Orbit({ symbol, number }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[390px] items-center justify-center">
      <div className="absolute inset-[5%] rounded-full bg-gold/[0.06] blur-3xl" />

      <motion.div
        animate={reduceMotion ? {} : { rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-[5%] rounded-full border border-gold/20"
      >
        <span className="absolute left-[20%] top-[7%] h-2 w-2 rounded-full bg-gold shadow-[0_0_15px_rgba(214,168,92,0.8)]" />
      </motion.div>

      <motion.div
        animate={reduceMotion ? {} : { rotate: -360 }}
        transition={{ duration: 21, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-[18%] rounded-full border border-white/15"
      >
        <span className="absolute right-[5%] top-[25%] h-3 w-3 rounded-full bg-[#9BABC5]" />
      </motion.div>

      <motion.div
        animate={reduceMotion ? {} : { rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-[31%] rounded-full border border-gold/30"
      >
        <span className="absolute bottom-[8%] left-[12%] h-2.5 w-2.5 rounded-full bg-[#C5A0D8]" />
      </motion.div>

      <motion.div
        animate={reduceMotion ? {} : { y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border border-gold/40 bg-gradient-to-br from-[#29354A] via-[#111a2b] to-[#080d19] shadow-[0_0_60px_rgba(214,168,92,0.15)] md:h-40 md:w-40"
      >
        <span className="font-serif text-5xl text-gold">{symbol}</span>
        <span className="mt-2 text-[9px] tracking-[0.3em] text-white/50">
          CHAPTER {number}
        </span>
      </motion.div>
    </div>
  )
}

function JourneyItem({ item, index }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={{ opacity: 0, x: reduceMotion ? 0 : 130 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 1, ease }}
      className="grid items-center gap-12 border-t border-line py-16 md:py-24 lg:grid-cols-2 lg:gap-20"
    >
      <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
        <Orbit symbol={item.symbol} number={item.number} />
      </div>

      <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-4">
          <span className="text-sm tracking-[0.3em] text-gold">
            {item.number}
          </span>
          <span className="h-px w-10 bg-gold/50" />
          <span className="text-[10px] uppercase tracking-[0.2em] opacity-50">
            {item.category}
          </span>
        </div>

        <h2 className="mt-7 font-serif text-4xl md:text-6xl">
          {item.title}
        </h2>

        <p className="mt-4 text-sm uppercase tracking-widest text-gold">
          {item.subtitle}
        </p>

        <p className="mt-7 max-w-xl text-sm leading-8 opacity-65">
          {item.description}
        </p>

        <div className="mt-8 border-l border-gold/50 pl-5">
          <p className="text-[10px] uppercase tracking-widest text-gold">
            {item.qualification}
          </p>
          <p className="mt-3 text-sm leading-7 opacity-70">
            {item.organization}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line px-4 py-2 text-[9px] uppercase tracking-widest opacity-65"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function JourneyPage() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="min-h-screen overflow-hidden bg-bg text-ink">
      <main>
        {/* Page Hero */}
        <section className="relative flex min-h-[75vh] items-center overflow-hidden px-6 pb-16 pt-36 md:px-12 lg:px-20">
          <div className="pointer-events-none absolute -right-32 top-10 h-[450px] w-[450px] rounded-full bg-gold/[0.06] blur-[120px]" />

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
            >
              <Eyebrow>THE STORY BEHIND THE VISION</Eyebrow>

              <h1 className="mt-8 max-w-5xl font-serif text-6xl leading-[1.05] md:text-8xl lg:text-8xl xl:text-9xl">
                A journey
                <br />
                <span className="text-gold">in motion.</span>
              </h1>

              <div className="mt-10">
                <p className="max-w-xl text-sm leading-8 opacity-60 md:text-base">
                  Every experience adds a new perspective. Explore the
                  chapters of an evolving journey through education,
                  professional exposure and entrepreneurship.
                </p>

                <a
                  href="#journey-timeline"
                  className="mt-10 inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.25em] text-gold transition-all duration-300 hover:gap-6"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40">
                    ↓
                  </span>
                  SCROLL TO EXPLORE
                </a>
              </div>
            </motion.div>

            <div className="relative">
              <JourneyPreview />
            </div>
          </div>
        </section>

        {/* Journey Timeline */}
        <section
          id="journey-timeline"
          className="scroll-mt-24 relative px-6 pb-24 md:px-12 lg:px-20"
        >
          <div className="mx-auto max-w-7xl">
            {journey.map((item, index) => (
              <JourneyItem
                key={item.number}
                item={item}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* Closing Section */}
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div className="mx-auto max-w-7xl border-t border-line pt-16 text-center">
            <Eyebrow>THE NEXT CHAPTER</Eyebrow>

            <h2 className="mx-auto mt-7 max-w-4xl font-serif text-4xl md:text-7xl">
              The journey doesn't end here.
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-8 opacity-60">
              Every new challenge brings another opportunity to learn,
              build and grow.
            </p>

            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-4 border-b border-gold pb-3 text-xs uppercase tracking-[0.2em] text-gold"
            >
              Get in touch <span>→</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

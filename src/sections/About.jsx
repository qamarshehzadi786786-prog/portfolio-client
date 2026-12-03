
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'

export default function About() {
  return (
    <section
      id="about"
      data-s
      className="relative z-[2] px-6 md:px-12 lg:px-20 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">

          <div>
            <Reveal>
              <Eyebrow>THE VISION BEHIND THE WORK</Eyebrow>
            </Reveal>

            <Reveal>
              <h2 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight leading-tight">
                A Vision for Progress.
                <br />
                <span className="text-gold">
                  A Passion for Innovation.
                </span>
                <br />
                A Commitment to Excellence.
              </h2>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="text-lg md:text-xl leading-relaxed opacity-75">
                With an academic background in Accounting and Finance,
                M Asif Sahil brings together financial understanding,
                entrepreneurial thinking, and an interest in innovation.
                His journey reflects a commitment to exploring business
                opportunities, developing ideas, and creating meaningful value.
              </p>
            </Reveal>

            <Reveal>
              <div className="mt-8">
                <p className="mb-3 text-xs uppercase tracking-[.2em] text-gold">
                  Academic Background
                </p>

                <p className="text-base font-medium">
                  BS Accounting &amp; Finance
                </p>

                <p className="mt-1 text-sm opacity-65">
                  The Islamia University of Bahawalpur · 2026
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  'Finance',
                  'Accounting',
                  'Entrepreneurship',
                  'Innovation',
                  'Strategic Thinking',
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-current/20 px-4 py-2 text-xs tracking-wide opacity-75"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <Link
                to="/about"
                className="group mt-10 inline-flex items-center gap-4 border-b border-current pb-3 text-sm uppercase tracking-widest"
              >
                Discover More
                <motion.span
                  className="inline-block"
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.25 }}
                >
                  →
                </motion.span>
              </Link>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  )
}

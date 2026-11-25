
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#080D1A] px-6 pb-12 pt-28 text-white sm:px-10 lg:px-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/[0.06] blur-[130px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#D6B36A]/[0.07] blur-[130px]" />

      {/* Main layout */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-9 bg-[#D6B36A]" />
            <span className="text-[9px] uppercase tracking-[0.32em] text-[#D6B36A]">
              Welcome to my world
            </span>
          </div>

          <p className="mb-3 text-xs tracking-[0.18em] text-gray-400">
            Hello, I'm
          </p>

          <h1 className="text-[clamp(3.8rem,7vw,7rem)] font-semibold leading-[0.9] tracking-[-0.075em]">
            M Asif
            <span
              className="mt-3 block font-light italic text-[#D6B36A]"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Sahil.
            </span>
          </h1>

          <div className="mt-8 flex items-center gap-3">
            <Sparkles size={14} className="text-[#D6B36A]" />
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-gray-300 sm:text-xs">
              Finance · Entrepreneurship · Innovation
            </p>
          </div>

          <p className="mt-5 max-w-md text-xs leading-7 text-gray-400 sm:text-sm">
            Accounting & Finance Graduate, Entrepreneur and
            Business & Technology Enthusiast.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#about"
              className="group flex items-center gap-3 bg-[#D6B36A] px-6 py-3.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#080D1A] transition-all hover:bg-[#F3EBDD]"
            >
              Explore portfolio
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="group flex items-center gap-2 border border-white/20 px-6 py-3.5 text-[9px] font-semibold uppercase tracking-[0.16em] transition-all hover:border-[#D6B36A] hover:text-[#D6B36A]"
            >
              Let's connect
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mx-auto flex w-full max-w-[510px] items-center justify-center"
        >
          <div className="relative aspect-square w-full max-w-[440px]">

            {/* Soft golden glow */}
            <div className="absolute inset-[18%] rounded-full bg-[#D6B36A]/10 blur-[75px]" />

            {/* Outer rotating ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-[7%] rounded-full border border-[#D6B36A]/30"
            >
              <span className="absolute left-[17%] top-[16%] h-2.5 w-2.5 rounded-full bg-[#D6B36A] shadow-[0_0_16px_#D6B36A]" />
            </motion.div>

            {/* Inner rotating ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-[15%] rounded-full border border-dashed border-white/15"
            />

            {/* Center monogram */}
            <div className="absolute inset-[22%] overflow-hidden rounded-full border border-[#D6B36A]/50 bg-gradient-to-br from-[#1D2A3E] to-[#080D1A] shadow-[0_0_70px_rgba(214,179,106,0.10)]">
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-serif text-7xl font-light italic text-[#D6B36A] sm:text-8xl">
                  AS
                </span>
              </div>
            </div>

            {/* Corner accents */}
            <div className="absolute left-[9%] top-[20%] h-10 w-10 border-l border-t border-[#D6B36A]/50" />
            <div className="absolute bottom-[20%] right-[9%] h-10 w-10 border-b border-r border-[#D6B36A]/50" />
          </div>
        </motion.div>
      </div>

      {/* Bottom details */}
      <div className="absolute bottom-6 left-6 right-6 flex justify-between text-[8px] tracking-[0.2em] text-gray-600 sm:left-10 sm:right-10">
        <span>PERSONAL PORTFOLIO</span>
        <span>PAKISTAN · 2026</span>
      </div>
    </section>
  )
}

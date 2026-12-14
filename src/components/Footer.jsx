
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import logo from '../assets/logo.jpg'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Journey', to: '/journey' },
  { label: 'Ventures', to: '/ventures' },
  { label: 'Work', to: '/work' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Contact', to: '/contact' },
]

const socialLinks = [
  { label: 'WhatsApp', url: 'https://www.whatsapp.com/' },
  { label: 'Instagram', url: 'https://www.instagram.com/' },
  { label: 'Facebook', url: 'https://www.facebook.com/' },
  { label: 'GitHub', url: 'https://github.com/' },
  { label: 'X / Twitter', url: 'https://x.com/' },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/muhammad-asif-00a039434/',
  },
  {
    label: 'Email',
    url: 'mailto:737asifsahil@gmail.com',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Footer() {
  return (
    <footer className="relative min-w-0 overflow-hidden border-t border-white/10 bg-[#080b11] text-white">
      <div className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full bg-[#c9a45c]/[0.07] blur-[120px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-[#c9a45c]/[0.05] blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-10">

        {/* TOP CTA */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex min-w-0 flex-col justify-between gap-7 border-b border-white/10 py-12 sm:gap-8 sm:py-14 md:flex-row md:items-end md:py-16"
        >
          <div className="min-w-0">
            <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-[#c9a45c] sm:text-xs sm:tracking-[0.3em]">
              The Next Chapter
            </p>

            <h2 className="font-serif text-[clamp(2rem,7vw,4rem)] leading-tight text-white md:text-6xl">
              Think beyond.
              <br />
              <span className="italic text-[#c9a45c]">
                Build with purpose.
              </span>
            </h2>
          </div>

          <Link
            to="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-5 border-b border-[#c9a45c]/60 pb-3 text-sm text-white transition-colors hover:text-[#c9a45c]"
          >
            Let's Connect

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </motion.div>

        {/* MAIN FOOTER */}
        <div className="grid min-w-0 grid-cols-1 gap-10 py-12 sm:gap-12 sm:py-14 md:grid-cols-[1.25fr_0.8fr_0.9fr] md:gap-8 md:py-16 lg:gap-10">

          {/* BRAND */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="min-w-0 max-w-sm"
          >
            <div className="mb-7 flex min-w-0 items-center gap-4 sm:gap-5">
              <div className="relative flex h-[64px] w-[64px] shrink-0 rotate-45 items-center justify-center border border-[#c9a45c]/70 bg-[#c9a45c]/[0.06] shadow-[0_0_30px_rgba(201,164,92,0.12)] sm:h-[76px] sm:w-[76px]">
                <div className="absolute inset-[5px] border border-[#c9a45c]/30" />

                <img
                  src={logo}
                  alt="M. Asif Sahil"
                  className="h-[52px] w-[52px] -rotate-45 object-contain sm:h-[62px] sm:w-[62px]"
                />
              </div>

              <div className="min-w-0">
                <h3 className="font-serif text-xl text-white sm:text-2xl">
                  M. Asif Sahil
                </h3>

                <p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-[#c9a45c] sm:text-[10px] sm:tracking-[0.22em]">
                  Finance & Entrepreneurship
                </p>
              </div>
            </div>

            <p className="max-w-xs text-sm leading-7 text-white/50">
              Driven by ideas, guided by purpose, and focused on creating
              meaningful impact through finance and entrepreneurship.
            </p>
          </motion.div>

          {/* EXPLORE */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="min-w-0"
          >
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#c9a45c] sm:mb-7">
              Explore
            </h3>

            <div className="grid grid-cols-2 gap-x-3 gap-y-5">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="group flex w-fit min-w-0 items-center gap-1.5 whitespace-nowrap text-[13px] text-white/60 transition-colors duration-300 hover:text-[#c9a45c] sm:text-sm"
                >
                  <span>{link.label}</span>

                  <span className="text-xs text-[#c9a45c] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* CONNECT */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="min-w-0"
          >
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#c9a45c] sm:mb-7">
              Connect
            </h3>

            <div className="grid grid-cols-2 gap-x-3 gap-y-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target={social.label === 'Email' ? undefined : '_blank'}
                  rel={social.label === 'Email' ? undefined : 'noreferrer'}
                  className="group flex w-fit min-w-0 items-center gap-1.5 whitespace-nowrap text-[13px] text-white/60 transition-colors duration-300 hover:text-[#c9a45c] sm:text-sm"
                >
                  <span>{social.label}</span>

                  <span className="text-xs text-[#c9a45c] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex min-w-0 flex-col justify-between gap-4 border-t border-white/10 py-6 text-[11px] text-white/40 sm:flex-row sm:items-center sm:gap-5 sm:py-7 sm:text-xs">
          <p className="leading-6">
            © {new Date().getFullYear()} M. Asif Sahil. All rights reserved.
          </p>

          <p className="tracking-wider">
            Designed for impact.
          </p>

          <button
            onClick={() =>
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
            className="group flex w-fit items-center gap-3 uppercase tracking-[0.15em] transition-colors hover:text-[#c9a45c]"
          >
            Back to top

            <span className="text-base transition-transform group-hover:-translate-y-1">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}


import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import logo from '../assets/logo.jpg'

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Journey', '/journey'],
  ['Ventures', '/ventures'],
  ['Work', '/work'],
  ['Achievements', '/achievements'],
  ['Services', '/services'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const logoRef = useRef(null)

  const close = () => setOpen(false)

  // Active page detection
  const isActive = (to) => {
    if (to === '/') return pathname === '/'

    return pathname === to || pathname.startsWith(`${to}/`)
  }

  // Navigation
  const go = (to) => () => {
    close()

    if (to === '/' && pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // 3D logo tilt
  const handleLogoMove = (e) => {
    const el = logoRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    const rotateY = (x - 0.5) * 28
    const rotateX = (0.5 - y) * 28

    el.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.06)`
  }

  const handleLogoLeave = () => {
    if (logoRef.current) {
      logoRef.current.style.transform =
        'perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)'
    }
  }

  return (
    <>
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08090c]/90 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-[82px] max-w-[1800px] items-center justify-between px-6 md:px-10 xl:px-14">

          {/* Brand / 3D Logo */}
          <Link
            to="/"
            onClick={go('/')}
            className="group flex shrink-0 items-center gap-3"
          >
            <div
              className="relative h-[58px] w-[58px] shrink-0"
              style={{ perspective: '700px' }}
              onMouseMove={handleLogoMove}
              onMouseLeave={handleLogoLeave}
            >
              {/* Outer Glow */}
              <div className="absolute -inset-2 rounded-2xl bg-[#c9a45c]/10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

              {/* Main Frame */}
              <div
                ref={logoRef}
                className="relative grid h-full w-full place-items-center overflow-hidden border border-[#c9a45c]/70 bg-gradient-to-br from-[#292318] via-[#11100d] to-[#08090c] shadow-[0_5px_20px_rgba(0,0,0,.4)] transition-transform duration-200 ease-out"
                style={{
                  clipPath:
                    'polygon(0 0, 82% 0, 100% 18%, 100% 100%, 18% 100%, 0 82%)',
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Inner Border */}
                <div className="absolute inset-[3px] border border-[#c9a45c]/25" />

                {/* Light Reflection */}
                <div className="pointer-events-none absolute -left-10 top-0 h-full w-8 rotate-[25deg] bg-white/10 blur-md transition-all duration-700 group-hover:left-[110%]" />

                {/* Logo Image */}
                <img
                  src={logo}
                  alt="M Asif Sahil Logo"
                  className="relative z-10 h-[78%] w-[78%] object-contain drop-shadow-[0_2px_8px_rgba(201,164,92,.3)]"
                  style={{ transform: 'translateZ(15px)' }}
                />
              </div>
            </div>

            {/* Brand Name */}
            <div className="leading-tight">
              <p className="font-serif text-lg tracking-wide text-white">
                M Asif <span className="text-[#d8b875]">Sahil</span>
              </p>

              <p className="mt-1 text-[9px] uppercase tracking-[.25em] text-white/45">
                Finance & Entrepreneurship
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {links.map(([label, to]) => (
              <Link
                key={to}
                to={to}
                onClick={go(to)}
                aria-current={isActive(to) ? 'page' : undefined}
                className={`relative whitespace-nowrap py-2 text-[11px] uppercase tracking-[.16em] transition-colors duration-300 ${
                  isActive(to)
                    ? 'text-[#d8b875]'
                    : 'text-white/65 hover:text-[#d8b875]'
                }`}
              >
                {label}

                {/* Active Underline */}
                <span
                  className={`absolute bottom-0 left-0 h-px bg-[#d8b875] transition-all duration-300 ${
                    isActive(to) ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-3">

            {/* Theme Toggle */}
            <div className="flex h-[42px] w-[42px] items-center justify-center overflow-hidden rounded-full border border-[#c9a45c] text-[#d8b875] transition-all duration-300 hover:bg-[#c9a45c] hover:text-[#08090c]">
              <ThemeToggle />
            </div>

            {/* Contact Button */}
            <Link
              to="/contact"
              onClick={close}
              aria-current={isActive('/contact') ? 'page' : undefined}
              className={`hidden h-[42px] items-center justify-center rounded-full border px-6 text-[10px] uppercase tracking-[.2em] transition-all duration-300 sm:inline-flex ${
                isActive('/contact')
                  ? 'border-[#c9a45c] bg-[#c9a45c] text-[#08090c]'
                  : 'border-[#c9a45c] text-[#d8b875] hover:bg-[#c9a45c] hover:text-[#08090c]'
              }`}
            >
              Contact
            </Link>

            {/* Mobile Toggle */}
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              className="flex h-[42px] w-[42px] flex-col items-center justify-center gap-[6px] rounded-full border border-white/15 transition-colors hover:border-[#c9a45c] xl:hidden"
            >
              <span
                className={`h-px w-5 bg-white transition-transform ${
                  open ? 'translate-y-[3.5px] rotate-45' : ''
                }`}
              />

              <span
                className={`h-px w-5 bg-white transition-transform ${
                  open ? '-translate-y-[3.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-[#08090c]/[.98] transition-all duration-300 xl:hidden ${
          open
            ? 'visible opacity-100'
            : 'invisible pointer-events-none opacity-0'
        }`}
      >
        {links.map(([label, to]) => (
          <Link
            key={to}
            to={to}
            onClick={go(to)}
            aria-current={isActive(to) ? 'page' : undefined}
            className={`font-serif text-3xl transition-colors duration-300 ${
              isActive(to)
                ? 'text-[#d8b875]'
                : 'text-white hover:text-[#d8b875]'
            }`}
          >
            {label}
          </Link>
        ))}

        <Link
          to="/contact"
          onClick={close}
          className={`mt-3 rounded-full border px-8 py-3 text-xs uppercase tracking-widest transition-colors ${
            isActive('/contact')
              ? 'border-[#c9a45c] bg-[#c9a45c] text-[#08090c]'
              : 'border-[#c9a45c] text-[#d8b875]'
          }`}
        >
          Contact
        </Link>
      </div>
    </>
  )
}

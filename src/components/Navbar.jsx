
import { useEffect, useRef, useState } from 'react'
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

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  useEffect(() => {
    close()
  }, [pathname])

  const isActive = (to) => {
    if (to === '/') return pathname === '/'
    return pathname === to || pathname.startsWith(`${to}/`)
  }

  const go = (to) => () => {
    close()

    if (to === '/' && pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleLogoMove = (e) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return
    }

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
      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-[rgb(var(--gold)/.18)] text-[rgb(var(--ink))] shadow-[0_5px_25px_rgba(0,0,0,.04)] backdrop-blur-xl transition-colors duration-500"
        style={{ backgroundColor: 'rgb(var(--bg) / 0.94)' }}
      >
        <div className="mx-auto flex h-[72px] max-w-[1800px] items-center justify-between gap-2 px-4 sm:h-[82px] sm:px-6 md:px-8 xl:px-14">

          {/* Brand / Logo */}
          <Link
            to="/"
            onClick={go('/')}
            className="group flex min-w-0 shrink-0 items-center gap-2 sm:gap-3"
          >
            <div
              className="relative h-10 w-10 shrink-0 sm:h-[58px] sm:w-[58px]"
              style={{ perspective: '700px' }}
              onMouseMove={handleLogoMove}
              onMouseLeave={handleLogoLeave}
            >
              <div className="absolute -inset-2 rounded-2xl bg-[rgb(var(--gold)/.12)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

              <div
                ref={logoRef}
                className="relative grid h-full w-full place-items-center overflow-hidden border border-[rgb(var(--gold)/.7)] shadow-[0_5px_20px_rgba(0,0,0,.12)] transition-transform duration-200 ease-out"
                style={{
                  background:
                    'linear-gradient(135deg, rgb(var(--surface, 17 17 19)), rgb(var(--bg)))',
                  clipPath:
                    'polygon(0 0, 82% 0, 100% 18%, 100% 100%, 18% 100%, 0 82%)',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="absolute inset-[3px] border border-[rgb(var(--gold)/.3)]" />

                <div className="pointer-events-none absolute -left-10 top-0 h-full w-8 rotate-[25deg] bg-white/10 blur-md transition-all duration-700 group-hover:left-[110%]" />

                <img
                  src={logo}
                  alt="M Asif Sahil Logo"
                  className="relative z-10 h-[78%] w-[78%] object-contain drop-shadow-[0_2px_8px_rgba(201,164,92,.3)]"
                  style={{ transform: 'translateZ(15px)' }}
                />
              </div>
            </div>

            {/* Brand Name */}
            <div className="min-w-0 leading-tight">
              <p className="whitespace-nowrap font-serif text-base tracking-wide text-[rgb(var(--ink))] sm:text-lg">
                M Asif <span className="text-[rgb(var(--gold))]">Sahil</span>
              </p>

              <p className="mt-1 hidden text-[9px] uppercase tracking-[.25em] text-[rgb(var(--mute))] sm:block">
                Finance & Entrepreneurship
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-3 lg:flex xl:gap-5 2xl:gap-7">
            {links.map(([label, to]) => (
              <Link
                key={to}
                to={to}
                onClick={go(to)}
                aria-current={isActive(to) ? 'page' : undefined}
                className={`relative whitespace-nowrap py-2 text-[9px] uppercase tracking-[.12em] transition-colors duration-300 xl:text-[10px] 2xl:text-[11px] 2xl:tracking-[.16em] ${
                  isActive(to)
                    ? 'text-[rgb(var(--gold))]'
                    : 'text-[rgb(var(--mute))] hover:text-[rgb(var(--gold))]'
                }`}
              >
                {label}

                <span
                  className={`absolute bottom-0 left-0 h-px bg-[rgb(var(--gold))] transition-all duration-300 ${
                    isActive(to) ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            <ThemeToggle />

            {/* Contact Button */}
            <Link
              to="/contact"
              onClick={close}
              aria-current={isActive('/contact') ? 'page' : undefined}
              className={`hidden h-[42px] items-center justify-center rounded-full border px-6 text-[10px] uppercase tracking-[.2em] transition-all duration-300 lg:inline-flex ${
                isActive('/contact')
                  ? 'border-[rgb(var(--gold))] bg-[rgb(var(--gold))] text-[rgb(var(--bg))]'
                  : 'border-[rgb(var(--gold))] text-[rgb(var(--gold))] hover:bg-[rgb(var(--gold))] hover:text-[rgb(var(--bg))]'
              }`}
            >
              Contact
            </Link>

            {/* Mobile / Tablet Toggle */}
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-controls="mobile-navigation"
              aria-expanded={open}
              className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[6px] rounded-full border border-[rgb(var(--gold)/.3)] transition-colors hover:border-[rgb(var(--gold))] sm:h-[42px] sm:w-[42px] lg:hidden"
            >
              <span
                className={`h-px w-5 bg-[rgb(var(--ink))] transition-transform ${
                  open ? 'translate-y-[3.5px] rotate-45' : ''
                }`}
              />

              <span
                className={`h-px w-5 bg-[rgb(var(--ink))] transition-transform ${
                  open ? '-translate-y-[3.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Menu */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-5 text-[rgb(var(--ink))] transition-all duration-300 lg:hidden ${
          open
            ? 'visible overflow-y-auto px-6 pb-10 pt-24 opacity-100'
            : 'invisible pointer-events-none opacity-0'
        }`}
        style={{ backgroundColor: 'rgb(var(--bg) / 0.98)' }}
      >
        {links.map(([label, to]) => (
          <Link
            key={to}
            to={to}
            onClick={go(to)}
            tabIndex={open ? 0 : -1}
            aria-current={isActive(to) ? 'page' : undefined}
            className={`font-serif text-3xl transition-colors duration-300 ${
              isActive(to)
                ? 'text-[rgb(var(--gold))]'
                : 'text-[rgb(var(--ink))] hover:text-[rgb(var(--gold))]'
            }`}
          >
            {label}
          </Link>
        ))}

        <Link
          to="/contact"
          onClick={close}
          tabIndex={open ? 0 : -1}
          className={`mt-3 rounded-full border px-8 py-3 text-xs uppercase tracking-widest transition-colors ${
            isActive('/contact')
              ? 'border-[rgb(var(--gold))] bg-[rgb(var(--gold))] text-[rgb(var(--bg))]'
              : 'border-[rgb(var(--gold))] text-[rgb(var(--gold))] hover:bg-[rgb(var(--gold))] hover:text-[rgb(var(--bg))]'
          }`}
        >
          Contact
        </Link>
      </nav>
    </>
  )
}

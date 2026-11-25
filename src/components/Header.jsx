
import { useEffect, useState } from 'react'
import {
  Menu,
  X,
  Sun,
  Moon,
  ArrowUpRight,
} from 'lucide-react'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Ventures', href: '#ventures' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightMode, setLightMode] = useState(() => {
    return localStorage.getItem('portfolio-theme') === 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('light-theme', lightMode)
  }, [lightMode])

  const toggleTheme = () => {
    const next = !lightMode
    setLightMode(next)
    localStorage.setItem('portfolio-theme', next ? 'light' : 'dark')
  }

  return (
    <header className="fixed left-0 top-0 z-[1000] w-full bg-[#080D1A]/85 backdrop-blur-2xl">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">

        <nav className="flex h-[88px] items-center justify-between">

          {/* BRAND */}
          <a href="#home" className="group flex items-center gap-3.5">
            <div className="relative flex h-11 w-11 items-center justify-center border border-[#D6B36A]/50 transition-all duration-500 group-hover:rotate-45 group-hover:border-[#D6B36A]">
              <span className="absolute inset-1 border border-[#D6B36A]/20" />
              <span className="text-sm font-semibold tracking-widest text-[#D6B36A]">
                AS
              </span>
            </div>

            <div>
              <p className="text-[13px] font-semibold tracking-[0.18em] text-white">
                M ASIF SAHIL
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.28em] text-[#D6B36A]/75">
                Personal Portfolio
              </p>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-8 xl:flex">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="group relative py-3 text-[10px] font-medium uppercase tracking-[0.17em] text-gray-400 transition-colors duration-300 hover:text-[#F3EBDD]"
              >
                {link.name}

                <span className="absolute bottom-0 left-0 h-px w-0 bg-[#D6B36A] transition-all duration-300 group-hover:w-full" />

                <span className="absolute -top-1 right-0 text-[8px] text-[#D6B36A] opacity-0 transition-opacity group-hover:opacity-100">
                  0{index + 1}
                </span>
              </a>
            ))}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="hidden items-center gap-7 xl:flex">

            {/* THEME BUTTON */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 hover:border-[#D6B36A]/50 hover:text-[#D6B36A]"
            >
              {lightMode ? <Moon size={17} /> : <Sun size={17} />}
            </button>

            {/* CONNECT LINK */}
            <a
              href="#contact"
              className="group flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6B36A]"
            >
              <span className="relative py-2">
                Let's Connect
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-50 bg-[#D6B36A] transition-transform duration-300 group-hover:scale-x-100" />
              </span>

              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6B36A]/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-[#D6B36A] group-hover:text-[#080D1A]">
                <ArrowUpRight size={15} />
              </span>
            </a>
          </div>

          {/* MOBILE CONTROLS */}
          <div className="flex items-center gap-4 xl:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#D6B36A]"
            >
              {lightMode ? <Moon size={17} /> : <Sun size={17} />}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              className="flex h-10 w-10 items-center justify-center border border-[#D6B36A]/30 text-[#D6B36A]"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden bg-[#0B1221] transition-all duration-500 xl:hidden ${
          menuOpen
            ? 'max-h-[520px] border-t border-white/10 opacity-100'
            : 'max-h-0 border-t border-transparent opacity-0'
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-7 py-5 sm:px-10">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between border-b border-white/[0.06] py-4 text-[11px] uppercase tracking-[0.2em] text-gray-300 transition-colors hover:text-[#D6B36A]"
            >
              <span>{link.name}</span>
              <span className="text-[9px] text-[#D6B36A]/60">
                0{index + 1}
              </span>
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="group mt-6 flex items-center justify-between py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B36A]"
          >
            Let's Connect
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </header>
  )
}

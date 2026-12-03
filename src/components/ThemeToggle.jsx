
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme

    try {
      localStorage.setItem('theme', theme)
    } catch {}
  }, [theme])

  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={!isDark}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="
        group relative flex h-12 w-[110px] shrink-0
        items-center rounded-full
        border border-[#c9a45c]/50
        bg-[#c9a45c]/10 p-1.5
        shadow-[inset_0_1px_5px_rgba(0,0,0,0.15)]
        transition-all duration-500
        hover:border-[#c9a45c]
        hover:shadow-[0_0_22px_rgba(201,164,92,0.22)]
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-[#c9a45c]
      "
    >
      {/* Sliding background */}
      <span
        className={`
          absolute top-1.5 h-9 w-9 rounded-full
          bg-gradient-to-br from-[#f0d69c] to-[#b58b43]
          shadow-[0_3px_12px_rgba(201,164,92,0.35)]
          transition-all duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          ${isDark ? 'left-1.5' : 'left-[58px]'}
        `}
      />

      {/* Sun */}
      <span
        className={`
          z-10 flex h-9 w-9 items-center justify-center
          transition-all duration-500
          ${isDark
            ? 'rotate-0 text-[#30230f]'
            : '-rotate-90 text-[#c9a45c]'
          }
        `}
      >
        <svg viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" className="h-5 w-5">
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
        </svg>
      </span>

      {/* Moon */}
      <span
        className={`
          absolute right-1.5 z-10 flex h-9 w-9
          items-center justify-center
          transition-all duration-500
          ${isDark
            ? 'rotate-90 text-[#c9a45c]'
            : 'rotate-0 text-[#30230f]'
          }
        `}
      >
        <svg viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round"
          className="h-5 w-5">
          <path d="M20.9 13.1A8.5 8.5 0 0 1 10.9 3.1 8.5 8.5 0 1 0 20.9 13.1Z" />
          <path d="m16 3 .5 1.5L18 5l-1.5.5L16 7l-.5-1.5L14 5l1.5-.5L16 3Z" />
        </svg>
      </span>
    </button>
  )
}

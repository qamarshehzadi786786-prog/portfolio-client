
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

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={!isDark}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="
        group relative flex h-[42px] w-[42px] shrink-0
        items-center justify-center overflow-hidden
        rounded-full border
        border-[rgb(var(--gold)/.4)]
        bg-[rgb(var(--gold)/.08)]
        shadow-[inset_0_1px_4px_rgba(0,0,0,.08)]
        transition-all duration-300
        hover:border-[rgb(var(--gold))]
        hover:bg-[rgb(var(--gold)/.15)]
        hover:shadow-[0_0_18px_rgba(201,164,92,.16)]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[rgb(var(--gold))]
        focus-visible:ring-offset-2
        focus-visible:ring-offset-[rgb(var(--bg))]
        sm:h-10 sm:w-[88px]
      "
    >
      {/* Sliding Gold Indicator */}
      <span
        className={`
          absolute top-[4px] hidden h-[30px] w-[30px]
          rounded-full
          bg-gradient-to-br from-[#f2dda9] via-[#d8b875] to-[#a77b37]
          shadow-[0_2px_12px_rgba(201,164,92,.35)]
          transition-all duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          sm:block
          ${isDark ? 'left-[4px]' : 'left-[50px]'}
        `}
      />

      {/* Mobile Active Icon */}
      <span className="relative z-10 flex items-center justify-center sm:hidden">
        {isDark ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            className="h-[19px] w-[19px] text-[rgb(var(--gold))] transition-transform duration-500 group-hover:rotate-45"
          >
            <path d="M20.9 13.1A8.5 8.5 0 0 1 10.9 3.1 8.5 8.5 0 1 0 20.9 13.1Z" />
            <path d="m16 3 .5 1.5L18 5l-1.5.5L16 7l-.5-1.5L14 5l1.5-.5L16 3Z" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            className="h-[19px] w-[19px] text-[rgb(var(--gold))] transition-transform duration-500 group-hover:rotate-45"
          >
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
          </svg>
        )}
      </span>

      {/* Desktop Moon */}
      <span
        className={`
          absolute left-[4px] z-10 hidden
          h-[30px] w-[30px] items-center justify-center
          transition-colors duration-300 sm:flex
          ${isDark ? 'text-[#30230f]' : 'text-[#c9a45c]'}
        `}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[18px] w-[18px]"
        >
          <path d="M20.9 13.1A8.5 8.5 0 0 1 10.9 3.1 8.5 8.5 0 1 0 20.9 13.1Z" />
          <path d="m16 3 .5 1.5L18 5l-1.5.5L16 7l-.5-1.5L14 5l1.5-.5L16 3Z" />
        </svg>
      </span>

      {/* Desktop Sun */}
      <span
        className={`
          absolute right-[4px] z-10 hidden
          h-[30px] w-[30px] items-center justify-center
          transition-colors duration-300 sm:flex
          ${isDark ? 'text-[#c9a45c]' : 'text-[#30230f]'}
        `}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          className="h-[18px] w-[18px]"
        >
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
        </svg>
      </span>
    </button>
  )
}

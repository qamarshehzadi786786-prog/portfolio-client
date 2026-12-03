
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../data/site'

gsap.registerPlugin(ScrollTrigger)

const Chars = ({ text }) =>
  text.split('').map((c, i) => (
    <span key={i} className="hc inline-block">
      <span className="hi inline-block">{c === ' ' ? '\u00a0' : c}</span>
    </span>
  ))

export default function Hero({ ready }) {
  const root = useRef(null)
  const [activeImage, setActiveImage] = useState(0)

  // Use only genuine images supplied through site.js
  const mediaItems = [
    ...(site.portrait
      ? [{ src: site.portrait, label: 'M Asif Sahil' }]
      : []),
    ...(site.gallery || []).filter((item) => item.src),
  ]

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.hc', {
        yPercent: 130,
        rotateX: -90,
        opacity: 0,
        transformOrigin: '50% 100%',
      })

      gsap.set('.hin', { opacity: 0, y: 24 })
    }, root)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!ready) return

    const ctx = gsap.context(() => {
      gsap.timeline()
        .to('.hc', {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: 1.3,
          stagger: 0.07,
          ease: 'power4.out',
        })
        .to('.hin', {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
        }, '-=0.8')

      gsap.to('.hi', {
        yPercent: (i) => (i % 2 ? -90 : 90),
        rotate: (i) => (i % 2 ? -12 : 12),
        opacity: 0,
        stagger: 0.03,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom 25%',
          scrub: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [ready])

  // Automatically rotate genuine supplied images
  useEffect(() => {
    if (mediaItems.length <= 1) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reduceMotion) return

    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % mediaItems.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [mediaItems.length])

  const showPrevious = () => {
    setActiveImage((current) =>
      current === 0 ? mediaItems.length - 1 : current - 1
    )
  }

  const showNext = () => {
    setActiveImage((current) => (current + 1) % mediaItems.length)
  }

  return (
    <section
      ref={root}
      id="hero"
      data-s
      className="relative flex min-h-screen flex-col justify-end px-[clamp(22px,6vw,96px)] pb-[clamp(50px,8vw,100px)] pt-28"
    >
      <span className="hin mb-6 block text-[.68rem] uppercase tracking-[.34em] text-gold">
        {site.tagline}
      </span>

      <h1
        aria-label={site.name}
        className="font-serif text-[clamp(4.2rem,16vw,15rem)] font-light leading-[.82] tracking-[-.03em] [perspective:900px]"
      >
        <span className="block">
          <Chars text="M Asif" />
        </span>

        <span className="block pl-[.5em] italic text-gold">
          <Chars text="Sahil" />
        </span>
      </h1>

      <p className="hin mt-8 max-w-[640px] text-[.72rem] uppercase leading-relaxed tracking-[.2em] text-ink/80">
        {site.headline}
      </p>

      <p className="hin mt-4 max-w-[480px] text-mute">
        {site.intro}
      </p>

      <div className="hin mt-8 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="rounded-full border border-gold bg-gold px-8 py-4 text-[.68rem] uppercase tracking-[.24em] text-bg transition-colors hover:bg-transparent hover:text-gold"
        >
          Explore Portfolio
        </a>

        <Link
          to="/contact"
          className="rounded-full border border-gold px-8 py-4 text-[.68rem] uppercase tracking-[.24em] text-gold transition-colors hover:bg-gold hover:text-bg"
        >
          Contact Me
        </Link>

        {site.cv && (
          <a
            href={site.cv}
            download
            className="rounded-full border border-line px-8 py-4 text-[.68rem] uppercase tracking-[.24em] transition-colors hover:border-gold hover:text-gold"
          >
            Download CV
          </a>
        )}
      </div>

      {/* Genuine portrait and achievement gallery */}
      {mediaItems.length > 0 && (
        <div className="hin mt-10 w-full max-w-[260px] md:absolute md:bottom-[clamp(50px,8vw,100px)] md:right-[clamp(22px,6vw,96px)] md:mt-0">
          <div className="relative overflow-hidden border border-line bg-bg/30">
            <img
              key={mediaItems[activeImage].src}
              src={mediaItems[activeImage].src}
              alt={mediaItems[activeImage].label || 'Portfolio photograph'}
              className="aspect-[4/5] w-full object-cover"
              loading="eager"
            />

            <div className="flex items-center justify-between gap-3 border-t border-line px-3 py-3">
              <span className="text-[.6rem] uppercase tracking-[.16em] text-gold">
                {mediaItems[activeImage].label}
              </span>

              {mediaItems.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous photograph"
                    className="grid h-8 w-8 place-items-center rounded-full border border-line text-ink transition-colors hover:border-gold hover:text-gold"
                  >
                    ←
                  </button>

                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="grid h-8 w-8 place-items-center rounded-full border border-line text-ink transition-colors hover:border-gold hover:text-gold"
                  >
                    →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Footer from '../components/Footer'
import Eyebrow from '../components/Eyebrow'
import { achievements } from '../data/achievements'

gsap.registerPlugin(ScrollTrigger)

const reduce = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const pad = (n) => String(n).padStart(2, '0')

// Existing achievement gallery images
const files = import.meta.glob(
  '../assets/achievements/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' }
)

const imagesFor = (slug) =>
  Object.entries(files)
    .map(([path, url]) => ({
      name: path.split('/').pop().replace(/\.[^.]+$/, ''),
      url,
    }))
    .filter((file) => file.name === slug || file.name.startsWith(`${slug}-`))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((file) => file.url)

// Right-side images replacing 01, 02, 03...
const sectionImageFiles = import.meta.glob(
  '../assets/img*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' }
)

const sectionImages = Object.entries(sectionImageFiles)
  .map(([path, url]) => {
    const filename = path.split('/').pop().replace(/\.[^.]+$/, '')
    const match = filename.match(/^img\s*(\d+)$/i)

    return match ? { number: Number(match[1]), url } : null
  })
  .filter(Boolean)
  .sort((a, b) => a.number - b.number)
  .map((item) => item.url)

// Only All and International filters
const filters = ['All', 'International']

const countries = ['Türkiye', 'United Arab Emirates', 'Saudi Arabia']

/* ---------------- COUNT ---------------- */

function Count({ to }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let frame
    let start

    const animate = (time) => {
      if (start === undefined) start = time

      const progress = Math.min(1, (time - start) / 1600)

      setCount(
        Math.round(to * (1 - Math.pow(1 - progress, 3)))
      )

      if (progress < 1) frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(frame)
  }, [to])

  return pad(count)
}

/* ---------------- FALLBACK ART ---------------- */

function Art({ n, label }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden bg-gradient-to-br from-gold/20 via-ink/5 to-bg">
      <span className="font-serif text-[clamp(8rem,28vw,26rem)] italic leading-none text-gold/20">
        {n}
      </span>

      {label && (
        <span className="absolute bottom-5 text-center text-[.55rem] uppercase tracking-[.25em] text-mute">
          {label}
        </span>
      )}
    </div>
  )
}

/* ---------------- DETAIL POPUP ---------------- */

function Detail({ a, imgs, onClose }) {
  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const details = [
    ['Event', a.title],
    ['Organization', a.org],
    ['Date & Location', a.when],
    ['Recognition', a.result],
    ['Personal Role', a.role],
  ]

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-black/85 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={a.title}
        onClick={(event) => event.stopPropagation()}
       className="achievement-detail relative grid max-h-[92dvh] w-full max-w-[1000px] overflow-hidden border border-gold/40 bg-bg text-ink lg:grid-cols-2"
      >
        {/* LEFT IMAGE */}
        <div className="relative h-48 overflow-hidden sm:h-64 lg:h-[min(76dvh,650px)]">
          {imgs?.[0] ? (
            <img
              src={imgs[0]}
              alt={a.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <Art n="01" label={a.tag} />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-6 right-6">
            <span className="text-[.6rem] uppercase tracking-[.3em] text-gold">
              {a.category}
            </span>

            <h2 className="mt-2 font-serif text-3xl font-light leading-tight text-white sm:text-4xl">
              {a.title}
            </h2>
          </div>
        </div>

        {/* RIGHT DETAILS */}
        <div className="flex min-h-0 flex-col justify-center p-5 sm:p-8 lg:p-10">
          <div className="flex items-center justify-between gap-3">
            <Eyebrow>Achievement details</Eyebrow>

            <button
              onClick={onClose}
              aria-label="Close details"
              className="grid h-9 w-9 flex-none place-items-center border border-gold/50 text-xl text-gold transition-colors hover:bg-gold hover:text-bg"
            >
              ×
            </button>
          </div>

          <h3 className="mt-5 font-serif text-2xl font-light leading-tight sm:text-3xl">
            A meaningful milestone.
          </h3>

          <p className="mt-3 text-xs leading-6 text-mute">
            A record of participation, learning and recognition.
          </p>

          <div className="mt-6 divide-y divide-line border-y border-line">
            {details.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[115px_1fr] gap-3 py-3"
              >
                <span className="text-[.55rem] uppercase tracking-[.18em] text-gold">
                  {label}
                </span>

                <span className="text-xs leading-5 text-ink sm:text-sm">
                  {value || 'To be confirmed'}
                </span>
              </div>
            ))}
          </div>

          {/* Small gallery thumbnails */}
          {imgs?.length > 1 && (
            <div className="mt-5 flex gap-2 overflow-hidden">
              {imgs.slice(1, 4).map((img) => (
                <img
                  key={img}
                  src={img}
                  alt={a.title}
                  className="h-16 w-20 object-cover sm:h-20 sm:w-24"
                />
              ))}
            </div>
          )}

          <button
            onClick={onClose}
            className="mt-6 w-fit border border-gold px-6 py-3 text-[.62rem] uppercase tracking-[.2em] text-gold transition-colors hover:bg-gold hover:text-bg"
          >
            Close details
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- ORBIT ---------------- */

function Orbit({ onOpen }) {
  const sectionRef = useRef(null)
  const cardRefs = useRef([])
  const rotation = useRef(0)
  const [front, setFront] = useState(0)

  const total = achievements.length

  useLayoutEffect(() => {
    if (!sectionRef.current || !total) return

    const placeCards = () => {
      const radius = Math.min(
        sectionRef.current.clientWidth * (window.innerWidth < 640 ? 0.27 : 0.36),
        520
      )

      let bestIndex = 0
      let bestZ = -2

      achievements.forEach((_, index) => {
        const element = cardRefs.current[index]
        if (!element) return

        const angle =
          (((index / total) * 360 + rotation.current) * Math.PI) / 180

        const z = Math.cos(angle)
        const depth = (z + 1) / 2

        element.style.transform =
          `translate(-50%,-50%) translate(${Math.sin(angle) * radius}px,${-z * radius * 0.16}px) scale(${0.55 + 0.45 * depth})`

        element.style.opacity = String(0.25 + 0.75 * depth)
        element.style.zIndex = String(Math.round(depth * 50))

        if (z > bestZ) {
          bestZ = z
          bestIndex = index
        }
      })

      setFront((current) =>
        current === bestIndex ? current : bestIndex
      )
    }

    placeCards()
    window.addEventListener('resize', placeCards)

    let context

    if (!reduce()) {
      context = gsap.context(() => {
        gsap.to(rotation, {
          current: -((total - 1) * 360) / total,
          ease: 'none',
          onUpdate: placeCards,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${total * 90}%`,
            pin: true,
            scrub: 1.2,
            snap: {
              snapTo: 1 / Math.max(total - 1, 1),
              duration: { min: 0.4, max: 0.9 },
              ease: 'power2.inOut',
              delay: 0.1,
            },
          },
        })
      }, sectionRef)
    }

    return () => {
      window.removeEventListener('resize', placeCards)
      context?.revert()
    }
  }, [total])

  const activeAchievement = achievements[front]

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[640px] overflow-hidden px-[clamp(22px,6vw,96px)]"
    >
      <div className="absolute left-[clamp(22px,6vw,96px)] top-16 z-10">
        <Eyebrow>The orbit</Eyebrow>

        <p className="max-w-[300px] text-sm text-mute">
          Scroll slowly. Explore each recognition.
        </p>
      </div>

      <div className="absolute left-1/2 top-[44%]">
        {[1, 0.62].map((scale) => (
          <div
            key={scale}
            className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/25"
            style={{
              width: `min(${scale * 82}vw, ${scale * 1160}px)`,
              height: `min(${scale * 26}vw, ${scale * 360}px)`,
            }}
          />
        ))}

        <div className="absolute left-0 top-0 grid h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold/60 bg-gradient-to-br from-gold/30 to-bg shadow-[0_0_60px_rgb(var(--gold)/0.25)] sm:h-[150px] sm:w-[150px]">
          <div className="text-center">
            <span className="block font-serif text-4xl italic leading-none text-gold sm:text-5xl">
              {pad(total)}
            </span>

            <span className="text-[.5rem] uppercase tracking-[.26em] text-mute">
              Recognitions
            </span>
          </div>
        </div>

        {achievements.map((item, index) => {
          const gallery = imagesFor(item.slug)

          return (
            <button
              key={item.slug}
              ref={(element) => (cardRefs.current[index] = element)}
              onClick={() => onOpen(item, gallery)}
              aria-label={`View ${item.title}`}
              className="absolute left-0 top-0 w-[min(130px,34vw)] overflow-hidden border border-gold/50 bg-bg text-left sm:w-[190px]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                {gallery[0] ? (
                  <img
                    src={gallery[0]}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Art n={pad(index + 1)} />
                )}
              </div>

              <div className="p-2 sm:p-3">
                <span className="block text-[.48rem] uppercase tracking-[.22em] text-gold sm:text-[.55rem]">
                  {item.tag}
                </span>

                <span className="mt-1 block font-serif text-[.8rem] leading-tight sm:text-base">
                  {item.title}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      <div className="absolute bottom-10 left-0 right-0 px-5 text-center">
        <span className="block text-[.62rem] uppercase tracking-[.3em] text-gold">
          {pad(front + 1)} / {pad(total)} · {activeAchievement?.category}
        </span>

        <h2 className="mt-2 font-serif text-[clamp(1.6rem,4vw,3.4rem)] font-light leading-tight">
          {activeAchievement?.title}
        </h2>
      </div>
    </section>
  )
}

/* ---------------- MAIN PAGE ---------------- */

export default function AchievementsPage() {
  const root = useRef(null)

  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const list = useMemo(() => {
    if (category === 'All') return achievements

    return achievements.filter(
      (item) => item.category === 'International'
    )
  }, [category])

  const openDetails = (achievement, images) => {
    setSelected({ achievement, images })
  }

  const closeDetails = () => setSelected(null)

  useEffect(() => {
    document.title = 'Achievements & Awards — M Asif Sahil'

    const meta = document.querySelector('meta[name="description"]')

    if (meta) {
      meta.setAttribute(
        'content',
        'Awards, competitions, conferences and recognitions of M Asif Sahil.'
      )
    }
  }, [])

  // Header and country animations
  useLayoutEffect(() => {
    if (reduce()) return

    const context = gsap.context(() => {
      gsap.from('.hm-i', {
        yPercent: 115,
        duration: 1.4,
        stagger: 0.15,
        ease: 'power4.out',
      })

      gsap.from('.hh', {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.12,
        delay: 0.5,
      })

      gsap.to('.hm-i', {
        xPercent: (index) => index ? 10 : -10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hdr',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.utils.toArray('.cw').forEach((element, index) => {
        gsap.fromTo(
          element,
          { xPercent: index % 2 ? 14 : -14 },
          {
            xPercent: index % 2 ? -14 : 14,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      })
    }, root)

    return () => context.revert()
  }, [])

  // Achievement card animations
  useLayoutEffect(() => {
    if (reduce()) return

    const context = gsap.context(() => {
      const cards = gsap.utils.toArray('.ach-card')

      cards.forEach((element, index) => {
        gsap.fromTo(
          element.querySelector('.ach-img'),
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.3,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 80%',
            },
          }
        )

        gsap.from(element.querySelectorAll('.ach-t'), {
          yPercent: 115,
          duration: 1.1,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 70%',
          },
        })

        const next = cards[index + 1]

        if (next) {
          gsap.to(element.querySelector('.ach-box'), {
            scale: 0.92,
            opacity: 0.45,
            ease: 'none',
            scrollTrigger: {
              trigger: next,
              start: 'top 90%',
              end: 'top 22%',
              scrub: 1,
            },
          })
        }
      })

      ScrollTrigger.refresh()
    }, root)

    return () => context.revert()
  }, [category, list])

  return (
    <>
      <main ref={root} className="relative z-[2]">

        {/* HERO */}
        <section className="hdr relative flex min-h-[88vh] flex-col justify-end overflow-hidden px-[clamp(22px,6vw,96px)] pb-16 pt-40">
          <div className="hh">
            <Eyebrow>Achievements &amp; Awards</Eyebrow>
          </div>

          <h1 className="font-serif text-[clamp(3.6rem,15vw,14rem)] font-light leading-[.88] tracking-[-.03em]">
            <span className="block overflow-hidden pb-[.08em]">
              <span className="hm-i block">Moments on</span>
            </span>

            <span className="block overflow-hidden pb-[.08em]">
              <span className="hm-i block italic text-gold">stage.</span>
            </span>
          </h1>

          <div className="hh mt-10 flex flex-wrap items-end gap-x-16 gap-y-6">
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-[clamp(5rem,12vw,11rem)] font-light leading-[.8] text-transparent [-webkit-text-stroke:1px_rgb(var(--gold))]">
                <Count to={achievements.length} />
              </span>

              <span className="text-[.65rem] uppercase tracking-[.3em] text-mute">
                Recognitions
              </span>
            </div>

            <p className="max-w-[440px] text-mute">
              Competitions, conferences and programmes across Pakistan and abroad. Every achievement is presented with its available details.
            </p>
          </div>
        </section>

        {/* ORBIT */}
        <Orbit onOpen={openDetails} />

        {/* ACHIEVEMENT CARDS */}
        <section className="relative px-[clamp(22px,6vw,96px)] pb-32 pt-24">
          <div className="mb-12">
            <Eyebrow>In detail</Eyebrow>

            <div className="mt-5 flex flex-wrap gap-3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setCategory(filter)}
                  className={`rounded-full border px-7 py-3 text-[.66rem] uppercase tracking-[.2em] transition-all duration-300 ${
                    category === filter
                      ? 'border-gold bg-gold text-bg'
                      : 'border-line text-ink/80 hover:border-gold hover:text-gold'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div key={category}>
            {list.map((item, index) => {
              const achievementIndex = achievements.indexOf(item)
              const number = pad(achievementIndex + 1)
              const gallery = imagesFor(item.slug)
              const sectionImage = sectionImages[achievementIndex]

              return (
                <article
                  key={item.slug}
                  className={`ach-card sticky top-24 h-[min(80svh,780px)] min-h-[520px] ${
                    index < list.length - 1 ? 'mb-[55vh]' : ''
                  }`}
                >
                  <div className="ach-box grid h-full w-full grid-rows-[46%_1fr] overflow-hidden border border-line bg-bg transition-colors duration-500 hover:border-gold lg:grid-cols-[1.2fr_1fr] lg:grid-rows-1">

                    {/* LEFT IMAGE */}
                    <div
                      className={`ach-img relative overflow-hidden ${
                        index % 2 ? 'lg:order-2' : ''
                      }`}
                    >
                      <div className="absolute inset-0">
                        {gallery[0] ? (
                          <img
                            src={gallery[0]}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Art n={number} label={item.tag} />
                        )}
                      </div>
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-14">

                      {/* IMAGE AT THE EXACT NUMBER POSITION */}
                      <div className="ach-t overflow-hidden">
                        {sectionImage ? (
                          <img
                            src={sectionImage}
                            alt={`${item.title} photograph`}
                            loading="lazy"
                            className="h-24 w-24 object-cover sm:h-32 sm:w-32 lg:h-40 lg:w-40"
                          />
                        ) : (
                          <span className="block font-serif text-[clamp(4rem,9vw,9rem)] italic leading-[.85] text-transparent [-webkit-text-stroke:1px_rgb(var(--gold))]">
                            {number}
                          </span>
                        )}
                      </div>

                      <div>
                        <span className="block overflow-hidden">
                          <span className="ach-t block text-[.64rem] uppercase tracking-[.3em] text-gold">
                            {item.category} · {item.tag}
                          </span>
                        </span>

                        <h2 className="mt-3 overflow-hidden pb-1 font-serif text-[clamp(1.9rem,4.2vw,4rem)] font-light leading-[1.02]">
                          <span className="ach-t block">{item.title}</span>
                        </h2>

                        <button
                          onClick={() => openDetails(item, gallery)}
                          className="mt-7 inline-flex items-center gap-5 border border-gold px-7 py-4 text-[.68rem] uppercase tracking-[.2em] text-gold transition-all duration-300 hover:bg-gold hover:text-bg"
                        >
                          View Details
                          <span className="text-lg">↗</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* INTERNATIONAL EXPOSURE */}
        <section className="relative overflow-hidden px-[clamp(22px,6vw,96px)] py-28">
          <Eyebrow>International exposure</Eyebrow>

          {countries.map((country) => (
            <div
              key={country}
              className="cw whitespace-nowrap font-serif text-[clamp(2.2rem,12vw,11rem)] sm:text-[clamp(3rem,12vw,11rem)] font-light italic leading-[1.05] text-ink/90"
            >
              {country}
            </div>
          ))}

          <p className="mt-8 max-w-[480px] text-mute">
            International events, competitions and experiences.
          </p>

          <Link
            to="/contact"
            className="mt-12 inline-flex items-center gap-4 rounded-full border border-gold px-9 py-4 text-[.7rem] uppercase tracking-[.24em] text-gold transition-colors hover:bg-gold hover:text-bg"
          >
            Collaborate with me <span>↗</span>
          </Link>
        </section>
      </main>

      <Footer />

      {/* DETAIL POPUP */}
      {selected && (
        <Detail
          a={selected.achievement}
          imgs={selected.images}
          onClose={closeDetails}
        />
      )}
    </>
  )
}
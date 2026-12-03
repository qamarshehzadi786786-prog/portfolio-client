
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import Cursor from '../components/Cursor'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Eyebrow from '../components/Eyebrow'
import { achievements } from '../data/achievements'

gsap.registerPlugin(ScrollTrigger)

// src/assets/achievements/ ki photos khud utha leta hai (file ka naam = achievement ka slug)
const files = import.meta.glob('../assets/achievements/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' })
const imagesFor = (slug) =>
  Object.entries(files)
    .map(([path, url]) => ({ name: path.split('/').pop().replace(/\.[^.]+$/, ''), url }))
    .filter((f) => f.name === slug || f.name.startsWith(slug + '-'))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((f) => f.url)

const TBC = 'To be confirmed'
const cats = ['All', 'International', 'Competition', 'Leadership', 'Startup']
const countries = ['Türkiye', 'United Arab Emirates', 'Saudi Arabia']
const reduce = () => matchMedia('(prefers-reduced-motion:reduce)').matches
const pad = (n) => String(n).padStart(2, '0')

function Count({ to }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let raf, start
    const tick = (t) => {
      if (start === undefined) start = t
      const p = Math.min(1, (t - start) / 1800)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to])
  return pad(n)
}

// Photo na ho to ye gold artwork dikhta hai
function Art({ n, label }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden bg-gradient-to-br from-gold/20 via-ink/5 to-bg">
      <span className="font-serif text-[clamp(8rem,28vw,26rem)] italic leading-none text-gold/20">{n}</span>
      {label && <span className="absolute bottom-4 left-0 right-0 px-2 text-center text-[.5rem] uppercase tracking-[.26em] text-mute">{label} · photo to be supplied</span>}
    </div>
  )
}

function Detail({ a, imgs, onClose }) {
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [onClose])

  const rows = [
    ['Event', a.title],
    ['Organization', a.org],
    ['Date & location', a.when],
    ['Participation / award', a.result],
    ['Personal role', a.role],
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={a.title} onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-[860px] overflow-y-auto border border-gold/40 bg-bg">
        {imgs[0] && <img src={imgs[0]} alt={a.title} className="h-[260px] w-full object-cover sm:h-[340px]" />}
        <div className="p-7 sm:p-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <span className="text-[.6rem] uppercase tracking-[.3em] text-gold">{a.category} · {a.tag}</span>
              <h3 className="mt-3 font-serif text-[clamp(1.8rem,4vw,3.2rem)] font-light leading-[1.05]">{a.title}</h3>
            </div>
            <button autoFocus onClick={onClose} aria-label="Close" className="grid h-10 w-10 flex-none place-items-center rounded-full border border-line transition-colors hover:border-gold hover:text-gold">✕</button>
          </div>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[190px_1fr]">
                <dt className="text-[.6rem] uppercase tracking-[.26em] text-gold">{k}</dt>
                <dd className={v ? '' : 'italic text-mute'}>{v || TBC}</dd>
              </div>
            ))}
          </dl>
          {imgs.length > 1 && (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {imgs.slice(1).map((u) => <img key={u} src={u} alt={a.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />)}
            </div>
          )}
          <p className="mt-8 text-[.6rem] uppercase tracking-[.26em] text-gold">Certificate or evidence</p>
          <div className="mt-3 grid h-24 place-items-center border border-dashed border-line text-[.56rem] uppercase tracking-[.2em] text-mute">Certificate to be supplied</div>
        </div>
      </div>
    </div>
  )
}

/* ---------- ORBIT: scroll par achievements ek ellipse orbit par ghoomte hain ---------- */
function Orbit({ onOpen }) {
  const sec = useRef(null)
  const cards = useRef([])
  const R = useRef(0)
  const [front, setFront] = useState(0)
  const n = achievements.length

  useLayoutEffect(() => {
    const place = () => {
      if (!sec.current) return
      const r = Math.min(sec.current.clientWidth * 0.36, 520)
      let best = 0, bz = -2
      achievements.forEach((_, i) => {
        const el = cards.current[i]
        if (!el) return
        const th = (((i / n) * 360 + R.current) * Math.PI) / 180
        const z = Math.cos(th)
        const k = (z + 1) / 2
        el.style.transform = `translate(-50%,-50%) translate(${Math.sin(th) * r}px,${-z * r * 0.16}px) scale(${0.55 + 0.45 * k})`
        el.style.opacity = String(0.25 + 0.75 * k)
        el.style.zIndex = String(Math.round(k * 50))
        if (z > bz) { bz = z; best = i }
      })
      setFront((f) => (f === best ? f : best))
    }
    place()
    addEventListener('resize', place)
    let ctx
    if (!reduce()) {
      ctx = gsap.context(() => {
        gsap.to(R, {
          current: -((n - 1) * 360) / n,
          ease: 'none',
          onUpdate: place,
          scrollTrigger: {
            trigger: sec.current,
            start: 'top top',
            end: '+=' + n * 90 + '%',
            pin: true,
            scrub: 1.2,
            snap: { snapTo: 1 / (n - 1), duration: { min: 0.4, max: 0.9 }, ease: 'power2.inOut', delay: 0.1 },
          },
        })
      }, sec)
    }
    return () => { removeEventListener('resize', place); ctx && ctx.revert() }
  }, [n])

  const a = achievements[front]
  return (
    <section ref={sec} data-s className="relative h-screen min-h-[640px] overflow-hidden px-[clamp(22px,6vw,96px)]">
      <div className="absolute left-[clamp(22px,6vw,96px)] top-28">
        <Eyebrow>The orbit</Eyebrow>
        <p className="max-w-[300px] text-sm text-mute">Scroll slowly. Each recognition comes to the front in turn.</p>
      </div>

      <div className="absolute left-1/2 top-[44%]">
        {/* orbit rings */}
        {[1, 0.62].map((s) => (
          <div key={s} className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/25"
            style={{ width: `min(${s * 82}vw, ${s * 1160}px)`, height: `min(${s * 26}vw, ${s * 360}px)` }} />
        ))}
        {/* centre counter - original design preserved */}
        <div className="absolute left-0 top-0 grid h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold/60 bg-gradient-to-br from-gold/30 to-bg shadow-[0_0_60px_rgb(var(--gold)/0.25)] sm:h-[150px] sm:w-[150px]">
          <div className="text-center">
            <span className="block font-serif text-4xl italic leading-none text-gold sm:text-5xl">{pad(n)}</span>
            <span className="text-[.5rem] uppercase tracking-[.26em] text-mute">Recognitions</span>
          </div>
        </div>
        {/* orbiting cards */}
        {achievements.map((it, i) => {
          const imgs = imagesFor(it.slug)
          return (
            <button key={it.slug} ref={(el) => (cards.current[i] = el)} onClick={() => onOpen({ a: it, imgs })}
              aria-label={`Open details: ${it.title}`}
              className="absolute left-0 top-0 w-[130px] overflow-hidden border border-gold/50 bg-bg text-left will-change-transform sm:w-[190px]">
              <div className="relative aspect-[4/5] overflow-hidden">
                {imgs[0] ? <img src={imgs[0]} alt={it.title} loading="lazy" className="h-full w-full object-cover" /> : <Art n={pad(i + 1)} />}
              </div>
              <div className="p-2 sm:p-3">
                <span className="block text-[.48rem] uppercase tracking-[.22em] text-gold sm:text-[.55rem]">{it.tag}</span>
                <span className="mt-1 block font-serif text-[.8rem] leading-tight sm:text-base">{it.title}</span>
              </div>
            </button>
          )
        })}
      </div>

      <div className="absolute bottom-10 left-0 right-0 px-[clamp(22px,6vw,96px)] text-center">
        <span className="block text-[.62rem] uppercase tracking-[.3em] text-gold">{pad(front + 1)} / {pad(n)} · {a.category}</span>
        <h2 className="mt-2 font-serif text-[clamp(1.6rem,4vw,3.4rem)] font-light leading-[1.05]">{a.title}</h2>
      </div>
    </section>
  )
}

export default function AchievementsPage() {
  const root = useRef(null)
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const list = useMemo(() => achievements.filter((a) => cat === 'All' || a.category === cat), [cat])
  const close = () => setOpen(null)

  useEffect(() => {
    document.title = 'Achievements & Awards — M Asif Sahil'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', 'Awards, competitions, conferences and recognitions of M Asif Sahil.')
  }, [])

  // Header + countries
  useLayoutEffect(() => {
    if (reduce()) return
    const ctx = gsap.context(() => {
      gsap.from('.hm-i', { yPercent: 115, duration: 1.4, stagger: 0.15, ease: 'power4.out' })
      gsap.from('.hh', { opacity: 0, y: 30, duration: 1, stagger: 0.12, delay: 0.5 })
      gsap.to('.hm-i', { xPercent: (i) => (i ? 10 : -10), ease: 'none', scrollTrigger: { trigger: '.hdr', start: 'top top', end: 'bottom top', scrub: true } })
      gsap.utils.toArray('.cw').forEach((el, i) => {
        gsap.fromTo(el, { xPercent: i % 2 ? 14 : -14 }, { xPercent: i % 2 ? -14 : 14, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  // Stacking cards (filter badalne par dobara)
  useLayoutEffect(() => {
    if (reduce()) return
    const ctx = gsap.context(() => {
      const cs = gsap.utils.toArray('.ach-card')
      cs.forEach((el, i) => {
        const trig = { trigger: el, start: 'top 80%' }
        gsap.fromTo(el.querySelector('.ach-img'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power4.out', scrollTrigger: trig })
        gsap.fromTo(el.querySelector('.ach-in'), { scale: 1.3, yPercent: -7 }, { scale: 1, yPercent: 7, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.from(el.querySelectorAll('.ach-t'), { yPercent: 115, duration: 1.1, stagger: 0.1, ease: 'power4.out', scrollTrigger: { ...trig, start: 'top 70%' } })
        const next = cs[i + 1]
        if (next) {
          gsap.to(el.querySelector('.ach-box'), { scale: 0.92, opacity: 0.45, ease: 'none', scrollTrigger: { trigger: next, start: 'top 90%', end: 'top 22%', scrub: 1 } })
        }
      })
      ScrollTrigger.refresh()
    }, root)
    return () => ctx.revert()
  }, [cat])

  return (
    <>
      {/* <Cursor /> */}
      <Navbar />
      <main ref={root} className="relative z-[2]">
        {/* Header */}
        <section data-s className="hdr relative flex min-h-[88vh] flex-col justify-end overflow-hidden px-[clamp(22px,6vw,96px)] pb-16 pt-40">
          <div className="hh"><Eyebrow>Achievements &amp; Awards</Eyebrow></div>
          <h1 className="font-serif text-[clamp(3.6rem,15vw,14rem)] font-light leading-[.88] tracking-[-.03em]">
            <span className="block overflow-hidden pb-[.08em]"><span className="hm-i block">Moments on</span></span>
            <span className="block overflow-hidden pb-[.08em]"><span className="hm-i block italic text-gold">stage.</span></span>
          </h1>
          <div className="hh mt-10 flex flex-wrap items-end gap-x-16 gap-y-6">
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-[clamp(5rem,12vw,11rem)] font-light leading-[.8] text-transparent [-webkit-text-stroke:1px_rgb(var(--gold))]">
                <Count to={achievements.length} />
              </span>
              <span className="text-[.65rem] uppercase tracking-[.3em] text-mute">Recognitions</span>
            </div>
            <p className="max-w-[440px] text-mute">Competitions, conferences and programmes across Pakistan and abroad. Every claim is published only once it is verified.</p>
          </div>
        </section>

        {/* Orbit */}
        <Orbit onOpen={setOpen} />

        {/* Stacking cards */}
        <section data-s className="relative px-[clamp(22px,6vw,96px)] pb-32 pt-24">
          <div className="mb-10">
            <Eyebrow>In detail</Eyebrow>
            <div className="flex flex-wrap gap-3">
              {cats.map((c) => (
                <button key={c} onClick={() => setCat(c)}
                  className={`rounded-full border px-6 py-2.5 text-[.66rem] uppercase tracking-[.2em] transition-colors ${cat === c ? 'border-gold bg-gold text-bg' : 'border-line text-ink/80 hover:border-gold hover:text-gold'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div key={cat}>
            {list.map((a, i) => {
              const imgs = imagesFor(a.slug)
              const n = pad(achievements.indexOf(a) + 1)
              return (
                <article key={a.slug} className={`ach-card sticky top-24 h-[min(80svh,780px)] min-h-[520px] ${i < list.length - 1 ? 'mb-[55vh]' : ''}`}>
                  <button onClick={() => setOpen({ a, imgs })} aria-label={`Open details: ${a.title}`}
                    className="ach-box grid h-full w-full grid-rows-[46%_1fr] overflow-hidden border border-line bg-bg text-left transition-colors duration-500 hover:border-gold lg:grid-cols-[1.2fr_1fr] lg:grid-rows-1">
                    <div className={`ach-img relative overflow-hidden ${i % 2 ? 'lg:order-2' : ''}`}>
                      <div className="ach-in absolute inset-0">
                        {imgs[0] ? <img src={imgs[0]} alt={a.title} loading="lazy" className="h-full w-full object-cover" /> : <Art n={n} label={a.tag} />}
                      </div>
                    </div>
                    <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-14">
                      <span className="block overflow-hidden">
                        <span className="ach-t block font-serif text-[clamp(4rem,9vw,9rem)] italic leading-[.85] text-transparent [-webkit-text-stroke:1px_rgb(var(--gold))]">{n}</span>
                      </span>
                      <div>
                        <span className="block overflow-hidden">
                          <span className="ach-t block text-[.64rem] uppercase tracking-[.3em] text-gold">{a.category} · {a.tag}</span>
                        </span>
                        <span className="mt-3 block overflow-hidden pb-[.1em]">
                          <span className="ach-t block font-serif text-[clamp(1.9rem,4.2vw,4rem)] font-light leading-[1.02]">{a.title}</span>
                        </span>
                        <span className="mt-6 block overflow-hidden">
                          <span className="ach-t inline-flex items-center gap-2 text-[.64rem] uppercase tracking-[.22em] text-mute">View details <span>↗</span></span>
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              )
            })}
            {cat === 'All' && (
              <div className="mt-[10vh] grid min-h-[200px] place-items-center border border-dashed border-line p-8 text-center">
                <div>
                  <p className="font-serif text-3xl italic text-mute">Further recognition</p>
                  <p className="mt-2 text-[.6rem] uppercase tracking-[.26em] text-gold">Added once verified</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* International */}
        <section data-s className="relative overflow-hidden px-[clamp(22px,6vw,96px)] py-28">
          <Eyebrow>International exposure</Eyebrow>
          {countries.map((c) => (
            <div key={c} className="cw whitespace-nowrap font-serif text-[clamp(3rem,12vw,11rem)] font-light italic leading-[1.05] text-ink/90">{c}</div>
          ))}
          <p className="mt-8 max-w-[480px] text-mute">Events, competitions and photographs from each country are added once confirmed.</p>
          <Link to="/contact" className="mt-12 inline-block rounded-full border border-gold px-9 py-4 text-[.7rem] uppercase tracking-[.24em] text-gold transition-colors hover:bg-gold hover:text-bg">
            Collaborate with me
          </Link>
        </section>
      </main>
      <Footer />
      {open && <Detail a={open.a} imgs={open.imgs} onClose={close} />}
    </>
  )
}

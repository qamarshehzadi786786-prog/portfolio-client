
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

// Video file: src/assets/video.mp4
import loaderVideo from '../assets/video.mp4'

const ease = [0.22, 1, 0.36, 1]
const WORD = 'PORTFOLIO'
const DURATION = 5600

const GOLD = '#C8A96A'

const TEXT_3D = [
  '0 1px 0 #A88B4C',
  '0 2px 0 #957A41',
  '0 3px 0 #826937',
  '0 4px 0 #6F592E',
  '0 5px 0 #5C4925',
  '0 14px 24px rgba(0,0,0,.65)',
].join(',')

const DROPS = [
  { x: 4, s: 30, d: 5.2, delay: 0.8, m: true },
  { x: 10, s: 18, d: 4.2, delay: 1.9, m: false },
  { x: 15, s: 24, d: 6, delay: 0.2, m: true },
  { x: 7, s: 14, d: 3.8, delay: 3, m: false },
  { x: 12, s: 34, d: 6.8, delay: 2.6, m: false },
]

const LAND = 80

function Drop({ side, x, s, d, delay, m }) {
  const rw = s * 3
  const rh = s * 0.8
  const pos = side === 'left' ? { left: `${x}%` } : { right: `${x}%` }
  const common = { duration: d, delay, repeat: Infinity }

  return (
    <div
      className={`pointer-events-none absolute top-0 h-full ${m ? '' : 'hidden sm:block'}`}
      style={{ width: s, ...pos }}
    >
      <motion.div
        initial={{ y: '-15vh', opacity: 0 }}
        animate={{
          y: ['-15vh', `${LAND}vh`, `${LAND}vh`],
          scaleY: [0.95, 1.22, 1.22],
          opacity: [0, 1, 1, 0, 0],
        }}
        transition={{
          ...common,
          y: { ...common, times: [0, 0.8, 1], ease: ['easeIn', 'linear'] },
          scaleY: { ...common, times: [0, 0.8, 1], ease: 'easeIn' },
          opacity: { ...common, times: [0, 0.1, 0.78, 0.82, 1], ease: 'linear' },
        }}
        className="absolute left-0 top-0 rounded-full"
        style={{
          width: s,
          height: s,
          background:
            'radial-gradient(circle at 32% 28%, rgba(255,255,255,.9) 0%, rgba(246,227,176,.55) 14%, rgba(200,169,106,.28) 48%, rgba(200,169,106,.08) 100%)',
          border: '1px solid rgba(232,201,135,.55)',
          boxShadow: 'inset 0 -6px 12px rgba(200,169,106,.35), 0 0 22px rgba(200,169,106,.35)',
        }}
      >
        <span
          className="absolute rounded-full bg-white/80 blur-[1px]"
          style={{ left: '22%', top: '16%', width: '26%', height: '18%' }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.2 }}
        animate={{ scale: [0.2, 0.2, 1.3], opacity: [0, 0, 0.7, 0] }}
        transition={{
          ...common,
          scale: { ...common, times: [0, 0.8, 1], ease: 'easeOut' },
          opacity: { ...common, times: [0, 0.8, 0.84, 1], ease: 'linear' },
        }}
        className="absolute rounded-[50%] border border-[#C8A96A]/70"
        style={{
          width: rw,
          height: rh,
          left: s / 2 - rw / 2,
          top: `calc(${LAND}vh + ${s * 1.1}px)`,
        }}
      />
    </div>
  )
}

export default function Loader({ onComplete }) {
  const [percent, setPercent] = useState(0)
  const [done, setDone] = useState(false)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const tiltY = useSpring(
    useTransform(mx, [-0.5, 0.5], [-8, 8]),
    { stiffness: 70, damping: 16 }
  )

  const tiltX = useSpring(
    useTransform(my, [-0.5, 0.5], [6, -6]),
    { stiffness: 70, damping: 16 }
  )

  const onMove = (e) => {
    mx.set(e.clientX / window.innerWidth - 0.5)
    my.set(e.clientY / window.innerHeight - 0.5)
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const start = performance.now()
    let frame
    let timer

    const tick = (now) => {
      const t = Math.min((now - start) / DURATION, 1)

      setPercent(Math.round((1 - Math.pow(1 - t, 3)) * 100))

      if (t < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        timer = setTimeout(() => setDone(true), 600)
      }
    }

    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          key="loader"
          exit={{ opacity: 1 }}
          transition={{ duration: 1.3 }}
          onMouseMove={onMove}
          className="fixed inset-0 z-[999] h-[100dvh] min-h-0 w-full overflow-hidden text-[#F1EDE4]"
        >
          {/* Curtain panels */}
          <motion.div
            exit={{ y: '-100%' }}
            transition={{ duration: 1.1, ease }}
            className="absolute inset-x-0 top-0 z-0 h-1/2 bg-[#090908]"
          />

          <motion.div
            exit={{ y: '100%' }}
            transition={{ duration: 1.1, ease }}
            className="absolute inset-x-0 bottom-0 z-0 h-1/2 bg-[#090908]"
          />

          <motion.div
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(12px)' }}
            transition={{ duration: 0.7, ease }}
            className="absolute inset-0"
            style={{ perspective: 1400 }}
          >
            {/* Gold glow */}
            <motion.div
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(200,169,106,.14), transparent 60%)',
              }}
            />

            {/* Water drops */}
            {DROPS.map((p, i) => (
              <Drop key={`l${i}`} side="left" {...p} />
            ))}

            {DROPS.map((p, i) => (
              <Drop
                key={`r${i}`}
                side="right"
                {...p}
                delay={p.delay + 1.3}
                d={p.d + 0.4}
              />
            ))}

            {/* Centre content */}
            <motion.div
              style={{
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-0 flex flex-col items-center justify-center px-3 py-4 sm:px-5 sm:py-6"
            >
              <motion.span
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease }}
                className="mb-3 text-[8px] tracking-[0.3em] text-[#C8A96A] sm:mb-5 sm:text-[10px] sm:tracking-[0.4em]"
              >
                M ASIF SAHIL
              </motion.span>

              {/* PORTFOLIO text */}
              <h1
                aria-label={WORD}
                className="flex max-w-full items-center justify-center whitespace-nowrap font-serif text-[clamp(2rem,10.5vw,7.5rem)] leading-none tracking-[0.01em] sm:tracking-[0.04em]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {WORD.split('').map((letter, i) => (
                  <motion.span
                    key={i}
                    aria-hidden="true"
                    initial={{
                      x: '-75vw',
                      z: -500,
                      rotateY: -110,
                      rotateZ: -12,
                      opacity: 0,
                      filter: 'blur(14px)',
                    }}
                    animate={{
                      x: 0,
                      z: 60,
                      rotateY: 0,
                      rotateZ: 0,
                      opacity: 1,
                      filter: 'blur(0px)',
                    }}
                    transition={{
                      duration: 1.5,
                      delay: 0.4 + i * 0.08,
                      ease,
                    }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="inline-block"
                  >
                    <motion.span
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 3.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 2.4 + i * 0.15,
                      }}
                      style={{ textShadow: TEXT_3D }}
                      className={`inline-block ${
                        i % 2 ? 'italic text-[#E8C987]' : 'text-[#F6EFE0]'
                      }`}
                    >
                      {letter}
                    </motion.span>
                  </motion.span>
                ))}
              </h1>

              {/* Gold line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 1.5, ease }}
                className="mt-4 h-px w-[min(70vw,440px)] origin-center bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent sm:mt-6"
              />

              {/* Responsive video */}
              <motion.div
                initial={{ y: '80vh', scale: 0.6, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                transition={{
                  y: {
                    type: 'spring',
                    stiffness: 60,
                    damping: 13,
                    mass: 1.2,
                    delay: 1.6,
                  },
                  scale: {
                    type: 'spring',
                    stiffness: 60,
                    damping: 13,
                    mass: 1.2,
                    delay: 1.6,
                  },
                  opacity: { duration: 0.8, delay: 1.6 },
                }}
                className="relative mt-5 w-[min(86vw,520px)] sm:mt-8"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 3.4,
                  }}
                  className="relative"
                >
                  <motion.div
                    animate={{ opacity: [0.2, 0.55, 0.2] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 3,
                    }}
                    className="pointer-events-none absolute -inset-4 bg-[#C8A96A]/25 blur-3xl sm:-inset-6"
                  />

                  <motion.div
                    initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    transition={{ duration: 1.3, delay: 2.3, ease }}
                    className="relative aspect-video max-h-[30dvh] overflow-hidden bg-[#14120F] sm:max-h-[38dvh]"
                  >
                    <motion.video
                      src={loaderVideo}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      initial={{ scale: 1.4 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 2.4, delay: 2.3, ease }}
                      className="h-full w-full object-cover"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090908]/50 via-transparent to-transparent" />

                    <motion.div
                      animate={{ x: ['-150%', '450%'] }}
                      transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        repeatDelay: 2.4,
                        ease: 'easeInOut',
                        delay: 3.8,
                      }}
                      className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />
                  </motion.div>

                  {/* Gold border */}
                  <svg
                    viewBox="0 0 100 56.25"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <motion.rect
                      x="0"
                      y="0"
                      width="100"
                      height="56.25"
                      fill="none"
                      stroke={GOLD}
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.8, delay: 2.1, ease }}
                    />
                  </svg>
                </motion.div>
              </motion.div>

              {/* Progress */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 3.2, ease }}
                className="mt-5 flex w-[min(86vw,520px)] items-center gap-3 sm:mt-8 sm:gap-4"
              >
                <div className="h-px flex-1 bg-white/10">
                  <motion.div
                    style={{ width: `${percent}%` }}
                    className="h-px bg-[#C8A96A] shadow-[0_0_10px_#C8A96A]"
                  />
                </div>

                <span className="w-10 text-right font-serif text-base tabular-nums text-[#C8A96A] sm:w-12 sm:text-lg">
                  {percent}%
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

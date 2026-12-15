
import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'

import loaderLogo from '../assets/logo.jpg'

const ease = [0.22, 1, 0.36, 1]
const LEFT_WORD = 'PORT'
const RIGHT_WORD = 'FOLIO'
const DURATION = 5600

const FONT_SIZE = 'clamp(2rem,10.5vw,7.5rem)'
const IMG_W = 'clamp(120px,17vw,210px)'
const IMG_H = 'clamp(200px,42dvh,440px)'
const IMG_SHIFT = '0px'
const GAP = `calc(${IMG_W} - ${FONT_SIZE} * 0.58)`

const DARK_3D = [
  '0 1px 0 #A88B4C',
  '0 2px 0 #957A41',
  '0 3px 0 #826937',
  '0 4px 0 #6F592E',
  '0 5px 0 #5C4925',
  '0 14px 24px rgba(0,0,0,.65)',
].join(',')

const LIGHT_3D = [
  '0 1px 0 #D8C69F',
  '0 2px 0 #C9B68D',
  '0 3px 0 #B9A77E',
  '0 4px 0 #AA986F',
  '0 5px 0 #998760',
  '0 12px 22px rgba(70,55,25,.16)',
].join(',')

const DROPS = [
  { x: 4, s: 42, d: 5.2, delay: 0.8, m: true },
  { x: 10, s: 30, d: 4.2, delay: 1.9, m: false },
  { x: 15, s: 36, d: 6, delay: 0.2, m: true },
  { x: 7, s: 26, d: 3.8, delay: 3, m: false },
  { x: 12, s: 46, d: 6.8, delay: 2.6, m: false },
]

const LAND = 80

const getColors = (isLight) => ({
  bg: isLight ? '#F7F5EF' : '#090908',
  text: isLight ? '#25231F' : '#F1EDE4',
  cream: isLight ? '#302D26' : '#F6EFE0',
  gold: isLight ? '#9A7425' : '#C8A96A',
  accent: isLight ? '#A17A2E' : '#E8C987',

  glow: isLight
    ? 'radial-gradient(circle at 50% 50%, rgba(154,116,37,.13), transparent 60%)'
    : 'radial-gradient(circle at 50% 50%, rgba(200,169,106,.16), transparent 60%)',

  letterShadow: isLight ? LIGHT_3D : DARK_3D,

  dropBackground: isLight
    ? 'radial-gradient(circle at 32% 28%, rgba(255,255,255,1) 0%, rgba(244,224,175,.85) 14%, rgba(190,151,76,.4) 48%, rgba(154,116,37,.08) 100%)'
    : 'radial-gradient(circle at 32% 28%, rgba(255,255,255,.95) 0%, rgba(246,227,176,.65) 14%, rgba(200,169,106,.35) 48%, rgba(200,169,106,.08) 100%)',

  dropBorder: isLight
    ? '1px solid rgba(154,116,37,.45)'
    : '1px solid rgba(232,201,135,.7)',

  dropShadow: isLight
    ? 'inset 0 -8px 14px rgba(154,116,37,.18), 0 0 25px rgba(154,116,37,.2)'
    : 'inset 0 -8px 14px rgba(200,169,106,.4), 0 0 30px rgba(200,169,106,.5)',

  ripple: isLight
    ? 'rgba(154,116,37,.5)'
    : 'rgba(200,169,106,.7)',

  imageGlow: isLight
    ? 'rgba(154,116,37,.20)'
    : 'rgba(200,169,106,.30)',

  imageBorder: isLight
    ? 'rgba(154,116,37,.45)'
    : 'rgba(232,201,135,.5)',

  imageShadow: isLight
    ? '0 0 40px rgba(154,116,37,.16)'
    : '0 0 40px rgba(200,169,106,.28)',
})

function readTheme() {
  if (typeof document === 'undefined') return false

  try {
    return (
      localStorage.getItem('theme') === 'light' ||
      document.documentElement.dataset.theme === 'light'
    )
  } catch {
    return document.documentElement.dataset.theme === 'light'
  }
}

function Drop({ side, x, s, d, delay, m, colors }) {
  const rw = s * 3
  const rh = s * 0.8

  const pos = side === 'left'
    ? { left: `${x}%` }
    : { right: `${x}%` }

  const common = {
    duration: d,
    delay,
    repeat: Infinity,
    repeatDelay: 0.2,
  }

  return (
    <div
      className={`pointer-events-none absolute top-0 h-full ${
        m ? '' : 'hidden sm:block'
      }`}
      style={{ width: s, ...pos }}
    >
      <motion.div
        initial={{ y: '-15vh', opacity: 0, rotate: 0 }}
        animate={{
          y: ['-15vh', '18vh', '40vh', `${LAND}vh`, `${LAND}vh`],
          x: [0, 12, -10, 8, 0],
          scale: [0.75, 1.15, 0.95, 1.2, 1],
          scaleY: [0.95, 1.22, 0.9, 1.2, 1.2],
          rotate: [0, 20, -18, 12, 0],
          opacity: [0, 1, 1, 1, 0, 0],
        }}
        transition={{
          ...common,
          y: {
            ...common,
            times: [0, 0.2, 0.45, 0.8, 1],
            ease: 'easeIn',
          },
          x: { ...common, ease: 'easeInOut' },
          scale: { ...common, ease: 'easeInOut' },
          scaleY: { ...common, ease: 'easeIn' },
          rotate: { ...common, ease: 'easeInOut' },
          opacity: {
            ...common,
            times: [0, 0.1, 0.3, 0.78, 0.84, 1],
            ease: 'linear',
          },
        }}
        className="absolute left-0 top-0 rounded-full"
        style={{
          width: s,
          height: s,
          background: colors.dropBackground,
          border: colors.dropBorder,
          boxShadow: colors.dropShadow,
        }}
      >
        <span
          className="absolute rounded-full bg-white/90 blur-[1px]"
          style={{ left: '22%', top: '16%', width: '30%', height: '20%' }}
        />

        <span
          className="absolute rounded-full bg-white/30 blur-[3px]"
          style={{ right: '18%', bottom: '20%', width: '25%', height: '25%' }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.2 }}
        animate={{
          scale: [0.2, 0.5, 1.3, 1.6],
          opacity: [0, 0, 0.7, 0],
        }}
        transition={{
          ...common,
          scale: {
            ...common,
            times: [0, 0.65, 0.85, 1],
            ease: 'easeOut',
          },
          opacity: {
            ...common,
            times: [0, 0.65, 0.84, 1],
            ease: 'linear',
          },
        }}
        className="absolute rounded-[50%] border"
        style={{
          width: rw,
          height: rh,
          left: s / 2 - rw / 2,
          top: `calc(${LAND}vh + ${s * 1.1}px)`,
          borderColor: colors.ripple,
        }}
      />
    </div>
  )
}

function Letter({ letter, index, fromLeft, colors }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{
        x: fromLeft ? '-75vw' : '75vw',
        z: -500,
        rotateY: fromLeft ? -110 : 110,
        rotateZ: fromLeft ? -12 : 12,
        opacity: 0,
        filter: 'blur(14px)',
      }}
      animate={{
        x: 0,
        z: 0,
        rotateY: 0,
        rotateZ: 0,
        opacity: 1,
        filter: 'blur(0px)',
      }}
      transition={{
        duration: 1.5,
        delay: 0.4 + index * 0.08,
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
          delay: 2.4 + index * 0.15,
        }}
        style={{
          textShadow: colors.letterShadow,
          color: index % 2 ? colors.accent : colors.cream,
        }}
        className={`inline-block ${index % 2 ? 'italic' : ''}`}
      >
        {letter}
      </motion.span>
    </motion.span>
  )
}

export default function Loader({ onComplete }) {
  const [done, setDone] = useState(false)
  const [isLight, setIsLight] = useState(readTheme)

  const colors = getColors(isLight)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 70,
    damping: 16,
  })

  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 70,
    damping: 16,
  })

  const onMove = (e) => {
    mx.set(e.clientX / window.innerWidth - 0.5)
    my.set(e.clientY / window.innerHeight - 0.5)
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const updateTheme = () => {
      setIsLight(readTheme())
    }

    updateTheme()

    const observer = new MutationObserver(updateTheme)

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    // localStorage theme changes ko bhi detect karega
    window.addEventListener('storage', updateTheme)

    const timer = setTimeout(() => setDone(true), DURATION + 600)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
      window.removeEventListener('storage', updateTheme)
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
          className="fixed inset-0 z-[999] h-[100dvh] min-h-0 w-full overflow-hidden"
          style={{
            color: colors.text,
            backgroundColor: colors.bg,
          }}
        >
          {/* Curtain panels */}
          <motion.div
            exit={{ y: '-100%' }}
            transition={{ duration: 1.1, ease }}
            className="absolute inset-x-0 top-0 z-0 h-1/2"
            style={{ backgroundColor: colors.bg }}
          />

          <motion.div
            exit={{ y: '100%' }}
            transition={{ duration: 1.1, ease }}
            className="absolute inset-x-0 bottom-0 z-0 h-1/2"
            style={{ backgroundColor: colors.bg }}
          />

          <motion.div
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(12px)' }}
            transition={{ duration: 0.7, ease }}
            className="absolute inset-0"
            style={{ perspective: 1400 }}
          >
            {/* Theme glow */}
            <motion.div
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute inset-0"
              style={{ background: colors.glow }}
            />

            {/* Falling drops */}
            {DROPS.map((p, i) => (
              <Drop
                key={`l${i}`}
                side="left"
                {...p}
                colors={colors}
              />
            ))}

            {DROPS.map((p, i) => (
              <Drop
                key={`r${i}`}
                side="right"
                {...p}
                delay={p.delay + 1.3}
                d={p.d + 0.4}
                colors={colors}
              />
            ))}

            {/* Intro */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.1, delay: 0.3, ease }}
              className="absolute left-5 top-[9%] z-40 max-w-[70%] sm:left-12 sm:top-[15%]"
            >
              <p
                className="text-[10px] uppercase tracking-[0.35em] sm:text-xs"
                style={{ color: colors.gold }}
              >
                Hey, I am
              </p>

              <h2
                className="mt-2 font-serif text-xl leading-tight sm:text-3xl lg:text-4xl"
                style={{ color: colors.cream }}
              >
                Muhammad{' '}
                <span className="italic" style={{ color: colors.accent }}>
                  Asif Sahil
                </span>
              </h2>

              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 1, ease }}
                style={{
                  transformOrigin: 'left',
                  background: `linear-gradient(to right, ${colors.gold}, transparent)`,
                }}
                className="mt-3 block h-px w-16 sm:w-24"
              />
            </motion.div>

            {/* Main content */}
            <motion.div
              style={{
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-0"
            >
              {/* PORTFOLIO */}
              <div
                className="absolute inset-0 flex items-center justify-center px-2 sm:px-5"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <h1
                  aria-label="PORTFOLIO"
                  className="grid w-full items-center font-serif leading-none tracking-[0.01em] sm:tracking-[0.04em]"
                  style={{
                    fontSize: FONT_SIZE,
                    gridTemplateColumns: `1fr ${GAP} 1fr`,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* PORT */}
                  <span
                    className="flex justify-end whitespace-nowrap"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {LEFT_WORD.split('').map((l, i) => (
                      <Letter
                        key={`a${i}`}
                        letter={l}
                        index={i}
                        fromLeft
                        colors={colors}
                      />
                    ))}
                  </span>

                  {/* Picture spacer */}
                  <span aria-hidden="true" />

                  {/* FOLIO */}
                  <span
                    className="flex justify-start whitespace-nowrap"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {RIGHT_WORD.split('').map((l, i) => (
                      <Letter
                        key={`b${i}`}
                        letter={l}
                        index={i + LEFT_WORD.length}
                        fromLeft={false}
                        colors={colors}
                      />
                    ))}
                  </span>
                </h1>
              </div>

              {/* Picture */}
              <div
                className="pointer-events-none absolute inset-x-0 flex justify-center"
                style={{
                  top: `calc(50% + ${IMG_SHIFT})`,
                  transform: 'translateZ(60px)',
                }}
              >
                <motion.div
                  initial={{ y: '75vh', opacity: 0, scale: 0.65, rotate: -8 }}
                  animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    y: {
                      type: 'spring',
                      stiffness: 55,
                      damping: 14,
                      mass: 1.1,
                      delay: 1.1,
                    },
                    scale: {
                      type: 'spring',
                      stiffness: 55,
                      damping: 14,
                      delay: 1.1,
                    },
                    rotate: { duration: 1.5, delay: 1.1, ease },
                    opacity: { duration: 0.8, delay: 1.1 },
                  }}
                  className="relative"
                >
                  {/* Picture glow */}
                  <motion.div
                    animate={{
                      opacity: [0.25, 0.6, 0.25],
                      scale: [0.95, 1.1, 0.95],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute inset-0 rounded-3xl blur-3xl"
                    style={{ backgroundColor: colors.imageGlow }}
                  />

                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{
                      width: IMG_W,
                      height: IMG_H,
                      borderColor: colors.imageBorder,
                      boxShadow: colors.imageShadow,
                    }}
                    className="relative overflow-hidden rounded-2xl border"
                  >
                    <img
                      src={loaderLogo}
                      alt="Portfolio Logo"
                      className="h-full w-full object-cover"
                    />

                    {/* Shine sweep */}
                    <motion.span
                      initial={{ x: '-150%' }}
                      animate={{ x: '250%' }}
                      transition={{
                        duration: 2.2,
                        delay: 2.4,
                        repeat: Infinity,
                        repeatDelay: 2.6,
                        ease: 'easeInOut',
                      }}
                      className="absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

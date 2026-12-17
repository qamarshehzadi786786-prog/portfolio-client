
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import loaderLogo from '../assets/loader.jpeg'

export default function Loaderr({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDone?.()
    }, 2800)

    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-[#090b0e] text-white"
    >
      {/* Soft golden light */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0.15, 0.35, 0.15], scale: [0.8, 1.2, 0.8] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute h-[500px] w-[500px] rounded-full bg-[#c8a45a]/20 blur-[120px]"
      />

      <div className="relative z-10 flex flex-col items-center text-center">

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-8 h-36 w-36 overflow-hidden rounded-full border border-[#c8a45a]/50 p-1 sm:h-44 sm:w-44"
        >
          <img
            src={logo}
            alt="M Asif Sahil"
            className="h-full w-full rounded-full object-cover"
          />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-serif text-3xl font-light tracking-[.12em] sm:text-5xl"
        >
          M ASIF <span className="italic text-[#c8a45a]">SAHIL</span>
        </motion.h1>

        {/* Portfolio */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.2em' }}
          animate={{ opacity: 1, letterSpacing: '0.55em' }}
          transition={{ delay: 0.7, duration: 1 }}
          className="mt-5 text-[9px] uppercase text-[#c8a45a] sm:text-[11px]"
        >
          Portfolio
        </motion.p>

        {/* Light line */}
        <div className="mt-9 h-px w-40 overflow-hidden bg-white/10">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full bg-[#c8a45a]"
          />
        </div>
      </div>
    </motion.div>
  )
}

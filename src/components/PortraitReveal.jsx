
import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export default function PortraitReveal({
  src,
  alt = '',
  delay = 2.5,
  badges = ['Finance', 'Entrepreneurship'],
}) {
  const reduce = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-0 z-[5]">

      {/* Portrait placement */}
      <div className="absolute bottom-[14%] left-[5%] w-[58%] max-w-[340px] sm:bottom-[13%] sm:left-[6%] sm:w-[39%] lg:left-[7%] lg:w-[29%]">

        {/* Subtle background accent */}
        <motion.div
          aria-hidden="true"
          className="absolute -bottom-[5%] -left-[8%] h-[45%] w-[75%] rounded-full bg-gold/[0.09] blur-[55px]"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay }}
        />

        {/* Portrait frame */}
        <motion.div
          className="relative"
          initial={reduce ? false : { opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.3,
            delay,
            ease,
          }}
        >

          {/* Outer gold frame */}
          <div className="relative rounded-t-[46%] rounded-b-[8px] border border-gold/55 p-[5px]">

            {/* Image window */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[46%] rounded-b-[5px] bg-[#151b25]">

              <motion.img
                src={src}
                alt={alt}
                draggable={false}
                loading="eager"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-top"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 1.2,
                  delay: delay + 0.2,
                  ease,
                }}
              />

              {/* Natural bottom fade */}
              <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-[#10141c]/65 to-transparent" />

            </div>
          </div>

          {/* Small gold accent */}
          <motion.div
            className="absolute -bottom-3 right-[12%] h-12 w-px bg-gradient-to-b from-gold to-transparent"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.8, delay: delay + 0.8 }}
            style={{ transformOrigin: 'top' }}
          />

          {/* Floating badges */}
          {badges.map((badge, index) => (
            <motion.div
              key={badge}
              className={`absolute ${
                index === 0
                  ? '-right-[18%] top-[27%]'
                  : '-left-[12%] bottom-[19%]'
              }`}
              initial={reduce ? false : {
                opacity: 0,
                x: index === 0 ? 18 : -18,
              }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.9,
                delay: delay + 0.8 + index * 0.2,
                ease,
              }}
            >
              <motion.span
                className="block whitespace-nowrap border border-gold/35 bg-[#111722]/90 px-3 py-2 text-[8px] uppercase tracking-[0.18em] text-gold backdrop-blur-sm sm:px-4 sm:text-[9px]"
                animate={reduce ? {} : { y: [0, -5, 0] }}
                transition={{
                  duration: 5 + index,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {badge}
              </motion.span>
            </motion.div>
          ))}

        </motion.div>
      </div>
    </div>
  )
}

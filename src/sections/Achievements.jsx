
import { Link } from 'react-router-dom'
import { achievements } from '../data/achievements'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'

export default function Achievements() {
  return (
    <section
      id="achievements"
      data-s
      className="relative flex min-h-screen flex-col items-start justify-center px-[clamp(22px,6vw,96px)] py-32 md:items-end"
    >
      <div className="w-full max-w-[760px]">
        <Reveal>
          <Eyebrow>IV — Achievements &amp; Awards</Eyebrow>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mb-6 font-serif text-[clamp(2.4rem,7vw,6.4rem)] font-light leading-[.95]">
            Moments on <em className="text-gold">stage.</em>
          </h2>
        </Reveal>

        <Reveal delay={180}>
          <p className="mb-10 max-w-[480px] text-sm leading-7 text-mute">
            Milestones, competitions and recognitions reflecting a journey
            of learning, participation and professional growth.
          </p>
        </Reveal>

        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 70}>
            <div className="flex items-baseline justify-between gap-4 border-b border-line py-4">
              <b className="font-serif text-[clamp(1.3rem,3.2vw,2.6rem)] font-light leading-[1.1]">
                {a.title}
              </b>

              <span className="flex-none text-right text-[.6rem] uppercase tracking-[.22em] text-gold">
                {a.tag}
              </span>
            </div>
          </Reveal>
        ))}

        <Reveal delay={500}>
          <Link
            to="/achievements"
            className="group mt-10 inline-flex items-center gap-4 border-b border-gold/50 pb-2 text-[.68rem] uppercase tracking-[.22em] text-gold transition-colors hover:border-gold"
          >
            Explore all achievements
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}


import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'

const ventures = [
  {
    name: 'EasyHoja',
    url: 'https://www.easyhoja.com',
  },
  {
    name: 'Skill Seeva',
    url: 'https://www.skillseeva.com',
  },
  {
    name: 'Falaflow',
    url: 'https://www.falahflow.com',
  },
  {
    name: 'Pakistan Legend Community',
    subtitle: 'PLC Pvt.',
    url: 'https://www.plcpvt.com',
  },
  {
    name: 'Vishdrop',
    url: 'https://www.wishesdrop.com',
  },
  {
    name: 'Borders.pk',
    url: null,
  },
]

export default function Ventures() {
  return (
    <section
      id="ventures"
      data-s
      className="relative flex min-h-screen flex-col items-start justify-center px-[clamp(22px,6vw,96px)] py-32"
    >
      <Reveal>
        <Eyebrow>III — Startups &amp; Ventures</Eyebrow>
      </Reveal>

      <Reveal delay={100}>
        <h2 className="font-serif text-[clamp(2.4rem,7vw,6.4rem)] font-light leading-[.95]">
          Ideas, becoming <em className="text-gold">real.</em>
        </h2>
      </Reveal>

      <Reveal delay={200}>
        <p className="mt-6 max-w-[460px] text-mute">
          A collection of ventures and digital platforms associated with
          M Asif Sahil.
        </p>
      </Reveal>

      <div className="mt-12 w-full">
        {ventures.map((v, i) => {
          const content = (
            <>
              <span className="flex flex-col">
                <span>
                  <small className="mr-3 align-top font-sans text-[.62rem] tracking-[.3em] text-gold [-webkit-text-stroke:0]">
                    {String(i + 1).padStart(2, '0')}
                  </small>
                  {v.name}
                </span>

                {v.subtitle && (
                  <small className="ml-12 mt-1 font-sans text-xs tracking-[.2em] text-mute [-webkit-text-stroke:0]">
                    {v.subtitle}
                  </small>
                )}
              </span>

              {v.url && (
                <span className="text-2xl text-gold opacity-0 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100">
                  ↗
                </span>
              )}
            </>
          )

          return (
            <Reveal key={v.name} delay={i * 80}>
              {v.url ? (
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${v.name} website`}
                  className="group flex w-full items-center justify-between border-b border-current/15 py-5 font-serif text-[clamp(2.2rem,7vw,6rem)] font-light leading-[1.05] text-transparent transition-all duration-500 [-webkit-text-stroke:1px_rgb(var(--ink))] hover:translate-x-3 hover:text-gold hover:[-webkit-text-stroke-color:rgb(var(--gold))]"
                >
                  {content}
                </a>
              ) : (
                <div
                  className="flex w-full items-center justify-between border-b border-current/15 py-5 font-serif text-[clamp(2.2rem,7vw,6rem)] font-light leading-[1.05] text-transparent [-webkit-text-stroke:1px_rgb(var(--ink))]"
                >
                  {content}
                </div>
              )}
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

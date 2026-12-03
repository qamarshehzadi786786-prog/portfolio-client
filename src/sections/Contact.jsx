
import { useState } from 'react'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'
import Header from '../components/Navbar'
import Footer from '../components/Footer'

const email = '737asifsahil@gmail.com'

const platforms = [
  { name: 'LinkedIn', icon: 'in', key: 'LinkedIn' },
  { name: 'WhatsApp', icon: '◉', key: 'WhatsApp' },
  { name: 'Instagram', icon: '◎', key: 'Instagram' },
  { name: 'Facebook', icon: 'f', key: 'Facebook' },
  { name: 'GitHub', icon: '⌘', key: 'GitHub' },
  { name: 'X / Twitter', icon: '𝕏', key: 'Twitter' },
]

const socialUrls = {
  LinkedIn: '',
  WhatsApp: 'https://wa.me/923487929737',
  Instagram: 'https://www.instagram.com/masifsahil_/',
  Facebook: 'https://www.facebook.com/share/1DfEfc3EFp/',
  GitHub: 'https://github.com/Asifsahil',
  Twitter: 'https://x.com/masifsahil4',
}

const field =
  'w-full border-0 border-b border-line bg-transparent pb-4 pt-7 text-ink outline-none transition-colors duration-300 focus:border-gold placeholder:text-mute/50'

const label =
  'absolute left-0 top-1 text-[.58rem] uppercase tracking-[.23em] text-mute'

export default function Contact() {
  const [status, setStatus] = useState('')

  const socialLinks = platforms.map((item) => ({
    ...item,
    url: socialUrls[item.key] || '',
  }))

  const submit = (e) => {
    e.preventDefault()
    const form = e.currentTarget

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    if (form.elements.website.value) return

    const name = form.elements.name.value.trim()
    const senderEmail = form.elements.email.value.trim()
    const subjectText = form.elements.subject.value.trim()
    const message = form.elements.message.value.trim()

    const subject = encodeURIComponent(
      subjectText || `Portfolio Inquiry from ${name}`
    )

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\nSubject: ${subjectText}\n\nMessage:\n${message}`
    )

    setStatus('Your email application is opening...')

    window.location.href =
      `mailto:${email}?subject=${subject}&body=${body}`

    form.reset()
  }

  return (
    <>
      {/* HEADER */}
      <Header />

      <main className="relative z-[2]">
        <section
          id="contact"
          data-s
          className="relative isolate overflow-hidden px-[clamp(22px,7vw,110px)] py-28 md:py-36"
        >
          {/* Background Decoration */}
          <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-gold/[0.04] blur-[120px]" />

          {/* Section Heading */}
          <Reveal>
            <Eyebrow>VI — GET IN TOUCH</Eyebrow>
          </Reveal>

          <div className="mt-10 grid gap-16 lg:grid-cols-[1fr_0.85fr] lg:gap-24">

            {/* LEFT SIDE */}
            <div>
              <Reveal delay={100}>
                <h2 className="max-w-[700px] font-serif text-[clamp(3.5rem,9vw,8rem)] font-light leading-[.94] tracking-[-.035em]">
                  Let's <em className="text-gold">begin.</em>
                </h2>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-8 max-w-[430px] text-sm leading-8 text-mute md:text-base">
                  Have a project, business idea, collaboration
                  or an opportunity in mind? Let's connect and
                  create something meaningful together.
                </p>
              </Reveal>

              {/* EMAIL */}
              <Reveal delay={200}>
                <div className="mt-14 border-t border-line pt-7">
                  <p className="mb-5 text-[.6rem] uppercase tracking-[.25em] text-mute">
                    Direct Contact
                  </p>

                  <a
                    href={`mailto:${email}`}
                    className="group inline-flex items-center gap-3 break-all font-serif text-xl text-ink transition-colors hover:text-gold md:text-2xl"
                  >
                    {email}
                    <span className="shrink-0 text-gold transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>
                </div>
              </Reveal>

              {/* SOCIAL PLATFORMS */}
              <Reveal delay={250}>
                <div className="mt-12 border-t border-line pt-7">
                  <p className="mb-7 text-[.6rem] uppercase tracking-[.25em] text-mute">
                    Find Me Across Platforms
                  </p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url || undefined}
                        target={social.url ? '_blank' : undefined}
                        rel={social.url ? 'noopener noreferrer' : undefined}
                        aria-label={social.name}
                        aria-disabled={!social.url}
                        onClick={(e) => {
                          if (!social.url) e.preventDefault()
                        }}
                        className={`group flex items-center gap-3 border border-line p-4 transition-all duration-300 ${
                          social.url
                            ? 'hover:border-gold hover:bg-gold/[0.04]'
                            : 'cursor-default opacity-50'
                        }`}
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 font-serif text-sm text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-bg">
                          {social.icon}
                        </span>

                        <span className="min-w-0">
                          <span className="block text-[.63rem] uppercase tracking-wider text-ink">
                            {social.name}
                          </span>

                          <span className="mt-1 block text-[.55rem] text-mute">
                            {social.url ? 'Visit profile ↗' : 'Link coming soon'}
                          </span>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* AVAILABILITY */}
              <Reveal delay={300}>
                <div className="mt-12 flex items-center gap-3 text-[.62rem] uppercase tracking-[.18em] text-mute">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  Open to meaningful conversations
                </div>
              </Reveal>
            </div>

            {/* RIGHT SIDE - FORM */}
            <Reveal delay={150}>
              <div className="border border-line bg-white/[0.015] p-6 md:p-10">
                <p className="text-[.6rem] uppercase tracking-[.25em] text-gold">
                  SEND AN INQUIRY
                </p>

                <h3 className="mt-5 font-serif text-3xl font-light text-ink md:text-4xl">
                  Start a conversation.
                </h3>

                <p className="mt-3 text-xs leading-6 text-mute">
                  Share your thoughts, project details or
                  simply say hello.
                </p>

                <form
                  onSubmit={submit}
                  className="mt-10 grid gap-8"
                >
                  <div className="relative">
                    <label className={label} htmlFor="contact-name">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Enter your name"
                      className={field}
                    />
                  </div>

                  <div className="relative">
                    <label className={label} htmlFor="contact-email">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Enter your email"
                      className={field}
                    />
                  </div>

                  <div className="relative">
                    <label className={label} htmlFor="contact-subject">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="What is this regarding?"
                      className={field}
                    />
                  </div>

                  <div className="relative">
                    <label className={label} htmlFor="contact-message">
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your project or idea..."
                      className={`${field} resize-y`}
                    />
                  </div>

                  {/* SPAM TRAP */}
                  <input
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="absolute -left-[9999px] h-0 w-0 opacity-0"
                  />

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-between border border-gold px-6 py-5 text-[.65rem] uppercase tracking-[.22em] text-gold transition-all duration-300 hover:bg-gold hover:text-bg"
                  >
                    <span>Continue to Email</span>
                    <span className="text-lg transition-transform group-hover:translate-x-2">
                      ↗
                    </span>
                  </button>

                  <p
                    aria-live="polite"
                    className="text-center text-[.62rem] leading-5 text-mute"
                  >
                    {status ||
                      'Your email application will open with your message prepared.'}
                  </p>
                </form>
              </div>
            </Reveal>
          </div>

          {/* BOTTOM */}
          <Reveal delay={250}>
            <div className="mt-24 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-8">
              <p className="text-[.6rem] uppercase tracking-[.2em] text-mute">
                Every great idea starts with a conversation.
              </p>

              <button
                type="button"
                onClick={() =>
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
                className="group inline-flex items-center gap-3 text-[.65rem] uppercase tracking-[.2em] text-gold"
              >
                Back to Top
                <span className="transition-transform group-hover:-translate-y-1">
                  ↑
                </span>
              </button>
            </div>
          </Reveal>
        </section>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  )
}

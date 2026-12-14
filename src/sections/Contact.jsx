
import { useState } from 'react'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'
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
  LinkedIn: 'https://www.linkedin.com/in/muhammad-asif-00a039434/',
  WhatsApp: 'https://wa.me/923487929737',
  Instagram: 'https://www.instagram.com/masifsahil_/',
  Facebook: 'https://www.facebook.com/share/1DfEfc3EFp/',
  GitHub: 'https://github.com/Asifsahil',
  Twitter: 'https://x.com/masifsahil4',
}

const subjects = [
  'Project Inquiry',
  'Business Collaboration',
  'Web Development',
  'Partnership Opportunity',
  'Professional Opportunity',
  'General Inquiry',
  'Other',
]

const field =
  'contact-field box-border block w-full min-w-0 max-w-full border-0 border-b border-line bg-transparent px-0 pb-4 pt-8 text-sm text-ink outline-none transition-colors duration-300 focus:border-gold placeholder:text-mute/50'

const label =
  'absolute left-0 top-0 text-[.58rem] uppercase tracking-[.23em] text-mute'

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
    const subjectText = form.elements.subject.value
    const message = form.elements.message.value.trim()

    const subject = encodeURIComponent(
      `${subjectText} — ${name}`
    )

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\nSubject: ${subjectText}\n\nMessage:\n${message}`
    )

    setStatus('Opening your email application...')

    window.location.href =
      `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <style>{`
        .contact-field:-webkit-autofill,
        .contact-field:-webkit-autofill:hover,
        .contact-field:-webkit-autofill:focus,
        .contact-field:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 1000px #080b11 inset !important;
          box-shadow: 0 0 0 1000px #080b11 inset !important;
          -webkit-text-fill-color: #f5f0e8 !important;
          caret-color: #f5f0e8;
          transition: background-color 9999s ease-out;
        }

        .contact-field {
          color-scheme: dark;
        }

        .contact-field:focus {
          outline: none;
        }

        .contact-field option {
          background: #080b11;
          color: #f5f0e8;
        }

        .contact-field::placeholder {
          opacity: .55;
        }

        .contact-message {
          min-height: 130px;
          line-height: 1.8;
        }

        .contact-section,
        .contact-section * {
          box-sizing: border-box;
        }

        .contact-social-card {
          min-width: 0;
          overflow: hidden;
        }
      `}</style>

      <main className="relative z-[2] min-w-0 w-full overflow-x-clip">
      <section
  id="contact"
  data-s
  className="contact-section relative isolate mx-auto w-full min-w-0 overflow-hidden px-5 pt-32 pb-16 sm:px-8 sm:pt-36 sm:pb-20 md:px-10 md:pt-40 md:pb-24 lg:px-14 lg:pt-44 lg:pb-28 xl:px-20 xl:pt-48 xl:pb-36"
>
          {/* BACKGROUND */}

          <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-gold/[0.04] blur-[120px]" />

          <div className="pointer-events-none absolute -left-40 bottom-20 -z-10 h-80 w-80 rounded-full bg-gold/[0.035] blur-[110px]" />

          {/* TOP HEADING - ALWAYS VISIBLE */}

         <p className="relative z-10 mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-gold opacity-100 sm:text-xs">
  VI — GET IN TOUCH
</p>

          <div className="mx-auto mt-8 grid w-full min-w-0 max-w-[1440px] grid-cols-1 items-start gap-12 sm:mt-10 sm:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] xl:gap-20">

            {/* LEFT SIDE */}

            <div className="w-full min-w-0">
              <Reveal delay={100}>
                <h2 className="max-w-full font-serif text-[clamp(3rem,9vw,8rem)] font-light leading-[.94] tracking-[-.035em]">
                  Let's <em className="text-gold">begin.</em>
                </h2>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-6 max-w-[430px] text-sm leading-7 text-mute sm:mt-8 sm:text-base sm:leading-8">
                  Have a project, business idea, collaboration
                  or an opportunity in mind? Let's connect and
                  create something meaningful together.
                </p>
              </Reveal>

              {/* EMAIL CARD */}

              <Reveal delay={200}>
                <a
                  href={`mailto:${email}`}
                  className="group mt-10 flex w-full min-w-0 items-center justify-between gap-3 border-y border-line py-6 transition-colors duration-300 hover:border-gold sm:mt-14 sm:gap-5 sm:py-7"
                >
                  <div className="flex min-w-0 items-center gap-3 sm:gap-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 text-lg text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-bg sm:h-12 sm:w-12 sm:text-xl">
                      @
                    </div>

                    <div className="min-w-0">
                      <p className="text-[.55rem] uppercase tracking-[.15em] text-mute sm:text-[.58rem] sm:tracking-[.25em]">
                        Get in touch via email
                      </p>

                      <p className="mt-2 break-all font-serif text-sm text-ink transition-colors group-hover:text-gold sm:text-lg md:text-xl">
                        {email}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-lg text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              </Reveal>

              {/* SOCIAL PLATFORMS */}

              <Reveal delay={250}>
                <div className="mt-10 w-full min-w-0 border-t border-line pt-7 sm:mt-12">
                  <p className="mb-6 text-[.58rem] uppercase tracking-[.2em] text-mute sm:mb-7 sm:text-[.6rem] sm:tracking-[.25em]">
                    Find Me Across Platforms
                  </p>

                  <div className="grid w-full min-w-0 grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="contact-social-card group flex items-center gap-2 border border-line p-2.5 transition-all duration-300 hover:border-gold hover:bg-gold/[0.04] sm:gap-3 sm:p-3 md:p-4"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 font-serif text-xs text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-bg sm:h-9 sm:w-9 sm:text-sm">
                          {social.icon}
                        </span>

                        <span className="min-w-0 flex-1 overflow-hidden">
                          <span className="block truncate text-[.55rem] uppercase tracking-wide text-ink sm:text-[.63rem] sm:tracking-wider">
                            {social.name}
                          </span>

                          <span className="mt-1 block truncate text-[.48rem] text-mute sm:text-[.55rem]">
                            Visit profile ↗
                          </span>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* AVAILABILITY */}

              <Reveal delay={300}>
                <div className="mt-10 flex min-w-0 items-center gap-3 text-[.55rem] uppercase tracking-[.12em] text-mute sm:mt-12 sm:text-[.62rem] sm:tracking-[.18em]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-gold" />
                  <span>Open to meaningful conversations</span>
                </div>
              </Reveal>
            </div>

            {/* RIGHT SIDE - FORM */}

            <Reveal delay={150}>
              <div className="relative w-full min-w-0 border border-line bg-white/[0.015] p-5 sm:p-7 md:p-9 xl:p-10">

                <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 bg-gold/[0.035] blur-3xl" />

                <div className="relative w-full min-w-0">
                  <p className="text-[.58rem] uppercase tracking-[.2em] text-gold sm:text-[.6rem] sm:tracking-[.25em]">
                    SEND AN INQUIRY
                  </p>

                  <h3 className="mt-4 break-words font-serif text-2xl font-light text-ink sm:mt-5 sm:text-3xl md:text-4xl">
                    Start a conversation.
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-mute sm:text-sm">
                    Share your thoughts, project details or
                    simply say hello.
                  </p>

                  <form
                    onSubmit={submit}
                    className="mt-8 grid w-full min-w-0 grid-cols-1 gap-8 sm:mt-10 sm:gap-9"
                  >
                    {/* NAME */}

                    <div className="relative w-full min-w-0">
                      <label
                        className={label}
                        htmlFor="contact-name"
                      >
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

                    {/* EMAIL */}

                    <div className="relative w-full min-w-0">
                      <label
                        className={label}
                        htmlFor="contact-email"
                      >
                        Email Address
                      </label>

                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="yourname@example.com"
                        className={field}
                      />
                    </div>

                    {/* SUBJECT */}

                    <div className="relative w-full min-w-0">
                      <label
                        className={label}
                        htmlFor="contact-subject"
                      >
                        Subject
                      </label>

                      <select
                        id="contact-subject"
                        name="subject"
                        required
                        defaultValue=""
                        className={`${field} cursor-pointer`}
                      >
                        <option value="" disabled>
                          Select an inquiry type
                        </option>

                        {subjects.map((subject) => (
                          <option key={subject} value={subject}>
                            {subject}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* MESSAGE */}

                    <div className="relative w-full min-w-0">
                      <label
                        className={label}
                        htmlFor="contact-message"
                      >
                        Your Message
                      </label>

                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        placeholder="Write your message here..."
                        className={`${field} contact-message resize-y`}
                      />
                    </div>

                    {/* SPAM TRAP */}

                    <input
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
                    />

                    {/* SUBMIT */}

                    <button
                      type="submit"
                      className="group flex w-full min-w-0 items-center justify-between gap-3 border border-gold px-4 py-4 text-[.58rem] uppercase tracking-[.12em] text-gold transition-all duration-300 hover:bg-gold hover:text-bg sm:px-6 sm:py-5 sm:text-[.65rem] sm:tracking-[.22em]"
                    >
                      <span>Continue to Email</span>

                      <span className="shrink-0 text-lg transition-transform duration-300 group-hover:translate-x-2">
                        ↗
                      </span>
                    </button>

                    <p
                      aria-live="polite"
                      className="text-center text-[.6rem] leading-5 text-mute sm:text-[.62rem]"
                    >
                      {status ||
                        'Your email application will open with your message prepared.'}
                    </p>
                  </form>
                </div>
              </div>
            </Reveal>
          </div>

          {/* BOTTOM */}

          <Reveal delay={250}>
            <div className="mx-auto mt-16 flex w-full max-w-[1440px] min-w-0 flex-col items-start justify-between gap-5 border-t border-line pt-7 sm:mt-20 sm:flex-row sm:items-center sm:pt-8 lg:mt-24">
              <p className="max-w-full text-[.55rem] uppercase tracking-[.12em] text-mute sm:text-[.6rem] sm:tracking-[.2em]">
                Every great idea starts with a conversation.
              </p>

              <button
                type="button"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: 'smooth',
                  })
                }
                className="group inline-flex shrink-0 items-center gap-3 text-[.6rem] uppercase tracking-[.18em] text-gold sm:text-[.65rem] sm:tracking-[.2em]"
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

      <Footer />
    </>
  )
}

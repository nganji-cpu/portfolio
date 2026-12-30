import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionLabel from '../components/ui/SectionLabel'
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons'
import Seo from '../components/seo/Seo'
import { site } from '../data/portfolio'

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  )
}

const inputClass =
  'mt-2 w-full rounded-sm border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none dark:border-line-dark dark:bg-surface-dark dark:text-ink-dark dark:placeholder:text-muted-dark/70 dark:focus:border-accent-dark'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'Website visitor'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <Seo
        title="Contact"
        description="Get in touch with Nganji Mpabuka Armand Paul by email, LinkedIn, or GitHub."
        path="/contact"
      />

      <section className="border-b border-line dark:border-line-dark">
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionLabel>Contact</SectionLabel>
            <h1 className="mt-6 max-w-3xl font-heading text-4xl leading-[1.1] tracking-tight text-ink dark:text-ink-dark sm:text-5xl">
              Let’s get in touch
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted dark:text-muted-dark">
              If you’d like to talk about a project, an opportunity, or just say
              hello, I’d be glad to hear from you.
            </p>
          </Reveal>
        </Container>
      </section>

      <section>
        <Container className="grid gap-14 py-16 md:py-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <Reveal>
            <div>
              <SectionLabel>Details</SectionLabel>
              <div className="mt-8 space-y-8">
                <div>
                  <p className="text-sm font-medium text-ink dark:text-ink-dark">Email</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-2 inline-flex items-center gap-2 text-base text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-accent-hover dark:text-accent-dark dark:decoration-accent-dark/35 dark:hover:text-accent-dark-hover break-all"
                  >
                    <Mail size={16} aria-hidden="true" />
                    {site.email}
                  </a>
                </div>

                <div>
                  <p className="text-sm font-medium text-ink dark:text-ink-dark">LinkedIn</p>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-base text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-accent-hover dark:text-accent-dark dark:decoration-accent-dark/35 dark:hover:text-accent-dark-hover"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>linkedin.com/in/nganji-armand-0790713ab</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>

                <div>
                  <p className="text-sm font-medium text-ink dark:text-ink-dark">GitHub</p>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-base text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-accent-hover dark:text-accent-dark dark:decoration-accent-dark/35 dark:hover:text-accent-dark-hover"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>github.com/nganji-cpu</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>

                <div>
                  <p className="text-sm font-medium text-ink dark:text-ink-dark">Location</p>
                  <p className="mt-2 text-base text-muted dark:text-muted-dark">{site.location}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div>
              <SectionLabel>Send a message</SectionLabel>
              <form onSubmit={onSubmit} className="mt-8 space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-ink dark:text-ink-dark">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={onChange}
                    className={inputClass}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-ink dark:text-ink-dark">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-ink dark:text-ink-dark">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={onChange}
                    className={`${inputClass} resize-y`}
                    placeholder="Write your message here..."
                  />
                </div>

                <div className="flex flex-col items-start gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover dark:bg-accent-dark dark:text-[#0F1C2E] dark:hover:bg-accent-dark-hover"
                  >
                    Send message
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                  <p className="text-sm leading-7 text-muted dark:text-muted-dark">
                    This will open your email app with the message ready to send.
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}

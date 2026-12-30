import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionLabel from '../components/ui/SectionLabel'
import Seo from '../components/seo/Seo'
import { services } from '../data/portfolio'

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

export default function Services() {
  return (
    <>
      <Seo
        title="What I can help with"
        description="The kinds of work Nganji can help with: websites, web applications, REST APIs and databases, and frontend development."
        path="/services"
      />

      <section className="border-b border-line dark:border-line-dark">
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionLabel>Services</SectionLabel>
            <h1 className="mt-6 max-w-3xl font-heading text-4xl leading-[1.1] tracking-tight text-ink dark:text-ink-dark sm:text-5xl">
              {services.heading}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted dark:text-muted-dark">
              {services.intro}
            </p>
          </Reveal>
        </Container>
      </section>

      <section>
        <Container className="py-16 md:py-24">
          <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
            {services.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="border-t border-line pt-6 dark:border-line-dark">
                  <p className="text-sm font-medium text-accent dark:text-accent-dark">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h2 className="mt-4 font-heading text-2xl text-ink dark:text-ink-dark sm:text-3xl">
                    {item.title}
                  </h2>
                  <p className="mt-4 max-w-md text-base leading-8 text-muted dark:text-muted-dark">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 border-t border-line pt-10 dark:border-line-dark">
            <p className="max-w-xl text-base leading-8 text-muted dark:text-muted-dark">
              If you have a project in mind, we can talk about what you need and
              whether I’m a good fit.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-accent-hover dark:text-accent-dark dark:decoration-accent-dark/35 dark:hover:text-accent-dark-hover"
            >
              Get in touch
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  )
}

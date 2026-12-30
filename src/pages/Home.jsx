import { ArrowRight, Download } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Container from '../components/ui/Container'
import SectionLabel from '../components/ui/SectionLabel'
import ButtonLink from '../components/ui/ButtonLink'
import ProjectListItem from '../components/projects/ProjectListItem'
import Seo from '../components/seo/Seo'
import { site, home, projects, services } from '../data/portfolio'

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

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 3)

  return (
    <>
      <Seo
        title="Home"
        description={site.seo.description}
        path="/"
      />

      {/* Hero */}
      <section className="border-b border-line dark:border-line-dark">
        <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel as="p">{home.eyebrow}</SectionLabel>
            <h1 className="mt-6 max-w-3xl font-heading text-4xl leading-[1.08] tracking-tight text-ink dark:text-ink-dark sm:text-5xl lg:text-6xl">
              {home.heading}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted dark:text-muted-dark">
              {home.intro}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink to={home.primaryCta.href} variant="primary">
                {home.primaryCta.label}
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={home.secondaryCta.href} variant="secondary" download>
                <Download size={16} aria-hidden="true" />
                {home.secondaryCta.label}
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:justify-self-end">
            <div className="max-w-md lg:ml-auto">
              <div className="overflow-hidden rounded-sm border border-line bg-surface dark:border-line-dark dark:bg-surface-dark">
                <img
                  src={site.photo}
                  alt={site.photoAlt}
                  width="960"
                  height="1200"
                  className="aspect-[4/5] w-full object-cover object-center grayscale-[12%]"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <p className="mt-4 text-sm text-muted dark:text-muted-dark">
                Based in {site.location}
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* A small value strip */}
      <section className="border-b border-line dark:border-line-dark">
        <Container className="py-12 md:py-16">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
              <SectionLabel>What I do</SectionLabel>
              <p className="max-w-3xl text-xl leading-9 text-ink dark:text-ink-dark sm:text-2xl sm:leading-10">
                I work across the web stack, from the interface people see to the
                backend and data that support it.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Featured projects */}
      <section>
        <Container className="py-16 md:py-24">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionLabel>Selected work</SectionLabel>
                <h2 className="mt-5 font-heading text-3xl text-ink dark:text-ink-dark sm:text-4xl">
                  Projects I’ve worked on
                </h2>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-accent-hover dark:text-accent-dark dark:decoration-accent-dark/35 dark:hover:text-accent-dark-hover"
              >
                See all projects
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 border-b border-line dark:border-line-dark">
            {featured.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.05}>
                <ProjectListItem project={project} index={index} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Services teaser */}
      <section className="border-t border-line dark:border-line-dark">
        <Container className="grid gap-10 py-16 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12 md:py-24">
          <Reveal>
            <SectionLabel>How I can help</SectionLabel>
          </Reveal>
          <div>
            <Reveal>
              <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {services.items.map((item) => (
                  <li key={item.title} className="border-t border-line pt-5 dark:border-line-dark">
                    <h3 className="text-base font-medium text-ink dark:text-ink-dark">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted dark:text-muted-dark">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-accent-hover dark:text-accent-dark dark:decoration-accent-dark/35 dark:hover:text-accent-dark-hover"
                >
                  More about what I can help with
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-line dark:border-line-dark">
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionLabel>Get in touch</SectionLabel>
            <h2 className="mt-5 max-w-2xl font-heading text-3xl text-ink dark:text-ink-dark sm:text-4xl">
              If you’d like to work together, I’d be glad to hear from you.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted dark:text-muted-dark">
              You can send me an email or reach me on LinkedIn.
            </p>
            <div className="mt-8">
              <ButtonLink to="/contact" variant="primary">
                Contact me
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}

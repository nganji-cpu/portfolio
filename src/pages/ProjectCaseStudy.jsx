import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import Container from '../components/ui/Container'
import SectionLabel from '../components/ui/SectionLabel'
import Seo from '../components/seo/Seo'
import { projects } from '../data/portfolio'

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

function DetailBlock({ label, children }) {
  return (
    <div className="grid gap-4 border-t border-line py-8 dark:border-line-dark md:grid-cols-[220px_minmax(0,1fr)] md:gap-12 md:py-10">
      <h2 className="text-sm font-medium tracking-[0.04em] text-ink dark:text-ink-dark">
        {label}
      </h2>
      <div className="max-w-2xl text-base leading-8 text-muted dark:text-muted-dark">
        {children}
      </div>
    </div>
  )
}

export default function ProjectCaseStudy() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <>
        <Seo title="Project not found" description="The project you were looking for could not be found." />
        <Container className="py-16 md:py-24">
          <SectionLabel>Project</SectionLabel>
          <h1 className="mt-6 font-heading text-4xl text-ink dark:text-ink-dark sm:text-5xl">
            This project wasn’t found
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted dark:text-muted-dark">
            The page may have moved, or the link might be incorrect.
          </p>
          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-accent-hover dark:text-accent-dark dark:decoration-accent-dark/35 dark:hover:text-accent-dark-hover"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to projects
          </Link>
        </Container>
      </>
    )
  }

  const hasLinks = Array.isArray(project.links) && project.links.length > 0
  const hasScreenshots = Array.isArray(project.screenshots) && project.screenshots.length > 0
  const hasLearned = typeof project.learned === 'string' && project.learned.trim().length > 0
  const hasProblem = typeof project.problem === 'string' && project.problem.trim().length > 0
  const hasRole = typeof project.role === 'string' && project.role.trim().length > 0

  return (
    <>
      <Seo
        title={project.name}
        description={project.summary}
        path={`/projects/${project.slug}`}
      />

      <section className="border-b border-line dark:border-line-dark">
        <Container className="py-16 md:py-24">
          <Reveal>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-accent-hover dark:text-accent-dark dark:decoration-accent-dark/35 dark:hover:text-accent-dark-hover"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to projects
            </Link>
          </Reveal>

          <Reveal className="mt-10">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <SectionLabel>Case study</SectionLabel>
              {project.status ? (
                <span className="text-xs font-medium tracking-[0.08em] uppercase text-muted dark:text-muted-dark">
                  {project.status}
                </span>
              ) : null}
            </div>
            <h1 className="mt-6 max-w-4xl font-heading text-4xl leading-[1.1] tracking-tight text-ink dark:text-ink-dark sm:text-5xl lg:text-6xl">
              {project.name}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted dark:text-muted-dark">
              {project.summary}
            </p>
          </Reveal>
        </Container>
      </section>

      <section>
        <Container className="py-6 md:py-8">
          {hasProblem && (
            <Reveal>
              <DetailBlock label="The project">
                <p>{project.problem}</p>
              </DetailBlock>
            </Reveal>
          )}

          {hasRole && (
            <Reveal>
              <DetailBlock label="My role">
                <p>{project.role}</p>
              </DetailBlock>
            </Reveal>
          )}

          <Reveal>
            <DetailBlock label="Stack">
              <ul className="flex flex-wrap gap-x-3 gap-y-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-sm border border-line px-3 py-1.5 text-sm text-ink dark:border-line-dark dark:text-ink-dark"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </DetailBlock>
          </Reveal>

          {hasLearned && (
            <Reveal>
              <DetailBlock label="What I learned">
                <p>{project.learned}</p>
              </DetailBlock>
            </Reveal>
          )}

          {hasLinks && (
            <Reveal>
              <DetailBlock label="Links">
                <ul className="space-y-3">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-accent-hover dark:text-accent-dark dark:decoration-accent-dark/35 dark:hover:text-accent-dark-hover"
                      >
                        {link.label}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </DetailBlock>
            </Reveal>
          )}

          {hasScreenshots && (
            <Reveal>
              <DetailBlock label="Screenshots">
                <div className="grid gap-6">
                  {project.screenshots.map((shot) => (
                    <figure key={shot.src} className="overflow-hidden rounded-sm border border-line dark:border-line-dark">
                      <img
                        src={shot.src}
                        alt={shot.alt || `${project.name} screenshot`}
                        loading="lazy"
                        decoding="async"
                        className="w-full"
                      />
                      {shot.caption ? (
                        <figcaption className="px-4 py-3 text-sm text-muted dark:text-muted-dark">
                          {shot.caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              </DetailBlock>
            </Reveal>
          )}

          <div className="border-t border-line dark:border-line-dark" />
        </Container>
      </section>
    </>
  )
}

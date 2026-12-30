import { motion, useReducedMotion } from 'framer-motion'
import Container from '../components/ui/Container'
import SectionLabel from '../components/ui/SectionLabel'
import Seo from '../components/seo/Seo'
import { experience, education, skills } from '../data/portfolio'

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

function TimelineItem({ title, subtitle, period, description }) {
  return (
    <article className="grid gap-3 border-t border-line py-8 dark:border-line-dark md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
      <p className="text-sm text-muted dark:text-muted-dark">{period}</p>
      <div>
        <h3 className="text-lg font-medium text-ink dark:text-ink-dark">{title}</h3>
        <p className="mt-1 text-base text-muted dark:text-muted-dark">{subtitle}</p>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted dark:text-muted-dark">
            {description}
          </p>
        ) : null}
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <>
      <Seo
        title="Experience & Education"
        description="The experience, education, and skills of Nganji Mpabuka Armand Paul."
        path="/experience"
      />

      <section className="border-b border-line dark:border-line-dark">
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionLabel>Experience &amp; Education</SectionLabel>
            <h1 className="mt-6 max-w-3xl font-heading text-4xl leading-[1.1] tracking-tight text-ink dark:text-ink-dark sm:text-5xl">
              Where I’ve learned and worked
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted dark:text-muted-dark">
              A simple look at my training, hands-on experience, and education so far.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-line dark:border-line-dark">
        <Container className="py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
            <Reveal>
              <SectionLabel>Experience</SectionLabel>
            </Reveal>
            <div>
              {experience.map((item) => (
                <Reveal key={`${item.role}-${item.organisation}`}>
                  <TimelineItem
                    title={item.role}
                    subtitle={item.organisation}
                    period={item.period}
                    description={item.description}
                  />
                </Reveal>
              ))}
              <div className="border-t border-line dark:border-line-dark" />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line dark:border-line-dark">
        <Container className="py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
            <Reveal>
              <SectionLabel>Education</SectionLabel>
            </Reveal>
            <div>
              {education.map((item) => (
                <Reveal key={item.qualification}>
                  <TimelineItem
                    title={item.qualification}
                    subtitle={item.institution}
                    period={item.period}
                    description={item.description}
                  />
                </Reveal>
              ))}
              <div className="border-t border-line dark:border-line-dark" />
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
            <Reveal>
              <SectionLabel>{skills.heading}</SectionLabel>
            </Reveal>
            <div className="space-y-10">
              <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
                {skills.groups.map((group) => (
                  <Reveal key={group.label}>
                    <div className="border-t border-line pt-5 dark:border-line-dark">
                      <h3 className="text-base font-medium text-ink dark:text-ink-dark">
                        {group.label}
                      </h3>
                      <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="text-sm leading-7 text-muted dark:text-muted-dark"
                          >
                            <span className="mr-2 text-accent dark:text-accent-dark" aria-hidden="true">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal>
                <div className="border-t border-line pt-8 dark:border-line-dark">
                  <h3 className="text-base font-medium text-ink dark:text-ink-dark">
                    {skills.strengths.label}
                  </h3>
                  <p className="mt-4 max-w-3xl text-base leading-8 text-muted dark:text-muted-dark">
                    {skills.strengths.items.join(' · ')}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import Container from '../components/ui/Container'
import SectionLabel from '../components/ui/SectionLabel'
import Seo from '../components/seo/Seo'
import { about, languages, englishTest, community, site } from '../data/portfolio'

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

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="Learn more about Nganji Mpabuka Armand Paul, a software developer in Kigali, Rwanda."
        path="/about"
      />

      <section className="border-b border-line dark:border-line-dark">
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionLabel>About</SectionLabel>
            <h1 className="mt-6 max-w-3xl font-heading text-4xl leading-[1.1] tracking-tight text-ink dark:text-ink-dark sm:text-5xl">
              A bit about me
            </h1>
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
            <Reveal>
              <div className="max-w-2xl space-y-6 text-base leading-8 text-muted dark:text-muted-dark">
                <p className="text-lg leading-8 text-ink dark:text-ink-dark">
                  {about.intro}
                </p>
                {about.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="max-w-md lg:ml-auto">
                <div className="overflow-hidden rounded-sm border border-line bg-surface dark:border-line-dark dark:bg-surface-dark">
                  <img
                    src={site.photo}
                    alt={site.photoAlt}
                    width="960"
                    height="1200"
                    className="aspect-[4/5] w-full object-cover object-center grayscale-[12%]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* How I work */}
      <section className="border-b border-line dark:border-line-dark">
        <Container className="py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
            <Reveal>
              <SectionLabel>{about.workHeading}</SectionLabel>
            </Reveal>
            <div>
              <Reveal>
                <p className="max-w-2xl text-lg leading-8 text-muted dark:text-muted-dark">
                  {about.workIntro}
                </p>
              </Reveal>
              <ol className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {about.workPrinciples.map((step, index) => (
                  <Reveal key={step.title} delay={index * 0.04}>
                    <li className="border-t border-line pt-5 dark:border-line-dark">
                      <p className="text-sm font-medium text-accent dark:text-accent-dark">
                        {String(index + 1).padStart(2, '0')}
                      </p>
                      <h2 className="mt-3 font-heading text-2xl text-ink dark:text-ink-dark">
                        {step.title}
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-muted dark:text-muted-dark">
                        {step.description}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* Languages */}
      <section className="border-b border-line dark:border-line-dark">
        <Container className="py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
            <Reveal>
              <SectionLabel>Languages</SectionLabel>
            </Reveal>
            <div>
              <Reveal>
                <ul className="grid gap-6 sm:grid-cols-3">
                  {languages.map((lang) => (
                    <li key={lang.name} className="border-t border-line pt-5 dark:border-line-dark">
                      <p className="text-base font-medium text-ink dark:text-ink-dark">
                        {lang.name}
                      </p>
                      <p className="mt-2 text-sm text-muted dark:text-muted-dark">{lang.level}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="mt-12">
                <div className="border-t border-line pt-8 dark:border-line-dark">
                  <p className="text-base font-medium text-ink dark:text-ink-dark">
                    {englishTest.name}
                  </p>
                  <p className="mt-2 text-sm text-muted dark:text-muted-dark">
                    Overall score: <span className="text-ink dark:text-ink-dark">{englishTest.score}</span>
                  </p>
                  <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
                    {englishTest.breakdown.map((item) => (
                      <div key={item.label}>
                        <dt className="text-sm text-muted dark:text-muted-dark">{item.label}</dt>
                        <dd className="mt-1 text-base font-medium text-ink dark:text-ink-dark">
                          {item.score}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Community */}
      <section>
        <Container className="py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
            <Reveal>
              <SectionLabel>Community</SectionLabel>
            </Reveal>
            <Reveal>
              <ul className="space-y-6">
                {community.map((item) => (
                  <li key={item.name} className="border-t border-line pt-5 dark:border-line-dark">
                    <p className="text-base font-medium text-ink dark:text-ink-dark">
                      {item.name}
                    </p>
                    <p className="mt-2 text-sm text-muted dark:text-muted-dark">{item.role}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}

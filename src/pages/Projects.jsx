import { motion, useReducedMotion } from 'framer-motion'
import Container from '../components/ui/Container'
import SectionLabel from '../components/ui/SectionLabel'
import ProjectListItem from '../components/projects/ProjectListItem'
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

export default function Projects() {
  return (
    <>
      <Seo
        title="Projects"
        description="A selection of projects by Nganji Mpabuka Armand Paul, including web development and full-stack work."
        path="/projects"
      />

      <section className="border-b border-line dark:border-line-dark">
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionLabel>Projects</SectionLabel>
            <h1 className="mt-6 max-w-3xl font-heading text-4xl leading-[1.1] tracking-tight text-ink dark:text-ink-dark sm:text-5xl">
              Work I’ve built and learned from
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted dark:text-muted-dark">
              Each project taught me something different. Here are a few I’d like
              to share.
            </p>
          </Reveal>
        </Container>
      </section>

      <section>
        <Container className="py-16 md:py-24">
          <div className="border-b border-line dark:border-line-dark">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.04}>
                <ProjectListItem project={project} index={index} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

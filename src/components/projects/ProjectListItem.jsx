import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function ProjectListItem({ project, index }) {
  return (
    <article className="group border-t border-line py-8 dark:border-line-dark md:py-10">
      <Link
        to={`/projects/${project.slug}`}
        className="grid gap-5 md:grid-cols-[80px_minmax(0,1fr)_minmax(0,1fr)_auto] md:items-start md:gap-8"
      >
        <p className="text-sm text-muted dark:text-muted-dark">
          {String(index + 1).padStart(2, '0')}
        </p>

        <div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
            <h3 className="font-heading text-2xl text-ink transition-colors group-hover:text-accent dark:text-ink-dark dark:group-hover:text-accent-dark sm:text-3xl">
              {project.name}
            </h3>
            {project.status ? (
              <span className="text-xs font-medium tracking-[0.08em] uppercase text-muted dark:text-muted-dark">
                {project.status}
              </span>
            ) : null}
          </div>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted dark:text-muted-dark">
            {project.summary}
          </p>
        </div>

        <div>
          <p className="text-sm leading-7 text-muted dark:text-muted-dark">
            {project.stack.join(' · ')}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm font-medium text-accent dark:text-accent-dark md:justify-self-end">
          <span>Read case study</span>
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      </Link>
    </article>
  )
}

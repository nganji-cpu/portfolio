import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import Container from '../ui/Container'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { site } from '../../data/portfolio'

const nav = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line dark:border-line-dark">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:items-start md:py-16">
        <div>
          <p className="font-heading text-2xl text-ink dark:text-ink-dark">
            {site.shortName}
            <span className="text-accent dark:text-accent-dark">.</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-muted dark:text-muted-dark">
            {site.title} based in {site.location}.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent dark:border-line-dark dark:text-muted-dark dark:hover:border-accent-dark dark:hover:text-accent-dark"
              aria-label="GitHub profile"
            >
              <GitHubIcon />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent dark:border-line-dark dark:text-muted-dark dark:hover:border-accent-dark dark:hover:text-accent-dark"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon />
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent dark:border-line-dark dark:text-muted-dark dark:hover:border-accent-dark dark:hover:text-accent-dark"
              aria-label="Email Nganji"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-ink dark:text-ink-dark">Pages</p>
          <ul className="mt-4 space-y-3">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-muted transition-colors hover:text-accent dark:text-muted-dark dark:hover:text-accent-dark"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-ink dark:text-ink-dark">Contact</p>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-muted transition-colors hover:text-accent dark:text-muted-dark dark:hover:text-accent-dark break-words"
              >
                {site.email}
              </a>
            </li>
            <li className="text-sm text-muted dark:text-muted-dark">{site.location}</li>
          </ul>
        </div>
      </Container>
      <Container className="border-t border-line py-6 dark:border-line-dark">
        <p className="text-sm text-muted dark:text-muted-dark">
          © {year} {site.name}
        </p>
      </Container>
    </footer>
  )
}

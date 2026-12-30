import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Container from '../ui/Container'
import ThemeToggle from '../ui/ThemeToggle'
import { site } from '../../data/portfolio'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]

function navClass({ isActive }) {
  return [
    'text-sm transition-colors duration-200 hover:text-accent dark:hover:text-accent-dark',
    isActive
      ? 'text-accent dark:text-accent-dark'
      : 'text-muted dark:text-muted-dark',
  ].join(' ')
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/92 backdrop-blur-sm dark:border-line-dark/80 dark:bg-paper-dark/92">
      <Container className="flex h-18 items-center justify-between gap-6 py-4">
        <Link
          to="/"
          className="font-heading text-xl tracking-tight text-ink dark:text-ink-dark"
          onClick={close}
          aria-label={`${site.shortName} home`}
        >
          {site.shortName}
          <span className="text-accent dark:text-accent-dark">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent dark:border-line-dark dark:text-muted-dark dark:hover:border-accent-dark dark:hover:text-accent-dark md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-line dark:border-line-dark md:hidden"
          >
            <Container className="flex flex-col py-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      'py-3 text-base transition-colors',
                      isActive
                        ? 'text-accent dark:text-accent-dark'
                        : 'text-muted dark:text-muted-dark',
                    ].join(' ')
                  }
                  end={item.to === '/'}
                  onClick={close}
                >
                  {item.label}
                </NavLink>
              ))}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

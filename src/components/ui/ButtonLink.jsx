import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center gap-2 rounded-sm px-5 py-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-offset-4'

const variants = {
  primary:
    'bg-accent text-white hover:bg-accent-hover dark:bg-accent-dark dark:text-[#0F1C2E] dark:hover:bg-accent-dark-hover',
  secondary:
    'border border-ink/20 text-ink hover:border-accent hover:text-accent dark:border-ink-dark/25 dark:text-ink-dark dark:hover:border-accent-dark dark:hover:text-accent-dark',
  ghost:
    'px-0 py-0 text-accent hover:text-accent-hover dark:text-accent-dark dark:hover:text-accent-dark-hover underline underline-offset-4 decoration-accent/35 hover:decoration-accent dark:decoration-accent-dark/35',
}

export default function ButtonLink({
  to,
  href,
  children,
  variant = 'primary',
  className = '',
  download,
  external = false,
  ...props
}) {
  const classes = `${base} ${variants[variant] || variants.primary} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <a
      href={href}
      className={classes}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      {...props}
    >
      {children}
    </a>
  )
}

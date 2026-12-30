export default function SectionLabel({ children, as: Tag = 'p', className = '' }) {
  return (
    <Tag
      className={`text-[0.8125rem] font-semibold tracking-[0.18em] uppercase text-accent dark:text-accent-dark ${className}`.trim()}
    >
      {children}
    </Tag>
  )
}

import Reveal from './Reveal'

/**
 * SectionHeading — consistent editorial section header.
 * Renders an eyebrow label plus an optional oversized display heading.
 */
export default function SectionHeading({
  eyebrow,
  title,
  sub,
  align = 'left',
  className = '',
}) {
  const alignCls = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col ${alignCls} ${className}`}>
      {eyebrow && (
        <Reveal>
          <span className="eyebrow inline-flex items-center gap-2">
            <span className="h-px w-8 bg-lime" aria-hidden="true" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      {title && (
        <Reveal delay={80}>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] mt-5 tracking-tight">
            {title}
          </h2>
        </Reveal>
      )}
      {sub && (
        <Reveal delay={160}>
          <p className={`text-mist text-base sm:text-lg leading-relaxed mt-5 max-w-xl ${align === 'center' ? 'mx-auto' : ''}`}>
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  )
}

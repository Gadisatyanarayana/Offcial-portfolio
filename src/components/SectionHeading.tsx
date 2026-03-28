interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className
}: SectionHeadingProps) {
  const alignment = {
    left: 'items-start text-left mx-0',
    center: 'items-center text-center mx-auto',
    right: 'items-end text-right ml-auto'
  } as const

  const composedClassName = ['relative flex flex-col gap-3 max-w-3xl', alignment[align]]
  if (className) composedClassName.push(className)

  return (
    <div className={composedClassName.join(' ')}>
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.45em] text-emerald-200/80 font-semibold">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl md:text-5xl font-bold leading-tight text-balance heading-gradient">
        {title}
      </h2>

      {subtitle && (
        <p className="text-sm md:text-base text-gray-300/90 max-w-2xl">
          {subtitle}
        </p>
      )}

      <div className="heading-orb" aria-hidden />
    </div>
  )
}

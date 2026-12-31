import { cn } from '../../utils'

export type ProductSectionTitleProps = {
  eyebrow: string
  titleBefore: string
  titleHighlight: string
  /** Highlight continues on the same line instead of starting a new one. */
  inline?: boolean
  className?: string
}

/** Eyebrow + two-tone 40px title shared by the product detail sections. */
export function ProductSectionTitle({
  eyebrow,
  titleBefore,
  titleHighlight,
  inline = false,
  className,
}: ProductSectionTitleProps) {
  return (
    <div className={cn('flex flex-col gap-4', className)} data-animate="left">
      <p className="text-eyebrow">{eyebrow}</p>
      <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-medium leading-[1.1] text-foreground">
        {titleBefore}
        <span className={cn('text-brand', !inline && 'block')}>
          {titleHighlight}
        </span>
      </h2>
    </div>
  )
}

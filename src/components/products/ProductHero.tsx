import type { ReactNode } from 'react'
import { Container } from '../common'
import { images, type ImageKey } from '../../resources/images'
import { productsStrings } from '../../resources/products_strings'
import { cn, mediaPlaceholderProps } from '../../utils'

export type ProductHeroProps = {
  productNumber: string
  title: string
  subtitle: string
  image?: ImageKey
  /** CTAs under the subtitle. */
  actions?: ReactNode
  className?: string
}

/**
 * Product hero — Figma 2024:190
 * Eyebrow + title + subtitle + CTAs + full-width media.
 */
export function ProductHero({
  productNumber,
  title,
  subtitle,
  image,
  actions,
  className,
}: ProductHeroProps) {
  return (
    <Container
      className={cn(
        'flex flex-col items-center pt-10 text-center md:pt-16',
        className,
      )}
    >
      <p className="text-eyebrow" data-animate-hero>
        {productNumber}
      </p>
      <h1
        className="mt-5 max-w-[1043px] font-display text-[clamp(2rem,5vw,4.5rem)] font-normal leading-none tracking-[-0.0556em] text-balance text-foreground"
        data-animate-hero
      >
        {title}
      </h1>
      <p
        className="mt-5 max-w-[620px] font-display text-lg leading-[1.2] text-body md:text-xl md:leading-[1.2]"
        data-animate-hero
      >
        {subtitle}
      </p>
      {actions ? (
        <div
          className="mt-7 flex flex-wrap items-center justify-center gap-4"
          data-animate-hero
        >
          {actions}
        </div>
      ) : null}
      <div
        className="motion-media group mt-10 h-[280px] w-full md:mt-12 md:h-[460px] lg:h-[566px]"
        data-animate-hero
      >
        {image ? (
          <img
            src={images[image]}
            alt={title}
            className="motion-zoom size-full object-cover"
          />
        ) : (
          <div
            {...mediaPlaceholderProps(productsStrings.heroMediaAriaLabel)}
            className="motion-zoom size-full bg-surface-placeholder"
          />
        )}
      </div>
    </Container>
  )
}

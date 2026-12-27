import type { HTMLAttributes } from 'react'
import { aboutStrings } from '../../resources/about_strings'
import { images, type ImageKey } from '../../resources/images'
import { cn, mediaPlaceholderProps } from '../../utils'

export type TeamMemberCardProps = {
  name: string
  role: string
  image?: ImageKey
  className?: string
} & HTMLAttributes<HTMLElement>

/**
 * Leadership member card — Figma About team grid
 */
export function TeamMemberCard({
  name,
  role,
  image,
  className,
  ...rest
}: TeamMemberCardProps) {
  return (
    <article
      className={cn('flex flex-col items-center gap-10 text-center', className)}
      {...rest}
    >
      <div className="motion-media aspect-square w-full max-w-[330px]">
        {image ? (
          <img
            loading="lazy"
            decoding="async"
            src={images[image]}
            alt={name}
            width={1254}
            height={1254}
            className="motion-zoom size-full object-cover object-top"
          />
        ) : (
          <div
            {...mediaPlaceholderProps(aboutStrings.teamMediaAriaLabel)}
            className="motion-zoom size-full bg-surface-placeholder"
          />
        )}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-2xl font-normal leading-[1.1] text-foreground">
          {name}
        </h3>
        <p className="font-display text-base font-normal leading-[1.1] text-[#bcbcbc]">
          {role}
        </p>
      </div>
    </article>
  )
}

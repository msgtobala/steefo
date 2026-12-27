import { Container } from '../common'
import { uiConstants } from '../../constants/ui_constants'
import { cn } from '../../utils'

export type AboutStoryValue = {
  id: string
  pill: string
  title: string
  body: string
}

export type AboutStoryProps = {
  titleLine1: string
  titleLine2: string
  values: AboutStoryValue[]
  className?: string
}

/**
 * Story / Vision / Mission — Figma About 1:2977
 * Inset #080808 panel; title top-aligned with Vision pill.
 */
export function AboutStory({
  titleLine1,
  titleLine2,
  values,
  className,
}: AboutStoryProps) {
  return (
    <section
      id={uiConstants.sections.story}
      className={cn('mt-10 scroll-mt-20 md:mt-14 md:scroll-mt-36', className)}
      data-animate-section
    >
      <Container>
        <div className="bg-[#080808] px-6 py-16 sm:px-10 md:py-[78px]">
          <div className="flex flex-col items-start gap-12 lg:flex-row lg:justify-between lg:gap-16">
            <h2
              className="max-w-[385px] shrink-0 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.1] tracking-[-0.0556em] text-white"
              data-animate="left"
            >
              {titleLine1}
              <br />
              {titleLine2}
            </h2>

            <div
              className="flex w-full max-w-[538px] flex-col gap-10 md:gap-12"
              data-animate-stagger
            >
              {values.map((item) => (
                <div
                  key={item.id}
                  className="group flex flex-col gap-2 border-l-2 border-transparent pl-4 transition-colors duration-300 hover:border-brand motion-reduce:transition-none"
                  data-animate="right"
                >
                  <span className="inline-flex w-fit items-center rounded bg-brand px-3 py-1.5 font-display text-sm font-medium uppercase leading-[1.2] text-white">
                    {item.pill}
                  </span>
                  <h3 className="max-w-[402px] font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-normal leading-[1.2] text-white">
                    {item.title}
                  </h3>
                  <p className="font-display text-base font-normal leading-[1.3] text-white">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

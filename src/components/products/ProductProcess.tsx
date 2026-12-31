import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { Container } from '../common'
import { uiConstants } from '../../constants/ui_constants'
import { gsap, prefersReducedMotion, registerGsap } from '../../lib/gsap'
import type { ProductDetail } from '../../pages/products/details'
import { images } from '../../resources/images'

export type ProductProcessProps = ProductDetail['process']

/**
 * Seven-step process + cutaway diagrams on black — Figma 2024:292
 * The bar is drawn left → right, each step's copy following its segment.
 */
export function ProductProcess({
  eyebrow,
  title,
  body,
  steps,
  diagramsTitle,
  diagrams,
}: ProductProcessProps) {
  const stepsRef = useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      registerGsap()
      if (prefersReducedMotion()) return

      gsap
        .timeline({
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        })
        .fromTo(
          '[data-process-bar]',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.35, ease: 'none', stagger: 0.35 },
        )
        .fromTo(
          '[data-process-copy]',
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.35,
          },
          0.1,
        )
    },
    { scope: stepsRef },
  )

  return (
    <section
      id={uiConstants.sections.productProcess}
      className="relative scroll-mt-10 lg:scroll-mt-6 overflow-hidden bg-surface-dark py-16 md:py-24 lg:py-30"
      data-animate-section
    >
      <img
        src={images.productProcessCircuitLines}
        alt=""
        className="pointer-events-none absolute top-0 left-1/2 h-[958px] w-full min-w-[1440px] max-w-none -translate-x-1/2"
      />

      <Container className="relative flex flex-col gap-14 lg:gap-18">
        <div className="flex flex-col items-center gap-4 text-center">
          <p
            className="font-display text-sm font-medium uppercase leading-[1.2] text-white"
            data-animate="up"
          >
            {eyebrow}
          </p>
          <h2
            className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-medium leading-[1.1] text-white"
            data-animate="up"
          >
            {title}
          </h2>
          <p
            className="max-w-[560px] font-display text-base leading-[1.3] text-soft-on-dark md:text-lg md:leading-[1.3]"
            data-animate="up"
          >
            {body}
          </p>
        </div>

        <ol
          ref={stepsRef}
          className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-7"
        >
          {steps.map((step) => (
            <li key={step.id} className="flex flex-col gap-4 lg:gap-7">
              <div className="flex h-16 items-center">
                <div
                  className="w-full"
                  style={{
                    height: step.barHeight,
                    backgroundColor: step.barColor,
                  }}
                  data-process-bar
                />
              </div>
              <div className="flex flex-col gap-2 pr-4" data-process-copy>
                <h3 className="font-display text-xl font-medium leading-[1.2] text-white">
                  {step.title}
                </h3>
                <p className="font-display text-sm leading-[1.4] text-soft-on-dark">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-10 border-t border-white/23 pt-10 lg:pt-14">
          <h3
            className="font-display text-[clamp(1.375rem,3vw,1.625rem)] font-medium leading-[1.2] text-white"
            data-animate="up"
          >
            {diagramsTitle}
          </h3>
          <div
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10"
            data-animate-stagger
          >
            {diagrams.map((item) => (
              <article
                key={item.id}
                className="flex items-center gap-6"
                data-animate="scale"
              >
                <img
                  loading="lazy"
                  src={images[item.image]}
                  alt=""
                  width={120}
                  height={120}
                  className="shrink-0"
                />
                <div className="flex min-w-0 flex-col gap-1.5">
                  <h4 className="font-display text-lg font-medium leading-[1.3] text-white">
                    {item.title}
                  </h4>
                  <p className="font-display text-sm leading-[1.4] text-soft-on-dark">
                    {item.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

import { useRef } from 'react'
import { Container } from '../common'
import { Button } from '../ui'
import { uiConstants } from '../../constants/ui_constants'
import { useCountUp } from '../../hooks/useCountUp'
import type { ProductDetail } from '../../pages/products/details'
import { icons } from '../../resources/icons'
import { images } from '../../resources/images'
import { ProductSectionTitle } from './ProductSectionTitle'

export type ProductSpecificationsProps = ProductDetail['specifications']

/** Figma px size → fluid size, with Figma's fixed px tracking kept in em. */
function valueStyle(size: number, minScale: number, tracking: number) {
  return {
    fontSize: `clamp(${size * minScale}px, ${size / 14.4}vw, ${size}px)`,
    letterSpacing: `${tracking / size}em`,
  }
}

const LABEL_CLASS = 'font-display text-lg leading-[1.3] text-white'

/** Spec cards — Figma 2024:415. Single-number values count up on scroll. */
export function ProductSpecifications({
  eyebrow,
  titleBefore,
  titleHighlight,
  body,
  download,
  capacity,
  accent,
  list,
  highlight,
  custom,
}: ProductSpecificationsProps) {
  const sectionRef = useRef<HTMLElement>(null)
  useCountUp(sectionRef)

  return (
    <section
      ref={sectionRef}
      id={uiConstants.sections.productSpecifications}
      className="scroll-mt-10 lg:scroll-mt-6 bg-surface-subtle py-16 md:py-24 lg:py-30"
      data-animate-section
    >
      <Container className="flex flex-col gap-10 lg:gap-14">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-20">
          <ProductSectionTitle
            eyebrow={eyebrow}
            titleBefore={titleBefore}
            titleHighlight={titleHighlight}
          />
          <div
            className="flex flex-col items-start gap-6"
            data-animate="right"
          >
            <p className="font-display text-base leading-[1.3] text-body md:text-lg md:leading-[1.3]">
              {body}
            </p>
            <Button
              variant="secondary"
              size="ctaWide"
              cutCorners="none"
              to={download.to}
            >
              {download.label}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-5" data-animate-stagger>
            <article
              className="motion-media group relative flex h-[320px] flex-col justify-end gap-1 p-6 sm:p-8 lg:h-[440px]"
              data-animate="up"
            >
              <img
                loading="lazy"
                decoding="async"
                src={images[capacity.image]}
                alt=""
                className="motion-zoom absolute inset-0 size-full object-cover"
              />
              <div
                className={
                  capacity.strongOverlay
                    ? 'absolute inset-0 bg-linear-to-t from-black/90 via-black/68 via-40% to-transparent to-85%'
                    : 'absolute inset-0 bg-linear-to-b from-transparent from-25% to-black/88'
                }
              />
              <p className={`relative ${LABEL_CLASS}`}>{capacity.label}</p>
              <p
                className="relative whitespace-nowrap font-display leading-none text-white"
                style={valueStyle(capacity.size ?? 128, 0.469, -6)}
                data-count-up={capacity.value}
              >
                {capacity.value}
              </p>
            </article>

            <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2">
              <article
                className="flex min-h-[280px] flex-col justify-between bg-brand p-6 sm:p-8"
                data-animate="up"
              >
                <div className="flex flex-col gap-1">
                  <p className={LABEL_CLASS}>{accent.label}</p>
                  <p
                    className="whitespace-nowrap font-display leading-none text-white"
                    style={valueStyle(accent.size ?? 56, 0.714, -2)}
                    data-count-up={accent.value}
                  >
                    {accent.value}
                  </p>
                </div>
                {'icon' in accent ? (
                  <div className="flex size-[116px] items-center justify-center self-end">
                    <img src={icons[accent.icon]} alt="" />
                  </div>
                ) : (
                  <img src={images[accent.image]} alt="" className="self-end" />
                )}
              </article>

              <article
                className="flex min-h-[280px] flex-col justify-between gap-6 bg-surface-dark p-6 sm:p-8"
                data-animate="up"
              >
                <h3 className="font-display text-lg font-normal leading-[1.3] text-white">
                  {list.title}
                </h3>
                <dl>
                  {list.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 border-t border-white/29 py-3"
                    >
                      <dt className="font-display text-[28px] leading-none text-white">
                        {item.title}
                      </dt>
                      <dd className="font-display text-base leading-[1.3] text-soft-on-dark">
                        {item.body}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-5" data-animate-stagger>
            <article
              className="flex min-h-[180px] items-center justify-between gap-6 bg-surface-dark p-6 sm:p-8 lg:min-h-[210px]"
              data-animate="up"
            >
              <div className="flex flex-col gap-2">
                <p className={LABEL_CLASS}>{highlight.label}</p>
                <p
                  className="whitespace-nowrap font-display leading-none text-white"
                  style={valueStyle(highlight.size ?? 72, 0.556, -2)}
                >
                  {highlight.value}
                </p>
              </div>
              <div className="hidden size-[104px] shrink-0 items-center justify-center sm:flex">
                <img src={icons[highlight.icon]} alt="" />
              </div>
            </article>

            <article
              className="flex flex-1 flex-col justify-between gap-8 bg-surface px-6 pt-8 pb-5 sm:px-8"
              data-animate="up"
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-[28px] font-medium leading-[1.2] text-foreground">
                  {custom.title}
                </h3>
                <p className="font-display text-base leading-[1.3] text-body">
                  {custom.body}
                </p>
              </div>
              <dl>
                {custom.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex min-h-[60px] flex-col justify-center gap-1 border-t border-border py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-0"
                  >
                    <dt className="flex items-center gap-2 font-display text-lg font-medium leading-[1.3] text-foreground">
                      <span className="flex size-6 shrink-0 items-center justify-center">
                        <img src={icons.specAdd} alt="" />
                      </span>
                      {item.title}
                    </dt>
                    <dd className="pl-8 font-display text-[15px] leading-[1.3] text-caption sm:pl-0 sm:text-right">
                      {item.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>
      </Container>
    </section>
  )
}

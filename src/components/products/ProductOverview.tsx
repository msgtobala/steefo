import { Container } from '../common'
import { uiConstants } from '../../constants/ui_constants'
import type { ProductDetail } from '../../pages/products/details'
import { images } from '../../resources/images'
import { cn } from '../../utils'
import { ProductSectionTitle } from './ProductSectionTitle'

export type ProductOverviewProps = ProductDetail['overview']

/** Overview copy + media, then the plant flow — Figma 2024:265 */
export function ProductOverview({
  eyebrow,
  titleBefore,
  titleHighlight,
  body,
  image,
  imageAlt,
  flowTitle,
  flow,
}: ProductOverviewProps) {
  return (
    <section
      id={uiConstants.sections.productOverview}
      className="scroll-mt-10 py-16 md:py-24 lg:scroll-mt-6 lg:pt-28 lg:pb-30"
      data-animate-section
    >
      <Container className="flex flex-col gap-14 lg:gap-22">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-6">
            <ProductSectionTitle
              eyebrow={eyebrow}
              titleBefore={titleBefore}
              titleHighlight={titleHighlight}
              className="gap-6"
            />
            {body.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-[540px] font-display text-base leading-[1.3] text-body md:text-lg md:leading-[1.3]"
                data-animate="up"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div data-animate="right">
            {/* Cut corner is part of the exported image */}
            <img
              loading="lazy"
              decoding="async"
              src={images[image]}
              alt={imageAlt}
              width={620}
              height={465}
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <h3
            className="font-display text-xl font-medium leading-[1.3] text-foreground"
            data-animate="up"
          >
            {flowTitle}
          </h3>
          <ol
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
            data-animate-stagger
          >
            {flow.map((item) => (
              <li
                key={item.id}
                className={cn(
                  'relative flex min-h-[120px] flex-col gap-1 p-6 leading-[1.3]',
                  !item.active && 'bg-surface-subtle',
                )}
                data-animate="up"
              >
                {item.active ? (
                  <img
                    src={images.productFlowCardActive}
                    alt=""
                    className="absolute inset-0 size-full max-w-none"
                  />
                ) : null}
                <h4
                  className={cn(
                    'relative font-display text-xl font-medium leading-[1.3]',
                    item.active ? 'text-white' : 'text-foreground',
                  )}
                >
                  {item.title}
                </h4>
                <p
                  className={cn(
                    'relative font-display text-base leading-[1.3]',
                    item.active ? 'text-white' : 'text-body',
                  )}
                >
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}

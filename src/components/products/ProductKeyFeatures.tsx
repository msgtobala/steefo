import { Container } from '../common'
import { uiConstants } from '../../constants/ui_constants'
import type { ProductDetail } from '../../pages/products/details'
import { icons } from '../../resources/icons'
import { ProductSectionTitle } from './ProductSectionTitle'

export type ProductKeyFeaturesProps = ProductDetail['features']

/** Hairline 3×2 feature grid — Figma 2024:368 */
export function ProductKeyFeatures({
  eyebrow,
  titleBefore,
  titleHighlight,
  body,
  items,
}: ProductKeyFeaturesProps) {
  return (
    <section
      id={uiConstants.sections.productFeatures}
      className="scroll-mt-10 lg:scroll-mt-6 py-16 md:py-24 lg:py-30"
      data-animate-section
    >
      <Container className="flex flex-col gap-10 lg:gap-14">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-20">
          <ProductSectionTitle
            eyebrow={eyebrow}
            titleBefore={titleBefore}
            titleHighlight={titleHighlight}
          />
          <p
            className="font-display text-base leading-[1.3] text-body md:text-lg md:leading-[1.3]"
            data-animate="right"
          >
            {body}
          </p>
        </div>

        <div
          className="grid grid-cols-1 gap-px bg-border-strong p-px md:grid-cols-2 lg:grid-cols-3"
          data-animate-stagger
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden bg-surface px-6 pt-9 pb-10 sm:px-8"
            >
              {/* Content moves, not the cell: the hairlines stay put */}
              <div className="flex flex-col gap-7" data-animate="up">
                <img src={icons[item.icon]} alt="" width={48} height={48} />
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-normal leading-[1.2] text-foreground">
                    {item.title}
                  </h3>
                  <p className="font-display text-base leading-[1.3] text-body">
                    {item.body}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

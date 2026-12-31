import { Container } from '../common'
import { uiConstants } from '../../constants/ui_constants'
import type { ProductDetail } from '../../pages/products/details'
import { images } from '../../resources/images'
import { ProductSectionTitle } from './ProductSectionTitle'

export type ProductApplicationsProps = ProductDetail['applications']

/** Application photo cards + suited plants — Figma 2024:506 */
export function ProductApplications({
  eyebrow,
  titleBefore,
  titleHighlight,
  items,
  suitsTitle,
  suits,
}: ProductApplicationsProps) {
  return (
    <section
      id={uiConstants.sections.productApplications}
      className="scroll-mt-10 lg:scroll-mt-6 py-16 md:py-24 lg:py-30"
      data-animate-section
    >
      <Container className="flex flex-col gap-10 lg:gap-12">
        <ProductSectionTitle
          eyebrow={eyebrow}
          titleBefore={titleBefore}
          titleHighlight={titleHighlight}
          inline
        />

        <div
          className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
          data-animate-stagger
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col gap-5"
              data-animate="up"
            >
              <div className="motion-media h-[260px]">
                <img
                  loading="lazy"
                  decoding="async"
                  src={images[item.image]}
                  alt=""
                  className="motion-zoom size-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-2xl font-normal leading-[1.2] text-foreground">
                  {item.title}
                </h3>
                <p className="font-display text-base leading-[1.3] text-body">
                  {item.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div
          className="grid grid-cols-1 gap-x-5 gap-y-6 border-t border-body pt-8 sm:grid-cols-2 lg:grid-cols-4"
          data-animate-stagger
        >
          <h3
            className="font-display text-2xl font-normal leading-[1.2] text-foreground"
            data-animate="up"
          >
            {suitsTitle}
          </h3>
          {suits.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-1 font-display text-base leading-[1.3]"
              data-animate="up"
            >
              <h4 className="font-medium text-foreground">{item.title}</h4>
              <p className="text-body">{item.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

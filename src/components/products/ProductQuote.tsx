import { Container } from '../common'
import { Button } from '../ui'
import { uiConstants } from '../../constants/ui_constants'
import type { ProductDetail } from '../../pages/products/details'
import { productDetailsStrings } from '../../resources/product_details_strings'

export type ProductQuoteProps = ProductDetail['quote']

const [phone] = uiConstants.contact.phones

/** Brand quote band — Figma 2024:542 */
export function ProductQuote({ title, body }: ProductQuoteProps) {
  return (
    <section
      id={uiConstants.sections.productQuote}
      className="bg-brand py-16 md:py-24"
      data-animate-section
    >
      <Container className="flex flex-col items-center gap-6 text-center">
        <h2
          className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.1] tracking-[-0.0556em] text-balance text-white"
          data-animate="up"
        >
          {title}
        </h2>
        <p
          className="max-w-[560px] font-display text-lg leading-[1.2] text-white md:text-xl md:leading-[1.2]"
          data-animate="up"
        >
          {body}
        </p>
        <div
          className="flex flex-wrap items-center justify-center gap-4"
          data-animate="up"
        >
          <Button
            variant="inverse"
            size="cta"
            to={uiConstants.routes.contact}
          >
            {productDetailsStrings.common.requestQuote}
          </Button>
          <Button
            variant="outlineInverse"
            size="ctaWide"
            cutCorners="none"
            to={`tel:${phone}`}
          >
            {phone}
          </Button>
        </div>
      </Container>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { Container } from '../common'
import { uiConstants } from '../../constants/ui_constants'
import { productDetailsStrings } from '../../resources/product_details_strings'
import { cn } from '../../utils'

const { sections } = uiConstants
const { sectionLinks, sectionLinksAriaLabel } = productDetailsStrings.common

const LINKS = [
  { id: sections.productOverview, label: sectionLinks.overview },
  { id: sections.productProcess, label: sectionLinks.process },
  { id: sections.productFeatures, label: sectionLinks.features },
  { id: sections.productSpecifications, label: sectionLinks.specifications },
  { id: sections.productApplications, label: sectionLinks.applications },
  { id: sections.productQuote, label: sectionLinks.quote, highlight: true },
]

/** In-page links under the product banner — Figma 2024:258 */
export function ProductSectionLinks() {
  return (
    <Container>
      <nav
        aria-label={sectionLinksAriaLabel}
        className="scrollbar-none overflow-x-auto border-b border-border-strong"
        data-animate-hero
      >
        <ul className="flex w-max min-w-full justify-between gap-8 py-5">
          {LINKS.map(({ id, label, highlight }) => (
            <li key={id}>
              <Link
                to={`#${id}`}
                className={cn(
                  'motion-underline whitespace-nowrap font-display text-base leading-[1.3] transition-colors hover:text-brand',
                  highlight ? 'text-brand' : 'text-body',
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  )
}

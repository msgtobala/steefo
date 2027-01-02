import type { IconKey } from '../../../resources/icons'
import type { ImageKey } from '../../../resources/images'
import type { ProductCatalogId } from '../../../resources/products_strings'

/** Title + supporting line — the building block of every detail section. */
export type ProductDetailItem = {
  id: string
  title: string
  body: string
}

export type ProductFlowItem = ProductDetailItem & {
  /** Brand card: the part of the plant this product covers. */
  active?: boolean
}

export type ProductProcessStep = ProductDetailItem & {
  /** Bar thickness in px (max 64) and its temperature colour. */
  barHeight: number
  barColor: string
}

export type ProductImageItem = ProductDetailItem & { image: ImageKey }

export type ProductIconItem = ProductDetailItem & { icon: IconKey }

export type ProductSpecValue = {
  label: string
  value: string
  /** Value font size in px on the 1440 artboard; scales down below it. */
  size?: number
}

/** Everything a product detail page renders, section by section. */
export type ProductDetail = {
  hero: {
    subtitle: string
    image: ImageKey
    specificationsCta: string
    /** In-page links bar under the banner. */
    showSectionLinks?: boolean
  }
  overview: {
    eyebrow: string
    titleBefore: string
    titleHighlight: string
    body: readonly string[]
    image: ImageKey
    imageAlt: string
    flowTitle: string
    flow: ProductFlowItem[]
  }
  process: {
    eyebrow: string
    title: string
    body: string
    steps: ProductProcessStep[]
    diagramsTitle: string
    diagrams: ProductImageItem[]
  }
  features: {
    eyebrow: string
    titleBefore: string
    titleHighlight: string
    body: string
    items: ProductIconItem[]
  }
  specifications: {
    eyebrow: string
    titleBefore: string
    titleHighlight: string
    body: string
    download: { label: string; to: string }
    capacity: ProductSpecValue & {
      image: ImageKey
      /** Darker overlay, for bright photos. */
      strongOverlay?: boolean
    }
    accent: ProductSpecValue & ({ image: ImageKey } | { icon: IconKey })
    list: { title: string; items: ProductDetailItem[] }
    highlight: ProductSpecValue & { icon: IconKey }
    custom: { title: string; body: string; items: ProductDetailItem[] }
  }
  applications: {
    eyebrow: string
    titleBefore: string
    titleHighlight: string
    items: ProductImageItem[]
    suitsTitle: string
    suits: ProductDetailItem[]
  }
  quote: { title: string; body: string }
  /** Related product order, when it differs from the catalog. */
  related?: ProductCatalogId[]
}

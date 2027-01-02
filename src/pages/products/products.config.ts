import type { ProductCardSize } from '../../components/products/ProductCard'
import { uiConstants } from '../../constants/ui_constants'
import type { ImageKey } from '../../resources/images'
import { productsStrings } from '../../resources/products_strings'
import type { ProductCatalogId } from '../../resources/products_strings'

const { products: productsRoute, contact } = uiConstants.routes

export const productInterestLinks = {
  requestQuote: contact,
} as const

export type CatalogProduct = {
  id: ProductCatalogId
  productNumber: string
  title: string
  excerpt: string
  href: string
  image: ImageKey
  size: ProductCardSize
}

const CATALOG: Array<{
  id: ProductCatalogId
  image: ImageKey
  size: ProductCardSize
}> = [
  {
    id: 'rolling-mill-tmt-bar',
    image: 'productRollingMillTmt',
    size: 'third',
  },
  {
    id: 'rolling-mill-section',
    image: 'productRollingMillSection',
    size: 'twoThirds',
  },
  {
    id: 'induction-furnaces',
    image: 'productInductionFurnace',
    size: 'third',
  },
  {
    id: 'wire-rod-lines',
    image: 'productWireRodLines',
    size: 'third',
  },
  {
    id: 'turnkey-solutions-for-steel-plants',
    image: 'productTurnkeySolutions',
    size: 'third',
  },
]

/**
 * Products catalog — 5 core offerings with registered media.
 */
export const products: CatalogProduct[] = CATALOG.map((item, index) => {
  const copy = productsStrings.catalog[item.id]
  return {
    id: item.id,
    productNumber: `PRODUCT 0${index + 1}`,
    title: copy.title,
    excerpt: copy.excerpt,
    href: `${productsRoute}/${item.id}`,
    image: item.image,
    size: item.size,
  }
})

export function getProductById(id: string) {
  return products.find((product) => product.id === id)
}

/** The other products, in catalog order unless an order is given. */
export function getRelatedProducts(id: string, order?: ProductCatalogId[]) {
  const related = products.filter((product) => product.id !== id)
  if (!order) return related
  return related.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
}

/** Catalog products for the home showcase carousel. */
export function getTopProducts(count = 5) {
  return products.slice(0, count)
}

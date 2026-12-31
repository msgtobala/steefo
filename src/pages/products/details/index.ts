import type { ProductCatalogId } from '../../../resources/products_strings'
import type { ProductDetail } from './productDetail.types'
import { rollingMillTmtBar } from './rollingMillTmtBar.config'

/** Products with a full detail design; the rest use the shared layout. */
const productDetails: Partial<Record<ProductCatalogId, ProductDetail>> = {
  'rolling-mill-tmt-bar': rollingMillTmtBar,
}

export function getProductDetail(id: ProductCatalogId) {
  return productDetails[id]
}

export type * from './productDetail.types'

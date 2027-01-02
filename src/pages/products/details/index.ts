import type { ProductCatalogId } from '../../../resources/products_strings'
import { inductionFurnaces } from './inductionFurnaces.config'
import type { ProductDetail } from './productDetail.types'
import { rollingMillSection } from './rollingMillSection.config'
import { rollingMillTmtBar } from './rollingMillTmtBar.config'
import { turnkeySolutions } from './turnkeySolutions.config'
import { wireRodLines } from './wireRodLines.config'

/** Detail page content for every catalog product. */
export const productDetails: Record<ProductCatalogId, ProductDetail> = {
  'rolling-mill-tmt-bar': rollingMillTmtBar,
  'rolling-mill-section': rollingMillSection,
  'induction-furnaces': inductionFurnaces,
  'wire-rod-lines': wireRodLines,
  'turnkey-solutions-for-steel-plants': turnkeySolutions,
}

export type * from './productDetail.types'

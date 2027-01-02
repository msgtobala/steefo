import { Navigate, useParams } from 'react-router-dom'
import { Button } from '../../components/ui'
import {
  ProductApplications,
  ProductHero,
  ProductKeyFeatures,
  ProductOverview,
  ProductProcess,
  ProductQuote,
  ProductRelated,
  ProductSectionLinks,
  ProductSpecifications,
} from '../../components/products'
import { uiConstants } from '../../constants/ui_constants'
import { usePageRevealRef } from '../../hooks/usePageReveal'
import { productDetailsStrings } from '../../resources/product_details_strings'
import { productsStrings } from '../../resources/products_strings'
import {
  getProductById,
  getRelatedProducts,
  productInterestLinks,
  type CatalogProduct,
} from './products.config'
import { productDetails, type ProductDetail } from './details'

/** Product detail route: `/products/:productId`. */
export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>()
  const product = productId ? getProductById(productId) : undefined

  if (!product) {
    return <Navigate to={uiConstants.routes.products} replace />
  }

  // Keyed so scroll animations rebuild when moving between products
  return (
    <ProductDetailView
      key={product.id}
      product={product}
      detail={productDetails[product.id]}
    />
  )
}

/** Full product design — Figma 2024:189 */
function ProductDetailView({
  product,
  detail,
}: {
  product: CatalogProduct
  detail: ProductDetail
}) {
  const rootRef = usePageRevealRef({ withHero: true })
  const { related } = productsStrings

  return (
    <div ref={rootRef}>
      <ProductHero
        productNumber={product.productNumber}
        title={product.title}
        subtitle={detail.hero.subtitle}
        image={detail.hero.image}
        actions={
          <>
            <Button size="cta" to={productInterestLinks.requestQuote}>
              {productDetailsStrings.common.requestQuote}
            </Button>
            <Button
              variant="secondary"
              size="ctaWide"
              cutCorners="none"
              to={`#${uiConstants.sections.productSpecifications}`}
            >
              {detail.hero.specificationsCta}
            </Button>
          </>
        }
      />
      {detail.hero.showSectionLinks ? <ProductSectionLinks /> : null}
      <ProductOverview {...detail.overview} />
      <ProductProcess {...detail.process} />
      <ProductKeyFeatures {...detail.features} />
      <ProductSpecifications {...detail.specifications} />
      <ProductApplications {...detail.applications} />
      <ProductQuote {...detail.quote} />
      <ProductRelated
        eyebrow={related.eyebrow}
        title={related.title}
        items={getRelatedProducts(product.id, detail.related)}
      />
    </div>
  )
}

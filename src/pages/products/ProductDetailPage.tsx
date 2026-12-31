import { Navigate, useParams } from 'react-router-dom'
import { Button } from '../../components/ui'
import {
  ProductApplications,
  ProductFeatures,
  ProductGallery,
  ProductHero,
  ProductInterestCta,
  ProductKeyFeatures,
  ProductOverview,
  ProductProcess,
  ProductQuote,
  ProductRelated,
  ProductSectionLinks,
  ProductSpecifications,
  ProductWhySteefo,
} from '../../components/products'
import { uiConstants } from '../../constants/ui_constants'
import { usePageRevealRef } from '../../hooks/usePageReveal'
import { productDetailsStrings } from '../../resources/product_details_strings'
import { productsStrings } from '../../resources/products_strings'
import {
  getProductById,
  getRelatedProducts,
  productGallerySlots,
  productInterestLinks,
  productSpecs,
  productWhyItems,
  type CatalogProduct,
} from './products.config'
import { getProductDetail, type ProductDetail } from './details'

function relatedItemsFor(product: CatalogProduct) {
  return getRelatedProducts(product.id).map(({ id, href, title, image }) => ({
    id,
    href,
    title,
    image,
  }))
}

/**
 * Product detail route. Products with an entry in `details/` get the full
 * design; the others keep the shared layout until theirs is added.
 */
export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>()
  const product = productId ? getProductById(productId) : undefined

  if (!product) {
    return <Navigate to={uiConstants.routes.products} replace />
  }

  // Keyed so scroll animations rebuild when moving between products
  const detail = getProductDetail(product.id)
  return detail ? (
    <ProductDetailView key={product.id} product={product} detail={detail} />
  ) : (
    <ProductSharedView key={product.id} product={product} />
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
        items={relatedItemsFor(product)}
      />
    </div>
  )
}

/** Shared layout (Figma 1:3251) for products without a detail entry. */
function ProductSharedView({ product }: { product: CatalogProduct }) {
  const rootRef = usePageRevealRef({ withHero: true })

  const {
    features,
    specs: specCopy,
    why,
    whyItems: whyCopy,
    interest,
    related,
  } = productsStrings

  const specs = productSpecs.map(({ id }) => ({
    id,
    label: specCopy[id].label,
    value: specCopy[id].value,
  }))

  const whyItems = productWhyItems.map(({ id }) => ({
    id,
    title: whyCopy[id].title,
    body: whyCopy[id].body,
  }))

  return (
    <div ref={rootRef}>
      <ProductHero
        productNumber={product.productNumber}
        title={product.title}
        subtitle={product.excerpt}
        image={product.banner ?? product.image}
      />

      <ProductFeatures
        eyebrow={features.eyebrow}
        titleBefore={features.titleBefore}
        titleHighlight={features.titleHighlight}
        body={features.body}
        specs={specs}
      />

      <ProductGallery slots={productGallerySlots} />

      <ProductWhySteefo
        eyebrow={why.eyebrow}
        title={why.title}
        items={whyItems}
      />

      <ProductInterestCta
        title={interest.title}
        body={interest.body}
        requestQuoteTo={productInterestLinks.requestQuote}
        contactTo={productInterestLinks.contactUs}
      />

      <ProductRelated
        eyebrow={related.eyebrow}
        title={related.title}
        items={relatedItemsFor(product)}
      />
    </div>
  )
}

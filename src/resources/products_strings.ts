export const productsStrings = {
  listing: {
    eyebrow: 'Products',
    title: 'Built for scale.',
  },
  catalog: {
    'rolling-mill-tmt-bar': {
      title: 'Rolling Mill for TMT Bar',
      excerpt:
        'High speed, automated lines for premium TMT bars production.',
    },
    'rolling-mill-section': {
      title: 'Rolling Mill for Section',
      excerpt:
        'Flexible section mills configured for beams, channels, and angles.',
    },
    'induction-furnaces': {
      title: 'Induction Furnaces',
      excerpt: 'Energy-efficient melting with precision temperature control.',
    },
    'wire-rod-lines': {
      title: 'Wire Rod Lines',
      excerpt:
        'High-speed wire rod production with consistent metallurgical quality.',
    },
    'turnkey-solutions-for-steel-plants': {
      title: 'Turnkey Solutions for Steel Plants',
      excerpt:
        'End-to-end plant solutions from layout planning to commissioning.',
    },
  },
  related: {
    eyebrow: 'Related Products',
    title: 'You may also need',
  },
  readMore: 'Read More',
  cardMediaAriaLabel: 'Product image',
  heroMediaAriaLabel: 'Product hero image',
  relatedMediaAriaLabel: 'Related product image',
  relatedPrevAriaLabel: 'Previous related products',
  relatedNextAriaLabel: 'Next related products',
  detailsTitle: 'Product Details',
  detailsDescription: (productId: string) =>
    `Details for product ${productId}. This is the product details page placeholder.`,
  backToProducts: 'Back to products',
} as const

export type ProductsStrings = typeof productsStrings
export type ProductCatalogId = keyof typeof productsStrings.catalog

import { useEffect, useRef } from 'react'
import { matchPath, Outlet, useLocation } from 'react-router-dom'
import { uiConstants } from '../../constants/ui_constants'
import { getProductDetail } from '../../pages/products/details'
import { getProductById } from '../../pages/products/products.config'
import { Footer } from './Footer'
import { Header } from './Header'
import { WhatsAppFloat } from './WhatsAppFloat'
import { IntroReveal } from './IntroReveal'
import { SubscribeBanner } from './SubscribeBanner'
import {
  scrollToSection,
  scrollToTop,
  startSmoothScroll,
} from '../../lib/smooth-scroll'
import { cn } from '../../utils/cn'

/**
 * App shell aligned to Figma Home Page 2:45 (1440 artboard).
 * - Header is fixed overlay (desktop 1130×80; compact bar + menu on smaller screens)
 * - Pages own their own Container / section layout
 * - Shared SubscribeBanner + footer gap, except on product pages that carry
 *   their own quote band
 * - Footer is full-bleed and stacks on mobile/tablet
 * - WhatsApp float stays visible; opens WhatsApp Web Business in a new tab
 * - Page scrolling is eased (Lenis) unless reduced motion is requested
 * - Scroll starts at top (reload + route change) unless the URL names a section
 */
export function Layout() {
  const { pathname, hash, key } = useLocation()
  const shownPathname = useRef<string | null>(null)
  const introPlayed = useRef(false)

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => startSmoothScroll(), [])

  // New page: jump to the linked section, or the top. Same page: glide to it.
  useEffect(() => {
    const isNewPage = shownPathname.current !== pathname
    const target = hash ? document.getElementById(hash.slice(1)) : null

    if (!target) {
      shownPathname.current = pathname
      if (isNewPage) scrollToTop()
      return
    }

    // Wait a frame: pinned sections change the page height while they mount
    const frame = requestAnimationFrame(() => {
      shownPathname.current = pathname
      scrollToSection(target, { immediate: isNewPage })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key])

  // A link straight to a home section skips the splash, now and afterwards
  const showIntro =
    pathname === uiConstants.routes.home && !hash && !introPlayed.current
  useEffect(() => {
    if (pathname === uiConstants.routes.home && hash) introPlayed.current = true
  }, [pathname, hash])

  const productMatch = matchPath(
    `${uiConstants.routes.products}/:productId`,
    pathname,
  )
  const product = getProductById(productMatch?.params.productId ?? '')
  const hasOwnQuoteBand = product
    ? getProductDetail(product.id) !== undefined
    : false

  return (
    <div className="relative flex min-h-svh flex-col overflow-x-clip font-display">
      {showIntro ? (
        <IntroReveal onComplete={() => { introPlayed.current = true }} />
      ) : null}
      <Header />
      <main
        className={cn(
          'w-full flex-1',
          pathname === uiConstants.routes.home
            ? 'pt-0'
            : 'pt-20 md:pt-[120px]',
        )}
      >
        <Outlet />
        {/* Figma mid-page CTA + ~100px white gap before footer */}
        {hasOwnQuoteBand ? null : (
          <div className="mt-16 pb-20 md:mt-24 md:pb-[100px]">
            <SubscribeBanner />
          </div>
        )}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

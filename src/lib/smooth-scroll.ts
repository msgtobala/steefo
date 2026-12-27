import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import {
  gsap,
  prefersReducedMotion,
  registerGsap,
  ScrollTrigger,
} from './gsap'

let lenis: Lenis | null = null
let locks = 0

/** Eased page scrolling, driven by GSAP's ticker so ScrollTrigger stays in step. */
export function startSmoothScroll(): () => void {
  if (prefersReducedMotion()) return () => {}
  registerGsap()

  const instance = new Lenis({
    // In-page links (Terms, Privacy…) glide too, honouring scroll-margin
    anchors: true,
    // Carousels and dropdowns keep their own scrolling
    allowNestedScroll: true,
  })
  const raf = (time: number) => instance.raf(time * 1000)

  instance.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(raf)
  if (locks > 0) instance.stop()
  lenis = instance

  return () => {
    gsap.ticker.remove(raf)
    instance.destroy()
    if (lenis === instance) lenis = null
  }
}

/** Jump to the top, cancelling any scroll still in motion. */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

/** Bring a section into view, honouring its scroll-margin. */
export function scrollToSection(
  target: HTMLElement,
  { immediate = false } = {},
) {
  if (!lenis) {
    target.scrollIntoView()
    return
  }
  // After a page change, pins and page height must be current before measuring
  if (immediate) ScrollTrigger.refresh()
  lenis.resize()
  lenis.scrollTo(target, { immediate, force: immediate })
}

/** Block page scrolling (splash, open menu). Returns the matching unlock. */
export function lockScroll(): () => void {
  let released = false
  locks += 1
  document.body.style.overflow = 'hidden'
  lenis?.stop()

  return () => {
    if (released) return
    released = true
    locks -= 1
    if (locks > 0) return
    document.body.style.overflow = ''
    lenis?.start()
  }
}

import { useEffect, useId, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { uiConstants } from '../../constants/ui_constants'
import { commonStrings } from '../../resources/common_strings'
import { images } from '../../resources/images'
import { Button } from '../ui'
import { AboutMenu } from './AboutMenu'
import { Container } from './Container'
import { lockScroll } from '../../lib/smooth-scroll'
import { cn } from '../../utils/cn'

const { routes } = uiConstants
const { brand, nav, cta } = commonStrings

const navItems = [
  { to: routes.about, label: nav.aboutUs },
  { to: routes.products, label: nav.productsAndSolutions },
  { to: routes.projects, label: nav.projects },
  { to: routes.insights, label: nav.insights },
] as const

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-6 w-7" aria-hidden>
      <span
        className={cn(
          'absolute inset-x-0 h-0.5 bg-current transition-transform duration-300 ease-out motion-reduce:transition-none',
          open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-[3px]',
        )}
      />
      <span
        className={cn(
          'absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current transition-opacity duration-200 motion-reduce:transition-none',
          open && 'opacity-0',
        )}
      />
      <span
        className={cn(
          'absolute inset-x-0 h-0.5 bg-current transition-transform duration-300 ease-out motion-reduce:transition-none',
          open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'top-[19px]',
        )}
      />
    </span>
  )
}

/** Scroll distance (px) after which the header switches to its compact bar. */
const COMPACT_SCROLL_Y = 40

/** Grace period before the About panel closes, so a stray move doesn't lose it. */
const ABOUT_CLOSE_DELAY_MS = 180

export type HeaderProps = {
  className?: string
}

/**
 * Fixed brand header — Figma Desktop 1130×80; shrinks to a 600px logo + menu bar
 * after scroll. Below lg it shows logo + CTA + menu until scrolled.
 */
export function Header({ className }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const aboutCloseTimer = useRef(0)
  const location = useLocation()
  const menuId = useId()
  const aboutMenuId = useId()

  useEffect(() => {
    setMenuOpen(false)
    setAboutOpen(false)
  }, [location.pathname])

  useEffect(() => () => window.clearTimeout(aboutCloseTimer.current), [])

  useEffect(() => {
    if (!aboutOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAboutOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [aboutOpen])

  const openAbout = () => {
    window.clearTimeout(aboutCloseTimer.current)
    setAboutOpen(true)
  }
  const closeAbout = () => {
    window.clearTimeout(aboutCloseTimer.current)
    setAboutOpen(false)
  }
  const closeAboutSoon = () => {
    window.clearTimeout(aboutCloseTimer.current)
    aboutCloseTimer.current = window.setTimeout(
      () => setAboutOpen(false),
      ABOUT_CLOSE_DELAY_MS,
    )
  }

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > COMPACT_SCROLL_Y
      setScrolled(next)
      if (next) setAboutOpen(false)
      // The desktop menu only exists in the compact bar
      if (!next && window.matchMedia('(width >= 64rem)').matches) {
        setMenuOpen(false)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    const unlockScroll = lockScroll()

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      unlockScroll()
    }
  }, [menuOpen])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'font-display text-nav font-normal transition-colors hover:text-white',
      'focus-visible:outline-2 focus-visible:outline-white',
      isActive ? 'text-white' : 'text-white/60',
    )

  return (
    <header
      className={cn(
        'pointer-events-none fixed inset-x-0 top-0 z-50 w-full',
        'pt-3 md:pt-header-top',
        className,
      )}
    >
      <Container variant="header">
        <div
          className={cn(
            'pointer-events-auto relative mx-auto w-full',
            'transition-[max-width] duration-500 ease-out motion-reduce:transition-none',
            scrolled ? 'max-w-header-compact' : 'max-w-header',
          )}
        >
          <div
            className={cn(
              'relative flex items-center justify-between',
              'h-14 md:h-20',
              'bg-header text-header-foreground',
              'px-4 sm:px-5 md:pr-header-pad-right',
              'transition-[padding] duration-500 ease-out motion-reduce:transition-none',
              scrolled ? 'md:pl-10' : 'md:pl-header-pad-left',
            )}
          >
            <NavLink
              to={routes.home}
              className="shrink-0 transition-opacity duration-300 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
              end
              aria-label={brand.homeAriaLabel}
            >
              <img
                src={images.logoWhite}
                alt={brand.logoAlt}
                width={155}
                height={46}
                className="h-8 w-auto object-contain sm:h-10 md:h-[46px] md:w-[155px]"
              />
            </NavLink>

            {/* Right-anchored so it stays put while the bar changes width */}
            <div
              className={cn(
                'absolute inset-y-0 right-[84px] flex items-center whitespace-nowrap md:right-[102px] lg:right-header-pad-right lg:gap-[90px]',
                'transition-[opacity,visibility] motion-reduce:transition-none',
                scrolled
                  ? 'invisible opacity-0 duration-150'
                  : 'visible opacity-100 delay-200 duration-300',
              )}
            >
              <nav
                className="hidden items-center gap-[33px] lg:flex"
                aria-label={nav.mainAriaLabel}
              >
                {navItems.map(({ to, label }) =>
                  to === routes.about ? (
                    // Full bar height, so the pointer can reach the panel below
                    <div
                      key={to}
                      className="flex h-20 items-center"
                      onPointerEnter={(event) => {
                        if (event.pointerType !== 'touch') openAbout()
                      }}
                      onPointerLeave={closeAboutSoon}
                      onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget)) {
                          closeAbout()
                        }
                      }}
                    >
                      <NavLink
                        to={to}
                        className={({ isActive }) =>
                          cn(
                            linkClass({ isActive: isActive || aboutOpen }),
                            'p-1',
                          )
                        }
                        aria-expanded={aboutOpen}
                        aria-controls={aboutMenuId}
                        onFocus={(event) => {
                          if (event.currentTarget.matches(':focus-visible')) {
                            openAbout()
                          }
                        }}
                        onClick={closeAbout}
                      >
                        {label}
                      </NavLink>
                      <AboutMenu
                        id={aboutMenuId}
                        open={aboutOpen}
                        onNavigate={closeAbout}
                      />
                    </div>
                  ) : (
                    <NavLink
                      key={to}
                      to={to}
                      className={(state) => cn(linkClass(state), 'p-1')}
                    >
                      {label}
                    </NavLink>
                  ),
                )}
              </nav>

              <div className="hidden sm:block">
                <Button
                  variant="inverse"
                  size="sm"
                  to={routes.contact}
                  withArrow
                  cutCorners="top-right"
                  aria-label={cta.letsTalkAriaLabel}
                >
                  {cta.letsTalk}
                </Button>
              </div>
            </div>

            <button
              type="button"
              className={cn(
                'inline-flex size-10 items-center justify-center text-white',
                'transition-[opacity,visibility] duration-300 hover:opacity-80 motion-reduce:transition-none',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
                !scrolled && 'lg:invisible lg:opacity-0',
              )}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={menuOpen ? nav.closeMenu : nav.openMenu}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>

          {/* Menu panel — small screens, and desktop after scroll */}
          <div
            id={menuId}
            className={cn(
              'absolute inset-x-0 top-full z-50 mt-2 grid',
              !scrolled && 'lg:hidden',
              'transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none',
              menuOpen
                ? 'grid-rows-[1fr] opacity-100'
                : 'pointer-events-none invisible grid-rows-[0fr] opacity-0',
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <nav
                aria-label={nav.mainAriaLabel}
                className={cn(
                  'flex flex-col gap-1 bg-header px-4 py-4 md:px-8',
                  'shadow-elevated',
                )}
              >
                {navItems.map(({ to, label }, index) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      cn(
                        linkClass({ isActive }),
                        'px-2 py-3 transition-[opacity,transform,color] duration-300 ease-out motion-reduce:transition-none',
                        menuOpen
                          ? 'translate-y-0 opacity-100'
                          : '-translate-y-2 opacity-0',
                      )
                    }
                    style={{
                      transitionDelay: menuOpen ? `${40 + index * 50}ms` : '0ms',
                    }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </NavLink>
                ))}
                <div
                  className={cn(
                    'mt-2',
                    !scrolled && 'sm:hidden',
                    'transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none',
                    menuOpen
                      ? 'translate-y-0 opacity-100'
                      : '-translate-y-2 opacity-0',
                  )}
                  style={{
                    transitionDelay: menuOpen
                      ? `${40 + navItems.length * 50}ms`
                      : '0ms',
                  }}
                >
                  <Button
                    variant="inverse"
                    size="sm"
                    to={routes.contact}
                    withArrow
                    cutCorners="top-right"
                    aria-label={cta.letsTalkAriaLabel}
                    className="w-full"
                    onClick={() => setMenuOpen(false)}
                  >
                    {cta.letsTalk}
                  </Button>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </Container>

      <button
        type="button"
        aria-label={nav.closeMenu}
        tabIndex={menuOpen ? 0 : -1}
        aria-hidden={!menuOpen}
        className={cn(
          'pointer-events-auto fixed inset-0 -z-10 bg-black/40',
          !scrolled && 'lg:hidden',
          'transition-opacity duration-300 motion-reduce:transition-none',
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setMenuOpen(false)}
      />
    </header>
  )
}

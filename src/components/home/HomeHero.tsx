import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { createFrameSequence } from '../../lib/frame-sequence'
import { gsap, prefersReducedMotion, registerGsap } from '../../lib/gsap'
import { markHeroReady } from '../../lib/hero-ready'
import { heroFrames } from '../../resources/images'
import { homeStrings } from '../../resources/home_strings'
import { cn } from '../../utils'

/** Phones in portrait get their own crop and a lighter frame set. */
const MOBILE_FRAMES_QUERY = '(max-width: 639px) and (orientation: portrait)'

/** Devices scrolled by mouse or trackpad, where Lenis does the smoothing. */
const WHEEL_QUERY = '(hover: hover) and (pointer: fine)'

/** Pinned scroll length, in viewport heights. */
const PIN_SCREENS = 5

/** The title is fully revealed here; the footage plays on for the rest of the pin. */
const TITLE_END = 0.33

/** Scroll progress at which each text starts to leave / arrive. */
const TITLE_OUT = 0.43
const FOLLOW_UPS = [
  { enter: 0.48, leave: 0.71 },
  { enter: 0.76, leave: 0.92 },
] as const

/** Share of the scroll each fade takes. */
const FADE = 0.05

/** Trapezoid tab, from the 1440-wide Figma frame (190 / 250px insets). */
const EDGE_CLIP =
  'polygon(0 0, 100% 0, 100% 1px, 86.806% 1px, 82.639% 100%, 17.361% 100%, 13.194% 1px, 0 1px)'

/** Fades and drifts upwards: in from below at `enter`, out at `leave`. */
function placeText(
  el: HTMLElement,
  progress: number,
  enter: number | null,
  leave: number,
) {
  const ramp = gsap.utils.clamp(0, 1)
  const shown = enter === null ? 1 : ramp((progress - enter) / FADE)
  const gone = ramp((progress - leave) / FADE)
  el.style.opacity = String(shown * (1 - gone))
  el.style.transform = `translateY(${(1 - shown) * 28 - gone * 28}px)`
}

export type HomeHeroProps = {
  className?: string
}

/**
 * Home hero banner — Figma Home 1:16 / 1:17 / 1:2308
 * Scroll-pinned image sequence with a character reveal on top:
 * characters appear L→R; revealed = white; leading letter = brand red.
 * Two follow-up lines then take the title's place; the last one clears
 * before the banner ends, leaving the film on its own.
 */
export function HomeHero({ className }: HomeHeroProps) {
  const rootRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { titleLine1, titleLine2, followUps, mediaAriaLabel } =
    homeStrings.hero
  const lines = [titleLine1, titleLine2]
  const fullTitle = `${titleLine1} ${titleLine2}`

  useGSAP(
    () => {
      registerGsap()
      const root = rootRef.current
      const canvas = canvasRef.current
      if (!root || !canvas) return

      const chars = Array.from(
        root.querySelectorAll<HTMLElement>('[data-hero-char]'),
      )
      const title = root.querySelector<HTMLElement>('[data-hero-title]')
      const followUpEls = Array.from(
        root.querySelectorAll<HTMLElement>('[data-hero-follow-up]'),
      )
      if (!chars.length || !title) return

      const paint = (revealed: number, done: boolean) => {
        chars.forEach((el, i) => {
          if (i < revealed) {
            el.style.visibility = 'visible'
            const isTip = !done && i === revealed - 1
            el.style.color = isTip ? 'var(--color-brand)' : '#ffffff'
          } else {
            el.style.visibility = 'hidden'
            el.style.color = '#ffffff'
          }
        })
      }

      if (prefersReducedMotion()) {
        paint(chars.length, true)
        return
      }

      paint(0, false)

      const sequence = createFrameSequence(
        canvas,
        window.matchMedia(MOBILE_FRAMES_QUERY).matches
          ? heroFrames.mobile
          : heroFrames.desktop,
        markHeroReady,
      )

      const state = { progress: 0 }
      let painted = 0

      const tween = gsap.to(state, {
        progress: 1,
        ease: 'none',
        onUpdate: () => {
          sequence.seek(state.progress)
          placeText(title, state.progress, null, TITLE_OUT)
          followUpEls.forEach((el, i) => {
            const { enter, leave } = FOLLOW_UPS[i]
            placeText(el, state.progress, enter, leave)
          })

          const n = chars.length
          const revealed = Math.min(
            n,
            Math.floor((state.progress / TITLE_END) * (n + 1)),
          )
          const done = state.progress >= TITLE_END
          const key = done ? n + 1 : revealed
          if (key === painted) return
          painted = key
          paint(revealed, done)
        },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * PIN_SCREENS)}`,
          pin: true,
          pinSpacing: true,
          // Lenis already eases wheel scrolling; easing twice makes the film lag
          scrub: window.matchMedia(WHEEL_QUERY).matches ? true : 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        sequence.destroy()
      }
    },
    { scope: rootRef },
  )

  return (
    <>
      <section
        ref={rootRef}
        className={cn(
          'relative h-svh w-full overflow-hidden bg-black',
          className,
        )}
        aria-label={mediaAriaLabel}
      >
        {/* First frame: shown while the sequence loads, and for reduced motion */}
        <picture>
          <source media={MOBILE_FRAMES_QUERY} srcSet={heroFrames.mobile[0]} />
          <img
            src={heroFrames.desktop[0]}
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-center"
          />
        </picture>
        <canvas
          ref={canvasRef}
          aria-hidden
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"
        />

        <div className="relative z-[1] flex h-full flex-col items-center justify-end px-6 pb-[22vh] text-center md:pb-[26vh]">
          <div className="relative w-full max-w-[1006px] font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-medium leading-none tracking-[-0.0556em]">
            <h1 className="relative" aria-label={fullTitle} data-hero-title>
              {/* Holds final size so centered layout doesn’t jump during reveal. */}
              <span className="invisible" aria-hidden>
                {lines.map((line) => (
                  <span key={`ghost-${line}`} className="block">
                    {line}
                  </span>
                ))}
              </span>

              <span className="absolute inset-0 text-center" aria-hidden>
                {lines.map((line) => (
                  <span key={line} className="block">
                    {Array.from(line).map((char, index) => (
                      <span
                        key={`${line}-${index}`}
                        data-hero-char
                        className="inline"
                        style={{ visibility: 'hidden', color: '#ffffff' }}
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                ))}
              </span>
            </h1>

            {/* Stacked under the title, without the film, for reduced motion */}
            {followUps.map((followUp) => (
              <p
                key={followUp[0]}
                data-hero-follow-up
                className="absolute inset-x-0 top-0 text-white opacity-0 motion-reduce:static motion-reduce:mt-6 motion-reduce:text-[0.4em] motion-reduce:tracking-normal motion-reduce:opacity-100"
              >
                {followUp.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Angled black edge into the white page — Figma 33:3476 */}
      <div
        aria-hidden
        className="-mt-px aspect-[1440/41] w-full bg-black"
        style={{ clipPath: EDGE_CLIP }}
      />
    </>
  )
}

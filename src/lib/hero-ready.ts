/**
 * Lets the splash wait for the home hero's key frames without either
 * component knowing about the other.
 */
let markReady: () => void = () => {}

const ready = new Promise<void>((resolve) => {
  markReady = resolve
})

export function markHeroReady() {
  markReady()
}

/** Resolves when the hero is ready, or after `timeoutMs` on slow connections. */
export function whenHeroReady(timeoutMs: number): Promise<void> {
  return Promise.race([
    ready,
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, timeoutMs)
    }),
  ])
}

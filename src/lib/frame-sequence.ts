const PARALLEL_LOADS = 6

/** At least this many evenly spread frames make the sequence usable. */
const MIN_KEY_FRAMES = 32

/** Opacity steps when blending two neighbouring frames. */
const MIX_STEPS = 32

/** Once scrolling pauses this long, settle on one frame so the still is sharp. */
const REST_DELAY_MS = 120

function getKeyFrameStep(count: number): number {
  let step = 1
  while (count / (step * 2) >= MIN_KEY_FRAMES) step *= 2
  return step
}

/** Coarse-to-fine order, so early scrolling already spans the whole sequence. */
function getLoadOrder(count: number): number[] {
  const order = new Set<number>([0, count - 1])
  for (let step = 16; step >= 1; step /= 2) {
    for (let i = 0; i < count; i += step) order.add(i)
  }
  return [...order]
}

/**
 * Loads image frames in the background and paints them to a canvas.
 * While moving, neighbouring frames are blended so the picture changes on every
 * screen refresh. Until a requested frame arrives, the nearest loaded one is shown.
 */
export function createFrameSequence(
  canvas: HTMLCanvasElement,
  urls: readonly string[],
  onKeyFramesReady?: () => void,
) {
  const context = canvas.getContext('2d')
  const frames: Array<HTMLImageElement | undefined> = new Array(urls.length)
  const queue = getLoadOrder(urls.length)
  const keyFrameStep = getKeyFrameStep(urls.length)
  const pendingKeyFrames = new Set(
    queue.filter((i) => i % keyFrameStep === 0 || i === urls.length - 1),
  )
  let position = 0
  let resting = true
  let restTimer = 0
  let painted = ''
  let destroyed = false

  const findNearestLoaded = (target: number) => {
    for (let offset = 0; offset < urls.length; offset++) {
      if (frames[target - offset]) return target - offset
      if (frames[target + offset]) return target + offset
    }
    return -1
  }

  const draw = (base: number, mix: number) => {
    const frame = frames[base]
    if (!context || !frame) return
    const key = `${base}:${mix}`
    if (key === painted) return
    painted = key

    if (canvas.width !== frame.naturalWidth) {
      canvas.width = frame.naturalWidth
      canvas.height = frame.naturalHeight
    }
    context.globalAlpha = 1
    context.drawImage(frame, 0, 0)

    const next = frames[base + 1]
    if (mix > 0 && next) {
      context.globalAlpha = mix
      context.drawImage(next, 0, 0)
    }
  }

  const paint = () => {
    const base = Math.floor(position)
    const mix = Math.round((position - base) * MIX_STEPS) / MIX_STEPS
    if (!resting && frames[base] && frames[base + 1]) draw(base, mix)
    else draw(findNearestLoaded(Math.round(position)), 0)
  }

  // Failed frames settle too, so one bad request can't hold up the splash
  const settle = (index: number) => {
    if (pendingKeyFrames.delete(index) && pendingKeyFrames.size === 0) {
      onKeyFramesReady?.()
    }
    loadNext()
  }

  const loadNext = () => {
    const index = queue.shift()
    if (destroyed || index === undefined) return
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => {
      if (destroyed) return
      frames[index] = image
      paint()
      settle(index)
    }
    // A missing frame is skipped; its neighbour is shown instead
    image.onerror = () => {
      if (!destroyed) settle(index)
    }
    image.src = urls[index]
  }

  for (let i = 0; i < PARALLEL_LOADS; i++) loadNext()

  return {
    /** Show the frame at `progress` (0–1). */
    seek(progress: number) {
      position = progress * (urls.length - 1)
      resting = false
      paint()
      window.clearTimeout(restTimer)
      restTimer = window.setTimeout(() => {
        resting = true
        paint()
      }, REST_DELAY_MS)
    },
    destroy() {
      destroyed = true
      window.clearTimeout(restTimer)
      queue.length = 0
    },
  }
}

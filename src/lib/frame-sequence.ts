const PARALLEL_LOADS = 6

/** Every Nth frame counts as a key frame: enough to scrub the whole sequence. */
const KEY_FRAME_STEP = 4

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
 * Until a requested frame arrives, the nearest loaded one is shown.
 */
export function createFrameSequence(
  canvas: HTMLCanvasElement,
  urls: readonly string[],
  onKeyFramesReady?: () => void,
) {
  const context = canvas.getContext('2d')
  const frames: Array<HTMLImageElement | undefined> = new Array(urls.length)
  const queue = getLoadOrder(urls.length)
  const pendingKeyFrames = new Set(
    queue.filter((i) => i % KEY_FRAME_STEP === 0 || i === urls.length - 1),
  )
  let target = 0
  let painted = -1
  let destroyed = false

  const findNearestLoaded = () => {
    for (let offset = 0; offset < urls.length; offset++) {
      if (frames[target - offset]) return target - offset
      if (frames[target + offset]) return target + offset
    }
    return -1
  }

  const paint = () => {
    const index = findNearestLoaded()
    const frame = frames[index]
    if (!context || !frame || index === painted) return
    if (canvas.width !== frame.naturalWidth) {
      canvas.width = frame.naturalWidth
      canvas.height = frame.naturalHeight
    }
    context.drawImage(frame, 0, 0)
    painted = index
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
      target = Math.round(progress * (urls.length - 1))
      paint()
    },
    destroy() {
      destroyed = true
      queue.length = 0
    },
  }
}

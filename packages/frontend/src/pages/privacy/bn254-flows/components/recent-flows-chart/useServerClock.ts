import { useRef } from 'react'
import { useEventCallback } from '~/hooks/useEventCallback'

/** More than this is not jitter, and easing it would take too long */
const JUMP_SECONDS = 5

/**
 * The server's time now, in seconds: its time at the last read, and the
 * device's clock on from there. Each read is off by its own second or so, which
 * is spread out so that nothing drawn by this clock jerks.
 */
export function useServerClock(read: { at: number; deviceMs: number }) {
  const shown = useRef<{ offset: number; t: number }>(undefined)
  return useEventCallback(() => {
    const t = Date.now() / 1000
    const offset = read.at - read.deviceMs / 1000
    const last = shown.current
    const eased =
      last && Math.abs(last.offset - offset) < JUMP_SECONDS
        ? offset + (last.offset - offset) * Math.exp(-(t - last.t) / 2)
        : offset
    shown.current = { offset: eased, t }
    return t + eased
  })
}

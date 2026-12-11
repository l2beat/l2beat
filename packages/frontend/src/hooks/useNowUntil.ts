import { useEffect, useState } from 'react'

/**
 * The device's clock in ms, read after mount (the first render must match the
 * server's) and again just after `untilMs`, so that passes without a new poll
 */
export function useNowUntil(untilMs: number | undefined): number | undefined {
  const [now, setNow] = useState<number>()
  useEffect(() => {
    const read = () => setNow(Date.now())
    read()
    if (untilMs === undefined) return
    const ms = untilMs + 1000 - Date.now()
    if (ms <= 0) return
    const id = setTimeout(read, ms)
    return () => clearTimeout(id)
  }, [untilMs])
  return now
}

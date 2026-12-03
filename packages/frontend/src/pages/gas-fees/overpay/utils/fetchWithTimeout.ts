const TIMEOUT_MS = 10_000

/** `signal` stops the read when the check it is for is no longer wanted */
export async function fetchWithTimeout(
  url: string,
  signal: AbortSignal,
  init: RequestInit,
): Promise<Response> {
  // By hand: Safari before 17.4 has no AbortSignal.any to join the two with
  const controller = new AbortController()
  const stop = () => controller.abort(signal.reason)
  if (signal.aborted) stop()
  signal.addEventListener('abort', stop)
  const timeout = setTimeout(
    () => controller.abort(new DOMException('Timed out', 'TimeoutError')),
    TIMEOUT_MS,
  )
  try {
    return await fetch(url, { ...init, signal: controller.signal })
  } finally {
    clearTimeout(timeout)
    signal.removeEventListener('abort', stop)
  }
}

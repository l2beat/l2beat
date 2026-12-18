/** A loop, not `/\/+$/`: the regex is quadratic on a request path of many slashes, and every page request goes through here. */
export function trimTrailingSlashes(path: string) {
  let end = path.length
  while (end > 0 && path[end - 1] === '/') end--
  return path.slice(0, end)
}

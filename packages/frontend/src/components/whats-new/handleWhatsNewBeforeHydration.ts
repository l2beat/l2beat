/**
 * Runs the what's new card until React takes over: hides an item the visitor
 * has seen, and handles clicks React can't hear yet, for seconds on a slow
 * connection. It runs as an inline script, through
 * `toString()`, so it must not reference anything outside its own body.
 *
 * The script is the card's first child, so it runs before the parser reaches
 * the rest: a seen item never paints and its lazy image never loads.
 */
export function handleWhatsNewBeforeHydration(
  script: Element,
  storageKey: string,
) {
  const card = script.parentElement
  if (!card) return
  try {
    card.hidden = localStorage.getItem(storageKey) === 'true'
  } catch {
    // Storage is blocked: the item shows, as it does once React takes over.
  }
  card.addEventListener('click', (event) => {
    // React removes the script when it takes over.
    if (!script.isConnected) return
    const control = (event.target as Element).closest('a, button')
    if (!control) return
    window.op?.('track', 'whatsNewClicked', {
      // Only the desktop nav shows before React does.
      device: 'desktop',
      action: control.tagName === 'A' ? 'open' : 'close',
    })
    try {
      localStorage.setItem(storageKey, 'true')
      card.hidden = true
    } catch {
      // Kept, like React keeps an item it can't store as seen.
    }
  })
}

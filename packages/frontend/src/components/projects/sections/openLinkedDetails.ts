/**
 * Ref for a closed block that a link to its id should open, also after
 * LazyHydrate replaces the offscreen HTML on the first jump from the header.
 */
export function openLinkedDetails(details: HTMLDetailsElement | null) {
  if (!details) return
  const open = () => {
    if (window.location.hash === `#${details.id}`) details.open = true
  }
  open()
  window.addEventListener('hashchange', open)
  return () => window.removeEventListener('hashchange', open)
}

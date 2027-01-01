/**
 * Ref for a closed block that a link to its id should open, also after
 * LazyHydrate replaces the offscreen HTML on the first jump from the header.
 * A second click on the same link changes no hash, hence the click listener.
 */
export function openLinkedDetails(details: HTMLDetailsElement | null) {
  if (!details) return
  const hash = `#${details.id}`
  const openFromHash = () => {
    if (window.location.hash === hash) details.open = true
  }
  const openFromLink = ({ target, ctrlKey, metaKey, shiftKey }: MouseEvent) => {
    if (ctrlKey || metaKey || shiftKey) return // opens elsewhere
    if (target instanceof Element && target.closest(`a[href="${hash}"]`)) {
      details.open = true
    }
  }
  openFromHash()
  window.addEventListener('hashchange', openFromHash)
  document.addEventListener('click', openFromLink)
  return () => {
    window.removeEventListener('hashchange', openFromHash)
    document.removeEventListener('click', openFromLink)
  }
}

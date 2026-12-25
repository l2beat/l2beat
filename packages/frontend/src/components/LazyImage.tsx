import type { ComponentProps, SyntheticEvent } from 'react'

/**
 * For images far below the fold: loads once the reader gets near. React also
 * leaves it out of the preloads it adds to the server HTML for other images.
 */
export function LazyImage(props: ComponentProps<'img'>) {
  return <img loading="lazy" onError={retryWhenBackOnline} {...props} />
}

// Loading while the reader scrolls can hit a dropped connection, and browsers
// never retry a failed image by themselves.
function retryWhenBackOnline({
  currentTarget: image,
}: SyntheticEvent<HTMLImageElement>) {
  const { src } = image
  window.addEventListener(
    'online',
    () => {
      image.src = src
    },
    { once: true },
  )
}

import type { PostQuantumProgressEntry } from '~/server/features/post-quantum/getPostQuantumPageData'

/** The update on the project's page that shows the step onchain, or the
 *  milestone's own link when there is no such update or page. */
export function getProgressLink({
  href,
  url,
  updateId,
}: Pick<PostQuantumProgressEntry, 'href' | 'url' | 'updateId'>): {
  label: string
  href: string
} {
  return href === undefined || updateId === undefined
    ? { label: 'Source', href: url }
    : {
        label: 'Onchain update',
        href: `${href}?update=${encodeURIComponent(updateId)}`,
      }
}

import type { CollectionEntry } from '~/content/getCollection'
import { getCollection } from '~/content/getCollection'

export interface ChangelogEntry {
  id: string
  title: string
  summary: string | undefined
  publishedAt: Date
  content: string
  whatsNew:
    | {
        image: string
        verticalImage?: string
        alt: string
        href?: string
        disabledOnMatches?: readonly string[]
        expiresAt: Date
      }
    | undefined
}

export function getChangelogEntries(): ChangelogEntry[] {
  return sortChangelogEntries(getCollection('changelog').map(mapChangelogEntry))
}

export function sortChangelogEntries(
  entries: ChangelogEntry[],
): ChangelogEntry[] {
  return [...entries].sort(
    (a, b) => b.publishedAt.getTime() - a.publishedAt.getTime(),
  )
}

export function selectActiveWhatsNewEntry(
  entries: ChangelogEntry[],
  now: Date,
): ChangelogEntry | undefined {
  for (const entry of sortChangelogEntries(entries)) {
    if (!entry.whatsNew) continue

    const nowTimestamp = now.getTime()
    const publishedAt = entry.publishedAt.getTime()
    const expiresAt = entry.whatsNew.expiresAt.getTime()

    if (publishedAt <= nowTimestamp && nowTimestamp < expiresAt) {
      return entry
    }
  }

  return undefined
}

/**
 * The announcement in the nav. The nav always has room for it, so it falls
 * back to the most recent published entry when no campaign is active.
 */
export function selectNavWhatsNewEntry(
  entries: ChangelogEntry[],
  now: Date,
): ChangelogEntry | undefined {
  return (
    selectActiveWhatsNewEntry(entries, now) ??
    sortChangelogEntries(entries).find(
      (entry) => entry.whatsNew && entry.publishedAt.getTime() <= now.getTime(),
    )
  )
}

function mapChangelogEntry(
  entry: CollectionEntry<'changelog'>,
): ChangelogEntry {
  return {
    id: entry.id,
    title: entry.data.title,
    summary: entry.data.summary,
    publishedAt: entry.data.publishedAt,
    content: entry.content,
    whatsNew: entry.data.whatsNew,
  }
}

import { assert } from '@l2beat/shared-pure'
import { createHash } from 'crypto'

function hashJson(value: unknown): string {
  const hex = createHash('sha256').update(JSON.stringify(value)).digest('hex')
  return `0x${hex}`
}

export type DiffHistorySectionKind =
  | 'watched-changes'
  | 'initial-discovery'
  | 'source-code-changes'
  | 'config-related-changes'
  | 'offchain-changes'

export interface DiffHistorySection {
  kind: DiffHistorySectionKind
  body: string
}

// Older diff histories used block numbers, newer ones use unix timestamps.
// Discriminated so consumers must handle both.
export type ChainPoint =
  | { kind: 'timestamp'; value: number }
  | { kind: 'block'; value: number }

/**
 * @notice Do not add support for any more legacy edge cases
 * Just unify all legacy cases into single format is possible
 */
export interface DiffHistoryEntry {
  id: string
  date: string
  current: ChainPoint | null
  /** The run timestamp; falls back to the header date for legacy
   *  block-numbered entries, null when neither parses. */
  timestamp: number | null
  author: string | null
  chain: string | null
  comparing: {
    ref: string
    commit: string
    at: ChainPoint | null
  } | null
  discoveryHash: string | null
  description: string
  sections: DiffHistorySection[]
}

const HASH_LINE_PREFIX = 'Generated with discovered.json: '
const ENTRY_HEADER_PREFIX = '# Diff at '
const ENTRY_HEADER_RE = /^# Diff at (.+):\s*$/
// `block: N` is optional — some older entries omit it.
const COMPARING_RE = /^(\S+)@([0-9a-fA-F]+)(?:\s+block:\s+(\d+))?$/

const SECTION_HEADERS: Record<string, DiffHistorySectionKind> = {
  '## Watched changes': 'watched-changes',
  '## Initial discovery': 'initial-discovery',
  '## Source code changes': 'source-code-changes',
  '## Config/verification related changes': 'config-related-changes',
  // Older diff histories used a shorter heading; recognize it too.
  '## Config related changes': 'config-related-changes',
  '## Offchain changes': 'offchain-changes',
}

export class DiffHistoryParser {
  parse(content: string): DiffHistoryEntry[] {
    const entries: DiffHistoryEntry[] = []
    const seenIdentities = new Map<string, number>()
    const seenIds = new Set<string>()
    let pendingHash: string | null = null
    const len = content.length
    let pos = 0
    // Track the next hash line offset so we don't rescan to EOF on every entry
    // in files that only have a single hash line at the top.
    let cachedHashIdx = content.indexOf(`\n${HASH_LINE_PREFIX}`, 0)

    while (pos < len) {
      const nl = content.indexOf('\n', pos)
      const lineEnd = nl === -1 ? len : nl
      const nextPos = nl === -1 ? len : nl + 1

      if (content.startsWith(HASH_LINE_PREFIX, pos)) {
        pendingHash = content
          .slice(pos + HASH_LINE_PREFIX.length, lineEnd)
          .trim()
        pos = nextPos
        continue
      }

      if (content.startsWith(ENTRY_HEADER_PREFIX, pos)) {
        const line = content.slice(pos, lineEnd)
        const headerMatch = line.match(ENTRY_HEADER_RE)
        if (headerMatch) {
          const date = (headerMatch[1] ?? '').trim()
          const bodyStart = nextPos
          if (cachedHashIdx !== -1 && cachedHashIdx < bodyStart - 1) {
            cachedHashIdx = content.indexOf(
              `\n${HASH_LINE_PREFIX}`,
              bodyStart - 1,
            )
          }
          const nextHash = cachedHashIdx === -1 ? -1 : cachedHashIdx + 1
          const nextHeader = findNextHeaderStart(content, bodyStart, nextHash)
          const bodyEnd =
            nextHash === -1
              ? nextHeader === -1
                ? len
                : nextHeader
              : nextHeader === -1
                ? nextHash
                : Math.min(nextHash, nextHeader)
          const entry = this.parseEntry(
            date,
            pendingHash,
            content.slice(bodyStart, bodyEnd),
          )
          if (entry.id === '') {
            const identity = hashJson([
              entry.date,
              entry.current?.kind ?? null,
              entry.current?.value ?? null,
            ])
            const ordinal = seenIdentities.get(identity) ?? 0
            seenIdentities.set(identity, ordinal + 1)
            entry.id = (
              ordinal === 0 ? identity : hashJson([identity, ordinal])
            ).slice(2, 10)
          }
          assert(!seenIds.has(entry.id), `duplicate diffHistory id ${entry.id}`)
          seenIds.add(entry.id)
          entries.push(entry)
          // l2b watch puts its entry right under the hash line, which still
          // describes the discovery entry below it.
          if (entry.sections.some((s) => s.kind === 'offchain-changes')) {
            entry.discoveryHash = null
          } else {
            pendingHash = null
          }
          pos = bodyEnd
          continue
        }
      }

      pos = nextPos
    }
    return entries
  }

  private parseEntry(
    date: string,
    discoveryHash: string | null,
    body: string,
  ): DiffHistoryEntry {
    let id = ''
    let author: string | null = null
    let chain: string | null = null
    let comparingRef: string | null = null
    let comparingCommit = ''
    let comparingValue: number | null = null
    let kind: ChainPoint['kind'] | null = null
    let currentValue: number | null = null
    let description = ''
    const sections: DiffHistorySection[] = []

    const bodyEnd = body.length
    let pos = 0
    // Metadata lines come before the first '## '
    while (pos < bodyEnd) {
      if (body.startsWith('## ', pos)) break
      const nl = body.indexOf('\n', pos)
      const lineEnd = nl === -1 ? bodyEnd : nl
      const nextPos = nl === -1 ? bodyEnd : nl + 1

      if (body.startsWith('- ', pos)) {
        if (body.startsWith('- id:', pos)) {
          id = body.slice(pos + '- id:'.length, lineEnd).trim()
          assert(id !== '', `empty id line in diffHistory entry ${date}`)
        } else if (body.startsWith('- author:', pos)) {
          author = body.slice(pos + '- author:'.length, lineEnd).trim()
        } else if (body.startsWith('- chain:', pos)) {
          chain = body.slice(pos + '- chain:'.length, lineEnd).trim()
        } else if (body.startsWith('- comparing to:', pos)) {
          const rest = body
            .slice(pos + '- comparing to:'.length, lineEnd)
            .trim()
          const m = rest.match(COMPARING_RE)
          if (m) {
            comparingRef = m[1] ?? ''
            comparingCommit = m[2] ?? ''
            const blockStr = m[3]
            comparingValue = blockStr !== undefined ? Number(blockStr) : null
          }
        } else if (body.startsWith('- current timestamp:', pos)) {
          const num = Number(
            body.slice(pos + '- current timestamp:'.length, lineEnd).trim(),
          )
          if (Number.isFinite(num)) {
            kind = 'timestamp'
            currentValue = num
          }
        } else if (body.startsWith('- current block number:', pos)) {
          const num = Number(
            body.slice(pos + '- current block number:'.length, lineEnd).trim(),
          )
          if (Number.isFinite(num)) {
            kind = 'block'
            currentValue = num
          }
        }
      }
      pos = nextPos
    }

    while (pos < bodyEnd) {
      const nl = body.indexOf('\n', pos)
      const lineEnd = nl === -1 ? bodyEnd : nl
      const nextPos = nl === -1 ? bodyEnd : nl + 1

      if (!body.startsWith('## ', pos)) {
        pos = nextPos
        continue
      }

      const trimmed = body.slice(pos, lineEnd).trimEnd()
      if (trimmed === '## Description') {
        const nextSection = findNextSectionStart(body, nextPos)
        description = body.slice(nextPos, nextSection).trim()
        pos = nextSection
        continue
      }
      const sectionKind = SECTION_HEADERS[trimmed]
      if (sectionKind !== undefined) {
        const nextSection = findNextSectionStart(body, nextPos)
        const sectionBody = body.slice(nextPos, nextSection).trim()
        sections.push({ kind: sectionKind, body: sectionBody })
        pos = nextSection
        continue
      }
      pos = nextPos
    }

    const current: ChainPoint | null =
      kind !== null && currentValue !== null
        ? { kind, value: currentValue }
        : null

    let comparing: DiffHistoryEntry['comparing'] = null
    if (comparingRef !== null) {
      // Comparing's value (if any) shares the entry's kind. Default to 'block'
      // when only the comparing line is present (the literal label says block).
      const at: ChainPoint | null =
        comparingValue !== null
          ? { kind: kind ?? 'block', value: comparingValue }
          : null
      comparing = { ref: comparingRef, commit: comparingCommit, at }
    }

    return {
      id,
      date,
      current,
      timestamp: getEntryTimestamp(date, current),
      author,
      chain,
      comparing,
      discoveryHash,
      description,
      sections,
    }
  }
}

function findNextHeaderStart(
  content: string,
  from: number,
  limit: number,
): number {
  const len = content.length
  if (from >= len) return -1
  let headerIdx = content.indexOf(`\n${ENTRY_HEADER_PREFIX}`, from - 1)
  while (headerIdx !== -1) {
    const lineStart = headerIdx + 1
    if (limit !== -1 && lineStart >= limit) {
      return -1
    }
    const nl = content.indexOf('\n', lineStart)
    const lineEnd = nl === -1 ? len : nl
    if (ENTRY_HEADER_RE.test(content.slice(lineStart, lineEnd))) {
      return lineStart
    }
    headerIdx = content.indexOf(`\n${ENTRY_HEADER_PREFIX}`, lineEnd)
  }
  return -1
}

function findNextSectionStart(body: string, from: number): number {
  const bodyEnd = body.length
  if (from >= bodyEnd) return bodyEnd
  if (body.startsWith('## ', from)) return from
  const idx = body.indexOf('\n## ', from)
  return idx === -1 ? bodyEnd : idx + 1
}

function getEntryTimestamp(
  date: string,
  current: ChainPoint | null,
): number | null {
  if (current?.kind === 'timestamp') {
    return current.value
  }
  const parsed = Date.parse(date)
  return Number.isFinite(parsed) ? Math.floor(parsed / 1000) : null
}

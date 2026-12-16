const DIFF_BLOCK_OPEN = '```diff\n'
const DIFF_BLOCK_CLOSE = '```'
const HIGH_SEVERITY_RE = /^\+\+\+ severity: HIGH\b/im
const IMPLEMENTATION_HINT_RE = /implementation/i
const IMPLEMENTATION_FIELD_RE = /["']?\$?implementation["']?\s*:/i
const CHANGE_LINE_RE = /^\s*[+-]\s/

export interface DiffBlockSpan {
  content: string
  start: number
  end: number
}

export function extractDiffBlockSpans(body: string): DiffBlockSpan[] {
  const spans: DiffBlockSpan[] = []
  let pos = 0
  while (pos < body.length) {
    const open = body.indexOf(DIFF_BLOCK_OPEN, pos)
    if (open === -1) break
    const contentStart = open + DIFF_BLOCK_OPEN.length
    const close = body.indexOf(DIFF_BLOCK_CLOSE, contentStart)
    if (close === -1) break
    const contentEnd =
      close > contentStart && body.charCodeAt(close - 1) === 10
        ? close - 1
        : close
    const end = close + DIFF_BLOCK_CLOSE.length
    spans.push({
      content: body.slice(contentStart, contentEnd),
      start: open,
      end,
    })
    pos = end
  }
  return spans
}

export function countDiffChanges(body: string): number {
  let count = 0
  let pos = 0
  while (pos < body.length) {
    const open = body.indexOf(DIFF_BLOCK_OPEN, pos)
    if (open === -1) break
    const contentStart = open + DIFF_BLOCK_OPEN.length
    const close = body.indexOf(DIFF_BLOCK_CLOSE, contentStart)
    if (close === -1) break
    const contentEnd =
      close > contentStart && body.charCodeAt(close - 1) === 10
        ? close - 1
        : close
    count += countChangesInRange(body, contentStart, contentEnd)
    pos = close + DIFF_BLOCK_CLOSE.length
  }
  return count
}

function countChangesInRange(body: string, start: number, end: number): number {
  let count = 0
  let previousWasChange = false
  let lineStart = start

  while (lineStart <= end) {
    let lineEnd = body.indexOf('\n', lineStart)
    if (lineEnd === -1 || lineEnd > end) {
      lineEnd = end
    }
    const isChange = isChangeLineInRange(body, lineStart, lineEnd)
    if (isChange && !previousWasChange) {
      count++
    }
    previousWasChange = isChange
    if (lineEnd === end) {
      break
    }
    lineStart = lineEnd + 1
  }

  return count
}

function isChangeLineInRange(
  body: string,
  start: number,
  end: number,
): boolean {
  if (start >= end) {
    return false
  }
  const c0 = body.charCodeAt(start)
  if (
    end - start >= 3 &&
    ((c0 === 43 &&
      body.charCodeAt(start + 1) === 43 &&
      body.charCodeAt(start + 2) === 43) ||
      (c0 === 45 &&
        body.charCodeAt(start + 1) === 45 &&
        body.charCodeAt(start + 2) === 45))
  ) {
    return false
  }

  let i = start
  while (i < end) {
    const c = body.charCodeAt(i)
    if (isAsciiWhitespace(c)) {
      i++
      continue
    }
    if (c > 127) {
      return CHANGE_LINE_RE.test(body.slice(start, end))
    }
    break
  }

  if (i + 1 >= end) {
    return false
  }
  const sign = body.charCodeAt(i)
  if (sign !== 43 && sign !== 45) {
    return false
  }
  const after = body.charCodeAt(i + 1)
  if (isAsciiWhitespace(after)) {
    return true
  }
  if (after > 127) {
    return CHANGE_LINE_RE.test(body.slice(start, end))
  }
  return false
}

function isAsciiWhitespace(code: number): boolean {
  return code === 32 || (code >= 9 && code <= 13)
}

export function isHighSeverityDiffBody(body: string): boolean {
  if (body.includes('+++') && HIGH_SEVERITY_RE.test(body)) {
    return true
  }

  return containsImplementationChange(body)
}

function containsImplementationChange(body: string): boolean {
  if (!IMPLEMENTATION_HINT_RE.test(body)) {
    return false
  }

  const lines = body.split('\n')

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? ''
    if (!mentionsImplementationField(line)) {
      continue
    }

    if (isDiffValueLine(line)) {
      return true
    }

    const nextMeaningfulLines = lines.slice(i + 1, i + 5)
    if (nextMeaningfulLines.some(isDiffValueLine)) {
      return true
    }
  }

  return false
}

function mentionsImplementationField(line: string): boolean {
  return IMPLEMENTATION_FIELD_RE.test(line)
}

function isDiffValueLine(line: string): boolean {
  if (line.startsWith('+++') || line.startsWith('---')) {
    return false
  }

  return CHANGE_LINE_RE.test(line)
}

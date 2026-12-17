export const FIGURE_IDS = [
  'how-to-read',
  'privacy-pools-default',
  'watchers',
  'who-gets-what',
  'stop-13',
  'privacy-pools-advised',
  'railgun-advised',
  'screening',
  'future-adversary',
  'privacy-pools-ideal',
  'scoreboard',
] as const

export type FigureId = (typeof FIGURE_IDS)[number]

export type ArticlePart =
  | { type: 'text'; content: string }
  | { type: 'figure'; id: FigureId }

const FIGURE_MARKER = /<!-- figure: ([a-z0-9-]+) -->/

/**
 * Cuts the article's markdown at its `<!-- figure: id -->` markers, so the
 * whole text stays in one content file like any other publication.
 */
export function splitArticle(markdown: string): ArticlePart[] {
  // The capture group puts the ids at the odd indexes.
  return markdown.split(FIGURE_MARKER).flatMap((piece, i): ArticlePart[] => {
    if (i % 2 === 1) return [{ type: 'figure', id: toFigureId(piece) }]
    const content = piece.trim()
    return content ? [{ type: 'text', content }] : []
  })
}

function toFigureId(value: string): FigureId {
  const id = FIGURE_IDS.find((id) => id === value)
  if (!id) throw new Error(`Unknown figure in the article: ${value}`)
  return id
}

import {
  getSearchQuery,
  SearchQuery,
  searchPanelOpen,
} from '@codemirror/search'
import type { EditorState, Extension } from '@codemirror/state'
import { type EditorView, ViewPlugin, type ViewUpdate } from '@codemirror/view'
import { findMatches } from './searchMatches'

const SELECTION_LENGTH_MAX = 200
const MARK_HEIGHT_MIN = 2
const SCROLL_SETTLE_MS = 150

interface Band {
  top: number
  bottom: number
}

interface RulerLayout {
  selection: Band[]
  search: Band[]
  contentHeight: number
  stripTop: number
  stripHeight: number
  width: number
  pixelRatio: number
}

// Mirrors highlightSelectionMatches({ highlightWordAroundCursor: true }):
// a collapsed cursor on a word matches whole words; an explicit single-line
// selection matches literal occurrences.
export function selectionMatchQuery(
  state: EditorState,
): SearchQuery | undefined {
  if (state.selection.ranges.length !== 1) {
    return undefined
  }
  const range = state.selection.main
  if (range.empty) {
    const word = state.wordAt(range.head)
    if (word === null) {
      return undefined
    }
    const text = state.sliceDoc(word.from, word.to)
    return new SearchQuery({
      search: text,
      caseSensitive: true,
      wholeWord: true,
      literal: true,
    })
  }
  const length = range.to - range.from
  if (length < 1 || length > SELECTION_LENGTH_MAX) {
    return undefined
  }
  const text = state.sliceDoc(range.from, range.to)
  if (text.includes('\n') || text.trim().length === 0) {
    return undefined
  }
  return new SearchQuery({
    search: text,
    caseSensitive: true,
    wholeWord: false,
    literal: true,
  })
}

export function selectionMatchLineStarts(state: EditorState): number[] {
  const query = selectionMatchQuery(state)
  if (query === undefined) {
    return []
  }
  const matches = findMatches(state, query)
  // Only show scrollbar hints when there is at least one other occurrence.
  if (matches.froms.length <= 1) {
    return []
  }
  return uniqueLineStarts(state, matches.froms)
}

export function searchMatchLineStarts(state: EditorState): number[] {
  if (!searchPanelOpen(state)) {
    return []
  }
  const query = getSearchQuery(state)
  if (query.search === '' || !query.valid) {
    return []
  }
  const matches = findMatches(state, query)
  return uniqueLineStarts(state, matches.froms)
}

function uniqueLineStarts(state: EditorState, offsets: number[]): number[] {
  const starts: number[] = []
  let lastLine = -1
  for (const offset of offsets) {
    const line = state.doc.lineAt(offset)
    if (line.number !== lastLine) {
      starts.push(line.from)
      lastLine = line.number
    }
  }
  return starts
}

export function toMarkRange(
  band: Band,
  contentHeight: number,
  stripHeight: number,
): { top: number; height: number } {
  const scale = stripHeight / contentHeight
  const height = Math.min(
    Math.max((band.bottom - band.top) * scale, MARK_HEIGHT_MIN),
    stripHeight,
  )
  return {
    top: Math.max(0, Math.min(band.top * scale, stripHeight - height)),
    height,
  }
}

// Like Monaco's overview ruler on the scrollbar: hints at all other
// occurrences of the current selection/word and any open Find matches.
class MatchStripPlugin {
  private readonly canvas = document.createElement('canvas')
  private readonly resizeObserver: ResizeObserver
  private readonly themeObserver: MutationObserver
  private selectionStarts: number[] = []
  private searchStarts: number[] = []
  private settleTimeout: ReturnType<typeof setTimeout> | undefined

  constructor(private readonly view: EditorView) {
    this.canvas.className = 'cm-match-strip'
    this.canvas.setAttribute('aria-hidden', 'true')
    view.dom.append(this.canvas)
    this.resizeObserver = new ResizeObserver(() => this.schedule())
    this.resizeObserver.observe(view.scrollDOM)
    this.themeObserver = new MutationObserver(() => this.schedule())
    this.themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    this.recompute(view.state)
    this.schedule()
  }

  update(update: ViewUpdate) {
    const searchChanged =
      searchPanelOpen(update.state) !== searchPanelOpen(update.startState) ||
      getSearchQuery(update.state) !== getSearchQuery(update.startState)
    if (update.docChanged || update.selectionSet || searchChanged) {
      this.recompute(update.state)
      this.schedule()
      return
    }
    if (!update.geometryChanged) {
      return
    }
    // Scrolling refines estimated line heights lazily; wait until it settles.
    if (update.viewportChanged && update.transactions.length === 0) {
      clearTimeout(this.settleTimeout)
      this.settleTimeout = setTimeout(() => this.schedule(), SCROLL_SETTLE_MS)
    } else {
      this.schedule()
    }
  }

  destroy() {
    clearTimeout(this.settleTimeout)
    this.resizeObserver.disconnect()
    this.themeObserver.disconnect()
    this.canvas.remove()
  }

  private recompute(state: EditorState) {
    this.selectionStarts = selectionMatchLineStarts(state)
    this.searchStarts = searchMatchLineStarts(state)
  }

  private schedule() {
    this.view.requestMeasure({
      key: this,
      read: () => this.read(),
      write: (layout) => this.draw(layout),
    })
  }

  private read(): RulerLayout {
    const scroller = this.view.scrollDOM
    return {
      selection: lineBands(this.view, this.selectionStarts),
      search: lineBands(this.view, this.searchStarts),
      contentHeight: scroller.scrollHeight,
      stripTop: scroller.offsetTop,
      stripHeight: scroller.clientHeight,
      width: this.canvas.clientWidth,
      pixelRatio: window.devicePixelRatio || 1,
    }
  }

  private draw(layout: RulerLayout) {
    this.canvas.style.top = `${layout.stripTop}px`
    this.canvas.style.height = `${layout.stripHeight}px`
    const pixelWidth = Math.round(layout.width * layout.pixelRatio)
    const pixelHeight = Math.round(layout.stripHeight * layout.pixelRatio)
    this.canvas.width = pixelWidth
    this.canvas.height = pixelHeight
    if (
      layout.contentHeight <= 0 ||
      layout.stripHeight <= 0 ||
      layout.width <= 0 ||
      (layout.selection.length === 0 && layout.search.length === 0)
    ) {
      return
    }
    const context = this.canvas.getContext('2d')
    if (context === null) {
      return
    }
    context.scale(layout.pixelRatio, layout.pixelRatio)
    const styles = getComputedStyle(this.canvas)
    drawBands(
      context,
      layout.selection,
      layout,
      styles.getPropertyValue('--editor-ruler-selection-match'),
      2,
      Math.max(layout.width - 4, 2),
    )
    drawBands(
      context,
      layout.search,
      layout,
      styles.getPropertyValue('--editor-ruler-search-match'),
      1,
      Math.max(layout.width - 2, 2),
    )
  }
}

function lineBands(view: EditorView, lineStarts: number[]): Band[] {
  const docLength = view.state.doc.length
  const bands: Band[] = []
  for (const offset of lineStarts) {
    if (offset <= docLength) {
      const block = view.lineBlockAt(offset)
      bands.push({ top: block.top, bottom: block.bottom })
    }
  }
  return bands
}

function drawBands(
  context: CanvasRenderingContext2D,
  bands: Band[],
  layout: RulerLayout,
  color: string,
  left: number,
  width: number,
) {
  if (bands.length === 0 || color === '') {
    return
  }
  context.fillStyle = color
  for (const band of bands) {
    const mark = toMarkRange(band, layout.contentHeight, layout.stripHeight)
    context.fillRect(left, mark.top, width, mark.height)
  }
}

export const matchStrip: Extension = ViewPlugin.fromClass(MatchStripPlugin)

import {
  getSearchQuery,
  SearchQuery,
  searchPanelOpen,
} from '@codemirror/search'
import type { EditorState, Extension } from '@codemirror/state'
import { EditorView, ViewPlugin, type ViewUpdate } from '@codemirror/view'
import { type Band, toStripRange } from './diff/changeStrip'
import { findMatches } from './searchMatches'

const SELECTION_LENGTH_MAX = 200
const MARK_HEIGHT_MIN = 2
const SCROLL_SETTLE_MS = 150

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

export function selectionMatchKey(
  query: SearchQuery | undefined,
): string | undefined {
  if (query === undefined) {
    return undefined
  }
  return `${query.wholeWord ? 'w' : 'l'}:${query.search}`
}

export function selectionMatchLineStarts(
  state: EditorState,
  query: SearchQuery | undefined = selectionMatchQuery(state),
): number[] {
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

// Like Monaco's overview ruler on the scrollbar: hints at all other
// occurrences of the current selection/word and any open Find matches.
class MatchStripPlugin {
  private readonly canvas = document.createElement('canvas')
  private readonly resizeObserver: ResizeObserver
  private readonly themeObserver: MutationObserver
  private selectionKey: string | undefined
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
      attributeFilter: ['data-theme', 'class'],
    })
    this.refreshSelection(view.state, true)
    this.refreshSearch(view.state)
    this.schedule()
  }

  update(update: ViewUpdate) {
    const searchChanged =
      searchPanelOpen(update.state) !== searchPanelOpen(update.startState) ||
      getSearchQuery(update.state) !== getSearchQuery(update.startState)
    let dirty = false
    if (update.docChanged || searchChanged) {
      this.refreshSearch(update.state)
      dirty = true
    }
    if (update.docChanged || update.selectionSet) {
      if (this.refreshSelection(update.state, update.docChanged)) {
        dirty = true
      }
    }
    if (dirty) {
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

  private refreshSelection(state: EditorState, docChanged: boolean): boolean {
    const query = selectionMatchQuery(state)
    const key = selectionMatchKey(query)
    if (!docChanged && key === this.selectionKey) {
      return false
    }
    this.selectionKey = key
    this.selectionStarts = selectionMatchLineStarts(state, query)
    return true
  }

  private refreshSearch(state: EditorState) {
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
    const mark = toStripRange(
      band,
      layout.contentHeight,
      layout.stripHeight,
      MARK_HEIGHT_MIN,
    )
    context.fillRect(left, mark.top, width, mark.height)
  }
}

// Reserve space for the 12px strip when overlay scrollbars take zero layout width.
const stripPadding = EditorView.theme({
  '.cm-content': { paddingRight: '12px' },
})

export const matchStrip: Extension = [
  ViewPlugin.fromClass(MatchStripPlugin),
  stripPadding,
]

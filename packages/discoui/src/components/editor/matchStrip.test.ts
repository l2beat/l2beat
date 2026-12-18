import { EditorSelection, EditorState } from '@codemirror/state'
import { expect } from 'earl'
import {
  selectionMatchKey,
  selectionMatchLineStarts,
  selectionMatchQuery,
} from './matchStrip'

const DOC = [
  'bool public frozen;',
  'function deposit() external {',
  '  if (frozen) revert Frozen();',
  '  if (frozen && frozen) return;',
  '}',
  'function uniqueWord() external {}',
].join('\n')

describe('matchStrip', () => {
  it('finds all unique matching lines when a word is selected', () => {
    const first = DOC.indexOf('frozen')
    const state = EditorState.create({
      doc: DOC,
      selection: EditorSelection.range(first, first + 'frozen'.length),
    })

    const lineNumbers = selectionMatchLineStarts(state).map(
      (offset) => state.doc.lineAt(offset).number,
    )
    expect(lineNumbers).toEqual([1, 3, 4])
  })

  it('matches whole words around a collapsed cursor and skips unique words', () => {
    const atFrozen = DOC.indexOf('frozen') + 2
    const cursorOnRepeated = EditorState.create({
      doc: DOC,
      selection: EditorSelection.cursor(atFrozen),
    })
    expect(
      selectionMatchLineStarts(cursorOnRepeated).map((offset) =>
        stateLine(cursorOnRepeated, offset),
      ),
    ).toEqual([1, 3, 4])

    const atUnique = DOC.indexOf('uniqueWord') + 2
    const cursorOnUnique = EditorState.create({
      doc: DOC,
      selection: EditorSelection.cursor(atUnique),
    })
    expect(selectionMatchLineStarts(cursorOnUnique)).toEqual([])
  })

  it('ignores multi-line and whitespace-only selections', () => {
    const multiLine = EditorState.create({
      doc: DOC,
      selection: EditorSelection.range(0, DOC.indexOf('\n') + 3),
    })
    expect(selectionMatchLineStarts(multiLine)).toEqual([])

    const spaces = EditorState.create({
      doc: DOC,
      selection: EditorSelection.range(
        DOC.indexOf('  if'),
        DOC.indexOf('  if') + 2,
      ),
    })
    expect(selectionMatchLineStarts(spaces)).toEqual([])
  })

  it('distinguishes whole-word cursor queries from literal selection queries in cache keys', () => {
    const start = DOC.indexOf('frozen')
    const cursorA = EditorState.create({
      doc: DOC,
      selection: EditorSelection.cursor(start + 1),
    })
    const cursorB = EditorState.create({
      doc: DOC,
      selection: EditorSelection.cursor(start + 4),
    })
    const literal = EditorState.create({
      doc: DOC,
      selection: EditorSelection.range(start, start + 'frozen'.length),
    })

    expect(selectionMatchKey(selectionMatchQuery(cursorA))).toEqual(
      selectionMatchKey(selectionMatchQuery(cursorB)),
    )
    expect(selectionMatchKey(selectionMatchQuery(cursorA))).not.toEqual(
      selectionMatchKey(selectionMatchQuery(literal)),
    )
  })
})

function stateLine(state: EditorState, offset: number): number {
  return state.doc.lineAt(offset).number
}

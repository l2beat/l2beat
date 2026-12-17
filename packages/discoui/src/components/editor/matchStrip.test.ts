import { EditorSelection, EditorState } from '@codemirror/state'
import { expect } from 'earl'
import { selectionMatchLineStarts, toMarkRange } from './matchStrip'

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

  it('scales line bands into visible strip marks with a minimum height', () => {
    expect(toMarkRange({ top: 900, bottom: 918 }, 1800, 300)).toEqual({
      top: 150,
      height: 3,
    })
    expect(toMarkRange({ top: 1790, bottom: 1800 }, 1800, 300)).toEqual({
      top: 298,
      height: 2,
    })
  })
})

function stateLine(state: EditorState, offset: number): number {
  return state.doc.lineAt(offset).number
}

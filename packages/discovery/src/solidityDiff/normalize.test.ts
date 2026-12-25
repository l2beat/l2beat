import { expect } from 'earl'
import { normalize } from './normalize'

describe(normalize.name, () => {

  // The parser puts a state variable's initializer under both the
  // declaration and the variable, a diff would report it twice.
  it('keeps a node shared by two parents only once', () => {
    const root = normalize('contract C { uint x = 1; }', []) as unknown as {
      children: { subNodes: unknown[] }[]
    }
    const declaration = root.children[0]?.subNodes[0]
    expect(
      JSON.stringify(declaration).split('NumberLiteral').length - 1,
    ).toEqual(1)
  })
})

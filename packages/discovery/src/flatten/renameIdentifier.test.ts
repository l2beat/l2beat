import { expect } from 'earl'

import { renameIdentifiers } from './renameIdentifier'

describe(renameIdentifiers.name, () => {

  it('renames multiple occurrences of the same identifier', () => {
    const src = [
      'contract Foo {',
      '    function bar(Lib.Type memory a) public {',
      '        Lib.doX();',
      '        Lib.doY(a);',
      '    }',
      '}',
    ].join('\n')
    const result = renameIdentifiers(src, [{ from: 'Lib', to: 'NewLib' }])
    const expected = [
      'contract Foo {',
      '    function bar(NewLib.Type memory a) public {',
      '        NewLib.doX();',
      '        NewLib.doY(a);',
      '    }',
      '}',
    ].join('\n')
    expect(result).toEqual(expected)
  })

  it('renames a variable at declaration and usage sites', () => {
    const src =
      'contract Foo { function bar(uint256 x) public { uint256 y = x + x; } }'
    const result = renameIdentifiers(src, [{ from: 'x', to: 'amount' }])
    expect(result).toEqual(
      'contract Foo { function bar(uint256 amount) public { uint256 y = amount + amount; } }',
    )
  })

  it('renames a file-level constant at its declaration', () => {
    const src = 'Constant constant t = Constant.wrap(1);'
    const result = renameIdentifiers(src, [{ from: 't', to: 't_1' }])
    expect(result).toEqual('Constant constant t_1 = Constant.wrap(1);')
  })

  it('renames a contract declaration name and body self-references', () => {
    const src = 'contract Foo { function f(Foo x) public {} }'
    const result = renameIdentifiers(src, [{ from: 'Foo', to: 'Foo_1' }])
    expect(result).toEqual('contract Foo_1 { function f(Foo_1 x) public {} }')
  })

  it('renames a struct declaration name', () => {
    const src = 'struct MyData { uint256 value; }'
    const result = renameIdentifiers(src, [{ from: 'MyData', to: 'MyData_1' }])
    expect(result).toEqual('struct MyData_1 { uint256 value; }')
  })

  it('renames an enum declaration name', () => {
    const src = 'enum Status { Active, Inactive }'
    const result = renameIdentifiers(src, [{ from: 'Status', to: 'Status_1' }])
    expect(result).toEqual('enum Status_1 { Active, Inactive }')
  })

  it('renames multiple different identifiers in one pass', () => {
    const src =
      'contract Foo { function bar(Lib.Type memory x, Other y) public {} }'
    const result = renameIdentifiers(src, [
      { from: 'Lib', to: 'NewLib' },
      { from: 'Other', to: 'Other_1' },
    ])
    expect(result).toEqual(
      'contract Foo { function bar(NewLib.Type memory x, Other_1 y) public {} }',
    )
  })

  it('renames a function call in a state variable initializer (length mismatch)', () => {
    const src = 'contract Foo { uint256 x = test(); }'
    expect(renameIdentifiers(src, [{ from: 'test', to: 'X' }])).toEqual(
      'contract Foo { uint256 x = X(); }',
    )
    expect(renameIdentifiers(src, [{ from: 'test', to: 'XXXXXX' }])).toEqual(
      'contract Foo { uint256 x = XXXXXX(); }',
    )
  })

  describe('with leading comments', () => {

    it('renames correctly with leading whitespace and comments mixed', () => {
      const src =
        '  \n// comment\n  /* block */\ncontract Foo { function bar(Token t) public {} }'
      const result = renameIdentifiers(src, [{ from: 'Token', to: 'Token_1' }])
      expect(result).toEqual(
        '  \n// comment\n  /* block */\ncontract Foo { function bar(Token_1 t) public {} }',
      )
    })

    it('renames the contract name with leading comments', () => {
      const src = '// license header\ncontract Base { function f() public {} }'
      const result = renameIdentifiers(src, [{ from: 'Base', to: 'Base_1' }])
      expect(result).toEqual(
        '// license header\ncontract Base_1 { function f() public {} }',
      )
    })
  })
})

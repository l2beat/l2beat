import { expect } from 'earl'
import { unitIdOf } from './coverFlat'
import { declarationsByName } from './deployedSource'
import { addUnitPaths, type UnitPaths } from './unitPaths'

describe(addUnitPaths.name, () => {
  const plain = 'abstract contract Initializable { uint8 a; }'
  const upgradeable = 'abstract contract Initializable { uint8 b; }'
  const token = 'contract Token is Initializable { uint8 c; }'

  it('finds units the flattener renamed under their declared name', () => {
    const files = {
      'lib/a/Initializable.sol': plain,
      'lib/b/Initializable.sol': upgradeable,
      'src/Token.sol': token,
    }
    const renamed = upgradeable.replace('Initializable', 'Initializable_1')
    const user = token.replace('Initializable', 'Initializable_1')
    const paths = new Map<string, UnitPaths>()
    addUnitPaths(
      paths,
      [plain, renamed, user].join('\n'),
      declarationsByName(files),
    )
    expect(paths.get(unitIdOf(plain))?.same).toEqual([
      'lib/a/Initializable.sol',
    ])
    expect(paths.get(unitIdOf(renamed))).toEqual({
      body: upgradeable,
      same: ['lib/b/Initializable.sol'],
      named: [],
    })
    expect(paths.get(unitIdOf(user))?.same).toEqual(['src/Token.sol'])
  })

  it('keeps a declared name that only looks renamed', () => {
    const v1 = 'contract Vault_1 { uint8 a; }'
    const paths = new Map<string, UnitPaths>()
    addUnitPaths(
      paths,
      v1,
      declarationsByName({ 'Vault.sol': 'contract Vault {}', 'V1.sol': v1 }),
    )
    expect(paths.get(unitIdOf(v1))?.same).toEqual(['V1.sol'])
  })
})

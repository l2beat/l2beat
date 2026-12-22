import { expect } from 'earl'
import { libraryOfPath, libraryOfUnit, undecidedCollections } from './libraries'

describe(libraryOfPath.name, () => {
  it('recognises npm and Foundry paths of a library', () => {
    expect(
      libraryOfPath('@openzeppelin/contracts/proxy/Proxy.sol', 'optimism'),
    ).toEqual('OpenZeppelin')
    expect(
      libraryOfPath(
        'lib/openzeppelin-contracts-upgradeable/contracts/access/OwnableUpgradeable.sol',
        'optimism',
      ),
    ).toEqual('OpenZeppelin')
    expect(
      libraryOfPath(
        'lib/openzeppelin-contracts-v4/contracts/A.sol',
        'optimism',
      ),
    ).toEqual('OpenZeppelin')
    expect(libraryOfPath('lib/solady/src/utils/LibClone.sol', 'x')).toEqual(
      'Solady',
    )
    expect(
      libraryOfPath(
        'node_modules/@rari-capital/solmate/src/auth/Owned.sol',
        'x',
      ),
    ).toEqual('solmate')
  })

  it('finds a library nested in another dependency', () => {
    expect(
      libraryOfPath(
        'era-contracts/lib/murky/lib/openzeppelin-contracts/contracts/utils/cryptography/ECDSA.sol',
        'zksync2',
      ),
    ).toEqual('OpenZeppelin')
  })

  it('ignores empty path segments', () => {
    expect(
      libraryOfPath(
        '@openzeppelin/contracts-upgradeable//utils/math/MathUpgradeable.sol',
        'zksync2',
      ),
    ).toEqual('OpenZeppelin')
  })

  it("keeps a project's own packages and vendored copies as its own", () => {
    for (const path of [
      '@arbitrum/nitro-contracts/src/bridge/IBridge.sol',
      '@eth-optimism/contracts/libraries/bridge/OVM_CrossDomainEnabled.sol',
      'node_modules/@aztec/l1-artifacts/Rollup.sol',
      'src/vendor/AddressAliasHelper.sol',
      'system-contracts/contracts/openzeppelin/utils/Address.sol',
      'src/dispute/lib/Types.sol',
      'GovernanceToken.sol',
    ]) {
      expect(libraryOfPath(path, 'x')).toEqual(undefined)
    }
  })

  it('matches whole segments only', () => {
    expect(libraryOfPath('mylib/solady/A.sol', 'x')).toEqual(undefined)
    expect(
      libraryOfPath('lib/openzeppelin-contracts-acme/contracts/A.sol', 'x'),
    ).toEqual(undefined)
    expect(libraryOfPath('lib/solady-fork/src/A.sol', 'x')).toEqual(undefined)
  })

  it('never hides a project from itself', () => {
    const path = 'lib/safe-contracts/contracts/Safe.sol'
    expect(libraryOfPath(path, 'optimism')).toEqual('Safe')
    expect(libraryOfPath(path, 'safe')).toEqual(undefined)
  })
})

describe(libraryOfUnit.name, () => {
  const library = 'lib/solady/src/utils/LibString.sol'
  const own = 'src/libs/LibString.sol'

  it('takes one library file that declares the same body', () => {
    expect(libraryOfUnit({ same: [library], named: [] }, 'x')).toEqual('Solady')
    expect(
      libraryOfUnit({ same: [own, library, 'Flattened.sol'], named: [] }, 'x'),
    ).toEqual('Solady')
    expect(libraryOfUnit({ same: [library], named: [own] }, 'x')).toEqual(
      'Solady',
    )
  })

  it('needs every file to be a library file when found by name only', () => {
    expect(libraryOfUnit({ same: [], named: [library] }, 'x')).toEqual('Solady')
    expect(libraryOfUnit({ same: [], named: [library, own] }, 'x')).toEqual(
      undefined,
    )
    expect(libraryOfUnit({ same: [own], named: [library] }, 'x')).toEqual(
      undefined,
    )
  })

  it('is undefined for a unit without a known path', () => {
    expect(libraryOfUnit({ same: [], named: [] }, 'x')).toEqual(undefined)
  })
})

describe(undecidedCollections.name, () => {
  it('names library collections that are neither linked nor counted', () => {
    expect(
      undecidedCollections({
        collections: {
          p: { name: 'P', kind: 'project' },
          '_libs/openzeppelin': { name: 'OpenZeppelin', kind: 'library' },
          '_libs/sp1': { name: 'SP1', kind: 'library' },
          '_libs/new': { name: 'New', kind: 'library' },
        },
      }),
    ).toEqual(['_libs/new'])
  })
})

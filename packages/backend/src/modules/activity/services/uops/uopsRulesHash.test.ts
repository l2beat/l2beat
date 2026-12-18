import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect } from 'earl'
import { transformSync } from 'esbuild'
import { UOPS_RULES_HASH } from './uopsRulesHash'

describe('UOPS_RULES_HASH', () => {
  it('matches the deployed counting sources', () => {
    const shared = resolve(__dirname, '../../../../../../shared/src/uops')
    const hash = createHash('sha256')
    for (const file of readdirSync(shared, {
      recursive: true,
      encoding: 'utf8',
    }).sort()) {
      if (file.endsWith('.ts') && !file.endsWith('.test.ts'))
        hash
          .update(file)
          .update('\0')
          .update(code(resolve(shared, file)))
          .update('\0')
    }
    for (const file of [
      resolve(__dirname, 'RpcUopsAnalyzer.ts'),
      // The one file the rules import from outside their folder
      resolve(shared, '../tools/BinaryReader.ts'),
      // What a project's count adjustment does to a counted block
      resolve(__dirname, '../../utils/assessCount.ts'),
      resolve(__dirname, '../txs/BlockTxsCountService.ts'),
    ]) {
      hash.update(code(file))
    }
    expect(hash.digest('hex')).toEqual(UOPS_RULES_HASH)
  })
})

/**
 * The code without comments, types and formatting. A new digest stops every
 * unfinished backfill, so an edit that cannot change a count must not make one.
 */
function code(path: string) {
  return transformSync(readFileSync(path, 'utf8'), {
    loader: 'ts',
    target: 'esnext',
    minifyWhitespace: true,
    legalComments: 'none',
  }).code
}

import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect } from 'earl'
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
          .update(readFileSync(resolve(shared, file)))
          .update('\0')
    }
    hash.update(readFileSync(resolve(__dirname, 'RpcUopsAnalyzer.ts')))
    expect(hash.digest('hex')).toEqual(UOPS_RULES_HASH)
  })
})

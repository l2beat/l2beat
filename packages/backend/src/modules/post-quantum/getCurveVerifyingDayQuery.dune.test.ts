import { Logger } from '@l2beat/backend-tools'
import { DuneClient, DuneQueryService, HttpClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { expect } from 'earl'
import { getCurveVerifyingDayQuery } from './getCurveVerifyingDayQuery'
import { MODEXP_CASES } from './modexp.testData'

// Explicit opt-in only. One billed Dune execution, using VALUES instead of chain data.
const apiKey = process.env.POST_QUANTUM_DUNE_TEST_KEY
if (apiKey) {
  it('rejects swapped and anonymous children and samples the MODEXP fixtures on Dune', async () => {
    const dune = new DuneQueryService({
      logger: Logger.SILENT,
      duneClient: new DuneClient({ http: new HttpClient(), apiKey }),
    })
    const [row] = await dune.query(
      fixtureQuery(),
      'medium',
      v.array(
        v.object({
          missing_blocks: v.array(v.number()),
          transactions: v.number(),
          check_block: v.number(),
          check_block_hashes: v.array(v.string()),
        }),
      ),
    )
    expect(row.missing_blocks).toEqual([2, 3])
    expect(row.transactions).toEqual(MODEXP_CASES.length)
    expect(row.check_block).toEqual(1)
    expect(row.check_block_hashes.sort()).toEqual(
      MODEXP_CASES.flatMap(({ expected }, i) =>
        expected ? [hash(i)] : [],
      ).sort(),
    )
  }).timeout(120_000)
}

function hash(i: number) {
  return `0x${i.toString(16).padStart(2, '0')}`
}

function fixtureQuery() {
  // Block 2 loses A's child and duplicates B's. Block 3 loses only A's
  // child hash. Both keep the expected root count, child count and gas.
  const calls = [
    ...MODEXP_CASES.map(({ input }, i) => `(1, ${i}, ${hash(i)}, 5, ${input})`),
    '(2, 1, 0x01, 2, 0x00)',
    '(2, 1, 0x01, 2, 0x00)',
    '(3, 0, null, 1, 0x00)',
    '(3, 1, 0x01, 2, 0x00)',
  ]
  const sql = getCurveVerifyingDayQuery(
    { day: UnixTime(0), firstBlock: 1, lastBlock: 3 },
    2,
  )
  return sql.replaceAll('ethereum.', 'fixture_').replace(
    'with day_blocks',
    `with
fixture_blocks as (
  select number, date '1970-01-01' as date, gas_used
  from (values (1, ${MODEXP_CASES.length}), (2, 2), (3, 2)) b(number, gas_used)
),
fixture_transactions as (
  select number as block_number, date as block_date, 1 as gas_used, 'Legacy' as type, tx_index
  from fixture_blocks cross join unnest(sequence(0, gas_used - 1)) t(tx_index)
),
fixture_traces as (
  select block_number, block_date, tx_index, array[] as trace_address, 1 as sub_traces,
    null as tx_hash, 'call' as type, cast(null as varchar) as error, null as "to", null as input
  from fixture_transactions
  union all
  select n, date '1970-01-01', i, array[0], 0, h, 'call', null,
    from_hex(lpad(cast(addr as varchar), 40, '0')), data
  from (values ${calls.join(', ')}) c(n, i, h, addr, data)
),
day_blocks`,
  )
}

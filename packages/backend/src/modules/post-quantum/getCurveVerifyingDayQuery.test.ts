import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getCurveVerifyingDayQuery } from './getCurveVerifyingDayQuery'

describe(getCurveVerifyingDayQuery.name, () => {
  const sql = getCurveVerifyingDayQuery(
    {
      day: UnixTime.fromDate(new Date('2026-11-13T00:00:00Z')),
      firstBlock: 26_402_310,
      lastBlock: 26_409_492,
    },
    26_406_429,
  )

  it('reads only the day, by partition and by block', () => {
    expect(sql).toInclude(
      "where date = date '2026-11-13' and number between 26402310 and 26409492",
    )
    expect(sql).toInclude('unnest(sequence(26402310, 26409492))')
    const tables = sql.match(/from ethereum\.\w+/g) ?? []
    const bounded =
      sql.match(
        /where block_date = date '2026-11-13' and block_number between 26402310 and 26409492/g,
      ) ?? []
    // The headers are read twice: the range's, and the date's to count them
    expect(bounded.length).toEqual(tables.length - 2)
  })

  it('takes a block whose header Dune has twice as not whole', () => {
    expect(sql).toInclude('count(*) as headers')
    expect(sql).toInclude('coalesce(b.headers, 0) = 1 as header')
  })

  it('counts the blocks Dune has for the date, whatever the range', () => {
    expect(sql).toMatchRegex(
      /count\(distinct number\) as integer\)\s+from ethereum\.blocks\s+where date = date '2026-11-13'\s+\) as day_blocks/,
    )
  })

  it('sums only the blocks it has whole, listing 101 of the others at most', () => {
    expect(sql).toInclude('sum(txs) filter (where complete)')
    expect(sql).toInclude('sum(curve_txs) filter (where complete)')
    expect(sql).toInclude(
      'array_agg(number order by number) filter (where not complete), 1, 101)',
    )
    expect(sql).toInclude('filter (where complete and number = 26406429)')
  })

  it('takes a failed call by its own error: success is false inside a reverted parent', () => {
    expect(sql).toInclude('and error is null')
    expect(sql).not.toInclude('success')
  })

  it('counts calls only: a self-destruct names its beneficiary without calling it', () => {
    expect(sql).toInclude("and type = 'call'")
  })
})

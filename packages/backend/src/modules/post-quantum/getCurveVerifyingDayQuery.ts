import { UnixTime } from '@l2beat/shared-pure'

export interface CurveVerifyingDayQueryInput {
  /** Start of the UTC day */
  day: UnixTime
  firstBlock: number
  lastBlock: number
}

/**
 * ecrecover (0x01), modexp (0x05), BN254 (0x06 to 0x08), KZG point evaluation
 * (0x0a), BLS12-381 (0x0b to 0x11) and P256VERIFY (0x100)
 */
export const PRECOMPILES = [1, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 256]

/** Moduli that make a modexp call curve arithmetic, without leading zeros */
export const CURVE_MODULI = [
  // BN254 base field and scalar field
  '30644e72e131a029b85045b68181585d97816a916871ca8d3c208c16d87cfd47',
  '30644e72e131a029b85045b68181585d2833e84879b9709143e1f593f0000001',
  // secp256k1 base field and group order
  'fffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f',
  'fffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141',
  // P-256 base field and group order
  'ffffffff00000001000000000000000000000000ffffffffffffffffffffffff',
  'ffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551',
  // ed25519 base field and group order
  '7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed',
  '1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed',
  // BLS12-381 base field and scalar field
  '1a0111ea397fe69a4b1ba7b6434bacd764774b84f38512bf6730d2a0f6b0f6241eabfffeb153ffffb9feffffffffaaab',
  '73eda753299d7d483339d80809a1d80553bda402fffe5bfeffffffff00000001',
]

/** RSA keys of 1024 bits and more; smaller moduli are other arithmetic */
export const RSA_MIN_MODULUS_BYTES = 128

/**
 * The most blocks of a day Dune lacks that are read from a node. A block's
 * trace is about 1 MB, so this bounds a day's reads at about 100 MB; more
 * means Dune has not loaded the day yet, which waiting fixes
 */
export const MAX_NODE_BLOCKS = 100

/**
 * The day's transactions, and those with at least one call from inside the
 * EVM, that did not itself fail, to a precompile verifying elliptic-curve or
 * RSA cryptography: the rules of research's census (pq-census scan.ts and
 * aggregate.ts), but for a self-destruct that names a precompile as its
 * beneficiary, which calls nothing. A call that failed is `error is not null`;
 * `success` is also false for a call that worked inside a parent that reverted.
 *
 * They sum only the blocks Dune has whole: its header, once, all its transactions
 * (their gas adds up to the block's, as Dune has lost a block's transactions
 * and kept its header and traces, block 26406452), a root trace per
 * transaction, and every trace those roots say they have. The others are
 * listed, `MAX_NODE_BLOCKS + 1` at most, to be read elsewhere.
 *
 * With them, the same two figures for `checkBlock` alone, null when Dune
 * hasn't got it whole, and `day_blocks`: the blocks Dune has for the date,
 * whatever their number, to tell a block range that stops short of the day.
 *
 * The curve calls and the check are separate scans of the traces, so `input`
 * is read only for the precompile calls.
 */
export function getCurveVerifyingDayQuery(
  input: CurveVerifyingDayQueryInput,
  checkBlock: number,
): string {
  // Dates are partitions, so they keep the scan to the day; blocks decide.
  const date = `date '${UnixTime.toYYYYMMDD(input.day)}'`
  const blocks = `between ${input.firstBlock} and ${input.lastBlock}`
  const precompiles = PRECOMPILES.map(
    (n) => `0x${n.toString(16).padStart(40, '0')}`,
  ).join(',\n      ')
  const moduli = CURVE_MODULI.map((m) => `'${m}'`).join(',\n      ')
  // Lengths are the low 4 bytes of each 32-byte word, and a short input is not
  // zero-padded: kept identical to research's scan.ts
  const length = (offset: number) =>
    `case when n = 5 and bytearray_length(input) >= 96 then bytearray_to_bigint(bytearray_substring(input, ${offset}, 4)) end`
  return `
with day_blocks as (
  select number from unnest(sequence(${input.firstBlock}, ${input.lastBlock})) as s(number)
),
b as (
  select number, count(*) as headers, max(gas_used) as gas_used
  from ethereum.blocks
  where date = ${date} and number ${blocks}
  group by 1
),
t as (
  select block_number, count(*) as txs, sum(gas_used) as gas
  from ethereum.transactions
  where block_date = ${date} and block_number ${blocks}
  group by 1
),
tr as (
  select block_number, count(*) as trace_rows,
    count_if(cardinality(trace_address) = 0) as roots,
    sum(sub_traces) as children
  from ethereum.traces
  where block_date = ${date} and block_number ${blocks}
  group by 1
),
calls as (
  select block_number, tx_hash,
    bytearray_to_bigint(bytearray_substring("to", 19, 2)) as n,
    input
  from ethereum.traces
  where block_date = ${date} and block_number ${blocks}
    and cardinality(trace_address) > 0
    and type = 'call'
    and error is null
    and "to" in (
      ${precompiles}
    )
),
lengths as (
  select *,
    ${length(29)} as base_len,
    ${length(61)} as exp_len,
    ${length(93)} as mod_len
  from calls
),
curve_calls as (
  select block_number, tx_hash
  from lengths
  where n <> 5
    or mod_len >= ${RSA_MIN_MODULUS_BYTES}
    or (mod_len between 1 and 64 and lower(ltrim(to_hex(bytearray_substring(input, cast(97 + base_len + exp_len as integer), cast(mod_len as integer))), '0')) in (
      ${moduli}
    ))
),
cv as (
  select block_number, count(distinct tx_hash) as curve_txs
  from curve_calls
  group by 1
),
per_block as (
  select d.number,
    coalesce(b.headers, 0) = 1 as header,
    coalesce(t.txs, 0) as txs,
    coalesce(cv.curve_txs, 0) as curve_txs,
    coalesce(t.gas, 0) = b.gas_used as gas_ok,
    coalesce(tr.roots, 0) = coalesce(t.txs, 0) as roots_ok,
    coalesce(tr.trace_rows, 0) = coalesce(tr.roots, 0) + coalesce(tr.children, 0) as children_ok
  from day_blocks d
  left join b on b.number = d.number
  left join t on t.block_number = d.number
  left join tr on tr.block_number = d.number
  left join cv on cv.block_number = d.number
),
checked as (
  select *, coalesce(header and gas_ok and roots_ok and children_ok, false) as complete
  from per_block
)
select
  cast(count_if(header) as integer) as blocks,
  cast(count_if(header and not gas_ok) as integer) as gas_mismatch_blocks,
  cast(count_if(not roots_ok) as integer) as roots_mismatch_blocks,
  cast(count_if(not children_ok) as integer) as children_mismatch_blocks,
  slice(array_agg(number order by number) filter (where not complete), 1, ${MAX_NODE_BLOCKS + 1}) as missing_blocks,
  cast(coalesce(sum(txs) filter (where complete), 0) as integer) as transactions,
  cast(coalesce(sum(curve_txs) filter (where complete), 0) as integer) as curve_verifying_transactions,
  cast(max(txs) filter (where complete and number = ${checkBlock}) as integer) as check_block_transactions,
  cast(max(curve_txs) filter (where complete and number = ${checkBlock}) as integer) as check_block_curve_verifying_transactions,
  (
    select array_agg(distinct type)
    from ethereum.transactions
    where block_date = ${date} and block_number ${blocks}
  ) as tx_types,
  (
    select cast(count(distinct number) as integer)
    from ethereum.blocks
    where date = ${date}
  ) as day_blocks
from checked
`
}

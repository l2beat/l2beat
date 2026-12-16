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

/** A size heuristic, measured in significant bytes. It cannot prove RSA use. */
export const RSA_MIN_MODULUS_BYTES = 128

/**
 * The most blocks of a day Dune lacks that are read from a node. A block's
 * trace is about 1 MB, so this bounds a day's reads at about 100 MB; more
 * means Dune has not loaded the day yet, which waiting fixes
 */
export const MAX_NODE_BLOCKS = 100

/**
 * Count a transaction once for any qualifying internal call without its own
 * error. A later revert can make success false even when the call worked.
 * Keep the trace integrity scan separate so only candidate calls read input.
 *
 * The header gas check catches lost transactions (e.g. block 26406452).
 * Revisit it before Glamsterdam, when receipt and header gas can diverge.
 * Each child contributes its transaction index once, as does its parent
 * for each reported child. Comparing these sums catches a missing child
 * offset by a duplicate in another transaction without grouping all paths.
 * Same-transaction replacements and cancelling errors can still pass.
 */
export function getCurveVerifyingDayQuery(
  input: CurveVerifyingDayQueryInput,
  checkBlock?: number,
): string {
  // Dates are partitions, so they keep the scan to the day; blocks decide.
  const date = `date '${UnixTime.toYYYYMMDD(input.day)}'`
  const blocks = `between ${input.firstBlock} and ${input.lastBlock}`
  const precompiles = PRECOMPILES.map(
    (n) => `0x${n.toString(16).padStart(40, '0')}`,
  ).join(',\n      ')
  const moduli = CURVE_MODULI.map((m) => `'${m}'`).join(',\n      ')
  // MODEXP right-pads missing bytes (EIP-198). After trimming zero nibbles,
  // round up to whole bytes for the RSA size heuristic.
  // Successful MODEXP calls after Fusaka have lengths <= 1024 (EIP-7823).
  // A truncated header leaves no significant modulus bytes.
  const length = (offset: number) =>
    `case when n = 5 and bytearray_length(input) >= 96 then cast(bytearray_to_bigint(bytearray_substring(input, ${offset}, 4)) as integer) end`
  // Search forward from the preferred sample, wrapping at midnight. The
  // ordering is unique, so all three min_by calls select the same block.
  const sample =
    checkBlock === undefined
      ? 'null'
      : `case when number >= ${checkBlock} then number else number + ${input.lastBlock - input.firstBlock + 1} end`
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
  select block_number,
    count_if(cardinality(trace_address) = 0) as roots,
    sum(if(cardinality(trace_address) = 0, tx_index, 0)) as root_indices,
    count(*) = count(tx_index) and count(*) = count(sub_traces)
      and count(*) = count(trace_address)
      and count_if(cardinality(trace_address) > 0) = sum(sub_traces)
      and sum(if(cardinality(trace_address) > 0, tx_index, 0)) = sum(tx_index * sub_traces) as children_ok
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
moduli as (
  select block_number, tx_hash, n,
    case when mod_len > 0 then lower(ltrim(rpad(
      to_hex(bytearray_substring(input, 97 + base_len + exp_len, mod_len)),
      2 * mod_len, '0'
    ), '0')) end as modulus
  from lengths
),
curve_calls as (
  select distinct block_number, tx_hash
  from moduli
  where n <> 5 or (length(modulus) + 1) / 2 >= ${RSA_MIN_MODULUS_BYTES}
    or modulus in (
      ${moduli}
    )
),
cv as (
  select block_number, count(*) as curve_txs, count(tx_hash) = count(*) as hashes_ok,
    ${checkBlock === undefined ? 'cast(null as array(varbinary))' : 'array_agg(tx_hash)'} as hashes
  from curve_calls
  group by 1
),
per_block as (
  select d.number,
    coalesce(b.headers, 0) = 1 as header,
    coalesce(t.txs, 0) as txs,
    coalesce(cv.curve_txs, 0) as curve_txs,
    coalesce(cv.hashes, array[]) as hashes,
    coalesce(t.gas, 0) = b.gas_used as gas_ok,
    -- The root indices run from 0 to txs - 1.
    coalesce(tr.roots, 0) = coalesce(t.txs, 0)
      and coalesce(tr.root_indices, 0) = coalesce(t.txs * (t.txs - 1) / 2, 0) as roots_ok,
    coalesce(tr.children_ok, true) and coalesce(cv.hashes_ok, true) as children_ok
  from day_blocks d
  left join b on b.number = d.number
  left join t on t.block_number = d.number
  left join tr on tr.block_number = d.number
  left join cv on cv.block_number = d.number
),
checked as (
  select *, coalesce(header and gas_ok and roots_ok and children_ok, false) as complete,
    ${sample} as sample_order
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
  min_by(number, sample_order) filter (where complete) as check_block,
  min_by(txs, sample_order) filter (where complete) as check_block_transactions,
  transform(min_by(hashes, sample_order) filter (where complete), h -> concat('0x', lower(to_hex(h)))) as check_block_hashes,
  (
    select array_agg(distinct type)
    from ethereum.transactions
    where block_date = ${date} and block_number ${blocks}
  ) as tx_types
from checked
`
}

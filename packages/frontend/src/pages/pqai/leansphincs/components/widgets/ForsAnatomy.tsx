import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { useMemo, useState } from 'react'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { concatBytes, toHex } from '../../crypto/bytes'
import {
  FORS_HEIGHT,
  FORS_TREES,
  N,
  PREFIX_LEN,
  permutations,
  TREE_OPENING_SIZE,
} from '../../crypto/constants'
import { digestIndex, digestLeaves } from '../../crypto/digest'
import { keccak256 } from '../../crypto/keccak'
import { ForsDigest } from './ForsDigest'
import { ForsForest } from './ForsForest'
import { Field, MetricTile, Pill, WidgetFrame } from './ui'

const MESSAGES = [
  'Send 1 ETH to Alice',
  'Swap 500 USDC for ETH',
  'Approve Uniswap router',
  'Vote yes on proposal #42',
  'Bridge 2 ETH to Arbitrum',
]

/** Fixed bytes 20–23 (tree 1, leaf 10 -> idx 42) so all demo messages land on the same FORS instance. */
const DEMO_IDX_BYTES = new Uint8Array([0x00, 0x00, 0x01, 0x0a])

const FORS_BYTES = FORS_TREES * TREE_OPENING_SIZE
const FORS_ROOTS_PERMS = permutations(PREFIX_LEN + FORS_TREES * N)
const FORS_VERIFY_PERMS = FORS_TREES * (1 + FORS_HEIGHT) + FORS_ROOTS_PERMS

/** Interactive diagram of one FORS instance: 32-byte digest -> 16 × 10-bit slices -> 16 trees -> 18-byte FORS public key. */
export function ForsAnatomy() {
  const [messageIdx, setMessageIdx] = useState(0)
  const message = MESSAGES[messageIdx] ?? MESSAGES[0] ?? 'Send 1 ETH to Alice'

  const { digest, leaves, idx } = useMemo(() => {
    const d = new Uint8Array(
      keccak256(
        concatBytes(
          new TextEncoder().encode('leanSPHINCS-fors-demo:'),
          new TextEncoder().encode(message),
        ),
      ),
    )
    d.set(DEMO_IDX_BYTES, 20)
    return { digest: d, leaves: digestLeaves(d), idx: digestIndex(d) }
  }, [message])

  const forsFirst5Hex = toHex(digest.subarray(0, 5))
  const forsRestHex = toHex(digest.subarray(5, 20)).slice(2)
  const idxHex = toHex(digest.subarray(20, 24)).slice(2)
  const unusedHex = toHex(digest.subarray(24, 32)).slice(2)

  return (
    <WidgetFrame
      title="How one FORS instance signs a 32-byte message digest"
      hint={`Uses a demo Keccak-256 digest with bytes 20–23 held fixed on one FORS instance (idx ${idx}) so only the 160 FORS leaf-selection bits in bytes 0–19 vary. Every message landing on this instance opens different leaves yet climbs to the same 16 tree roots and 18-byte FORS public key.`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Pill
          variant="primary"
          onClick={() => setMessageIdx((i) => (i + 1) % MESSAGES.length)}
        >
          Hash another message
        </Pill>
        <span className="font-mono text-label-value-13 text-secondary">
          “{message}”
        </span>
      </div>

      <div className="flex flex-col gap-3 rounded-md bg-surface-primary p-3">
        <Field
          label="32-byte Keccak-256 demo digest"
          detail={`bytes 0–19 FORS leaves${DOT_SEPARATOR}bytes 20–23 fixed idx ${idx}${DOT_SEPARATOR}bytes 24–31 unused`}
        >
          <code className="break-all font-mono text-[0.8125rem] leading-5">
            <span className="rounded-sm bg-brand/15 px-0.5 font-semibold text-brand">
              {forsFirst5Hex}
            </span>
            <span className="font-semibold text-brand">{forsRestHex}</span>
            <span className="font-semibold text-primary">{idxHex}</span>
            <span className="text-secondary">{unusedHex}</span>
          </code>
        </Field>

        <ForsDigest digest={digest} leaves={leaves} />
      </div>

      <ForsForest leaves={leaves} />

      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-label-value-13">
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="size-2.5 rounded-full bg-brand" />
          <span>Revealed leaf secret &amp; climbing path</span>
        </li>
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="size-2.5 rounded-full bg-primary" />
          <span>10 Merkle siblings per tree</span>
        </li>
      </ul>

      <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <MetricTile
          label="One tree opening"
          value={`${TREE_OPENING_SIZE} B`}
          note={`1 secret (${N} B) + 10 siblings (${10 * N} B)`}
        />
        <MetricTile
          label={`All ${FORS_TREES} trees`}
          value={`${formatNumberWithCommas(FORS_BYTES)} B`}
          note={`${FORS_TREES} × ${TREE_OPENING_SIZE} B (56% of the signature)`}
        />
        <MetricTile
          label="Verification work"
          value={`${FORS_VERIFY_PERMS} perms`}
          note={`${FORS_TREES} × ${1 + FORS_HEIGHT} tree hashes + ${FORS_ROOTS_PERMS} root compression`}
        />
      </dl>
    </WidgetFrame>
  )
}

import { toHex } from '../../crypto/bytes'

/** The digest's first 5 bytes bit by bit: 40 bits, so the slices of trees 0 to 3. */
export function ForsDigest({
  digest,
  leaves,
}: {
  digest: Uint8Array
  leaves: number[]
}) {
  const first10Nibbles = toHex(digest.subarray(0, 5)).slice(2).split('')
  const first40Bits = first10Nibbles.flatMap((nibble) =>
    Number.parseInt(nibble, 16).toString(2).padStart(4, '0').split(''),
  )
  return (
    <div className="overflow-x-auto border-divider border-t pt-2.5">
      <p className="mb-1.5 text-label-value-12 text-secondary">
        Zooming into the highlighted first 5 bytes (40 bits = Trees 0–3, the
        first 4 of 17 trees across the first 170 bits of bytes 0–21):
      </p>
      <div className="grid min-w-[520px] grid-cols-[repeat(40,minmax(12px,1fr))] gap-y-1 text-center font-mono">
        {/* Row 1: 10 hex digits (each spans 4 bit columns) */}
        {first10Nibbles.map((nibble, i) => (
          <span
            key={`hex-${i}`}
            style={{ gridColumn: `${i * 4 + 1} / span 4`, gridRow: 1 }}
            className="mx-0.5 rounded-[2px] bg-surface-secondary py-0.5 font-semibold text-[11px] text-primary"
          >
            {nibble}
          </span>
        ))}
        {/* Row 2: 40 individual bits, tinted in alternating 10-bit FORS chunks */}
        {first40Bits.map((bit, i) => {
          const treeIdx = Math.floor(i / 10)
          const even = treeIdx % 2 === 0
          return (
            <span
              key={`bit-${i}`}
              style={{ gridColumn: i + 1, gridRow: 2 }}
              className={
                even
                  ? 'bg-brand py-0.5 text-[10px] text-white first:rounded-l-[2px]'
                  : 'bg-brand/55 py-0.5 text-[10px] text-primary'
              }
            >
              {bit}
            </span>
          )
        })}
        {/* Row 3: 4 FORS leaf indices (each spans 10 bit columns) */}
        {[0, 1, 2, 3].map((treeIdx) => (
          <span
            key={`leaf-${treeIdx}`}
            style={{
              gridColumn: `${treeIdx * 10 + 1} / span 10`,
              gridRow: 3,
            }}
            className="mx-0.5 rounded-[2px] bg-brand/10 py-0.5 font-sans text-[10.5px] text-primary"
          >
            <span className="font-semibold">T{treeIdx}</span> →{' '}
            <span className="font-mono font-semibold text-brand">
              #{leaves[treeIdx]}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

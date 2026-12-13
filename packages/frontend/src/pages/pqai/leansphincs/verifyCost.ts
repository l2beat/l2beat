import {
  CHAIN_HASHES,
  COUNTER_LEN,
  DIGEST_CALLS,
  FORS_HEIGHT,
  FORS_TREES,
  FRAMED_LEN,
  HEIGHT,
  LAYERS,
  N,
  PREFIX_LEN,
  permutations,
  V,
} from './crypto/constants'

/** The 829 permutations of one valid verification, grouped as `VERIFY_PERMUTATIONS` counts them. */
export const VERIFY_COST: {
  label: string
  detail: string
  permutations: number
}[] = [
  {
    label: 'Digest',
    detail: '1 call of 132 bytes',
    permutations: DIGEST_CALLS * permutations(3 * N + FRAMED_LEN),
  },
  {
    label: 'FORS trees',
    detail: '16 leaves and 160 nodes',
    permutations:
      FORS_TREES *
      (permutations(PREFIX_LEN + N) +
        FORS_HEIGHT * permutations(PREFIX_LEN + 2 * N)),
  },
  {
    label: 'FORS public key',
    detail: '1 call of 328 bytes',
    permutations: permutations(PREFIX_LEN + FORS_TREES * N),
  },
  {
    label: 'Encodings',
    detail: '1 call of 62 bytes per layer',
    permutations: LAYERS * permutations(PREFIX_LEN + N + COUNTER_LEN),
  },
  {
    label: 'Chain steps',
    detail: '200 steps per layer',
    permutations: LAYERS * CHAIN_HASHES * permutations(PREFIX_LEN + N),
  },
  {
    label: 'One-time key leaves',
    detail: '688 bytes, 1 per layer',
    permutations: LAYERS * permutations(PREFIX_LEN + V * N),
  },
  {
    label: 'Hypertree paths',
    detail: '5, 5 and 18 nodes',
    permutations: HEIGHT * permutations(PREFIX_LEN + 2 * N),
  },
]

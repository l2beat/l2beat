import {
  CHAIN_HASHES,
  COUNTER_LEN,
  DIGEST_CALLS,
  FORS_HEIGHT,
  FORS_TREES,
  HEIGHT,
  LAYERS,
  MESSAGE_LEN,
  N,
  PREFIX_LEN,
  permutations,
  V,
} from './crypto/constants'

/** The permutations of one verification, grouped as `VERIFY_PERMUTATIONS` counts them. */
export const VERIFY_COST: {
  label: string
  detail: string
  permutations: number
}[] = [
  {
    label: 'Digest',
    detail: '2 calls of 84 bytes',
    permutations:
      DIGEST_CALLS * permutations(3 * N + MESSAGE_LEN + COUNTER_LEN),
  },
  {
    label: 'FORS trees',
    detail: '24 leaves and 240 nodes',
    permutations:
      FORS_TREES *
      (permutations(PREFIX_LEN + N) +
        FORS_HEIGHT * permutations(PREFIX_LEN + 2 * N)),
  },
  {
    label: 'FORS public key',
    detail: '432 bytes',
    permutations: permutations(PREFIX_LEN + FORS_TREES * N),
  },
  {
    label: 'Encodings',
    detail: '1 per layer',
    permutations: LAYERS * permutations(PREFIX_LEN + N + COUNTER_LEN),
  },
  {
    label: 'Chain steps',
    detail: '64 per layer',
    permutations: LAYERS * CHAIN_HASHES,
  },
  {
    label: 'One-time key leaves',
    detail: '1,072 bytes, 1 per layer',
    permutations: LAYERS * permutations(PREFIX_LEN + V * N),
  },
  {
    label: 'Hypertree paths',
    detail: '8, 8 and 10 nodes',
    permutations: HEIGHT * permutations(PREFIX_LEN + 2 * N),
  },
]

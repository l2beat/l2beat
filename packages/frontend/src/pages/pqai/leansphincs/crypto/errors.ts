/**
 * Every way an operation rejects its input (`Errors.lean`). Bytes that do not
 * parse are a caller error and throw; a well-formed signature that does not
 * verify is an ordinary `false`.
 */

import { MESSAGE_LEN, PUB_KEY_SIZE, SEED_LEN, SIG_SIZE } from './constants'
import { type Layer, layerNumber } from './types'

export type SphincsErrorKind =
  | 'noAdmissibleEncoding'
  | 'badPublicKeySize'
  | 'badSignatureSize'
  | 'badSeedSize'
  | 'badMessageSize'

/** `SphincsError.code`: one stable code per kind. */
export const SPHINCS_ERROR_CODE: Record<SphincsErrorKind, number> = {
  noAdmissibleEncoding: 1,
  badPublicKeySize: 2,
  badSignatureSize: 3,
  badSeedSize: 4,
  badMessageSize: 5,
}

export class SphincsError extends Error {
  readonly code: number

  constructor(
    readonly kind: SphincsErrorKind,
    /** The byte length received, for the size errors. */
    readonly actual?: number,
    /** The layer that found no codeword, for `noAdmissibleEncoding`. */
    readonly layer?: Layer,
  ) {
    super(sphincsErrorMessage(kind, actual, layer))
    this.name = 'SphincsError'
    this.code = SPHINCS_ERROR_CODE[kind]
  }
}

/** `SphincsError.message`. */
function sphincsErrorMessage(
  kind: SphincsErrorKind,
  actual: number | undefined,
  layer: Layer | undefined,
): string {
  switch (kind) {
    case 'noAdmissibleEncoding':
      return `no codeword within the counter limit on layer ${layer ? layerNumber(layer) : '?'}`
    case 'badPublicKeySize':
      return `bad public key size: ${actual}, expected ${PUB_KEY_SIZE}`
    case 'badSignatureSize':
      return `bad signature size: ${actual}, expected ${SIG_SIZE}`
    case 'badSeedSize':
      return `bad seed size: ${actual}, expected ${SEED_LEN}`
    case 'badMessageSize':
      return `bad message size: ${actual}, expected ${MESSAGE_LEN}`
  }
}

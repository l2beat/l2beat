import { utils } from 'ethers'

// ethers does not export these
type Reader = ReturnType<utils.AbiCoder['_getReader']>
type Coder = ReturnType<utils.AbiCoder['_getCoder']>

/**
 * Decodes like ethers, with a budget of bytes for one decode: the length of
 * the data. A decode that asks for more throws.
 *
 * Encoders write each value once, so what they write always fits. The budget
 * has no slack, so the calls in a call are never longer together than the call
 * itself, at any depth.
 */
class BoundedAbiCoder extends utils.AbiCoder {
  /**
   * A list that does not decode ends the decode. ethers would keep the error
   * as its value and read on, and the budget does not cover what ethers sets
   * up for the entries of a list before it reads them.
   */
  override _getCoder(param: utils.ParamType): Coder {
    const coder = super._getCoder(param)
    if (param.baseType === 'array') {
      const decode = coder.decode.bind(coder)
      coder.decode = (reader) => {
        try {
          return decode(reader)
        } catch (error) {
          throw final(error)
        }
      }
    }
    return coder
  }

  override _getReader(data: Uint8Array, allowLoose?: boolean): Reader {
    const budget = { left: data.length }
    return boundReader(super._getReader(data, allowLoose), data, budget)
  }
}

const boundedAbiCoder = new BoundedAbiCoder()

/** An Interface with the limit on what one decode reads */
export class BoundedInterface extends utils.Interface {
  static override getAbiCoder(): utils.AbiCoder {
    return boundedAbiCoder
  }
}

/** `defaultAbiCoder.decode` with the limit on what one decode reads */
export function decodeParameters(types: string[], data: string): utils.Result {
  return boundedAbiCoder.decode(types, data)
}

/** The reader and those it makes for nested values share one budget */
function boundReader(
  original: Reader,
  data: Uint8Array,
  budget: { left: number },
): Reader {
  const reader: Reader = Object.create(original, {
    // The original copies the rest of the data for every nested value
    _data: { value: data },
    _offset: { value: 0, writable: true },
  })
  // Every read ends here, a word's as well
  reader.readBytes = (length, loose) => {
    if (length > budget.left) {
      throw final('Reads more than the data holds')
    }
    budget.left -= length
    return original.readBytes.call(reader, length, loose)
  }
  reader.subReader = (offset) =>
    boundReader(original, data.subarray(reader._offset + offset), budget)
  return reader
}

/** With any other code ethers keeps the error as the value and reads on */
function final(cause: unknown): Error {
  return Object.assign(new Error('Cannot decode', { cause }), {
    code: utils.Logger.errors.BUFFER_OVERRUN,
  })
}

import { base32nopad, base58 } from '@scure/base'
import { createHash } from 'crypto'

const SHA2_256 = 0x12
const DIGEST_LENGTH = 32
const RAW = 0x55
const DAG_PB = 0x70
/** UnixFS node types that hold file content. */
const UNIXFS_RAW = 0
const UNIXFS_FILE = 2

interface Cid {
  codec: number
  /** SHA-256 of the block the CID names. */
  digest: Uint8Array
}

/**
 * Reads a CID in the forms kubo writes: CIDv0, or CIDv1 in base32, of a raw
 * or dag-pb block hashed with SHA-256. Undefined for any other text.
 */
export function parseCid(text: string): Cid | undefined {
  try {
    if (/^Qm[1-9A-HJ-NP-Za-km-z]{44}$/.test(text)) {
      return readCid(base58.decode(text), 0).cid
    }
    if (/^b[a-z2-7]{58}$/.test(text)) {
      return readCid(base32nopad.decode(text.slice(1).toUpperCase()), 0).cid
    }
  } catch {
    // Not a CID after all.
  }
  return undefined
}

/**
 * The bytes of the file a CID names, read from a CAR that a gateway sent for
 * it. Every block is hashed and the file is put together by following the
 * hashes from the CID down, so the result is the named file whatever the
 * gateway sent. Throws when the CAR is not the whole file.
 */
export function readCarFile(car: Uint8Array, cid: string): Buffer {
  const root = parseCid(cid)
  if (!root) throw new Error('Not a CID')
  const blocks = readBlocks(car)

  const readFile = ({ codec, digest }: Cid): Uint8Array[] => {
    const block = blocks.get(toKey(digest))
    if (!block) throw new Error('CAR lacks a block of the file')
    if (codec === RAW) return [block]

    const { links, data } = readDagPbNode(block)
    return links.length > 0 ? links.flatMap(readFile) : [readUnixFsData(data)]
  }
  return Buffer.concat(readFile(root))
}

/** The blocks of a CARv1 by their digest, each checked against it. */
function readBlocks(car: Uint8Array): Map<string, Uint8Array> {
  const blocks = new Map<string, Uint8Array>()
  // The header only lists the roots, and the root here is the CID asked for.
  const header = readVarint(car, 0)
  let offset = header.end + header.value
  while (offset < car.length) {
    const length = readVarint(car, offset)
    const section = slice(car, length.end, length.value)
    const { cid, end } = readCid(section, 0)
    const block = section.subarray(end)
    if (!createHash('sha256').update(block).digest().equals(cid.digest)) {
      throw new Error('CAR block does not match its CID')
    }
    blocks.set(toKey(cid.digest), block)
    offset = length.end + length.value
  }
  return blocks
}

function readCid(bytes: Uint8Array, offset: number): { cid: Cid; end: number } {
  // A CIDv0 is a bare SHA-256 multihash of a dag-pb block.
  const isV0 = bytes[offset] === SHA2_256 && bytes[offset + 1] === DIGEST_LENGTH
  let codec = DAG_PB
  if (!isV0) {
    const version = readVarint(bytes, offset)
    const codecField = readVarint(bytes, version.end)
    if (version.value !== 1) throw new Error('Unsupported CID version')
    codec = codecField.value
    offset = codecField.end
  }
  if (codec !== RAW && codec !== DAG_PB) throw new Error('Unsupported codec')

  const hash = readVarint(bytes, offset)
  const length = readVarint(bytes, hash.end)
  if (hash.value !== SHA2_256 || length.value !== DIGEST_LENGTH) {
    throw new Error('Unsupported CID hash')
  }
  return {
    cid: { codec, digest: slice(bytes, length.end, DIGEST_LENGTH) },
    end: length.end + DIGEST_LENGTH,
  }
}

/** A dag-pb node: its UnixFS data and the CIDs of the nodes it links to. */
function readDagPbNode(block: Uint8Array): {
  links: Cid[]
  data: Uint8Array
} {
  const links: Cid[] = []
  let data: Uint8Array = new Uint8Array()
  for (const field of readProtobuf(block)) {
    if (field.number === 1 && field.bytes) data = field.bytes
    if (field.number === 2 && field.bytes) {
      const hash = readProtobuf(field.bytes).find((f) => f.number === 1)?.bytes
      if (!hash) throw new Error('dag-pb link without a CID')
      links.push(readCid(hash, 0).cid)
    }
  }
  return { links, data }
}

/** The content a UnixFS leaf holds itself. */
function readUnixFsData(node: Uint8Array): Uint8Array {
  const fields = readProtobuf(node)
  const type = fields.find((field) => field.number === 1)?.value
  if (type !== UNIXFS_FILE && type !== UNIXFS_RAW) {
    throw new Error('CID does not name a file')
  }
  return fields.find((field) => field.number === 2)?.bytes ?? new Uint8Array()
}

interface ProtobufField {
  number: number
  /** Of a varint field. */
  value?: number
  /** Of a length-delimited field. */
  bytes?: Uint8Array
}

function readProtobuf(message: Uint8Array): ProtobufField[] {
  const fields: ProtobufField[] = []
  let offset = 0
  while (offset < message.length) {
    const tag = readVarint(message, offset)
    const number = tag.value >>> 3
    const wireType = tag.value & 7
    const field = readVarint(message, tag.end)
    if (wireType === 0) {
      fields.push({ number, value: field.value })
      offset = field.end
    } else if (wireType === 2) {
      fields.push({ number, bytes: slice(message, field.end, field.value) })
      offset = field.end + field.value
    } else {
      throw new Error('Unsupported protobuf field')
    }
  }
  return fields
}

/** An unsigned LEB128 number, and the offset after it. */
function readVarint(
  bytes: Uint8Array,
  offset: number,
): { value: number; end: number } {
  let value = 0
  // Seven bytes hold 49 bits, enough for any length or code read here.
  for (let i = 0; i < 7; i++) {
    const byte = bytes[offset + i]
    if (byte === undefined) break
    value += (byte & 0x7f) * 2 ** (7 * i)
    if (byte < 0x80) return { value, end: offset + i + 1 }
  }
  throw new Error('Invalid varint')
}

/** Like `subarray`, but throws when the bytes are not all there. */
function slice(bytes: Uint8Array, offset: number, length: number): Uint8Array {
  if (offset + length > bytes.length) throw new Error('Truncated data')
  return bytes.subarray(offset, offset + length)
}

function toKey(digest: Uint8Array): string {
  return Buffer.from(digest).toString('hex')
}

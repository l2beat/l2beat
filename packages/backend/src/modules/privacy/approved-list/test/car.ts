import { base32nopad } from '@scure/base'
import { createHash } from 'crypto'

const RAW = 0x55
const DAG_PB = 0x70

interface Block {
  cid: Uint8Array
  data: Uint8Array
}

export interface CarFile {
  /** The CID of the file, as text. */
  cid: string
  car: Buffer
}

/** A file small enough for one raw block, as `ipfs add --cid-version 1` stores it. */
export function rawCarFile(content: string): CarFile {
  const block = toBlock(RAW, Buffer.from(content))
  return { cid: toText(block.cid), car: toCar([block]) }
}

/** A file split into chunks under one dag-pb node, as kubo stores a larger one. */
export function chunkedCarFile(chunks: string[]): CarFile {
  const leaves = chunks.map((chunk) => toBlock(RAW, Buffer.from(chunk)))
  const root = toBlock(
    DAG_PB,
    Buffer.concat([
      ...leaves.map((leaf) => field(2, field(1, leaf.cid))),
      // UnixFS: a file, with its content in the linked blocks.
      field(1, Buffer.from([0x08, 0x02])),
    ]),
  )
  return { cid: toText(root.cid), car: toCar([root, ...leaves]) }
}

/** A file kept inside a single dag-pb node, as kubo stores a small one by default. */
export function inlineCarFile(content: string): CarFile {
  const root = toBlock(
    DAG_PB,
    field(
      1,
      Buffer.concat([
        Buffer.from([0x08, 0x02]),
        field(2, Buffer.from(content)),
      ]),
    ),
  )
  return { cid: toText(root.cid), car: toCar([root]) }
}

function toBlock(codec: number, data: Uint8Array): Block {
  const digest = createHash('sha256').update(data).digest()
  return { cid: Buffer.from([1, codec, 0x12, 0x20, ...digest]), data }
}

function toText(cid: Uint8Array): string {
  return `b${base32nopad.encode(cid).toLowerCase()}`
}

function toCar(blocks: Block[]): Buffer {
  // The reader skips the header, which lists the roots in dag-cbor.
  const header = Buffer.from([0xa0])
  return Buffer.concat([
    varint(header.length),
    header,
    ...blocks.flatMap(({ cid, data }) => [
      varint(cid.length + data.length),
      cid,
      data,
    ]),
  ])
}

/** A length-delimited protobuf field. */
function field(number: number, bytes: Uint8Array): Buffer {
  return Buffer.concat([
    Buffer.from([(number << 3) | 2]),
    varint(bytes.length),
    bytes,
  ])
}

function varint(value: number): Buffer {
  const bytes: number[] = []
  for (; value >= 0x80; value = Math.floor(value / 0x80)) {
    bytes.push((value % 0x80) | 0x80)
  }
  return Buffer.from([...bytes, value])
}

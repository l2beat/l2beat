import { createHash } from 'crypto'
import type { UnixFS } from 'ipfs-unixfs'
import { CID } from 'multiformats/cid'
import * as raw from 'multiformats/codecs/raw'
import * as Digest from 'multiformats/hashes/digest'
import { sha256 } from 'multiformats/hashes/sha2'

interface Block {
  cid: CID
  bytes: Uint8Array
}

export interface CarFile {
  /** The CID of the file, as text. */
  cid: string
  car: Buffer
}

/** The CID kubo gives a small file stored as one raw block. */
export function rawCid(content: string): string {
  return rawBlock(content).cid.toString()
}

/** A file small enough for one raw block, as `ipfs add --cid-version 1` stores it. */
export async function rawCarFile(content: string): Promise<CarFile> {
  return toCar([rawBlock(content)])
}

/** A file split into chunks under one dag-pb node, as kubo stores a larger one. */
export async function chunkedCarFile(chunks: string[]): Promise<CarFile> {
  const leaves = chunks.map(rawBlock)
  const root = await dagPbBlock(
    await fileNode(''),
    leaves.map((leaf) => leaf.cid),
  )
  return toCar([root, ...leaves])
}

/** A file kept inside a single dag-pb node, as kubo stores a small one by default. */
export async function inlineCarFile(content: string): Promise<CarFile> {
  return toCar([await dagPbBlock(await fileNode(content), [])])
}

/**
 * A dag-pb node with content of its own that links to one chunk `times`
 * over: little to send, and `times` chunks once read.
 */
export async function repeatedCarFile(
  own: string,
  chunk: string,
  times: number,
): Promise<CarFile> {
  const leaf = rawBlock(chunk)
  const root = await dagPbBlock(
    await fileNode(own),
    Array.from({ length: times }, () => leaf.cid),
  )
  return toCar([root, leaf])
}

/** A dag-pb node of no UnixFS kind, linking to the chunks of a file. */
export async function bareDagPbCarFile(chunks: string[]): Promise<CarFile> {
  const leaves = chunks.map(rawBlock)
  const root = await dagPbBlock(
    undefined,
    leaves.map((leaf) => leaf.cid),
  )
  return toCar([root, ...leaves])
}

/** A UnixFS directory, which a CID can name as well as a file. */
export async function directoryCar(): Promise<CarFile> {
  const { UnixFS } = await import('ipfs-unixfs')
  return toCar([await dagPbBlock(new UnixFS({ type: 'directory' }), [])])
}

async function fileNode(content: string): Promise<UnixFS> {
  const { UnixFS } = await import('ipfs-unixfs')
  return new UnixFS({ type: 'file', data: Buffer.from(content) })
}

function rawBlock(content: string): Block {
  const bytes = Buffer.from(content)
  return { cid: CID.create(1, raw.code, sha256Digest(bytes)), bytes }
}

async function dagPbBlock(
  node: UnixFS | undefined,
  links: CID[],
): Promise<Block> {
  const dagPb = await import('@ipld/dag-pb')
  const bytes = dagPb.encode(
    dagPb.prepare({
      Data: node?.marshal(),
      Links: links.map((Hash) => ({ Hash })),
    }),
  )
  return { cid: CID.create(1, dagPb.code, sha256Digest(bytes)), bytes }
}

function sha256Digest(bytes: Uint8Array) {
  return Digest.create(sha256.code, createHash('sha256').update(bytes).digest())
}

async function toCar(blocks: Block[]): Promise<CarFile> {
  const { CarWriter } = await import('@ipld/car')
  const root = blocks[0]?.cid
  if (!root) throw new Error('A CAR needs a block')
  const { writer, out } = CarWriter.create([root], {
    maxAllowedSectionSize: Number.POSITIVE_INFINITY,
  })
  const chunks: Uint8Array[] = []
  const collected = (async () => {
    for await (const chunk of out) chunks.push(chunk)
  })()
  for (const block of blocks) await writer.put(block)
  await writer.close()
  await collected
  return { cid: root.toString(), car: Buffer.concat(chunks) }
}

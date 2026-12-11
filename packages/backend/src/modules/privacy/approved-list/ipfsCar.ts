import { createHash } from 'crypto'
import { CID } from 'multiformats/cid'
import * as raw from 'multiformats/codecs/raw'
import { sha256 } from 'multiformats/hashes/sha2'

// The code of @ipld/dag-pb, which loads only with import().
const DAG_PB = 0x70

/**
 * Reads a CID of a raw or dag-pb block hashed with SHA-256, written as kubo
 * writes it: CIDv0, or CIDv1 in base32. Undefined for any other text.
 */
export function parseCid(text: string): CID | undefined {
  try {
    const cid = CID.parse(text)
    return isSupported(cid) && cid.toString() === text ? cid : undefined
  } catch {
    return undefined
  }
}

function isSupported(cid: CID): boolean {
  return (
    cid.multihash.code === sha256.code &&
    cid.multihash.size === 32 &&
    (cid.code === raw.code || cid.code === DAG_PB)
  )
}

/** A CAR that does not hold the whole file. Another gateway may send it. */
class IncompleteCar extends Error {}

/** A file past the limits set here, which keep one posted in bad faith out of memory. */
class TooLarge extends Error {}

/** A balanced UnixFS file is a few levels deep at any size read here. */
const MAX_DEPTH = 64
/** A block can be linked many times over, so the nodes read are counted too. */
const MAX_NODES = 1_000_000

/**
 * The bytes of the file a CID names, read from a CAR that a gateway sent for
 * it. Every block is hashed and the file is put together by following the
 * hashes from the CID down, so the result is the named file whatever the
 * gateway sent.
 *
 * Throws when the CAR is not the whole file, which is the gateway's doing.
 * The other results are true of the CID, whoever serves it: `too-large` for
 * a file over `maxBytes`, `not-a-file` for anything that is no UnixFS file.
 */
export async function readCarFile(
  car: Uint8Array,
  cid: string,
  maxBytes: number,
): Promise<Buffer | 'too-large' | 'not-a-file'> {
  const root = parseCid(cid)
  if (!root) throw new Error('Not a CID')
  // These packages load only with import().
  const [{ CarBlockIterator }, dagPb, { UnixFS }] = await Promise.all([
    import('@ipld/car'),
    import('@ipld/dag-pb'),
    import('ipfs-unixfs'),
  ])

  const blocks = new Map<string, Uint8Array>()
  // The response is already bounded, so a block may be as large as the CAR.
  const iterator = await CarBlockIterator.fromBytes(car, {
    maxAllowedSectionSize: car.length,
  })
  for await (const block of iterator) {
    const { code, digest } = block.cid.multihash
    const hash = createHash('sha256').update(block.bytes).digest()
    if (code !== sha256.code || !hash.equals(digest)) {
      throw new Error('CAR block does not match its CID')
    }
    blocks.set(toKey(block.cid), block.bytes)
  }

  // A block is parsed once, however often it is linked.
  const parsed = new Map<string, { content: Uint8Array; links: CID[] }>()
  const parse = (cid: CID) => {
    const key = toKey(cid)
    let node = parsed.get(key)
    if (!node) {
      if (!isSupported(cid)) throw new Error('Unsupported CID')
      const block = blocks.get(key)
      if (!block) throw new IncompleteCar('CAR lacks a block of the file')
      if (cid.code === raw.code) {
        node = { content: block, links: [] }
      } else {
        const { Data, Links } = dagPb.decode(block)
        if (!Data) throw new Error('CID does not name a file')
        const unixFs = UnixFS.unmarshal(Data)
        if (unixFs.type !== 'file' && unixFs.type !== 'raw') {
          throw new Error('CID does not name a file')
        }
        node = {
          content: unixFs.data ?? new Uint8Array(),
          links: Links.map((link) => link.Hash),
        }
      }
      parsed.set(key, node)
    }
    return node
  }

  const chunks: Uint8Array[] = []
  let size = 0
  let nodes = 0
  const read = (cid: CID, depth: number) => {
    if (depth > MAX_DEPTH || ++nodes > MAX_NODES) throw new TooLarge()
    const { content, links } = parse(cid)
    // A node's own content comes before that of the nodes it links to.
    size += content.length
    if (size > maxBytes) throw new TooLarge()
    chunks.push(content)
    for (const link of links) {
      read(link, depth + 1)
    }
  }

  try {
    read(root, 0)
  } catch (error) {
    if (error instanceof IncompleteCar) throw error
    // The blocks read so far are the true ones, so the fault is the file's.
    return error instanceof TooLarge ? 'too-large' : 'not-a-file'
  }
  return Buffer.concat(chunks)
}

/** A CIDv0 and a CIDv1 of one block share its digest. */
function toKey(cid: CID): string {
  return Buffer.from(cid.multihash.digest).toString('hex')
}

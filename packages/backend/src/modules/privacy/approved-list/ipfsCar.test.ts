import { expect } from 'earl'
import { parseCid, readCarFile } from './ipfsCar'
import {
  bareDagPbCarFile,
  chunkedCarFile,
  directoryCar,
  inlineCarFile,
  rawCarFile,
  rawCid,
  repeatedCarFile,
} from './test/car'

const MAX_BYTES = 1024 * 1024

// What ipfs.filebase.io sent on 2026-12-11 for the first list of Privacy
// Pools v2, posted in block 25893746.
const REAL_CID = 'bafkreibs7qrkxuq7csa3x77wanhgtyqmtoaqu5tm6n4wkipqutp63tss3u'
const REAL_CAR = Buffer.from(
  'OqJlcm9vdHOB2CpYJQABVRIgMvwiq9IfFIG7//YDTmniDJuBCnZs83llIfCk3+3OUt1ndmVyc2lvbgGwDQFVEiAy/CKr0h8Ugbv/9gNOaeIMm4EKdmzzeWUh8KTf7c5S3VtbIjI2MDMzMzg1MDc4OTczMTExNTMyMTk5NjI5NDc3MjQzNzI4NDAxNDM4ODg5Mzk3NzQ0MDM2OTMwOTk4MDk0MTUzODcxMjc5ODQ1MzQiLCI0NzUwODk3MDY1ODUxMDI2NzcwNzI2Nzk4NjExNzE5ODczNDM0MTc3MDU0OTY5MDU0NTQ0NjQ3ODQ4NzExODI1MzgzOTA1OTE5ODcxIiwiNjAzNTM2OTc2NDY5MTgzNjk2MzYwODM2Njg0NTI2MjE3ODY1ODQyNTA4NjA1ODgzNDMxNTU5OTEyMDYwMjM5NzExNjA2MDQzODM1MyIsIjY1ODI4ODQxMDgyODc0NjI1Mzg1NDk0NTg4MzQ1NjA1OTcyMjAwNTYzNDk2NzI0NzA4MDQ5NzExMzMyNjIxOTYyNzgwOTEyOTk4NjQiLCI4Mzg3OTUwODIwNzQ4MzQxMzc5ODczMDA2NzgyMzI5OTg1Nzg0NjU1ODM4OTgyOTA0NTg0NjIwNTY3Njc3NDM1OTU0NDAwNjAyOTk3IiwiOTEyMzYzOTExODc4MjA0NDg5Mjc5OTI5MjMxMTQ2Njc0ODIwNDYzODgxNzA5ODk5MTAzMDAxNDc1NTc4MTkyODQ0Njk2ODE5NzA4MSIsIjk4Mzk1ODc3NjY4MzE0NDY1Mjc0MTM0NTcxNzkxNzIxMTk5OTQwNTk1NzIzNzExNTUzNDk0NzAyNTU0MzcwOTQzMzg1OTM3NzE2MzkiLCIxMDM5NjI5NDA5NzM4NDU2NTI4Nzc1Mzc4MjY5MDI1Nzc0Nzc5OTI3MDc1NTk3OTM0ODE4Nzc1NzM0NTEwNjEyMjU5MzY4MTM5MDcwNyIsIjE2OTY0NjYxMTg5MTE0MTgyMTA0OTMwNjE5OTIwMjgwMjkxOTcwMTQzMzA0NDQ4MDk3NDY4MDM1MTgwNDk2MjUyMDg4MjAzMTA4ODEzIiwiMTc2OTc5NTY2NDYxOTU3NDU2NzgwMDM2Mjk0MDkwNDEwNzAyNzI3MTA3MzQyODQzNDI0NDU5MzMzMzA2MDMyMjEwMzE2MDI0MzkxMDgiXSxbIjEyMDU5MTUxNTI2Njc4ODExNzg4NTUyOTA4NTc3NzM1NDU2ODY2MDIyNDI4NDUwNzQ0NjM4ODkyMzA4MzQ0NzUzMzU5Njc0NTY4ODkiLCIxNDc0MjQzNDkzOTU5NjcyMzUyODE2ODkzNzY5NDYzNzk4MzI4Nzk4NTYzMDU0MzcxODAwMDQ1NjczMTQ3OTQ5NDUxNDY5NTcwMDU1NiIsIjU0NzMyNTU2ODY0NzA5NzQwMTQxNjAxMTE4MjQyMjQ1MzIxMDk1ODQxOTg1ODkxMTA3Mjc3MzY2ODUyNTM1OTEyODM4NDM4Mjg1MDciLCI2ODQ5NTE1Mzk2NDg0NTk0NDgyNDk0MzU3NzAyMzEwMDA0NDE2ODkyOTkwNjE1OTEwNTkzNjUwMzUxMjYwNTEwNDc2MTQ4MjU5OTEiLCIyNTAwODQ5NzQxNzEwNjg4MjYxMjA5NDM2ODMzMDcwNjI4NTE2NDY3Mzc1OTQ0ODcyNDM5Nzk3ODMyNjk5MDQ3NjIxMDAxODQ4MjQyIl0sWyIxNTE0MTE2MDYwMjE2MTQ1MTMyNTA5NDkwNTA4MzUyNzY0MjgxMjg2MDYzMjk1OTM5MzI5NTQ5NTEyNDg5Nzk4MDcxMDI1ODQ2NTc2MCIsIjUzMDUzNTY4MjM5NTI2NzMwNjU5ODg3NjYyNjk4NTg4NTM1OTc4Njk2NzAwMDQ4Njg3MzIzNjQ0NTc2NTUxOTI3NTI2NDY3Njk2ODUiLCIyNTAwODQ5NzQxNzEwNjg4MjYxMjA5NDM2ODMzMDcwNjI4NTE2NDY3Mzc1OTQ0ODcyNDM5Nzk3ODMyNjk5MDQ3NjIxMDAxODQ4MjQyIl0sWyIxNzkwNzgwMzk3MTgwODA5NDA3NzQ2MzM2NTczNjE1ODk4ODI3NzM5ODMxNjc3MDQ5MzA2OTcwNDAwNzkzMTM0OTg5NzE1NDI1OTA1MCIsIjI1MDA4NDk3NDE3MTA2ODgyNjEyMDk0MzY4MzMwNzA2Mjg1MTY0NjczNzU5NDQ4NzI0Mzk3OTc4MzI2OTkwNDc2MjEwMDE4NDgyNDIiXSxbIjEwMzc4NzEyNzQzMDM3NTkzOTE1NTY0MTk0MzQ2ODMxMTQxMzMzNzk5NzczMTY1MTk2Mjk0NzQwMDE5ODQ1MDk4MTY1NDIzNTk1MjEzIl1d',
  'base64',
)

describe(readCarFile.name, () => {
  it('reads a real list from the CAR a gateway sent for it', async () => {
    const levels = JSON.parse(
      (await readCarFile(REAL_CAR, REAL_CID, MAX_BYTES)).toString('utf8'),
    )

    expect(levels[0]).toHaveLength(10)
    expect(levels.at(-1)).toEqual([
      BigInt(
        '0x16f224ab6d4b42791f8ad4fc50e6b574398acef76961e18e91a1f3c087545ecd',
      ).toString(),
    ])
  })

  it('reads a file of one raw block', async () => {
    const { cid, car } = await rawCarFile('[["1","2"]]')

    expect((await readCarFile(car, cid, MAX_BYTES)).toString('utf8')).toEqual(
      '[["1","2"]]',
    )
  })

  it('reads a raw block larger than the default CAR section limit', async () => {
    const content = 'x'.repeat(9 * 1024 * 1024)
    const { cid, car } = await rawCarFile(content)

    expect(
      (await readCarFile(car, cid, 16 * 1024 * 1024)).toString('utf8'),
    ).toEqual(content)
  })

  it('puts a file together from its chunks in order', async () => {
    const { cid, car } = await chunkedCarFile(['[["1",', '"2",', '"3"]]'])

    expect((await readCarFile(car, cid, MAX_BYTES)).toString('utf8')).toEqual(
      '[["1","2","3"]]',
    )
  })

  it('reads a file kept inside its dag-pb node', async () => {
    const { cid, car } = await inlineCarFile('[["1"]]')

    expect((await readCarFile(car, cid, MAX_BYTES)).toString('utf8')).toEqual(
      '[["1"]]',
    )
  })

  it('reads the content of a node before that of the nodes it links to', async () => {
    const { cid, car } = await repeatedCarFile('[', '["1"],', 2)

    expect((await readCarFile(car, cid, MAX_BYTES)).toString()).toEqual(
      '[["1"],["1"],',
    )
  })

  it('does not put together a file over the size limit', async () => {
    // 1 KB linked two thousand times: a small CAR of a 2 MB file.
    const { cid, car } = await repeatedCarFile('', 'x'.repeat(1024), 2_000)

    expect(car.length < 100_000).toEqual(true)
    expect(await readCarFile(car, cid, MAX_BYTES)).toEqual('too-large')
  })

  it('reads a chunk again each time it is linked', async () => {
    const { cid, car } = await repeatedCarFile('', 'ab', 500)

    expect((await readCarFile(car, cid, MAX_BYTES)).toString()).toEqual(
      'ab'.repeat(500),
    )
  })

  it('tells a CID that names no file', async () => {
    const { cid, car } = await directoryCar()

    expect(await readCarFile(car, cid, MAX_BYTES)).toEqual('not-a-file')
  })

  it('tells a dag-pb node that is no UnixFS file', async () => {
    const { cid, car } = await bareDagPbCarFile(['[["1"]]'])

    expect(await readCarFile(car, cid, MAX_BYTES)).toEqual('not-a-file')
  })

  it('rejects a block that does not match its CID', async () => {
    const { cid, car } = await chunkedCarFile(['[["1",', '"2"]]'])
    const tampered = Buffer.from(car)
    tampered[tampered.length - 4] ^= 1

    await expect(readCarFile(tampered, cid, MAX_BYTES)).toBeRejectedWith(
      'CAR block does not match its CID',
    )
  })

  it('rejects the CAR of another file', async () => {
    const { car } = await rawCarFile('[["1"]]')

    await expect(
      readCarFile(car, rawCid('[["2"]]'), MAX_BYTES),
    ).toBeRejectedWith('CAR lacks a block of the file')
  })

  it('rejects a CAR that lacks a chunk', async () => {
    const { cid, car } = await chunkedCarFile(['[["1",', '"2"]]'])
    // A section is its length, the 36 bytes of a CID and the block.
    const withoutLastChunk = car.subarray(0, car.length - (1 + 36 + 5))

    await expect(
      readCarFile(withoutLastChunk, cid, MAX_BYTES),
    ).toBeRejectedWith('CAR lacks a block of the file')
  })

  it('rejects a CAR that was cut short', async () => {
    const { cid, car } = await rawCarFile('[["1","2"]]')

    await expect(
      readCarFile(car.subarray(0, car.length - 3), cid, MAX_BYTES),
    ).toBeRejected()
  })

  it('rejects what is not a CAR', async () => {
    const { cid } = await rawCarFile('[["1"]]')

    await expect(
      readCarFile(Buffer.from('<html>not found</html>'), cid, MAX_BYTES),
    ).toBeRejected()
  })
})

describe(parseCid.name, () => {
  it('reads both CID versions', () => {
    expect(parseCid(REAL_CID)?.multihash.digest.length).toEqual(32)
    expect(
      parseCid('QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG')?.multihash
        .digest.length,
    ).toEqual(32)
  })

  it('reads nothing that could change a URL', () => {
    expect(parseCid('')).toEqual(undefined)
    expect(parseCid('../../etc/passwd')).toEqual(undefined)
    expect(parseCid(`${REAL_CID}/../x`)).toEqual(undefined)
    expect(parseCid(`${REAL_CID}?x=1`)).toEqual(undefined)
    expect(parseCid(`${REAL_CID}\u0000`)).toEqual(undefined)
  })

  it('reads a CID only in the text kubo writes', () => {
    // The real CID in base58btc.
    expect(
      parseCid('zb2rha5JZtzLpUVgN9H2ZLUQBUFHjCgidyLX6yvHm8CGfPJ5a'),
    ).toEqual(undefined)
    expect(parseCid(REAL_CID.toUpperCase())).toEqual(undefined)
  })

  it('reads no text that holds more than a CID', () => {
    // Decodes to a CIDv0 with two bytes after it.
    expect(parseCid(`bciq${'a'.repeat(55)}`)).toEqual(undefined)
  })

  it('reads no CID it cannot check a file against', () => {
    // A CIDv1 of a dag-cbor block.
    expect(
      parseCid('bafyreigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi'),
    ).toEqual(undefined)
    // A SHA-256 multihash cut to 20 bytes.
    expect(parseCid('bafkrefaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa')).toEqual(
      undefined,
    )
  })
})

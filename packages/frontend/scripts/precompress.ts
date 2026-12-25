import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { promisify } from 'node:util'
import { brotliCompress, constants } from 'node:zlib'
import { CLIENT_ASSETS_OUTPUT_DIR } from '../src/paths.mjs'

// A smaller file fits in one packet either way
const MIN_BYTES = 1024

const compress = promisify(brotliCompress)

/**
 * Writes a brotli copy next to each script and stylesheet, for
 * `ClientAssetsMiddleware` to serve. The slowest level takes too long for a
 * request, but here it runs once per file.
 */
async function precompress(dir: string) {
  console.time('Compressing assets')
  const files = (await readdir(dir)).filter((file) => /\.(js|css)$/.test(file))
  await Promise.all(files.map((file) => compressFile(path.join(dir, file))))
  console.timeEnd('Compressing assets')
}

async function compressFile(file: string) {
  const content = await readFile(file)
  if (content.length < MIN_BYTES) return

  const compressed = await compress(content, {
    params: { [constants.BROTLI_PARAM_QUALITY]: constants.BROTLI_MAX_QUALITY },
  })
  await writeFile(`${file}.br`, compressed)
}

void precompress(CLIENT_ASSETS_OUTPUT_DIR)

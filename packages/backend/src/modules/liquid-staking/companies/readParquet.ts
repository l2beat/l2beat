import { parquetMetadata, parquetRead } from 'hyparquet'
import { zstdDecompressSync } from 'zlib'
import { StakalyticsDataError } from './StakalyticsClient'

/** What a column that may be empty holds where the file has no value. */
export const NO_VALUE = -1
/** The largest of the files has 3 million rows today. */
const MAX_ROWS = 16_000_000

/**
 * Columns of whole numbers from a Parquet file of the dataset, each as one
 * array with a number per row. A file that cannot be read, or holds
 * anything else in them, with its hash already checked, is one we cannot
 * use.
 */
export async function readParquet<T extends string>(
  bytes: Uint8Array,
  columns: readonly T[],
  options: {
    name: string
    /** For every page of the columns together. */
    maxUnpackedBytes: number
    /** The columns that may be empty in a row. */
    nullable?: readonly T[]
  },
): Promise<{ rows: number; columns: Record<T, Int32Array> }> {
  try {
    // A copy: the bytes may be a view into a larger buffer.
    const file = new Uint8Array(bytes).buffer
    const metadata = parquetMetadata(file)
    const rows = Number(metadata.num_rows)
    if (rows > MAX_ROWS) {
      throw new Error('Too many rows')
    }
    const values = new Map(columns.map((name) => [name, new Int32Array(rows)]))
    const read = new Map(columns.map((name) => [name, 0]))
    let unpacked = 0
    let chunkError: unknown
    // A column of a row group at a time: the library holds what it reads as
    // a value per row, which for all of a file at once is hundreds of MB.
    let rowStart = 0
    for (const group of metadata.row_groups) {
      const rowEnd = rowStart + Number(group.num_rows)
      for (const name of columns) {
        const isNullable = options.nullable?.includes(name) ?? false
        await parquetRead({
          file,
          metadata,
          columns: [name],
          rowStart,
          rowEnd,
          compressors: {
            // Each page declares its length, which bounds what a corrupt one
            // unpacks to, and all of them together have a budget of our own.
            ZSTD: (input, outputLength) => {
              unpacked += outputLength
              if (unpacked > options.maxUnpackedBytes) {
                throw new Error('Pages unpack to too much')
              }
              // As the dictionary of a column that is empty in every row
              // is; zlib takes no length of 0.
              if (outputLength === 0) return new Uint8Array(0)
              return zstdDecompressSync(input, {
                maxOutputLength: outputLength,
              })
            },
            // The library would unpack these itself, outside the budget; the
            // dataset has none.
            SNAPPY: () => {
              throw new Error('Pages are not ZSTD')
            },
          },
          onChunk: (chunk) => {
            // The library does not wait for this, so nothing may throw here.
            try {
              const column = values.get(chunk.columnName as T)
              if (!column || chunk.rowEnd > rows) {
                throw new Error('Unexpected rows', {
                  cause: { column: chunk.columnName },
                })
              }
              for (let i = 0; i < chunk.columnData.length; i++) {
                column[chunk.rowStart + i] = toInt32(
                  chunk.columnData[i],
                  isNullable,
                )
              }
              read.set(name, (read.get(name) ?? 0) + chunk.columnData.length)
            } catch (error) {
              chunkError ??= error
            }
          },
        })
        if (chunkError) throw chunkError
        // Unpacking is not interrupted, so the rest of the process gets a
        // turn between two of them.
        await new Promise((resolve) => setImmediate(resolve))
      }
      rowStart = rowEnd
    }
    for (const name of columns) {
      if (read.get(name) !== rows) {
        throw new Error('Column is missing rows', { cause: { name } })
      }
    }
    return {
      rows,
      columns: Object.fromEntries(values) as Record<T, Int32Array>,
    }
  } catch (error) {
    throw new StakalyticsDataError('Stakalytics file is unreadable', {
      name: options.name,
      error,
    })
  }
}

function toInt32(value: unknown, isNullable: boolean): number {
  if (isNullable && (value === null || value === undefined)) return NO_VALUE
  const number = typeof value === 'bigint' ? Number(value) : value
  if (
    typeof number !== 'number' ||
    !Number.isInteger(number) ||
    number < 0 ||
    number > 0x7fffffff
  ) {
    throw new Error('Not a count', { cause: { value: String(value) } })
  }
  return number
}

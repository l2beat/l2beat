import { boolean, command, flag, number, option, restPositionals } from 'cmd-ts'
import {
  accessSync,
  chmodSync,
  constants,
  mkdtempSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'fs'
import { dirname, join } from 'path'
import {
  DEFAULT_CLINGO_WIDTH,
  formatClingo,
} from '../implementations/format-clingo/formatClingo'
import { File } from './types'

export const FormatClingo = command({
  name: 'format-clingo',
  description: 'Format Clingo programs and discovery templates to stdout.',
  args: {
    files: restPositionals({
      type: File,
      displayName: 'file.lp',
      description: 'Clingo files to format. Reads stdin if omitted.',
    }),
    width: option({
      type: number,
      long: 'width',
      description: 'Preferred line width.',
      defaultValue: () => DEFAULT_CLINGO_WIDTH,
      defaultValueIsSerializable: true,
    }),
    write: flag({
      type: boolean,
      long: 'write',
      short: 'w',
      description: 'Update files in place.',
    }),
    check: flag({
      type: boolean,
      long: 'check',
      description:
        'List unformatted inputs and exit with status 1 if any differ.',
    }),
  },
  handler: ({ files, width, write, check }) => {
    if (write && check) return fail('Choose either --write or --check')
    if (write && files.length === 0) return fail('--write requires a file')
    if (!Number.isSafeInteger(width) || width <= 0) {
      return fail('--width must be a positive integer')
    }

    for (const file of files.length ? files : [undefined]) {
      try {
        const input = readFileSync(file ?? 0, 'utf8')
        const formatted = formatClingo(input, width)
        if (!check && !write) {
          process.stdout.write(formatted)
        } else if (input !== formatted) {
          if (write && file) {
            replaceFile(file, formatted)
          } else {
            console.log(file ?? 'stdin')
            process.exitCode = 1
          }
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error)
        fail((file ?? 'stdin') + ': ' + message)
      }
    }
  },
})

function replaceFile(file: string, formatted: string) {
  // Follow symlinks and stage on the same filesystem for an atomic rename.
  const target = realpathSync(file)
  accessSync(target, constants.W_OK)
  const original = statSync(target)
  if (original.nlink > 1) {
    throw new Error('Cannot atomically replace a file with multiple hard links')
  }
  const dir = mkdtempSync(join(dirname(target), '.format-clingo-'))
  try {
    const staged = join(dir, 'model.lp')
    writeFileSync(staged, formatted)
    const replacement = statSync(staged)
    if (replacement.uid !== original.uid || replacement.gid !== original.gid) {
      throw new Error('Replacing the file would change its owner or group')
    }
    chmodSync(staged, original.mode & 0o777)
    renameSync(staged, target)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

function fail(message: string) {
  console.error(message)
  process.exitCode = 1
}

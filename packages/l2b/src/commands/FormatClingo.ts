import { boolean, command, flag, number, option, restPositionals } from 'cmd-ts'
import { readFileSync, writeFileSync } from 'fs'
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
            writeFileSync(file, formatted)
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

function fail(message: string) {
  console.error(message)
  process.exitCode = 1
}

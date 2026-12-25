import chalk from 'chalk'
import { expect } from 'earl'

import { formatAsAsciiTable } from './formatAsAsciiTable.js'

describe(formatAsAsciiTable.name, () => {
  it('should print a table', () => {
    const headers = ['Id', 'Name', 'Year']
    const rows = [
      ['1', 'Tetris', '1985'],
      ['2', 'Minecraft', '2011'],
    ]

    const table = formatAsAsciiTable(headers, rows)
    expect(table).toEqual(
      [
        '| Id |      Name | Year |',
        '|----|-----------|------|',
        '|  1 |    Tetris | 1985 |',
        '|  2 | Minecraft | 2011 |',
      ].join('\n'),
    )
  })

  it('handles ansi escape codes', () => {
    const headers = ['Snake', 'Venomous', 'Origin']
    const rows = [
      ['Black mamba', 'Yes', chalk.green('Africa')],
      [chalk.red('Green anaconda'), ' ', 'South America'],
    ]

    const table = formatAsAsciiTable(headers, rows)
    expect(table).toEqual(
      [
        '|          Snake | Venomous |        Origin |',
        '|----------------|----------|---------------|',
        `|    Black mamba |      Yes |        ${chalk.green('Africa')} |`,
        `| ${chalk.red('Green anaconda')} |          | South America |`,
      ].join('\n'),
    )
  })
})

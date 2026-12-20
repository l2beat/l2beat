import { clamp } from './clamp.js'

enum WordType {
  Text = 0,
  Line = 1,
  GroupPush = 2,
  GroupPop = 3,
  NestPush = 4,
  NestPop = 5,
  HardLine = 6,
  LineSuffix = 7,
}

interface WordText {
  type: WordType.Text | WordType.Line | WordType.LineSuffix
  value: string
}

interface WordRest {
  type:
    | WordType.GroupPush
    | WordType.GroupPop
    | WordType.NestPush
    | WordType.NestPop
    | WordType.HardLine
}

type Word = WordText | WordRest

function fits(doc: Word[], offset: number, remainingWidth: number): boolean {
  let groupStack = 0
  let width = 0

  let i = offset
  for (; i < doc.length; i++) {
    const word = doc[i]
    if (groupStack < 0) {
      break
    }

    if (word.type === WordType.HardLine) return false
    if (word.type === WordType.GroupPush) {
      groupStack++
    } else if (word.type === WordType.GroupPop) {
      groupStack--
    } else {
      if (word.type === WordType.Text || word.type === WordType.Line) {
        width += word.value.length

        if (width > remainingWidth) {
          return false
        }
      }
    }
  }

  if (width > remainingWidth) {
    return false
  }

  for (; i < doc.length; i++) {
    const word = doc[i]
    if (word.type === WordType.Line || word.type === WordType.HardLine) {
      break
    }
    if (word.type === WordType.Text) {
      width += word.value.length
      if (width > remainingWidth) {
        return false
      }
    }
  }

  return width <= remainingWidth
}

function renderDocument(doc: Word[], config: PrettyPrintConfiguration): string {
  let result = ''

  let nest = 0
  let currentLineSize = 0
  let flatMode = false
  const flatModeStack: boolean[] = []

  for (const [i, word] of doc.entries()) {
    switch (word.type) {
      case WordType.GroupPush: {
        flatModeStack.push(flatMode)
        const remainingWidth =
          config.lineSize - clamp(currentLineSize, nest, config.lineSize)
        flatMode = fits(doc, i + 1, remainingWidth)
        break
      }
      case WordType.GroupPop: {
        flatMode = flatModeStack.pop() ?? false
        break
      }
      case WordType.HardLine:
        result += '\n'
        currentLineSize = 0
        break
      case WordType.Line: {
        if (!flatMode) {
          result += '\n'
          currentLineSize = 0
        } else {
          if (currentLineSize === 0) {
            result += ' '.repeat(nest)
            currentLineSize += nest
          }
          result += word.value
          currentLineSize += word.value.length
        }
        break
      }
      case WordType.LineSuffix:
      case WordType.Text: {
        if (currentLineSize === 0) {
          result += ' '.repeat(nest)
          currentLineSize += nest
        }
        result += word.value
        currentLineSize += word.value.length
        break
      }
      case WordType.NestPush: {
        if (!flatMode) {
          nest += config.indentSize
        }
        break
      }
      case WordType.NestPop: {
        if (!flatMode) {
          nest -= config.indentSize
        }
        break
      }
    }
  }

  return result
}

export interface PrettyPrintConfiguration {
  indentSize: number
  lineSize: number
}

export class PrettyPrinter {
  private readonly words: Word[] = []

  text(value: string) {
    this.words.push({ type: WordType.Text, value })
  }

  // A line break becomes the given separator when its group fits.
  line(value = ' ') {
    this.words.push({ type: WordType.Line, value })
  }

  hardLine() {
    this.words.push({ type: WordType.HardLine })
  }

  // Append text without counting it towards the fit of preceding groups.
  // The caller must end the line with hardLine() after the suffix.
  lineSuffix(value: string) {
    this.words.push({ type: WordType.LineSuffix, value })
  }

  group(contents: () => void) {
    this.words.push({ type: WordType.GroupPush })
    contents()
    this.words.push({ type: WordType.GroupPop })
  }

  nest(contents: () => void) {
    this.words.push({ type: WordType.NestPush })
    contents()
    this.words.push({ type: WordType.NestPop })
  }

  render(config: PrettyPrintConfiguration): string {
    return renderDocument(this.words, config)
  }
}

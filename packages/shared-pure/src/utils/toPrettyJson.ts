import {
  type PrettyPrintConfiguration,
  PrettyPrinter,
} from './PrettyPrinter.js'

function arrayIsConcise(value: unknown[]): boolean {
  return value.length > 1 && value.every((v) => typeof v === 'number')
}

function pushJsonDocument(doc: PrettyPrinter, value: unknown) {
  if (Array.isArray(value)) {
    if (value.length === 0) {
      doc.text('[]')
      return
    }

    doc.group(() => {
      doc.text('[')
      doc.line('')
      doc.nest(() => {
        const concise = arrayIsConcise(value)
        for (const [i, item] of value.entries()) {
          const pushItem = () => {
            pushJsonDocument(doc, item)
            if (i < value.length - 1) {
              doc.text(',')
              doc.line()
            }
          }
          if (concise) doc.group(pushItem)
          else pushItem()
        }
      })
      doc.line('')
      doc.text(']')
    })
  } else if (typeof value === 'object' && value !== null) {
    const object = value as Record<string, unknown>
    const keys = Object.keys(object)
    const validKeys = keys.filter((key) => object[key] !== undefined)
    if (validKeys.length === 0) {
      doc.text('{}')
      return
    }

    doc.group(() => {
      doc.text('{')
      doc.nest(() => {
        doc.line()
        for (const [i, key] of validKeys.entries()) {
          doc.text(JSON.stringify(key))
          doc.text(': ')
          pushJsonDocument(doc, object[key])
          if (i < validKeys.length - 1) {
            doc.text(',')
          }
          doc.line()
        }
      })
      doc.text('}')
    })
  } else {
    doc.text(JSON.stringify(value) ?? 'null')
  }
}

export type PrettyJsonConfiguration = PrettyPrintConfiguration

const DEFAULT_CONFIGURATION: PrettyJsonConfiguration = {
  indentSize: 2,
  lineSize: 80,
}

export function toPrettyJson(
  value: unknown,
  config: PrettyJsonConfiguration = DEFAULT_CONFIGURATION,
): string {
  const doc = new PrettyPrinter()
  doc.group(() => pushJsonDocument(doc, value))
  return doc.render(config) + '\n'
}

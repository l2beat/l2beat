import { visit } from 'jsonc-parser'

/**
 * Returns any duplicate property keys within the same JSON object in a JSONC
 * document. JSON parsers silently drop earlier keys, which can hide typos or
 * double-declared discovery overrides.
 */
export function findDuplicateJsoncKeys(text: string): string[] {
  const stack: Set<string>[] = []
  const duplicates: string[] = []
  visit(text, {
    onObjectBegin() {
      stack.push(new Set())
    },
    onObjectEnd() {
      stack.pop()
    },
    onObjectProperty(property) {
      const current = stack[stack.length - 1]
      if (!current) return
      if (current.has(property)) {
        duplicates.push(property)
      } else {
        current.add(property)
      }
    },
  })
  return duplicates
}

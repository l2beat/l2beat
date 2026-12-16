import type MarkdownIt from 'markdown-it'

const LONG_IDENTIFIER = /(?<![A-Za-z0-9])[A-Za-z][A-Za-z0-9]{15,}/g
const CAMEL_HUMP = /(?<=[a-z0-9])(?=[A-Z])/g

/**
 * Hyphenated identifiers: a short name, then parts in capitals or digits
 * ("EIP-8141", "RISC-V", "ML-DSA-44", "Keccak-256"). Hyphenated words like
 * "post-quantum" don't match.
 */
export const HYPHENATED_IDENTIFIER =
  /(?<![A-Za-z0-9-])[A-Z][A-Za-z0-9]{0,11}(?:-[A-Z0-9]+)+(?![A-Za-z0-9-])/g

/**
 * Contract names like `SecurityCouncilMemberElectionGovernor` are one word to
 * the browser, so on phones they break at whatever letter hits the edge.
 * A `<wbr>` at each camel-case hump lets them wrap between the words instead.
 *
 * Hyphenated identifiers like `EIP-8141` and `RISC-V` have the opposite
 * problem: the browser may end a line after any hyphen, leaving "EIP-" on one
 * line and the number on the next. They are kept on one line.
 */
export function identifierBreaksPlugin(md: MarkdownIt) {
  const renderText = md.renderer.rules.text
  md.renderer.rules.text = (tokens, idx, options, env, self) => {
    const html = renderText
      ? renderText(tokens, idx, options, env, self)
      : md.utils.escapeHtml(tokens[idx]?.content ?? '')
    return html
      .replace(LONG_IDENTIFIER, (word) => word.replace(CAMEL_HUMP, '<wbr>'))
      .replace(
        HYPHENATED_IDENTIFIER,
        (word) => `<span class="whitespace-nowrap">${word}</span>`,
      )
  }
}

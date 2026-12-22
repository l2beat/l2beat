import type { ChainProjectPageEntry } from '~/server/features/chains/getChainProjectEntry'
import { getInteropSummaryFacts } from '~/server/markdown/interopMarkdown'
import { link } from '~/server/markdown/markdown'
import { renderProjectMarkdown } from '~/server/markdown/renderProjectMarkdown'
import { getProjectPath } from '~/utils/project/getProjectPath'

/**
 * The markdown alternate of a chain page, from the entry the HTML page
 * renders: the chain's last day across every interop protocol. Its flows are
 * an interactive graph, so that section points to the HTML page.
 */
export function renderChainProjectMarkdown(
  entry: ChainProjectPageEntry,
): string {
  return renderProjectMarkdown({
    name: entry.name,
    pagePath: getProjectPath(entry.slug),
    summary: {
      warnings: [],
      facts: [
        ...getInteropSummaryFacts(entry.interop),
        ...(entry.canonicalBridge
          ? [
              {
                label: 'Canonical bridge',
                value: link(
                  entry.canonicalBridge.name,
                  getProjectPath(entry.canonicalBridge.slug),
                ),
              },
            ]
          : []),
      ],
      risks: [],
      description: undefined,
    },
    sections: entry.sections,
    apiLinks: {},
  })
}

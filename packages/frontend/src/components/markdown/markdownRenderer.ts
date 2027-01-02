import { deferModule } from '~/utils/deferredModule'

/**
 * The server has rendered all markdown on the page already, so hydration does
 * not wait for the parser. It is for what mounts later, e.g. a tooltip.
 */
export const markdownRenderer = deferModule(
  () => import('~/utils/markdown/renderMarkdown'),
  { start: () => 'last' },
)

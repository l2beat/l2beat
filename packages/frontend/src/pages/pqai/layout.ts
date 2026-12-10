/**
 * The column of the post-quantum pages. Cards span it, prose included
 * (DESIGN.md), so its width sets the line length: about 80 characters of body
 * text. Viewport breakpoints above `md` don't widen it, so grids inside it
 * stop at two columns.
 */
export const READING_COLUMN = 'mx-auto w-full max-w-[700px]'

/**
 * The pages' `<main>`. On phones the cards and the headings between them sit
 * on one surface, each card closed by a divider, so no grey gap splits the
 * page (DESIGN.md). From `md` the cards stand apart.
 */
export const PAGE_SURFACE =
  '[--accent:var(--color-brand-deep)] max-md:bg-surface-primary [&_.primary-card]:max-md:border-divider [&_.primary-card]:max-md:border-b'

/**
 * The text column of the article on /pqai, inside its card: the publications'
 * 720px (DESIGN.md).
 */
export const ARTICLE_COLUMN = 'mx-auto mt-8 max-w-[720px] md:pt-8'

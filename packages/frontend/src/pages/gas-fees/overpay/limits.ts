/** Blockscout's page size */
export const TXS_PER_PAGE = 50
/** Enough pages to keep a check to a few seconds */
export const MAX_PAGES = 4
/** The most one check reads, whatever a page turns out to hold */
export const MAX_TXS = MAX_PAGES * TXS_PER_PAGE
/** A transaction is held to our readings at its hour and the next */
export const MAX_HOURS = 2 * MAX_TXS

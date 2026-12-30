/**
 * How many calls deep the counter reads calls inside calls. A call below that
 * counts as one. Each level reads its calls again, so this limits the work for
 * a transaction to a multiple of its length. In 200,000 transactions from 16
 * chains in December 2026 the deepest was 4.
 */
export const MAX_CALL_DEPTH = 16

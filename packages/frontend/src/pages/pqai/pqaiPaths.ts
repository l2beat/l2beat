/** The PQAI pages' paths, apart from their server code, so pages can link
 *  to each other. */
export const PQAI_PATH = '/pqai'
export const FRAME_TRANSACTIONS_PATH = `${PQAI_PATH}/frame-transactions`
export const LEANSPHINCS_PATH = `${PQAI_PATH}/leansphincs`

/** The dashboard's Progress feed, which the "PQ-related" tags on project
 *  pages link to. Here and not with the dashboard's constants, so a project
 *  page does not load those for one id. */
export const POST_QUANTUM_PROGRESS_ID = 'progress'
export const POST_QUANTUM_PROGRESS_PATH = `${PQAI_PATH}#${POST_QUANTUM_PROGRESS_ID}`

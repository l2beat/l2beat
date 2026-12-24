import { postPolicy } from './postPolicy.mts'

/**
 * Posts the "Review policy" status on a pull request.
 * `node scripts/review/check.mts <number> --dry-run` only prints it.
 */
const [number, flag] = process.argv.slice(2)
if (!number || !/^\d+$/.test(number)) {
  throw new Error('Usage: check.mts <pull request number> [--dry-run]')
}
postPolicy(Number(number), { dryRun: flag === '--dry-run' })

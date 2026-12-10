import type { Project } from '@l2beat/config'
import {
  computeLiquidStakingTvlInEth,
  getLiquidStakingTvlToken,
  MAX_RATE_AGE,
  UnixTime,
} from '@l2beat/shared-pure'
import { env } from '~/env'
import { getDb } from '~/server/database'

const MOCK_TVL_ETH = 1_000_000

export type TvlInEthProject = Pick<
  Project<'liquidStaking'>,
  'id' | 'liquidStaking'
>

/**
 * The ETH the tokens counted in a project's TVL stand for at each timestamp:
 * their supply at the protocol's own rate, not at their market price. Null
 * when the supply or the rate is missing.
 */
export async function getTvlInEthAt(
  project: TvlInEthProject,
  timestamps: number[],
): Promise<(number | null)[]> {
  if (timestamps.length === 0) return []
  if (env.MOCK) return timestamps.map(() => MOCK_TVL_ETH)

  const token = getLiquidStakingTvlToken(project)
  // Untracked, the token's rate is unknown.
  if (!token) return timestamps.map(() => null)

  const from = Math.min(...timestamps)
  const to = Math.max(...timestamps)
  const [tokenValues, snapshots] = await Promise.all([
    getDb().tvsTokenValue.getByProject(
      project.id,
      UnixTime(from),
      UnixTime(to),
    ),
    token.rebasing
      ? []
      : getDb().liquidStakingSnapshot.getDayStartsByProjectsInRange(
          [project.id],
          UnixTime(from - MAX_RATE_AGE),
          UnixTime(to),
        ),
  ])
  return computeLiquidStakingTvlInEth(timestamps, token, tokenValues, snapshots)
}

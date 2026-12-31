import type { Lens, PoolDesign } from './poolLensScene'

export const POOL_VERDICT = {
  good: 'Low risk',
  warning: 'Limited risk',
  bad: 'High risk',
}
export type PoolSentiment = keyof typeof POOL_VERDICT

export interface PoolVerdict {
  sentiment: PoolSentiment
  sees: string
}

/** An illustrative pool. Each party is rated on what it adds to the record. */
export function getPoolVerdicts(
  design: PoolDesign,
  caughtShare: number,
): Record<Lens, PoolVerdict> {
  return {
    public: timing(caughtShare),
    app: design.canChangeApp
      ? {
          sentiment: 'bad',
          sees: 'A changed app can send each deposit and its withdrawal to the provider.',
        }
      : {
          sentiment: 'good',
          sees: 'The pinned, verified app keeps the link on your device.',
        },
    servers: design.publicRpc
      ? {
          sentiment: 'bad',
          sees: "The user's own IP on both the deposit and the withdrawal request, so the two are linked.",
        }
      : {
          sentiment: 'good',
          sees: 'The server sees Tor exit addresses. This example assumes requests carry no shared identifier.',
        },
    keyholders: design.viewingKeys
      ? {
          sentiment: 'bad',
          sees: 'The viewing key reveals the owner of each coin.',
        }
      : {
          sentiment: 'good',
          sees: 'No viewing key reveals the owners of the coins.',
        },
    codebreaker: design.ellipticCurves
      ? {
          sentiment: 'warning',
          sees: 'Breaking the elliptic-curve keys reveals every link. No known attack does this today.',
        }
      : {
          sentiment: 'good',
          sees: 'Post-quantum encryption keeps recorded notes private.',
        },
  }
}

function timing(caughtShare: number): PoolVerdict {
  const inHundred = Math.round(caughtShare * 100)
  if (caughtShare < 0.01) {
    return {
      sentiment: 'good',
      sees: 'Fewer than 1 in 100 withdrawals has just one or two possible deposits.',
    }
  }
  return {
    sentiment: caughtShare < 0.25 ? 'warning' : 'bad',
    sees: `About ${inHundred} in 100 withdrawals have just one or two possible deposits.`,
  }
}

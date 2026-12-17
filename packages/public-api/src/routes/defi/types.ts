import { v } from '@l2beat/validate'
import { RiskSentimentSchema } from '../projects/types'

export type DefiRisk = v.infer<typeof DefiRiskSchema>
export const DefiRiskSchema = v
  .object({
    key: v.string().meta({
      description:
        'Stable identifier of the risk within its category, e.g. "exit".',
    }),
    name: v.string().meta({ description: 'As the website titles it.' }),
    value: v.string(),
    secondLine: v.string().optional().meta({
      description: 'A short qualifier the website shows under `value`.',
    }),
    sentiment: RiskSentimentSchema.optional(),
    description: v.string(),
    warning: v
      .object({
        value: v.string(),
        sentiment: v.enum(['bad', 'warning', 'neutral']),
      })
      .optional(),
  })
  .describe('DefiRisk')

export type DefiMetric = v.infer<typeof DefiMetricSchema>
export const DefiMetricSchema = v
  .object({
    key: v.string().meta({
      description:
        'Stable identifier of the metric within its category, e.g. "yield".',
    }),
    name: v.string().meta({ description: 'A display name for the metric.' }),
    unit: v.enum(['usd', 'eth', 'fraction', 'days']).meta({
      description:
        'What `value` counts. A fraction is not a percentage: 0.05 is 5%.',
    }),
    value: v.union([v.number(), v.null()]).meta({
      description:
        'Null when we have no recent value: unknown, not zero. The website shows such a value as no data.',
    }),
    timestamp: v.union([v.number(), v.null()]).meta({
      description:
        'UNIX timestamp (seconds) the value is as of. Null when `value` is.',
    }),
    isEstimated: v.boolean().meta({
      description:
        'True when the value is an estimate, which the website marks with ~.',
    }),
  })
  .describe('DefiMetric')

export type DefiProjectToken = v.infer<typeof DefiProjectTokenSchema>
export const DefiProjectTokenSchema = v
  .object({
    symbol: v.string(),
    name: v.string(),
    address: v.string().meta({ description: 'Token contract address.' }),
    chain: v.string().meta({
      description: 'Name of the chain the contract is on, e.g. "ethereum".',
    }),
  })
  .describe('DefiProjectToken')

export type DefiProjectData = v.infer<typeof DefiProjectSchema>
export const DefiProjectSchema = v
  .object({
    id: v.string(),
    slug: v.string(),
    name: v.string(),
    shortName: v.string().optional(),
    category: v.string().meta({
      description:
        'The DeFi category the protocol is listed in, e.g. "Liquid Staking". The category decides which risks and metrics the protocol has.',
    }),
    isUnderReview: v.boolean().meta({
      description:
        'True while we are reviewing the protocol. Its risks may be out of date.',
    }),
    tokens: v.array(DefiProjectTokenSchema).meta({
      description: 'The tokens of the protocol that holders hold.',
    }),
    risks: v.union([v.array(DefiRiskSchema), v.null()]).meta({
      description:
        "The category's risks, in the order the website shows them. Null until research reviews the protocol, which is not the same as having no risks.",
    }),
    metrics: v.array(DefiMetricSchema).meta({
      description:
        'Every metric of the category, in the order the website shows them, each with a null value when it has no data. Listed even then, so a client can show the gap.',
    }),
  })
  .describe('DefiProject')

import { v } from '@l2beat/validate'

const nullableNumber = v.union([v.number(), v.null()])

export const TvsResultItemSchema = v
  .object({
    timestamp: v.number(),
    totalTvs: v.number(),
    bySource: v.object({
      native: v.number(),
      canonical: v.number(),
      external: v.number(),
    }),
    byCategory: v.object({
      stablecoins: v.number(),
      eth: v.number(),
      btc: v.number(),
      other: v.number(),
      publicRwa: v.number(),
      restrictedRwa: v.number(),
    }),
    ethPrice: nullableNumber,
  })
  .describe('TvsChartDataPoint')

export type TvsResultItem = v.infer<typeof TvsResultItemSchema>
export const TvsResultSchema = v.array(TvsResultItemSchema)

export const TokenTvsResultItemSchema = v
  .object({
    timestamp: v.number(),
    valueUsd: nullableNumber,
    amount: nullableNumber,
  })
  .describe('TokenTvsChartDataPoint')
export type TokenTvsResultItem = v.infer<typeof TokenTvsResultItemSchema>
export const TokenTvsResultSchema = v.array(TokenTvsResultItemSchema)

export const TvsRangeSchema = v.enum(['7d', '30d', '90d', '180d', '1y', 'max'])
export type TvsRange = v.infer<typeof TvsRangeSchema>

export interface TokenExclusions {
  excludeAssociatedTokens: boolean
  excludeRwaRestrictedTokens: boolean
}

const BooleanQuerySchema = v.enum(['true', 'false'])

const tvsQueryFields = {
  range: TvsRangeSchema.optional(),
  excludeAssociatedTokens: BooleanQuerySchema.optional(),
  excludeRwaRestrictedTokens: BooleanQuerySchema.optional(),
}

export const TvsQuerySchema = v.object(tvsQueryFields)

// `scaling` is the old name of `layer2s`, kept so existing calls keep working.
// Like the website's Layer 2s section, the set holds layer 3s too.
const TvsCategorySchema = v.enum(['layer2s', 'scaling'])
export type TvsCategory = 'layer2s'

export function parseTvsCategory(
  category: v.infer<typeof TvsCategorySchema> | undefined,
): TvsCategory {
  return category === 'scaling' || category === undefined ? 'layer2s' : category
}

/** For the sum of many projects, which also says which projects it sums. */
export const TvsSumQuerySchema = v.object({
  // One value for now. DeFi and privacy projects have TVS too, and a sum of
  // theirs would be a value of this parameter, never a wider default.
  category: TvsCategorySchema.optional(),
  ...tvsQueryFields,
})

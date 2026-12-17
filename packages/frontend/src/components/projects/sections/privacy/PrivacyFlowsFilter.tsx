import { Fragment } from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '~/components/core/Select'

/** The assets a project's flows can be narrowed to, each with its buckets. */
export interface PrivacyFlowsFilterAsset {
  symbol: string
  buckets: { id: string; label: string }[]
}

/** `all`, an asset as `asset:<symbol>`, or a bucket as `bucket:<id>`. */
export type PrivacyFlowsFilterValue =
  | 'all'
  | `asset:${string}`
  | `bucket:${string}`

/** The buckets whose flows to chart, or undefined for all of them. */
export function getFilteredBucketIds(
  assets: PrivacyFlowsFilterAsset[],
  value: PrivacyFlowsFilterValue,
): string[] | undefined {
  if (value.startsWith('bucket:')) return [value.slice('bucket:'.length)]
  if (value.startsWith('asset:')) {
    const symbol = value.slice('asset:'.length)
    return assets
      .find((asset) => asset.symbol === symbol)
      ?.buckets.map((bucket) => bucket.id)
  }
  return undefined
}

export function PrivacyFlowsFilter({
  assets,
  value,
  setValue,
}: {
  assets: PrivacyFlowsFilterAsset[]
  value: PrivacyFlowsFilterValue
  setValue: (value: PrivacyFlowsFilterValue) => void
}) {
  return (
    <Select
      value={value}
      onValueChange={(value) => setValue(value as PrivacyFlowsFilterValue)}
    >
      <SelectTrigger
        className="primary-card:bg-surface-secondary"
        aria-label="Show the flows of one asset or pool"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="start">
        <SelectItem value="all">All assets</SelectItem>
        {assets.map((asset) =>
          asset.buckets.length > 1 ? (
            <Fragment key={asset.symbol}>
              <SelectSeparator />
              <SelectGroup>
                <SelectLabel className="text-primary">
                  {asset.symbol}
                </SelectLabel>
                <SelectItem value={`asset:${asset.symbol}`}>
                  All {asset.symbol} pools
                </SelectItem>
                {asset.buckets.map((bucket) => (
                  <SelectItem key={bucket.id} value={`bucket:${bucket.id}`}>
                    {bucket.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </Fragment>
          ) : (
            <SelectItem key={asset.symbol} value={`asset:${asset.symbol}`}>
              {asset.symbol}
            </SelectItem>
          ),
        )}
      </SelectContent>
    </Select>
  )
}

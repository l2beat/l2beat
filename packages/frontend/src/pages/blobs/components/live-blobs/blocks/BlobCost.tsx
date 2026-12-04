import { type CSSProperties, useCallback } from 'react'
import { RollingNumber } from '~/components/RollingNumber'
import { cn } from '~/utils/cn'
import { formatEthValue } from './format'

/**
 * What a blob costs at the newest block's fee, the price a batch sent now
 * pays. It counts to each new block's, so a change shows as it lands
 */
export function BlobCost({
  costEth,
  ethPriceUsd,
  hidden,
  className,
  style,
}: {
  costEth: number
  ethPriceUsd: number | undefined
  hidden: boolean
  className?: string
  style?: CSSProperties
}) {
  // RollingNumber restarts its roll whenever `format` changes identity
  const format = useCallback(
    (eth: number) => formatEthValue(eth, ethPriceUsd),
    [ethPriceUsd],
  )
  return (
    <div
      aria-hidden={hidden}
      style={style}
      className={cn(
        'flex h-4 items-center gap-1.5 whitespace-nowrap font-medium text-label-value-14 text-primary tabular-nums',
        hidden && 'invisible',
        className,
      )}
    >
      Blob cost
      <RollingNumber value={costEth} format={format} className="font-bold" />
    </div>
  )
}

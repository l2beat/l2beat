import { formatCurrency } from '@l2beat/shared-pure'
import { LazyImage } from '~/components/LazyImage'
import type { TokenGraphTile } from '~/server/features/tokens/buildTokenGraphTiles'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { TokenGraphTileDiagram } from './TokenGraphTileDiagram'

export function TokenGraphTileCard({
  tile,
  isFirstScreen,
  onOpen,
}: {
  tile: TokenGraphTile
  isFirstScreen: boolean
  onOpen: () => void
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex flex-col rounded-lg border border-divider bg-surface-primary p-4 text-left transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-brand/50"
    >
      <span className="flex w-full items-center gap-2">
        <LazyImage
          loading={isFirstScreen ? 'eager' : 'lazy'}
          src={tile.iconUrl}
          alt=""
          width={24}
          height={24}
          className="size-6 shrink-0 rounded-full"
        />
        <span className="min-w-0">
          <span className="block truncate font-bold text-label-value-15">
            {tile.symbol}
          </span>
          {tile.issuer && (
            <span className="block truncate text-label-value-12 text-secondary">
              Issued by <span className="capitalize">{tile.issuer}</span>
            </span>
          )}
        </span>
        {tile.volume !== null && (
          <span className="ml-auto flex shrink-0 flex-col items-end gap-0.5">
            <span className="font-medium text-2xs uppercase leading-none">
              24h volume
            </span>
            <span className="font-semibold text-label-value-15 tabular-nums leading-none">
              {formatCurrency(tile.volume, 'usd')}
            </span>
          </span>
        )}
      </span>

      <span className="my-3 block w-full">
        <TokenGraphTileDiagram graph={tile.graph} />
      </span>

      <span className="text-label-value-12 text-secondary">
        {count(tile.deploymentsCount, 'deployment')}
        {DOT_SEPARATOR}
        {count(tile.chainsCount, 'chain')}
        {tile.bridgesCount > 0 && (
          <>
            {DOT_SEPARATOR}
            {count(tile.bridgesCount, 'bridge')}
          </>
        )}
      </span>
    </button>
  )
}

function count(value: number, noun: string): string {
  return `${value} ${noun}${value === 1 ? '' : 's'}`
}

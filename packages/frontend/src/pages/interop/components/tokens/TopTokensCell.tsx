import type { KnownInteropBridgeType, ProjectId } from '@l2beat/shared-pure'
import { useState } from 'react'
import type { TokenDataWithoutFlows } from '~/server/features/layer2s/interop/types'
import type { TopItems } from '~/server/features/layer2s/interop/utils/getTopItems'
import { getInteropTokenUrl } from '../../utils/getInteropTokenUrl'
import type { AnchoredInteropSelection } from '../../utils/types'
import { InteropTopItems } from '../top-items/TopItems'
import { TokensDialog } from './TokensDialog'

export function TopTokensCell({
  topItems,
  type,
  protocol,
  apiSelection,
  hideDialog,
  showNetMintedValueColumn,
  itemsType = 'cell',
}: {
  topItems: TopItems<TokenDataWithoutFlows>
  type: KnownInteropBridgeType | undefined
  protocol: {
    id: ProjectId
    name: string
    slug: string
    iconUrl: string
    bridgeTypes?: KnownInteropBridgeType[]
  }
  apiSelection: AnchoredInteropSelection
  hideDialog?: boolean
  showNetMintedValueColumn?: boolean
  /** "default" matches the L2 summary's ringed 28px icons. */
  itemsType?: 'cell' | 'default'
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <InteropTopItems
        topItems={{
          items: topItems.items.map((token) => ({
            ...token,
            displayName: token.symbol,
            href: hideDialog ? getInteropTokenUrl(token) : undefined,
          })),
          remainingCount: topItems.remainingCount,
        }}
        type={itemsType}
        {...(hideDialog
          ? { hideDialog: true as const }
          : { hideDialog: false as const, setIsOpen })}
      />
      {!hideDialog && (
        <TokensDialog
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          queryInput={{ ...apiSelection, id: protocol.id, type }}
          title={
            <>
              <span>Top tokens & pairs by volume for </span>
              <a href={`/interop/protocols/${protocol.slug}`}>
                <img
                  src={protocol.iconUrl}
                  alt={protocol.name}
                  className="relative bottom-px mx-1 inline-block size-6"
                />
                <span>{protocol.name}</span>
              </a>
            </>
          }
          showNetMintedValueColumn={showNetMintedValueColumn}
        />
      )}
    </>
  )
}

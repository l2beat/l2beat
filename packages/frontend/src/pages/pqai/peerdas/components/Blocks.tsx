import type { ReactNode } from 'react'
import { MathMarkdown } from '~/components/markdown/MathMarkdown'
import { cn } from '~/utils/cn'
import { DataTable, InlineMarkdown } from '../../components/DataTable'
import { SourceLinks } from '../../components/SourceLinks'
import type { Block, Stat, WidgetId } from '../content'
import {
  BandwidthCliffWidget,
  BatchInspectorWidget,
  FakeBlobAttackWidget,
  MerklePathWidget,
  PolynomialErasureWidget,
  RsPlaygroundWidget,
} from './widgets/PeerDasWidgets'

const WIDGETS: Record<WidgetId, () => ReactNode> = {
  polyErasure: () => <PolynomialErasureWidget />,
  fakeBlobAttack: () => <FakeBlobAttackWidget />,
  merklePath: () => <MerklePathWidget />,
  rsPlayground: () => <RsPlaygroundWidget />,
  batchInspector: () => <BatchInspectorWidget />,
  bandwidthCliff: () => <BandwidthCliffWidget />,
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => <BlockView key={i} block={block} />)
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'prose':
      return (
        <MathMarkdown className="text-paragraph-15 md:text-paragraph-16 [&_code]:text-[0.875em]">
          {block.text}
        </MathMarkdown>
      )
    case 'heading':
      return (
        <h3 className="mt-2 font-semibold text-heading-18 md:text-heading-20">
          <InlineMarkdown>{block.text}</InlineMarkdown>
        </h3>
      )
    case 'stats':
      return <Stats items={block.items} />
    case 'table':
      return (
        <DataTable
          headers={block.headers}
          rows={block.rows}
          numericFrom={block.numericFrom}
          minWidth={block.minWidth}
        />
      )
    case 'callout':
      return (
        <div
          className={cn(
            'rounded-r-lg border-l-[3px] bg-surface-secondary px-4 py-3 text-paragraph-14 md:text-paragraph-15',
            block.tone === 'positive' && 'border-positive',
            block.tone === 'warning' && 'border-warning',
            block.tone === 'accent' && 'border-brand',
          )}
        >
          <p className="font-semibold text-primary">
            <InlineMarkdown>{block.title}</InlineMarkdown>
          </p>
          <div className="mt-1">
            <MathMarkdown className="text-paragraph-14 md:text-paragraph-15 [&_code]:text-[0.875em]">
              {block.text}
            </MathMarkdown>
          </div>
        </div>
      )
    case 'widget':
      return WIDGETS[block.widget]()
    case 'sources':
      return <SourceLinks sources={block.sources} />
  }
}

function Stats({ items }: { items: Stat[] }) {
  return (
    <ul className="grid divide-y divide-divider rounded-lg bg-surface-secondary sm:grid-cols-2 sm:gap-2 sm:divide-y-0 sm:bg-transparent lg:grid-cols-3">
      {items.map((stat) => (
        <li
          key={stat.label}
          className="flex flex-col gap-0.5 p-3 sm:rounded-lg sm:bg-surface-secondary md:p-4"
        >
          <span className="font-semibold text-label-value-12 text-primary uppercase">
            {stat.label}
          </span>
          <span className="font-bold text-heading-20 tabular-nums md:text-heading-24">
            <InlineMarkdown>{stat.value}</InlineMarkdown>
          </span>
          <span className="text-paragraph-13 text-secondary">
            <InlineMarkdown>{stat.note}</InlineMarkdown>
          </span>
        </li>
      ))}
    </ul>
  )
}

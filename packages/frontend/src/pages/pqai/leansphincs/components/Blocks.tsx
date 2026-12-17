import type { ReactNode } from 'react'
import { MathMarkdown } from '~/components/markdown/MathMarkdown'
import { GuideTable, SourceLinks } from '../../article/components/ArticleParts'
import type { Block, Stat, WidgetId } from '../content'
import { InlineMarkdown } from './InlineMarkdown'
import { AddressDecoder } from './widgets/AddressDecoder'
import { ArchitectureMap } from './widgets/ArchitectureMap'
import { ChainForge } from './widgets/ChainForge'
import { CounterSearch } from './widgets/CounterSearch'
import { DigestBits } from './widgets/DigestBits'
import { ForsAnatomy } from './widgets/ForsAnatomy'
import { ForsCover } from './widgets/ForsCover'
import { HypertreeIndex } from './widgets/HypertreeIndex'
import { HypertreePruning } from './widgets/HypertreePruning'
import { LamportKey } from './widgets/LamportKey'
import { LifetimeChart } from './widgets/LifetimeChart'
import { MerklePath } from './widgets/MerklePath'
import { PermutationBars } from './widgets/PermutationBars'
import { SignatureMap } from './widgets/SignatureMap'
import { Signer } from './widgets/Signer'
import { SingleChain } from './widgets/SingleChain'
import { Verifier } from './widgets/Verifier'

const WIDGETS: Record<WidgetId, () => ReactNode> = {
  lamport: () => <LamportKey />,
  singleChain: () => <SingleChain />,
  chainForge: () => <ChainForge />,
  counterSearch: () => <CounterSearch />,
  merklePath: () => <MerklePath />,
  hypertreePruning: () => <HypertreePruning />,
  hypertreeIndex: () => <HypertreeIndex />,
  forsAnatomy: () => <ForsAnatomy />,
  forsCover: () => <ForsCover />,
  lifetime: () => <LifetimeChart />,
  signatureMap: () => <SignatureMap />,
  verifier: () => <Verifier />,
  signer: () => <Signer />,
  addresses: () => <AddressDecoder />,
  digestBits: () => <DigestBits />,
  permutations: () => <PermutationBars />,
}

/** A level's blocks. Widgets are left out until `withWidgets`, so a locked
 *  level keeps its text in the page without running its widgets. */
export function Blocks({
  blocks,
  withWidgets,
}: {
  blocks: Block[]
  withWidgets: boolean
}) {
  return blocks.map((block, i) => (
    <BlockView key={i} block={block} withWidgets={withWidgets} />
  ))
}

function BlockView({
  block,
  withWidgets,
}: {
  block: Block
  withWidgets: boolean
}) {
  switch (block.kind) {
    case 'prose':
      return (
        <MathMarkdown className="text-paragraph-15 md:text-paragraph-16 [&_code]:text-[0.875em]">
          {block.text}
        </MathMarkdown>
      )
    case 'heading':
      return (
        <h4 className="mt-2 font-semibold text-heading-18 md:text-heading-20">
          <InlineMarkdown>{block.text}</InlineMarkdown>
        </h4>
      )
    case 'stats':
      return <Stats items={block.items} />
    case 'table':
      return (
        <GuideTable
          headers={block.headers}
          // The cells may hold math, which the table's own Markdown skips.
          rows={block.rows.map((row) =>
            row.map((cell, i) => (
              <InlineMarkdown key={i}>{cell}</InlineMarkdown>
            )),
          )}
          numericFrom={block.numericFrom}
          minWidth={block.minWidth}
        />
      )
    case 'architecture':
      return <ArchitectureMap focus={block.focus} />
    case 'widget':
      return withWidgets ? WIDGETS[block.widget]() : null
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
          <span className="font-semibold text-label-value-12 uppercase">
            {stat.label}
          </span>
          <span className="font-bold text-heading-24 tabular-nums">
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

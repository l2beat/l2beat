import type { ReactNode } from 'react'
import { MathMarkdown } from '~/components/markdown/MathMarkdown'
import { DataTable, InlineMarkdown } from '../../components/DataTable'
import { SourceLinks } from '../../components/SourceLinks'
import type { Block, Stat, WidgetId } from '../content'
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
    case 'architecture':
      return <ArchitectureMap focus={block.focus} />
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

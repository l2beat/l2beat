import type { Source } from '../../content/sources'

export type WidgetId =
  | 'polyErasure'
  | 'fakeBlobAttack'
  | 'merklePath'
  | 'rsPlayground'
  | 'batchInspector'
  | 'bandwidthCliff'

export interface Stat {
  label: string
  value: string
  note: string
}

export interface Option {
  text: string
  correct?: boolean
  why: string
}

export interface Question {
  prompt: string
  options: Option[]
}

export type Block =
  | { kind: 'prose'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'stats'; items: Stat[] }
  | {
      kind: 'table'
      headers: string[]
      rows: string[][]
      numericFrom?: number
      minWidth?: string
    }
  | {
      kind: 'callout'
      tone: 'accent' | 'positive' | 'warning'
      title: string
      text: string
    }
  | { kind: 'widget'; widget: WidgetId }
  | { kind: 'sources'; sources: Source[] }

export interface Level {
  id: string
  title: string
  summary: string
  blocks: Block[]
  /** Present on levels 1 to N-1; answering unlocks the next level. */
  quiz?: Question[]
}

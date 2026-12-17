import type { Source } from '../../article/content/sources'

/** The interactive parts of the page. The markdown version renders each as text. */
export type WidgetId =
  | 'lamport'
  | 'singleChain'
  | 'chainForge'
  | 'counterSearch'
  | 'merklePath'
  | 'hypertreePruning'
  | 'hypertreeIndex'
  | 'forsAnatomy'
  | 'forsCover'
  | 'lifetime'
  | 'signatureMap'
  | 'verifier'
  | 'signer'
  | 'addresses'
  | 'digestBits'
  | 'permutations'

export type ArchitectureFocus = 'all' | 'wots' | 'hypertree' | 'fors'

export interface Stat {
  label: string
  value: string
  note: string
}

export type Block =
  | { kind: 'prose'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'stats'; items: Stat[] }
  | {
      kind: 'table'
      headers: string[]
      rows: string[][]
      /** Columns from this index on are right-aligned numbers. */
      numericFrom?: number
      minWidth?: string
    }
  | { kind: 'architecture'; focus: ArchitectureFocus }
  | { kind: 'widget'; widget: WidgetId }
  | { kind: 'sources'; sources: Source[] }

export interface Option {
  text: string
  correct?: true
  /** Shown once the reader picks this option, right or wrong. */
  why: string
}

export interface Question {
  prompt: string
  options: Option[]
}

export interface Level {
  /** The anchor of the level, `level-<n>`. */
  id: string
  title: string
  /** One line on the depth map and on the level's locked card. */
  summary: string
  blocks: Block[]
  /** Answering every question unlocks the next level. The last level has none. */
  quiz?: Question[]
}

import type {
  PrivacyAdversaryId,
  PrivacyAdversarySentiment,
} from '@l2beat/config'

/** One kind of data on the map, drawn as a line. */
export interface Lane {
  id: string
  name: string
  note?: string
  /** A CSS colour from the site's tokens. */
  color: string
  /** Never leaves the user's machine. */
  private?: boolean
  /** Sent in place of the real value, like a VPN's exit IP. */
  standIn?: boolean
}

export interface LaneUse {
  lane: string
  /** `sealed`: encrypted, hashed or in a proof. `starts`: the lane begins here. */
  kind: 'reads' | 'sealed' | 'starts'
}

/**
 * What an adversary gets at a stop. `sees`: watches, but nothing there helps
 * tie the two ends. `skipped`: open because the trip skips a step of the
 * review's advice. `break`: what makes the verdict red.
 */
export type WatchMark = 'sees' | 'caution' | 'skipped' | 'break'

export interface Watch {
  mark: WatchMark
  text: string
  /** The text is a sentence of the review. */
  quoted?: boolean
  onThisTrip?: string
}

export interface Stop {
  id: string
  phase: string
  name: string
  what: string
  host: string
  /** The edge network in front of the host, which reads every request first. */
  edge?: string
  operator: string
  /** Not on every ride. */
  sometimes?: boolean
  gets: LaneUse[]
  text: string
  watch: Partial<Record<PrivacyAdversaryId, Watch>>
}

/** The user's machine or the pool, which are on the map but receive nothing new. */
export interface Place {
  name: string
  what?: string
  host: string
  text: string
  keeps?: LaneUse[]
}

export interface Segment {
  lane: string
  /** A machine, a stop or the pool. */
  from: string
  /** Absent for a lane that never leaves the machine. */
  to?: string
  /** `partial`: hidden inside a proof, or only sent on some trips. */
  style?: 'standIn' | 'partial'
  /** No end mark, because the lane continues in another segment. */
  goesOn?: boolean
}

export interface Verdict {
  sentiment: PrivacyAdversarySentiment
  value: string
  short: string
  more: string
  note?: string
  /** The verdict on the advised trip, where this trip's differs. */
  advised?: string
  /** What the project would have to change, on the ideal trips. */
  asks?: string[]
  /** The steps of the advice that work against this watcher. */
  steps?: number[]
}

/** One step of the review's advice. Its number is its place in the list. */
export interface AdviceStep {
  name: string
  /** Code is in backticks. */
  text: string
  /** How this trip takes the step. */
  note?: string
}

export interface Trip {
  id: string
  name: string
  about: string
  question: string
  /** A design whose ratings are a projection, not a ride. */
  projected?: boolean
  /** The operator whose stops the map joins with a rail. */
  operator: { id: string; name: string; legend: string }
  lanes: Lane[]
  /** Before and after the pool. */
  machines: { id: string; caption: string; lanes: string[] }[]
  pool: {
    /** The first stop after the pool. */
    before: string
    step?: string
    sealedLane?: string
  }
  segments: Segment[]
  phases: Record<string, { step?: string; name: string }>
  stops: Stop[]
  places: Record<string, Place>
  /** The review's advice, numbered as on the map's steps. */
  advice: AdviceStep[]
  verdicts: Record<PrivacyAdversaryId, Verdict>
}

import { v } from '@l2beat/validate'

/** The adversaries that the reviews rated on the day of the rides. */
export type WatcherId = v.infer<typeof WatcherId>
const WatcherId = v.enum([
  'publicObserver',
  'chainAnalyst',
  'networkObserver',
  'privilegedInsider',
  'futureAdversary',
])

export const WATCHERS: { id: WatcherId; name: string }[] = [
  { id: 'publicObserver', name: 'Public observer' },
  { id: 'chainAnalyst', name: 'Chain analyst' },
  { id: 'networkObserver', name: 'Network observer' },
  { id: 'privilegedInsider', name: 'Privileged insider' },
  { id: 'futureAdversary', name: 'Future adversary' },
]

/** One kind of data on the map, drawn as a line. */
export type Lane = v.infer<typeof Lane>
const Lane = v.strictObject({
  id: v.string(),
  name: v.string(),
  note: v.string().optional(),
  /** A CSS colour from the site's tokens. */
  color: v.string(),
  /** Never leaves the user's machine. */
  private: v.boolean().optional(),
  /** Sent in place of the real value, like a VPN's exit IP. */
  standIn: v.boolean().optional(),
})

export type LaneUse = v.infer<typeof LaneUse>
const LaneUse = v.strictObject({
  lane: v.string(),
  /** `sealed`: encrypted, hashed or in a proof. `starts`: the lane begins here. */
  kind: v.enum(['reads', 'sealed', 'starts']),
})

/**
 * What an adversary gets at a stop. `sees`: watches, but nothing there helps
 * tie the two ends. `skipped`: open because the trip skips a step of the
 * review's advice. `break`: what makes the verdict red.
 */
export type WatchMark = v.infer<typeof WatchMark>
const WatchMark = v.enum(['sees', 'caution', 'skipped', 'break'])

const Watch = v.strictObject({
  mark: WatchMark,
  text: v.string(),
  /** The text is a sentence of the review. */
  quoted: v.boolean().optional(),
  onThisTrip: v.string().optional(),
})

export type Stop = v.infer<typeof Stop>
const Stop = v.strictObject({
  id: v.string(),
  phase: v.string(),
  name: v.string(),
  what: v.string(),
  host: v.string(),
  /** The edge network in front of the host, which reads every request first. */
  edge: v.string().optional(),
  operator: v.string(),
  /** Not on every ride. */
  sometimes: v.boolean().optional(),
  gets: v.array(LaneUse),
  text: v.string(),
  watch: v.record(WatcherId, Watch.optional()),
})

/** The user's machine or the pool, which are on the map but receive nothing new. */
export type Place = v.infer<typeof Place>
const Place = v.strictObject({
  name: v.string(),
  what: v.string().optional(),
  host: v.string(),
  text: v.string(),
  keeps: v.array(LaneUse).optional(),
})

export type Segment = v.infer<typeof Segment>
const Segment = v.strictObject({
  lane: v.string(),
  /** A machine, a stop or the pool. */
  from: v.string(),
  /** Absent for a lane that never leaves the machine. */
  to: v.string().optional(),
  /** `partial`: hidden inside a proof, or only sent on some trips. */
  style: v.enum(['standIn', 'partial']).optional(),
  /** No end mark, because the lane continues in another segment. */
  goesOn: v.boolean().optional(),
})

export type Verdict = v.infer<typeof Verdict>
const Verdict = v.strictObject({
  sentiment: v.enum(['good', 'warning', 'bad']),
  value: v.string(),
  short: v.string(),
  more: v.string(),
  note: v.string().optional(),
  /** The verdict on the advised trip, where this trip's differs. */
  advised: v.string().optional(),
  /** What the project would have to change, on the ideal trips. */
  asks: v.array(v.string()).optional(),
  /** The steps of the advice that work against this watcher. */
  steps: v.array(v.number()).optional(),
})

/** One step of the review's advice. Its number is its place in the list. */
const AdviceStep = v.strictObject({
  name: v.string(),
  /** Code is in backticks. */
  text: v.string(),
  /** How this trip takes the step. */
  note: v.string().optional(),
})

export type Trip = v.infer<typeof Trip>
export const Trip = v.strictObject({
  id: v.string(),
  name: v.string(),
  about: v.string(),
  question: v.string(),
  /** A design whose ratings are a projection, not a ride. */
  projected: v.boolean().optional(),
  /** The operator whose stops the map joins with a rail. */
  operator: v.strictObject({
    id: v.string(),
    name: v.string(),
    legend: v.string(),
  }),
  lanes: v.array(Lane),
  /** Before and after the pool. */
  machines: v.array(
    v.strictObject({
      id: v.string(),
      caption: v.string(),
      lanes: v.array(v.string()),
    }),
  ),
  pool: v.strictObject({
    /** The first stop after the pool. */
    before: v.string(),
    step: v.string().optional(),
    sealedLane: v.string().optional(),
  }),
  segments: v.array(Segment),
  phases: v.record(
    v.string(),
    v.strictObject({ step: v.string().optional(), name: v.string() }),
  ),
  stops: v.array(Stop),
  places: v.record(v.string(), Place),
  /** The review's advice, numbered as on the map's steps. */
  advice: v.array(AdviceStep),
  verdicts: v.record(WatcherId, Verdict),
})

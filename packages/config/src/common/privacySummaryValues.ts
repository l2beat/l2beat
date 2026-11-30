import { formatSeconds, UnixTime } from '@l2beat/shared-pure'
import type {
  PrivacyExitWindow,
  PrivacySummaryValue,
  PrivacyWalkawayTest,
} from '../types'

type ExitWindowValue = Pick<
  PrivacyExitWindow,
  'value' | 'sentiment' | 'orderHint'
>

/** A delay is green from the first and red under the second. The methodology prints both. */
export const PRIVACY_EXIT_WINDOW_DAYS = { green: 30, yellow: 7 } as const

/**
 * The delay one channel gives the user. Without a delay, a power over funds
 * the user holds is red (`none`), and one that reaches only the funds of an
 * action the user starts is yellow (`noneOnAction`), which sorts with the
 * yellow delays.
 */
export const PRIVACY_EXIT_WINDOW = {
  infinite: {
    value: 'Infinite',
    sentiment: 'good',
    orderHint: Number.MAX_SAFE_INTEGER,
  },
  none: { value: 'None', sentiment: 'bad', orderHint: 0 },
  noneOnAction: {
    value: 'None',
    sentiment: 'warning',
    orderHint: PRIVACY_EXIT_WINDOW_DAYS.yellow * UnixTime.DAY - 1,
  },
  /**
   * A power that reaches only the funds of an action the user starts does not
   * limit the window when it waits 7 days or more: the user can stop acting.
   */
  delayOnAction: (seconds: number): ExitWindowValue =>
    seconds >= PRIVACY_EXIT_WINDOW_DAYS.yellow * UnixTime.DAY
      ? PRIVACY_EXIT_WINDOW.infinite
      : PRIVACY_EXIT_WINDOW.noneOnAction,
  delay: (seconds: number): ExitWindowValue => ({
    value: formatSeconds(seconds),
    sentiment:
      seconds >= PRIVACY_EXIT_WINDOW_DAYS.green * UnixTime.DAY
        ? 'good'
        : seconds >= PRIVACY_EXIT_WINDOW_DAYS.yellow * UnixTime.DAY
          ? 'warning'
          : 'bad',
    orderHint: seconds,
  }),
} as const satisfies Record<
  string,
  ExitWindowValue | ((seconds: number) => ExitWindowValue)
>

/** A channel's delay, and the power behind it or why it holds none, in one sentence. */
type ExitChannel = ExitWindowValue & { text: string }

/**
 * The exit window column: the time a user has before anyone else can move
 * their funds or block their exit. A project states the three channels the
 * methodology defines. The one with the shortest delay sets the value and its
 * colour, and its text is the description the tooltip shows. On a tie the
 * earlier channel wins, onchain first.
 */
export function definePrivacyExitWindow({
  channels,
  walkawayTest,
}: {
  channels: { onchain: ExitChannel; app: ExitChannel; servers: ExitChannel }
  walkawayTest: PrivacyWalkawayTest
}): PrivacyExitWindow {
  const weakest = [channels.onchain, channels.app, channels.servers].reduce(
    (weakest, next) =>
      (next.orderHint ?? 0) < (weakest.orderHint ?? 0) ? next : weakest,
  )
  return {
    value: weakest.value,
    sentiment: weakest.sentiment,
    orderHint: weakest.orderHint,
    description: weakest.text,
    walkawayTest,
  }
}

/** The reproducibility column. A project adds its description. */
export const PRIVACY_REPRODUCIBILITY = {
  full: { value: 'Reproducible', sentiment: 'good' },
  partial: { value: 'Partially reproducible', sentiment: 'warning' },
} as const satisfies Record<
  string,
  Pick<PrivacySummaryValue, 'value' | 'sentiment'>
>

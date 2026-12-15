import { formatSeconds, UnixTime } from '@l2beat/shared-pure'
import type { PrivacyExitWindow, PrivacySummaryValue } from '../types'

type ExitWindowValue = Pick<PrivacyExitWindow, 'value' | 'orderHint'> & {
  sentiment: 'good' | 'warning' | 'bad'
}

/** A delay is green from the first and red under the second. The methodology prints both. */
export const PRIVACY_EXIT_WINDOW_DAYS = { green: 30, yellow: 7 } as const

/**
 * The window one channel gives over funds the user holds. A power that reaches
 * only the funds of an action the user starts never shortens it: the user can
 * stop acting. Without a delay of 7 days it turns the channel yellow
 * (`noneOnAction`), with one it changes nothing (`delayOnAction`).
 */
export const PRIVACY_EXIT_WINDOW = {
  infinite: {
    value: 'Infinite',
    sentiment: 'good',
    orderHint: Number.MAX_SAFE_INTEGER,
  },
  none: { value: 'None', sentiment: 'bad', orderHint: 0 },
  noneOnAction: {
    value: 'Infinite',
    sentiment: 'warning',
    // Below a green infinite window, above every delay.
    orderHint: Number.MAX_SAFE_INTEGER - 1,
  },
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

/**
 * The exit window column: the time a user has before anyone else can move
 * their funds or block their exit. A project states the three channels the
 * methodology defines, each with the power behind it, or why it holds none,
 * in one sentence. The shortest window sets the value. Its channel also sets
 * the colour and the description, unless it is green and an action-only power
 * turns another channel yellow, which then sets both. On a tie the earlier
 * channel wins, onchain first.
 */
export function definePrivacyExitWindow({
  channels,
  walkawayTest,
}: Pick<PrivacyExitWindow, 'channels' | 'walkawayTest'>): PrivacyExitWindow {
  const all = [channels.onchain, channels.app, channels.servers]
  const shortest = all.reduce((shortest, next) =>
    (next.orderHint ?? 0) < (shortest.orderHint ?? 0) ? next : shortest,
  )
  // An action-only power cannot shorten a green window, only turn it yellow.
  const deciding =
    shortest.sentiment === 'good'
      ? (all.find((channel) => channel.sentiment !== 'good') ?? shortest)
      : shortest
  return {
    value: shortest.value,
    orderHint: shortest.orderHint,
    sentiment: deciding.sentiment,
    description: deciding.description,
    channels,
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

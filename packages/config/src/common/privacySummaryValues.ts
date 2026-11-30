import { formatSeconds, UnixTime } from '@l2beat/shared-pure'
import type {
  PrivacyExitChannel,
  PrivacyExitChannelValue,
  PrivacyExitWindow,
  PrivacySummaryValue,
  PrivacyWalkawayTest,
} from '../types'

type ExitDelay = Pick<
  PrivacyExitChannelValue,
  'value' | 'sentiment' | 'orderHint'
>

/** A delay is green from the first and red under the second. The methodology prints both. */
export const PRIVACY_EXIT_WINDOW_DAYS = { green: 30, yellow: 7 } as const

/** The channels in the order the tooltip lists them. On a tie, the first one sets the value. */
export const PRIVACY_EXIT_CHANNELS = [
  'onchain',
  'app',
  'servers',
] as const satisfies readonly PrivacyExitChannel[]

const INFINITE = Number.MAX_SAFE_INTEGER

/**
 * How long one channel gives the user. Without a delay, a power over funds
 * the user holds is red, and one that reaches only the funds of an action
 * the user starts is yellow. That one sorts with the yellow delays, as its
 * colour does.
 */
export const PRIVACY_EXIT_DELAY = {
  infinite: { value: 'Infinite', sentiment: 'good', orderHint: INFINITE },
  none: { value: 'None', sentiment: 'bad', orderHint: 0 },
  noneOnAction: {
    value: 'None',
    sentiment: 'warning',
    orderHint: PRIVACY_EXIT_WINDOW_DAYS.yellow * UnixTime.DAY - 1,
  },
  delay: (seconds: number): ExitDelay => ({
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
  ExitDelay | ((seconds: number) => ExitDelay)
>

/**
 * The exit window column: the time a user has before anyone else can move
 * their funds or block their exit. Each channel states its delay and the power
 * behind it, and the channel with the shortest delay sets the value, so the
 * cell and its tooltip cannot disagree. That channel's text is the
 * description, so the fact has one home.
 */
export function definePrivacyExitWindow(window: {
  walkawayTest: PrivacyWalkawayTest
  channels: Record<PrivacyExitChannel, PrivacyExitChannelValue>
}): PrivacyExitWindow {
  const channel = PRIVACY_EXIT_CHANNELS.reduce((weakest, next) =>
    orderOf(window.channels[next]) < orderOf(window.channels[weakest])
      ? next
      : weakest,
  )
  const weakest = window.channels[channel]
  const limited = orderOf(weakest) < INFINITE
  return {
    value: weakest.value,
    sentiment: weakest.sentiment,
    orderHint: weakest.orderHint,
    description: limited
      ? weakest.text
      : "No one else can move the user's funds or block their exit.",
    ...(limited && { channel }),
    ...window,
  }
}

function orderOf(value: PrivacyExitChannelValue) {
  return value.orderHint ?? 0
}

/** The reproducibility column. A project adds its description. */
export const PRIVACY_REPRODUCIBILITY = {
  full: { value: 'Reproducible', sentiment: 'good' },
  partial: { value: 'Partially reproducible', sentiment: 'warning' },
} as const satisfies Record<
  string,
  Pick<PrivacySummaryValue, 'value' | 'sentiment'>
>

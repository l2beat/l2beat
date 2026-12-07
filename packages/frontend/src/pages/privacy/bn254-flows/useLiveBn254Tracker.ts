import { useQuery } from '@tanstack/react-query'
import type { RefObject } from 'react'
import { useIsOnScreen } from '~/hooks/useIsOnScreen'
import { useNowUntil } from '~/hooks/useNowUntil'
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import type { LiveBn254Response } from '~/server/features/privacy/bn254-flows/getLiveBn254Tracker'
import { useTRPC } from '~/trpc/React'
import { BN254_LIVE_FOR_SECONDS } from './bn254Advisory'

/** One Ethereum slot */
const POLL_MS = 12_000

export type LiveBn254State =
  | { status: 'loading'; tracker?: undefined; hourly?: undefined }
  /** Nothing live, or nothing recent: the hourly figures are what there is */
  | { status: 'unavailable'; tracker?: undefined; hourly?: Bn254Tracker }
  | {
      status: 'live'
      tracker: LiveBn254Tracker
      /** The server's clock in seconds, when the device's was at `deviceMs` */
      read: { at: number; deviceMs: number }
      hourly?: undefined
    }

/** Polls only while the tracker is on screen; stops being live on a timer, poll or not */
export function useLiveBn254Tracker(
  ref: RefObject<Element | null>,
  initial: LiveBn254Response | undefined,
): LiveBn254State {
  const trpc = useTRPC()
  const onScreen = useIsOnScreen(ref)
  const { data, isError, dataUpdatedAt } = useQuery({
    ...trpc.privacy.liveBn254Tracker.queryOptions(),
    enabled: onScreen,
    refetchInterval: onScreen ? POLL_MS : false,
    staleTime: POLL_MS,
    initialData: initial,
    // `readAt` is in the future for a device whose clock is behind, and would keep old figures live
    initialDataUpdatedAt: () =>
      initial && Math.min(initial.readAt * 1000, Date.now()),
  })
  // The block's age at the read is the server's to tell; the device's clock only counts on from there
  const staleAtMs = data?.live
    ? dataUpdatedAt +
      (BN254_LIVE_FOR_SECONDS -
        Math.max(0, data.readAt - data.live.head.timestamp)) *
        1000
    : undefined
  // The first render has no clock of its own and matches the server's
  const now = useNowUntil(staleAtMs) ?? dataUpdatedAt
  if (!data) return { status: isError ? 'unavailable' : 'loading' }
  if (!data.live || staleAtMs === undefined || now > staleAtMs) {
    return { status: 'unavailable', hourly: data.hourly }
  }
  return {
    status: 'live',
    tracker: data.live,
    read: { at: data.readAt, deviceMs: dataUpdatedAt },
  }
}

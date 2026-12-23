import { UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { getMockNow } from './getMockNow'

export function getServerNow(): UnixTime {
  return env.MOCK ? getMockNow() : UnixTime.now()
}

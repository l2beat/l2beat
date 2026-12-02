import { assert, formatSeconds } from '@l2beat/shared-pure'
import type { BlipEnv } from '../../blip/type'
import type { ContractValue } from '../output/types'
import type { ArgType } from './BaseTypeCaster'

export const TimeSince = {
  cast: function (
    _arg: ArgType,
    incomingValue: ContractValue,
    env: BlipEnv,
  ): ContractValue {
    assert(typeof incomingValue === 'number', 'Incoming value must be a number')
    assert(
      env.timestamp !== undefined,
      'TimeSince needs the discovery timestamp',
    )
    return formatSeconds(env.timestamp - incomingValue)
  },
}

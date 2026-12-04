import type { BlipEnv } from '../../blip/type'
import type { ContractValue } from '../output/types'

export type ArgType = { [key: string]: string | number | boolean }

export interface BaseTypeCaster {
  // A caster that needs the time takes it from `env`, never from the clock,
  // or rerunning a discovery gives a different discovered.json.
  cast(arg: ArgType, incomingValue: ContractValue, env?: BlipEnv): ContractValue
}

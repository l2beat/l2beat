import { expect } from 'earl'
import { executeBlip } from '../../blip/executeBlip'

describe('TimeSince', () => {
  it('measures from the discovery timestamp, not the clock', () => {
    expect(
      executeBlip(1_000_000 - 90_000, ['format', 'TimeSince'], {
        timestamp: 1_000_000,
      }),
    ).toEqual('1d 1h')
  })

  it('refuses to run without a discovery timestamp', () => {
    expect(() => executeBlip(1, ['format', 'TimeSince'], {})).toThrow(
      'TimeSince needs the discovery timestamp',
    )
  })
})

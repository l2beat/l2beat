import { UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { dehydrate, hydrate, QueryObserver } from '@tanstack/react-query'
import { expect, mockFn } from 'earl'
import { createQueryClient } from './queryClient'

const MINUTE = UnixTime.MINUTE * 1000
const queryKey = ['chart']

// Why: too short a stale time downloads a page's charts again on every load,
// and too long a one stops recent activity from refreshing.
// Method: move the clock between the server's read and the browser's first
// observer, which fetches on mount only when the data is stale.
describe(createQueryClient.name, () => {
  let clock: InstalledClock

  beforeEach(() => {
    clock = install({ now: Date.UTC(2026, 0, 1), toFake: ['Date'] })
  })

  afterEach(() => {
    clock.uninstall()
  })

  it('keeps data that came with the page for 35 minutes', async () => {
    const browser = await openPage({ dataAge: 33 * MINUTE })
    expect(fetchesOnMount(browser)).toEqual(0)
  })

  it('fetches data that came with the page once it is older', async () => {
    const browser = await openPage({ dataAge: 36 * MINUTE })
    expect(fetchesOnMount(browser)).toEqual(1)
  })

  it('keeps what the browser fetched itself for 10 minutes only', async () => {
    const browser = createQueryClient()
    await browser.prefetchQuery({ queryKey, queryFn: () => 'chart' })

    clock.tick(9 * MINUTE)
    expect(fetchesOnMount(browser)).toEqual(0)
    clock.tick(2 * MINUTE)
    expect(fetchesOnMount(browser)).toEqual(1)
  })

  async function openPage({ dataAge }: { dataAge: number }) {
    const server = createQueryClient()
    await server.prefetchQuery({ queryKey, queryFn: () => 'chart' })
    const sent = dehydrate(server)

    clock.tick(dataAge)
    const browser = createQueryClient()
    hydrate(browser, sent)
    return browser
  }
})

function fetchesOnMount(client: ReturnType<typeof createQueryClient>) {
  const queryFn = mockFn(async () => 'newer chart')
  const observer = new QueryObserver(client, { queryKey, queryFn })
  const unsubscribe = observer.subscribe(() => {})
  unsubscribe()
  return queryFn.calls.length
}

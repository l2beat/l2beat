import { expect } from 'earl'
import { createElement, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { TooltipProvider } from '~/components/core/tooltip/Tooltip'
import { PrivacyProjectStats } from './PrivacyProjectStats'

const BASE_PROPS = {
  totalValueLockedUsd: 1_000_000,
  hasTvl: true,
  assetsCount: 2,
  bucketsCount: 4,
  deposits: {
    total: 100,
    last7d: 10,
    last30d: 50,
  },
}

const SERIES = {
  id: '0.1-eth:100000000000000000',
  projectId: 'tornado-cash',
  bucketId: '0.1-eth',
  label: '0.1 ETH',
  compactLabel: '0.1 ETH',
  headlineLabel: '0.1 ETH',
  description: 'Unique depositors in the 0.1 ETH bucket.',
  steps: ['Deposit 0.1 ETH.'],
  minimumAmount: '100000000000000000',
  sinceTimestamp: 0,
}

describe(PrivacyProjectStats.name, () => {
  it('renders N/A when TVL is not configured', () => {
    const html = renderStats({ hasTvl: false, totalValueLockedUsd: undefined })

    expect(html).toInclude('N/A')
    expect(html).not.toInclude('No data')
  })

  it('renders No data when TVL is configured but has no value', () => {
    const html = renderStats({ hasTvl: true, totalValueLockedUsd: undefined })

    expect(html).toInclude('No data')
    expect(html).not.toInclude('N/A')
  })

  it('renders a measured zero', () => {
    const html = renderStats({ hasTvl: true, totalValueLockedUsd: 0 })

    expect(html).toInclude('$0.00')
    expect(html).not.toInclude('No data')
    expect(html).not.toInclude('N/A')
  })

  it('shows the active relayer count when tracking is configured', () => {
    const html = render(
      createElement(PrivacyProjectStats, {
        ...BASE_PROPS,
        relayerStat: { kind: 'activeRelayers', value: 12 },
      }),
    )

    const relayerTile = html.slice(html.indexOf('>Active relayers</span>'))
    expect(relayerTile).toInclude('>12</span>')
    expect(relayerTile).toInclude('/ 30d')
  })

  it('shows a zero active relayer count', () => {
    const html = render(
      createElement(PrivacyProjectStats, {
        ...BASE_PROPS,
        relayerStat: { kind: 'activeRelayers', value: 0 },
      }),
    )

    expect(html).toInclude('>Active relayers</span>')
  })

  it('shows the average daily relayer count for sampled tracking', () => {
    const html = render(
      createElement(PrivacyProjectStats, {
        ...BASE_PROPS,
        relayerStat: { kind: 'avgDailyRelayers', value: 46 },
      }),
    )

    expect(html).toInclude('Avg. relayers 30d')
    expect(html).toInclude('>46</span>')
    expect(html).not.toInclude('Active relayers')
  })

  it('hides the metric when relayer tracking is not configured', () => {
    const html = render(createElement(PrivacyProjectStats, BASE_PROPS))

    expect(html).not.toInclude('Active relayers')
  })

  it('shows relayers when flow tracking is not configured', () => {
    const html = render(
      createElement(PrivacyProjectStats, {
        ...BASE_PROPS,
        assetsCount: 1,
        bucketsCount: 0,
        relayerStat: { kind: 'activeRelayers' as const, value: 3 },
      }),
    )

    expect(html).toInclude('Live asset metrics')
    expect(html).toInclude('Not tracked')
    expect(html).toInclude('>Active relayers</span>')
    expect(html).toInclude('>3</span>')
  })

  it('keeps a not-applicable anonymity set when nothing else is tracked', () => {
    const html = render(
      createElement(PrivacyProjectStats, {
        ...BASE_PROPS,
        hasTvl: false,
        totalValueLockedUsd: undefined,
        assetsCount: 0,
        bucketsCount: 0,
        anonymitySet: {
          status: 'not-applicable',
          description: 'Each payment goes to a fresh address.',
        },
      }),
    )

    expect(html).toInclude('Anonymity set')
    expect(html).toInclude('>N/A</button>')
    expect(html).toInclude('Live asset metrics')
  })

  it('merges 7d, 30d and total deposits into one desktop tile', () => {
    const html = render(
      createElement(PrivacyProjectStats, {
        ...BASE_PROPS,
        deposits: {
          total: 325_980,
          last7d: 1_330,
          change7d: -0.414,
          last30d: 7_310,
        },
      }),
    )

    expect(html).toInclude('>Deposits</span>')
    expect(html).toInclude('1.33')
    expect(html).toInclude('/ 7d')
    expect(html).toInclude('7.31')
    expect(html).toInclude('/ 30d')
    expect(html).toInclude('325.98')
    expect(html).toInclude('total')
  })

  it('drops the zero decimals of a round count', () => {
    const html = render(
      createElement(PrivacyProjectStats, {
        ...BASE_PROPS,
        deposits: { total: 326_000, last7d: 1_300, last30d: 7_000 },
        anonymitySet: {
          status: 'available',
          value: 2_000,
          syncingLabels: [],
          series: SERIES,
        },
      }),
    )

    // formatInteger puts a hair space before the unit.
    expect(html).toInclude('326\u200aK')
    expect(html).toInclude('1.3\u200aK')
    expect(html).toInclude('>7\u200aK')
    expect(html).toInclude('>2\u200aK</span>')
    expect(html).not.toInclude('.00\u200aK')
  })

  it('renders the anonymity set stat with its headline label', () => {
    const html = render(
      createElement(PrivacyProjectStats, {
        ...BASE_PROPS,
        anonymitySetType: 'deposits',
        anonymitySet: {
          status: 'available',
          value: 652,
          syncingLabels: [],
          series: SERIES,
        },
      }),
    )

    expect(html).toInclude('Anonymity set')
    expect(html).toInclude('>652</span>')
    expect(html).toInclude('>0.1 ETH</span>')
  })

  it('shows anonymity set when flow tracking is not configured', () => {
    const html = render(
      createElement(PrivacyProjectStats, {
        ...BASE_PROPS,
        hasTvl: false,
        assetsCount: 0,
        bucketsCount: 0,
        anonymitySetType: 'key-registrations',
        anonymitySet: {
          status: 'available',
          value: 142,
          syncingLabels: [],
          series: {
            id: 'key-registrations',
            projectId: 'umbra',
            bucketId: 'key-registrations',
            label: 'Registered recipients',
            compactLabel: 'Registered recipients',
            description: 'Unique addresses that registered stealth keys.',
            steps: ['Register keys.'],
            minimumAmount: '0',
            sinceTimestamp: 0,
          },
        },
      }),
    )

    expect(html).toInclude('Anonymity set')
    expect(html).toInclude('>142</span>')
    expect(html).toInclude('Live asset metrics')
  })
})

function renderStats({
  hasTvl,
  totalValueLockedUsd,
}: {
  hasTvl: boolean
  totalValueLockedUsd: number | undefined
}) {
  return render(
    createElement(PrivacyProjectStats, {
      ...BASE_PROPS,
      hasTvl,
      totalValueLockedUsd,
    }),
  )
}

function render(children: ReactNode): string {
  return renderToStaticMarkup(
    createElement(TooltipProvider, undefined, children),
  )
}

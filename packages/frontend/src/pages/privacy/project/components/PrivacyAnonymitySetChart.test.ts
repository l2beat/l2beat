import { expect } from 'earl'
import { buildChartData, buildChartSeries } from './PrivacyAnonymitySetChart'

const SERIES = [
  {
    id: 'eth-0.1',
    label: '0.1 ETH',
    compactLabel: '0.1 ETH',
    minimumAmount: '1',
  },
  { id: 'eth-1', label: '1 ETH', compactLabel: '1 ETH', minimumAmount: '10' },
]

const META = {
  'eth-0.1': {
    label: '0.1 ETH',
    color: 'var(--chart-emerald)',
    indicatorType: { shape: 'line' as const },
  },
  'eth-1': {
    label: '1 ETH',
    color: 'var(--chart-pink)',
    indicatorType: { shape: 'line' as const },
  },
}

describe(buildChartData.name, () => {
  it('projects break values onto item ids in elliptic-curve-break mode and today values in today mode', () => {
    const today: [number, ...number[]][] = [[100, 644, 473]]
    const broken: [number, ...number[]][] = [[100, 263, 211]]

    const todayRows = buildChartData(today, broken, SERIES, 'today')
    const breakRows = buildChartData(
      today,
      broken,
      SERIES,
      'elliptic-curve-break',
    )

    expect(todayRows?.[0]?.['eth-0.1']).toEqual(644)
    expect(todayRows?.[0]?.['eth-1']).toEqual(473)
    expect(breakRows?.[0]?.['eth-0.1']).toEqual(263)
    expect(breakRows?.[0]?.['eth-1']).toEqual(211)
  })
})

describe(buildChartSeries.name, () => {
  it('does not dim visible series when hoveredKey is hidden', () => {
    const compareSeries = buildChartSeries(
      SERIES,
      META,
      'compare',
      ['eth-0.1'],
      'eth-1',
    )
    const todaySeries = buildChartSeries(
      SERIES,
      META,
      'today',
      ['eth-0.1'],
      'eth-1',
    )

    const eth01Solid = compareSeries.find((s) => s.key === 'eth-0.1')
    expect(eth01Solid?.strokeOpacity).toEqual(1)
    expect(todaySeries[0]?.strokeOpacity).toEqual(1)
  })
})

import { expect } from 'earl'
import {
  getTooltipTriggerDescription,
  renderOnServer,
} from '~/test/tooltipMarkup'
import { PartiesCell } from './PartiesCell'

describe(PartiesCell.name, () => {
  const values = ['Public', 'App', 'Servers', 'Keyholders', 'Codebreaker'].map(
    (name) => ({
      name,
      value: `Rating for ${name}`,
      description: `Reason for ${name}`,
      sentiment: 'warning' as const,
      powers: { see: 'good', stop: 'UnderReview', take: 'warning' } as const,
    }),
  )

  function description(isUnderReview: boolean) {
    const html = renderOnServer(
      <PartiesCell
        href="/project"
        values={values}
        isUnderReview={isUnderReview}
      />,
    )
    return getTooltipTriggerDescription(html).text
  }

  it('includes all five ratings and reasons in the server-rendered HTML', () => {
    const text = description(false)
    for (const value of values) {
      expect(text).toInclude(value.value)
      expect(text).toInclude(value.description)
    }
  })

  it('shows each power even when the worst one hides an incomplete review', () => {
    const text = description(false)
    for (const label of [
      'See',
      'Stop',
      'Take',
      'Low risk',
      'Not reviewed',
      'Limited protection',
    ]) {
      expect(text).toInclude(label)
    }
  })

  it('withholds preliminary ratings and reasons during review', () => {
    const text = description(true)
    expect(text).toInclude('IN REVIEW')
    expect(text).not.toInclude('Rating for')
    expect(text).not.toInclude('Reason for')
    expect(text).not.toInclude('Limited protection')
  })
})

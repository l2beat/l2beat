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

  it('withholds preliminary ratings and reasons during review', () => {
    const text = description(true)
    expect(text).toInclude('IN REVIEW')
    expect(text).not.toInclude('Rating for')
    expect(text).not.toInclude('Reason for')
  })
})

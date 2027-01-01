import { PARTY_ORDER } from '@l2beat/config/build/common/parties'
import { expect } from 'earl'
import {
  getTooltipTriggerDescription,
  renderOnServer,
} from '~/test/tooltipMarkup'
import { PartiesCell } from './PartiesCell'

describe(PartiesCell.name, () => {
  const values = PARTY_ORDER.map((id) => ({
    id,
    href: '#sovereignty-' + id,
    name: id,
    value: `Rating for ${id}`,
    description: `Reason for ${id}`,
    sentiment: 'warning' as const,
    powers: {
      privacy: { sentiment: 'good', text: '' },
      liveness: { sentiment: 'UnderReview', text: '' },
      safety: { sentiment: 'warning', text: '' },
    } as const,
  }))

  function render(isUnderReview: boolean) {
    return renderOnServer(
      <PartiesCell
        projectName="Railgun"
        href="/project"
        values={values}
        isUnderReview={isUnderReview}
      />,
    )
  }
  function description(isUnderReview: boolean) {
    return getTooltipTriggerDescription(render(isUnderReview)).text
  }

  it('names the project in its link', () => {
    expect(render(false)).toInclude('aria-label="Railgun Sovereignty"')
  })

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
      'Privacy: Low risk.',
      'Liveness: Not reviewed.',
      'Safety: Limited risk.',
    ]) {
      expect(text).toInclude(label)
    }
  })

  it('withholds preliminary ratings and reasons during review', () => {
    const text = description(true)
    expect(text).toInclude('IN REVIEW')
    expect(text).not.toInclude('Rating for')
    expect(text).not.toInclude('Reason for')
    expect(text).not.toInclude('Limited risk')
  })
})

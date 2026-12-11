import { expect } from 'earl'
import { toPrivacyRiskGroups } from './toPrivacyRiskGroups'

describe(toPrivacyRiskGroups.name, () => {
  it('turns each category into a group of plain-text items linking to a section', () => {
    const groups = toPrivacyRiskGroups(
      [
        {
          category: 'Funds can be stolen if',
          risks: [
            { text: 'the verifier accepts an invalid proof.' },
            { text: 'the owner pushes a malicious [**upgrade**](#upgrades).' },
          ],
        },
        {
          category: 'Privacy can be lost if',
          risks: [
            { text: 'the backend leaks data.', see: ['privilegedInsider'] },
            { text: 'cryptography breaks.' },
          ],
        },
      ],
      { hasDescription: true },
    )

    expect(
      groups.map((group) => ({
        name: group.name,
        items: group.items.map(
          (item) => `${item.text} -> ${item.referencedId}`,
        ),
      })),
    ).toEqual([
      {
        name: 'Funds can be stolen if',
        items: [
          'the verifier accepts an invalid proof. -> detailed-description',
          'the owner pushes a malicious upgrade. -> upgrades',
        ],
      },
      {
        name: 'Privacy can be lost if',
        items: [
          'the backend leaks data. -> privacy-adversaries-privileged-insider',
          'cryptography breaks. -> privacy-adversaries',
        ],
      },
    ])
  })

  it('links to the adversaries on a page without a description', () => {
    const [group] = toPrivacyRiskGroups(
      [
        {
          category: 'Funds can be stolen if',
          risks: [{ text: 'the verifier accepts an invalid proof.' }],
        },
      ],
      { hasDescription: false },
    )

    expect(group?.items[0]?.referencedId).toEqual('privacy-adversaries')
  })
})

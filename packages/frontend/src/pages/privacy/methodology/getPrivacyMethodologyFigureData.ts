import { PARTIES, PARTY_ORDER } from '@l2beat/config/build/common/parties'
import { PRIVACY_CATEGORIES } from '@l2beat/config/build/common/privacyCategories'

export type PrivacyMethodologyFigureData = ReturnType<
  typeof getPrivacyMethodologyFigureData
>

/**
 * The definitions the figures show. They come in as props: the config build
 * is CommonJS, which the browser bundle cannot import from.
 */
export function getPrivacyMethodologyFigureData() {
  return {
    parties: PARTY_ORDER.map((id) => ({
      id,
      label: PARTIES[id].label,
      text: PARTIES[id].description,
    })),
    fields: [
      { id: 'sender', label: 'Sender' },
      { id: 'recipient', label: 'Recipient' },
      { id: 'asset', label: 'Asset' },
      { id: 'amount', label: 'Amount' },
      { id: 'linkage', label: 'Link' },
    ],
    categories: Object.values(PRIVACY_CATEGORIES).map(
      ({ id, label, description }) => ({ id, label, description }),
    ),
  }
}

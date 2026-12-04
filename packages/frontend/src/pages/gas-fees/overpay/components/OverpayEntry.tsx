import { toHash } from '~/hooks/useHashParam'
import { OVERPAY_ADDRESS_PARAM, OVERPAY_PATH } from '../../paths'
import { OverpayAddressField } from './OverpayAddressField'

const FIELD_ID = 'gas-fees-overpay-address'

/**
 * The way into the overpay check from the tipping card. It opens the check
 * page with the address after the #, where our server never sees it. Before
 * the page hydrates the form opens the check page without the address.
 */
export function OverpayEntry() {
  return (
    <form
      action={OVERPAY_PATH}
      method="get"
      onSubmit={(e) => {
        e.preventDefault()
        const field = e.currentTarget.elements.namedItem(FIELD_ID)
        const address =
          field instanceof HTMLInputElement ? field.value.trim() : ''
        const hash =
          address === '' ? '' : toHash({ [OVERPAY_ADDRESS_PARAM]: address })
        window.location.assign(`${OVERPAY_PATH}${hash}`)
      }}
      className="flex flex-col gap-2 rounded-lg bg-surface-secondary p-3 sm:flex-row sm:items-center sm:gap-3"
    >
      <label htmlFor={FIELD_ID} className="font-bold text-sm sm:shrink-0">
        How much did you overpay?
      </label>
      <OverpayAddressField size="md" id={FIELD_ID} />
    </form>
  )
}

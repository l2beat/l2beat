import { OverpayAddressField } from '../../overpay/components/OverpayAddressField'
import { OVERPAY_PATH } from '../../paths'

/**
 * The way into the overpay check from the tipping card: a plain form, so it
 * opens the check page with ?address= before the page hydrates too
 */
export function OverpayEntry() {
  return (
    <form
      action={OVERPAY_PATH}
      method="get"
      className="flex flex-col gap-2 rounded-lg bg-surface-secondary p-3 sm:flex-row sm:items-center sm:gap-3"
    >
      <label
        htmlFor="gas-fees-overpay-address"
        className="font-bold text-sm sm:shrink-0"
      >
        How much did you overpay?
      </label>
      <OverpayAddressField size="md" id="gas-fees-overpay-address" />
    </form>
  )
}

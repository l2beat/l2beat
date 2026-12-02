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
      <div className="flex min-w-0 flex-1 gap-2">
        <input
          id="gas-fees-overpay-address"
          name="address"
          placeholder="0x… or name.eth"
          spellCheck={false}
          autoComplete="off"
          className="h-10 min-w-0 flex-1 rounded-lg border border-divider bg-surface-primary px-3 font-mono text-primary text-sm outline-none placeholder:text-secondary focus:border-brand"
        />
        <button
          type="submit"
          className="h-10 rounded-lg bg-brand px-5 font-bold text-sm text-white"
        >
          Check
        </button>
      </div>
    </form>
  )
}

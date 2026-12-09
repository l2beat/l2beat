import { GAS_FEES_TIERS, type GasFeesTier } from '@l2beat/shared-pure'
import { useState } from 'react'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { useHashParam } from '~/hooks/useHashParam'
import { TIER_LABELS } from '../../components/tipping/tiers'
import { OVERPAY_ADDRESS_PARAM } from '../../paths'
import { useOverpayCheck } from '../useOverpayCheck'
import { isAddressInput } from '../utils/blockscout'
import { OverpayAddressField } from './OverpayAddressField'
import { describeOutcome, OverpayResult } from './OverpayResult'

/** The yearly figure's tier */
const DEFAULT_TIER: GasFeesTier = 'fast'
const ERROR_ID = 'gas-fees-overpay-address-error'
const TIER_LABEL_ID = 'gas-fees-overpay-tier-label'

interface Edit {
  /** The link's address at the time */
  under: string
  /** Undefined until the reader types: the field shows the link's address */
  typed?: string
  pressedInvalid: boolean
}

/**
 * The check's form. The address and the tier are in the URL, so a check can
 * be shared, and after its #, so the address never reaches our server.
 */
export function OverpaySection() {
  const [addressParam, setAddress] = useHashParam(OVERPAY_ADDRESS_PARAM)
  // The entry form on the gas fees page sends what was typed, spaces and all
  const address = addressParam.trim()
  const [tierParam, setTierParam] = useHashParam('tier')
  const tier = GAS_FEES_TIERS.find((t) => t === tierParam) ?? DEFAULT_TIER
  // What the reader typed, and whether Check was pressed on a wrong value,
  // while the link held `under`. A link with another address starts afresh,
  // so the field never names one address over another's result.
  const untouched: Edit = { under: address, pressedInvalid: false }
  const [kept, setEdit] = useState(untouched)
  const edit = kept.under === address ? kept : untouched
  // Dropped for good, not hidden: it must not come back with the address
  if (edit !== kept) setEdit(untouched)
  const { typed, pressedInvalid } = edit
  const draft = typed ?? address
  // A value that came in the link was pressed for on the page it came from
  const invalid =
    pressedInvalid ||
    (typed === undefined && address !== '' && !isAddressInput(address))
  const { check, isFetching, retry } = useOverpayCheck(
    isAddressInput(address) ? address : undefined,
    tier,
  )

  return (
    <section className="flex flex-col gap-4">
      <form
        className="max-w-[640px]"
        onSubmit={(e) => {
          e.preventDefault()
          const value = draft.trim()
          if (!isAddressInput(value)) {
            setEdit({ under: address, typed: draft, pressedInvalid: true })
          }
          // The same address again, in any casing, is a second try at a check that failed
          else if (value.toLowerCase() === address.toLowerCase()) retry()
          else setAddress(value)
        }}
      >
        <OverpayAddressField
          size="lg"
          aria-label="Ethereum address, ENS name or .gwei name"
          value={draft}
          onChange={(e) => {
            const value = e.target.value
            setEdit({
              under: address,
              typed: value,
              // Cleared as soon as the reader types a right value
              pressedInvalid: pressedInvalid && !isAddressInput(value.trim()),
            })
          }}
          invalid={invalid}
          aria-describedby={invalid ? ERROR_ID : undefined}
          pending={isFetching}
        />
      </form>
      {invalid && (
        <p id={ERROR_ID} className="text-negative text-sm">
          An address is 0x and 40 hex characters, and a name looks like name.eth
          or name.gwei.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span id={TIER_LABEL_ID} className="font-medium text-sm">
          Compare with our estimated tip
        </span>
        <RadioGroup
          aria-labelledby={TIER_LABEL_ID}
          name="gasFeesOverpayTier"
          value={tier}
          onValueChange={(t) => setTierParam(t === DEFAULT_TIER ? '' : t)}
        >
          {GAS_FEES_TIERS.map((t) => (
            <RadioGroupItem key={t} value={t}>
              {TIER_LABELS[t].name}
            </RadioGroupItem>
          ))}
        </RadioGroup>
        <span className="text-secondary text-sm">
          {TIER_LABELS[tier].promise}
        </span>
      </div>
      {/* Always there, so a screen reader hears the outcome when it arrives */}
      <p role="status" className="sr-only">
        {describeOutcome(check, tier)}
      </p>
      {check.status !== 'idle' && (
        <div className="border-divider border-t pt-4">
          {/* Keyed, so one address's opened table isn't the next one's */}
          <OverpayResult
            key={address.toLowerCase()}
            tier={tier}
            check={check}
          />
        </div>
      )}
    </section>
  )
}

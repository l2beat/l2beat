import { GAS_FEES_TIERS, type GasFeesTier } from '@l2beat/shared-pure'
import { useState } from 'react'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { useQueryParam } from '~/hooks/useQueryParam'
import { TIER_LABELS } from '../../components/tipping/tiers'
import { OVERPAY_ADDRESS_PARAM } from '../../paths'
import { useOverpayCheck } from '../useOverpayCheck'
import { isAddressInput } from '../utils/blockscout'
import { OverpayAddressField } from './OverpayAddressField'
import { OverpayResult } from './OverpayResult'

/** The yearly figure's tier */
const DEFAULT_TIER: GasFeesTier = 'fast'
const ERROR_ID = 'gas-fees-overpay-address-error'
const TIER_LABEL_ID = 'gas-fees-overpay-tier-label'

/** The check's form: the address and the tier in the URL, so a check can be shared */
export function OverpaySection() {
  const [addressParam, setAddress] = useQueryParam(OVERPAY_ADDRESS_PARAM, '', {
    replaceState: true,
  })
  // The entry form on the gas fees page sends what was typed, spaces and all
  const address = addressParam.trim()
  const [tierParam, setTierParam] = useQueryParam('tier', DEFAULT_TIER, {
    replaceState: true,
  })
  const tier = GAS_FEES_TIERS.find((t) => t === tierParam) ?? DEFAULT_TIER
  const [draft, setDraft] = useState(address)
  // Set by a press of Check on a wrong value, and cleared as soon as the
  // reader types a right one. A value that came in the link was pressed for
  // on the page it came from.
  const [invalid, setInvalid] = useState(
    address !== '' && !isAddressInput(address),
  )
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
          if (!isAddressInput(value)) setInvalid(true)
          // The same address again, in any casing, is a second try at a check that failed
          else if (value.toLowerCase() === address.toLowerCase()) retry()
          else setAddress(value)
        }}
      >
        <OverpayAddressField
          size="lg"
          aria-label="Ethereum address or ENS name"
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value)
            if (isAddressInput(e.target.value.trim())) setInvalid(false)
          }}
          invalid={invalid}
          aria-describedby={invalid ? ERROR_ID : undefined}
          pending={isFetching}
        />
      </form>
      {invalid && (
        <p id={ERROR_ID} className="text-negative text-sm">
          An address is 0x and 40 hex characters, and an ENS name looks like
          name.eth.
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
          onValueChange={setTierParam}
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

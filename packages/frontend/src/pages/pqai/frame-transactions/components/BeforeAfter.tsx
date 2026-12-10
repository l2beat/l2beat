import { ArrowRightIcon } from '~/icons/ArrowRight'

const TODAY_STEPS = [
  { tag: 'FIXED', text: 'Recover sender from one secp256k1 signature' },
  { tag: 'FIXED', text: 'Sender pays gas up front' },
  { tag: 'FIXED', text: 'Run one top-level call (to, value, data)' },
]

const FRAME_STEPS = [
  {
    tag: 'PROOF',
    text: 'Verify any signature or ZK proof statelessly',
    accent: true,
  },
  {
    tag: 'VERIFY',
    text: 'Account code approves acting, payer approves gas',
    accent: true,
  },
  {
    tag: 'SENDER / DEFAULT',
    text: 'Run multiple calls, batch atomically, or deploy first',
    accent: false,
  },
]

/** Visual mental model comparing today's hardcoded transaction with modular frames. */
export function BeforeAfter() {
  return (
    <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
      <div className="flex flex-col gap-2 rounded-lg bg-surface-secondary p-3 md:p-4">
        <span className="font-semibold text-label-value-12 text-primary uppercase">
          Today’s transaction
        </span>
        <p className="text-paragraph-13 text-secondary">
          Protocol locks signature, gas payment, and execution into one fixed
          step.
        </p>
        <ol className="mt-1 flex flex-col gap-1.5">
          {TODAY_STEPS.map((step, i) => (
            <li
              key={step.text}
              className="flex items-start gap-2 rounded-md bg-surface-primary px-2.5 py-2"
            >
              <span className="mt-0.5 font-semibold text-label-value-12 text-secondary tabular-nums">
                {i + 1}
              </span>
              <span className="text-label-value-13">{step.text}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex items-center justify-center">
        <ArrowRightIcon className="size-5 fill-primary max-md:rotate-90" />
      </div>

      <div className="flex flex-col gap-2 rounded-lg bg-surface-secondary p-3 md:p-4">
        <span className="font-semibold text-(--accent) text-label-value-12 uppercase">
          Frame transaction (EIP-8141)
        </span>
        <p className="text-paragraph-13 text-secondary">
          Decouples proving, authorizing, paying, and acting into independent
          frames.
        </p>
        <ol className="mt-1 flex flex-col gap-1.5">
          {FRAME_STEPS.map((step) => (
            <li
              key={step.tag}
              className={
                step.accent
                  ? 'flex flex-col gap-0.5 rounded-md bg-(--accent)/10 px-2.5 py-2'
                  : 'flex flex-col gap-0.5 rounded-md bg-surface-primary px-2.5 py-2'
              }
            >
              <span className="font-semibold text-(--accent) text-label-value-12 uppercase">
                {step.tag}
              </span>
              <span className="text-label-value-13">{step.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

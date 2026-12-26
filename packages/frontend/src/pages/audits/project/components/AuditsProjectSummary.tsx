import { formatInteger } from '@l2beat/shared-pure'
import {
  AUDITS_READING_MODE_META,
  type AuditsReadingMode,
} from '~/components/audits/AuditsReadingMode'
import {
  formatShare,
  UNCOUNTED_UNITS_NOTE,
} from '~/components/audits/auditStatus'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { InfoIcon } from '~/icons/Info'
import type {
  AuditsProjectCodeNumbers,
  AuditsProjectDetails,
} from '~/server/features/audits/types'
import { cn } from '~/utils/cn'

type Props = Pick<
  AuditsProjectDetails,
  | 'coverage'
  | 'contracts'
  | 'verifiers'
  | 'fullyCoveredContracts'
  | 'projectCode'
  | 'scope'
>

/** The numbers of one reading, see AuditsProjectCodeNumbers. */
type Numbers = AuditsProjectCodeNumbers

const FULLY_AUDITED_TOOLTIP = `Share of the critical contracts whose whole deployed source, every unit of every file, is identical to audited code. Contracts without verified source count as not covered. ${UNCOUNTED_UNITS_NOTE}`
const LINES_TOOLTIP = `Deployed lines identical to an audited version: every line of identical units plus the unchanged lines of differing units. ${UNCOUNTED_UNITS_NOTE}`

/**
 * The two shares under every reading at once: the protocol's own code read
 * strictly and read relaxed side by side, and the strict reading with
 * library code as a smaller line under them. A project without a scope has
 * no readings and shows its base numbers.
 */
export function AuditsProjectSummary(props: Props) {
  const { scope, verifiers } = props
  return (
    <>
      {scope ? (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            <Reading mode="protocolOnly" numbers={scope.strict.projectCode} />
            <Reading mode="relaxed" numbers={scope.relaxed.projectCode} />
          </div>
          <SmallReading
            mode="withLibs"
            numbers={{ ...scope.strict, contracts: props.contracts }}
          />
        </>
      ) : (
        <div className="rounded-lg bg-surface-secondary p-4 md:p-6">
          <Shares numbers={props} />
        </div>
      )}
      {verifiers > 0 && <VerifiersNote verifiers={verifiers} />}
    </>
  )
}

function Reading({
  mode,
  numbers,
}: {
  mode: AuditsReadingMode
  numbers: Numbers
}) {
  return (
    <div className="rounded-lg bg-surface-secondary p-4 md:p-6">
      <ReadingLabel mode={mode} className="mb-3 font-bold text-base" />
      <Shares numbers={numbers} />
    </div>
  )
}

function Shares({ numbers }: { numbers: Numbers }) {
  const { lines } = numbers.coverage
  return (
    <div className="grid grid-cols-2 gap-4">
      <Share label="Fully audited contracts" tooltip={FULLY_AUDITED_TOOLTIP}>
        {formatShare(numbers.fullyCoveredContracts, numbers.contracts)}
      </Share>
      <Share
        label="Lines identical to audited"
        tooltip={LINES_TOOLTIP}
        note={`of ${formatInteger(lines.total)} lines`}
      >
        {formatShare(lines.covered, lines.total)}
      </Share>
    </div>
  )
}

function Share({
  label,
  tooltip,
  note,
  children,
}: {
  label: string
  tooltip: string
  note?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-label-value-13">
        {label}
        <Tooltip>
          <TooltipTrigger aria-label="More info">
            <InfoIcon className="size-3.5" />
          </TooltipTrigger>
          <TooltipContent>{tooltip}</TooltipContent>
        </Tooltip>
      </div>
      <div className="mt-0.5 font-bold text-2xl leading-8 md:text-[28px] md:leading-9">
        {children}
      </div>
      {note && <div className="text-2xs text-secondary">{note}</div>}
    </div>
  )
}

/** The reading that also counts library code, on one quieter line. */
function SmallReading({
  mode,
  numbers,
}: {
  mode: AuditsReadingMode
  numbers: Numbers
}) {
  const { lines } = numbers.coverage
  return (
    <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 px-1 text-[13px]">
      <ReadingLabel mode={mode} className="font-medium" />
      <span>
        Fully audited contracts{' '}
        <span className="font-bold">
          {formatShare(numbers.fullyCoveredContracts, numbers.contracts)}
        </span>
      </span>
      <span>
        Lines identical to audited{' '}
        <span className="font-bold">
          {formatShare(lines.covered, lines.total)}
        </span>{' '}
        <span className="text-2xs text-secondary">
          of {formatInteger(lines.total)} lines
        </span>
      </span>
    </div>
  )
}

function ReadingLabel({
  mode,
  className,
}: {
  mode: AuditsReadingMode
  className?: string
}) {
  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      {AUDITS_READING_MODE_META[mode].label}
      <Tooltip>
        <TooltipTrigger aria-label="More info">
          <InfoIcon className="size-3.5" />
        </TooltipTrigger>
        <TooltipContent className="max-w-[320px]">
          {AUDITS_READING_MODE_META[mode].description}
        </TooltipContent>
      </Tooltip>
    </div>
  )
}

function VerifiersNote({ verifiers }: { verifiers: number }) {
  return (
    <p className="mt-4 text-secondary text-xs">
      {formatInteger(verifiers)} ZK{' '}
      {verifiers === 1 ? 'verifier is' : 'verifiers are'} left out of every
      number: zk program audits are not tracked yet.
    </p>
  )
}

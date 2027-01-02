import { formatInteger } from '@l2beat/shared-pure'
import {
  formatShare,
  UNCOUNTED_UNITS_NOTE,
} from '~/components/audits/auditStatus'
import { CoverageInterval } from '~/components/audits/CoverageInterval'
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

function contractShare(numbers: Numbers) {
  return { covered: numbers.fullyCoveredContracts, total: numbers.contracts }
}

export function AuditsProjectSummary(props: Props) {
  const { scope, verifiers } = props
  const strict = scope?.strict.projectCode
  const relaxed = scope?.relaxed.projectCode
  const withLibraries = scope?.strict.coverage.lines
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        <Metric
          label="Line coverage"
          unit="lines"
          tooltip={LINES_TOOLTIP}
          withLibraries={withLibraries}
        >
          {strict && relaxed ? (
            <CoverageInterval
              strict={strict.coverage.lines}
              relaxed={relaxed.coverage.lines}
            />
          ) : (
            formatShare(
              props.coverage.lines.covered,
              props.coverage.lines.total,
            )
          )}
        </Metric>
        <Metric
          label="Fully audited contracts"
          unit="contracts"
          tooltip={FULLY_AUDITED_TOOLTIP}
          withLibraries={
            scope && {
              covered: scope.strict.fullyCoveredContracts,
              total: props.contracts,
            }
          }
        >
          {strict && relaxed ? (
            <CoverageInterval
              metric="contracts"
              strict={contractShare(strict)}
              relaxed={contractShare(relaxed)}
            />
          ) : (
            formatShare(props.fullyCoveredContracts, props.contracts)
          )}
        </Metric>
      </div>
      {verifiers > 0 && <VerifiersNote verifiers={verifiers} />}
    </>
  )
}

function Metric({
  label,
  unit,
  tooltip,
  withLibraries,
  children,
}: {
  label: string
  unit: 'lines' | 'contracts'
  tooltip: string
  withLibraries?: { covered: number; total: number }
  children: React.ReactNode
}) {
  return (
    <div>
      <div className="rounded-lg bg-surface-secondary/60 p-4 md:p-5">
        <h3 className="mb-3 flex items-center gap-1.5 font-bold text-base">
          {label}
          <Tooltip>
            <TooltipTrigger aria-label={`About ${label.toLowerCase()}`}>
              <InfoIcon className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent>{tooltip}</TooltipContent>
          </Tooltip>
        </h3>
        {children}
      </div>
      {withLibraries && (
        <div className="mt-3 flex items-center justify-between gap-2 px-4 md:px-5">
          <span className="flex items-center gap-1.5 font-medium text-sm">
            Strict with libraries
            <Tooltip>
              <TooltipTrigger
                aria-label={`About ${label.toLowerCase()} with libraries`}
              >
                <InfoIcon className="size-3.5" />
              </TooltipTrigger>
              <TooltipContent className="max-w-80">
                The strict reading includes well-known external libraries in
                this calculation.{' '}
                {withLibraries.covered.toLocaleString('en-US')} of{' '}
                {withLibraries.total.toLocaleString('en-US')}{' '}
                {unit === 'lines'
                  ? 'lines match audited code.'
                  : 'contracts are fully audited.'}
              </TooltipContent>
            </Tooltip>
          </span>
          <span className="font-bold text-lg tabular-nums">
            {formatShare(withLibraries.covered, withLibraries.total)}
          </span>
        </div>
      )}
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

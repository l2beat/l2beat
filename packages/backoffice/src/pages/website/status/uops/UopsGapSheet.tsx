import { useQuery } from '@tanstack/react-query'
import { CopyIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '~/components/core/Button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '~/components/core/Sheet'
import { ErrorState } from '~/components/ErrorState'
import { ExternalLink } from '~/components/ExternalLink'
import { LoadingState } from '~/components/LoadingState'
import { useBackendTrpc } from '~/react-query/trpc'
import {
  formatDay,
  formatShare,
  type UopsCoverageRow,
  type UopsGap,
} from './types'

const README_URL =
  'https://github.com/l2beat/l2beat/blob/main/packages/shared/src/uops/README.md#fixing-a-gap'

export function UopsGapSheet({
  row,
  onClose,
}: {
  row: UopsCoverageRow | undefined
  onClose: () => void
}) {
  return (
    <Sheet open={row !== undefined} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-[min(90vw,900px)] gap-0 sm:max-w-3xl"
      >
        {row ? <Gap row={row} /> : null}
      </SheetContent>
    </Sheet>
  )
}

function Gap({ row }: { row: UopsCoverageRow }) {
  const trpc = useBackendTrpc()
  // The example's calldata and what can be drafted from it, read for the
  // one gap opened
  const {
    data: gap,
    error,
    isLoading,
  } = useQuery(
    trpc.activity.uopsGap.queryOptions({
      projectId: row.projectId,
      kind: row.kind,
      contract: row.contract,
      selector: row.selector,
    }),
  )
  const analysis = gap?.analysis
  // The call the calldata below is of, once it is read
  const example = gap?.example ?? row.example

  return (
    <>
      <SheetHeader>
        <SheetTitle className="font-mono">
          {row.signature ?? analysis?.signature ?? row.selector}
        </SheetTitle>
        <SheetDescription>
          {row.projectId} · {row.kind} ·{' '}
          {row.kind === 'contract'
            ? `${row.count.toLocaleString('en-US')} transactions holding ${row.missed.toLocaleString('en-US')} more user operations, ${formatShare(row.share)} of the project's UOPS`
            : `${row.count.toLocaleString('en-US')} calls, ${formatShare(row.share)} of the project's UOPS`}{' '}
          · seen {formatDay(row.firstSeen)} to {formatDay(row.lastSeen)}
        </SheetDescription>
      </SheetHeader>
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 pb-4 text-sm">
        <NextStep row={row} gap={gap} />
        <Field label="Example transaction">
          {example.url ? (
            <ExternalLink className="font-mono" href={example.url}>
              {example.txHash}
            </ExternalLink>
          ) : (
            <span className="font-mono">{example.txHash}</span>
          )}{' '}
          <span className="text-muted-foreground">
            in block {example.blockNumber}
          </span>
        </Field>
        {row.contract ? (
          <Field label="Contract">
            <span className="font-mono">{row.contract}</span>
          </Field>
        ) : null}
        {example.account ? (
          <Field label="Smart account">
            <span className="font-mono">{example.account}</span>
          </Field>
        ) : null}
        {isLoading ? <LoadingState /> : null}
        {error ? <ErrorState cause={error.message} /> : null}
        {analysis?.unverifiedSignatures ? (
          <Field label="Signatures that do not reproduce the example">
            <span className="font-mono">
              {analysis.unverifiedSignatures.join(', ')}
            </span>
          </Field>
        ) : null}
        {analysis && analysis.calls.length > 0 ? (
          <Field label="Calls in the example">
            <ul className="font-mono">
              {analysis.calls.map((call, index) => (
                <li key={index}>
                  {call.to} {call.selector}
                </li>
              ))}
            </ul>
          </Field>
        ) : null}
        {analysis?.rule ? (
          <Code label="Draft rule for ERC4337_methods" code={analysis.rule} />
        ) : null}
        {analysis?.testEntry ? (
          <Code
            label="Test entry for EXAMPLES in erc-4337/methods.test.ts"
            code={analysis.testEntry}
          />
        ) : null}
        {gap?.calldata ? (
          <Code label="Example calldata" code={gap.calldata} />
        ) : null}
        {gap && !gap.calldata ? (
          <Field label="Example calldata">Too long to keep</Field>
        ) : null}
      </div>
    </>
  )
}

function NextStep({
  row,
  gap,
}: {
  row: UopsCoverageRow
  gap: UopsGap | undefined
}) {
  const text =
    row.kind === 'contract'
      ? 'The counter does not list this contract, so it counted each batch as one. Check the contract is a release or deployment of this standard (verified source, a known deployer), then add its address to the standard in packages/shared/src/uops.'
      : row.ruleExists
        ? 'A rule reads this method but failed on these calls, and the counter uses only the first rule for a method. Fix that rule rather than adding another.'
        : !gap
          ? 'No rule reads this method.'
          : gap.analysis.missing === 'signature lookup failed'
            ? "The signature lookup failed, so no rule could be drafted. Open the gap again later, or read the account's code."
            : gap.analysis.rule
              ? "A draft rule fits the example. Check it against the account's code before adding it."
              : "No rule could be drafted. Read the account's code, or a call trace of the example, and write one."
  return (
    <p className="rounded-md border bg-muted/40 p-3">
      {text} <ExternalLink href={README_URL}>How to fix a gap</ExternalLink>
    </p>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1">
      <p className="font-medium text-muted-foreground text-xs">{label}</p>
      <div className="break-all">{children}</div>
    </div>
  )
}

function Code({ label, code }: { label: string; code: string }) {
  // navigator.clipboard is missing outside secure contexts.
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      toast.success(`Copied ${label.toLowerCase()}`)
    } catch {
      toast.error('Could not write to the clipboard')
    }
  }
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <p className="font-medium text-muted-foreground text-xs">{label}</p>
        <Button variant="ghost" size="sm" onClick={() => void copy()}>
          <CopyIcon />
          Copy
        </Button>
      </div>
      <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-all rounded-md border bg-muted/40 p-3 font-mono text-xs">
        {code}
      </pre>
    </div>
  )
}

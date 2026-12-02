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
import { ExternalLink } from '~/components/ExternalLink'
import { formatDay, formatShare, type UopsCoverageRow } from './types'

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
        {row ? (
          <>
            <SheetHeader>
              <SheetTitle className="font-mono">
                {row.analysis.signature ?? row.selector}
              </SheetTitle>
              <SheetDescription>
                {row.projectId ?? row.chain} · {row.kind} ·{' '}
                {row.kind === 'contract'
                  ? `${row.count.toLocaleString('en-US')} transactions holding ${row.missed.toLocaleString('en-US')} more user operations, ${formatShare(row.share)} of the chain's UOPS`
                  : `${row.count.toLocaleString('en-US')} calls, ${formatShare(row.share)} of the chain's UOPS`}{' '}
                · seen {formatDay(row.firstSeen)} to {formatDay(row.lastSeen)}
              </SheetDescription>
            </SheetHeader>
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 pb-4 text-sm">
              <NextStep row={row} />
              <Field label="Example transaction">
                {row.example.url ? (
                  <ExternalLink className="font-mono" href={row.example.url}>
                    {row.example.txHash}
                  </ExternalLink>
                ) : (
                  <span className="font-mono">{row.example.txHash}</span>
                )}{' '}
                <span className="text-muted-foreground">
                  in block {row.example.blockNumber}
                </span>
              </Field>
              {row.contract ? (
                <Field label="Contract">
                  <span className="font-mono">{row.contract}</span>
                </Field>
              ) : null}
              {row.example.account ? (
                <Field label="Smart account">
                  <span className="font-mono">{row.example.account}</span>
                </Field>
              ) : null}
              {row.analysis.unverifiedSignatures ? (
                <Field label="Signatures that do not reproduce the example">
                  <span className="font-mono">
                    {row.analysis.unverifiedSignatures.join(', ')}
                  </span>
                </Field>
              ) : null}
              {row.analysis.calls.length > 0 ? (
                <Field label="Calls in the example">
                  <ul className="font-mono">
                    {row.analysis.calls.map((call, index) => (
                      <li key={index}>
                        {call.to} {call.selector}
                      </li>
                    ))}
                  </ul>
                </Field>
              ) : null}
              {row.analysis.rule ? (
                <Code
                  label="Draft rule for ERC4337_methods"
                  code={row.analysis.rule}
                />
              ) : null}
              {row.analysis.testEntry ? (
                <Code
                  label="Test entry for EXAMPLES in erc-4337/methods.test.ts"
                  code={row.analysis.testEntry}
                />
              ) : null}
              {row.example.calldata ? (
                <Code label="Example calldata" code={row.example.calldata} />
              ) : (
                <Field label="Example calldata">Too long to keep</Field>
              )}
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}

function NextStep({ row }: { row: UopsCoverageRow }) {
  const text =
    row.kind === 'contract'
      ? 'The counter does not list this contract, so it counted each batch as one. Check the contract is a release or deployment of this standard (verified source, a known deployer), then add its address to the standard in packages/shared/src/uops.'
      : row.ruleExists
        ? 'A rule reads this method but failed on these calls, and the counter uses only the first rule for a method. Fix that rule rather than adding another.'
        : row.analysis.missing === 'signature lookup failed'
          ? "The signature lookup failed, so no rule could be drafted. Refresh later, or read the account's code."
          : row.analysis.missing === 'too rare to analyse'
            ? "Under 0.1% of the chain's UOPS, so not analysed. A rule is worth adding from 1%."
            : row.analysis.rule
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

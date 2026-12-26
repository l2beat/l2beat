import { type ReactNode, useRef, useState } from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '~/components/core/Dialog'
import { useBreakpoint } from '~/hooks/useBreakpoint'
import type { AuditReading } from '~/server/features/audits/types'
import { cn } from '~/utils/cn'
import { Address } from './Address'
import { ContractOverview } from './ContractOverview'
import { type ContractSummary, chainName } from './contractView'
import { type EditorState, initialEditor, SourceEditor } from './SourceEditor'

const action =
  'rounded-md border border-divider px-2.5 py-1.5 font-medium text-[13px] hover:bg-surface-secondary'
export function ContractWindow({
  row,
  description,
  slug,
  reading,
  leaveOutLibraries,
  code,
  setCode,
  expanded,
  setExpanded,
  toolbar,
  navigator,
  empty,
  disco,
}: {
  row?: ContractSummary
  description?: string
  slug: string
  reading?: AuditReading
  leaveOutLibraries: boolean
  code: boolean
  setCode: (value: boolean) => void
  expanded: boolean
  setExpanded: (value: boolean) => void
  toolbar: ReactNode
  navigator: ReactNode
  empty: ReactNode
  disco: ReactNode
}) {
  const [maximized, setMaximized] = useState(false)
  const breakpoint = useBreakpoint()
  const mobile = breakpoint === 'xs' || breakpoint === 'sm'
  const [collapsed, setCollapsed] = useState<boolean>()
  const hidden = expanded && (collapsed ?? mobile)
  const [editor, setEditor] = useState<EditorState>(initialEditor)
  // Reading changes replace rows even when the address stays the same.
  const [previous, setPrevious] = useState(row)
  if (row !== previous) {
    setPrevious(row)
    setEditor(initialEditor)
  }
  const expandButton = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  function resize(open: boolean) {
    const root = panel.current
    const scroll = {
      list: root?.querySelector('nav')?.scrollTop ?? 0,
      body: root?.querySelector('[data-inspector]')?.scrollTop ?? 0,
    }
    setExpanded(open)
    if (!open) {
      setMaximized(false)
      setCollapsed(undefined)
    }
    requestAnimationFrame(() => {
      const list = panel.current?.querySelector('nav')
      const body = panel.current?.querySelector('[data-inspector]')
      if (list) list.scrollTop = scroll.list
      if (body) body.scrollTop = scroll.body
      if (!open) expandButton.current?.focus({ preventScroll: true })
    })
  }
  const contract = row?.contract
  const explorer = (
    <div
      ref={panel}
      className={cn('flex min-h-0 flex-col gap-3', expanded && 'flex-1')}
    >
      <div
        className={cn(
          'flex flex-wrap items-center gap-2',
          hidden && 'max-md:contents',
        )}
      >
        {(!hidden || !mobile) && toolbar}
        <div
          className={cn(
            'ml-auto flex items-center gap-2',
            expanded && 'max-md:absolute max-md:top-2 max-md:right-12',
          )}
        >
          {expanded ? (
            <button
              type="button"
              className={action}
              aria-pressed={hidden}
              onClick={() => setCollapsed(!hidden)}
            >
              {hidden ? 'Show contracts' : 'Hide contracts'}
            </button>
          ) : (
            disco
          )}
          {expanded ? (
            <button
              type="button"
              className={cn(action, 'max-md:hidden')}
              onClick={() => setMaximized(!maximized)}
            >
              {maximized ? 'Restore' : 'Maximize'}
            </button>
          ) : (
            <button
              type="button"
              ref={expandButton}
              className={action}
              onClick={() => resize(true)}
            >
              Expand ↗
            </button>
          )}
        </div>
      </div>
      <div
        className={cn(
          'flex min-h-0 overflow-hidden rounded-lg border border-divider max-md:flex-col',
          expanded ? 'flex-1' : 'md:h-[clamp(480px,65vh,780px)]',
        )}
      >
        <div className={hidden ? 'hidden' : 'contents'}>{navigator}</div>
        {row && contract ? (
          <div
            key={contract.address}
            className={cn(
              'flex min-h-0 min-w-0 flex-1 flex-col',
              expanded && 'max-md:overflow-y-auto',
            )}
          >
            <div className="flex shrink-0 flex-wrap items-start justify-between gap-2 px-3 py-3 md:px-5">
              <div className="min-w-0">
                <h4 className="wrap-anywhere font-bold text-xl leading-6">
                  {contract.name}
                </h4>
                <div className="mt-1 flex items-center gap-1 text-xs">
                  {chainName(contract.chain)} ·{' '}
                  <Address value={contract.address} />
                </div>
              </div>
              <div className="flex rounded-md border border-divider p-0.5">
                {['Overview', 'Code diff'].map((label, i) => (
                  <button
                    type="button"
                    key={label}
                    aria-pressed={code === !!i}
                    onClick={() => setCode(!!i)}
                    className={cn(
                      'rounded px-3 py-1.5 font-medium text-[13px]',
                      code === !!i
                        ? 'bg-brand text-white'
                        : 'hover:bg-surface-secondary',
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            {code ? (
              <SourceEditor
                slug={slug}
                row={row}
                reading={reading}
                leaveOutLibraries={leaveOutLibraries}
                state={editor}
                setState={setEditor}
              />
            ) : (
              <div
                data-inspector
                className="overflow-y-auto overscroll-contain px-4 pb-5 max-md:min-h-32 md:px-5"
              >
                <ContractOverview
                  row={row}
                  description={description}
                  leaveOutLibraries={leaveOutLibraries}
                />
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center p-5 text-sm">
            {empty}
          </div>
        )}
      </div>
    </div>
  )
  if (!expanded) return explorer
  return (
    <Dialog open onOpenChange={resize}>
      <DialogContent
        fullScreenMobile
        fullScreen={maximized}
        aria-describedby={undefined}
        className={cn(
          'flex flex-col gap-3 bg-surface-primary p-4',
          !maximized && 'md:h-[88dvh] md:w-[94vw] md:max-w-[1440px]',
        )}
      >
        <DialogTitle className="max-md:text-sm">
          Security perimeter
          {reading && (
            <span className="ml-3 font-normal text-secondary text-xs max-md:hidden">
              {reading === 'relaxed'
                ? 'Relaxed report reading'
                : leaveOutLibraries
                  ? 'Protocol-only code'
                  : 'With libs (strict)'}
            </span>
          )}
        </DialogTitle>
        <DialogClose />
        {explorer}
      </DialogContent>
    </Dialog>
  )
}

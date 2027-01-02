import { hasUnresolvedMajorFinding } from '~/components/audits/auditStatus'
import type {
  AuditReading,
  AuditsUnitEntry,
} from '~/server/features/audits/types'
import { cn } from '~/utils/cn'
import { Address } from './Address'
import { type ContractSummary, isNotCounted } from './contractView'
import { UnitFold, type View } from './UnitFold'

export interface EditorState {
  source: number
  open: Record<string, View | undefined>
  current?: string
}
export const initialEditor: EditorState = {
  source: 0,
  open: {},
}
export function SourceEditor({
  slug,
  row,
  reading,
  leaveOutLibraries,
  state,
  setState,
}: {
  slug: string
  row: ContractSummary
  reading?: AuditReading
  leaveOutLibraries: boolean
  state: EditorState
  setState: (state: EditorState) => void
}) {
  const sources = [...row.contract.sources].sort(
    (a, b) => Number(a.role === 'proxy') - Number(b.role === 'proxy'),
  )
  const source = sources[state.source]
  if (!source)
    return <p className="p-4 text-sm">No verified source for this contract.</p>
  const excluded = (u: AuditsUnitEntry) => isNotCounted(u, leaveOutLibraries)
  function fold(unit: AuditsUnitEntry) {
    return (
      <UnitFold
        key={unit.id}
        slug={slug}
        unit={unit}
        reading={reading}
        leaveOutLibraries={leaveOutLibraries}
        view={state.open[unit.id]}
        current={state.current === unit.id}
        onView={(view) =>
          setState({
            ...state,
            current: unit.id,
            open: { ...state.open, [unit.id]: view },
          })
        }
      />
    )
  }
  const groups: AuditsUnitEntry[][] = []
  for (const unit of source.units) {
    const last = groups.at(-1)
    if (
      excluded(unit) &&
      !hasUnresolvedMajorFinding(unit) &&
      last?.[0] &&
      excluded(last[0]) &&
      !hasUnresolvedMajorFinding(last[0])
    )
      last.push(unit)
    else groups.push([unit])
  }
  return (
    <>
      {sources.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 border-divider border-t px-3 py-2 text-xs">
          {sources.map((s, i) => (
            <button
              type="button"
              className={cn(
                'rounded px-2 py-1',
                i === state.source
                  ? 'bg-brand text-white'
                  : 'hover:bg-surface-secondary',
              )}
              key={s.address}
              aria-pressed={i === state.source}
              onClick={() => setState({ ...initialEditor, source: i })}
            >
              {s.role === 'proxy' ? 'Proxy' : 'Implementation'}{' '}
              {sources.filter((other) => other.role === s.role).length > 1 &&
                s.address.slice(-5)}
            </button>
          ))}
          <Address value={source.address} />
        </div>
      )}
      {source.units.length === 0 ? (
        <p className="p-4 text-sm">No verified source for this address.</p>
      ) : (
        <div
          data-inspector
          key={source.address}
          className="min-h-0 overflow-y-auto overscroll-contain border-divider border-t max-md:max-h-[65dvh] max-md:min-h-40"
        >
          {groups.map((group) => {
            const first = group[0]
            if (!first) return null
            if (group.length === 1) return fold(first)
            const id = 'group-' + first.id
            const open = !!state.open[id]
            return (
              <div key={id}>
                <button
                  type="button"
                  aria-expanded={open}
                  className="w-full border-divider border-b bg-surface-secondary/30 px-4 py-2 text-left text-secondary text-xs"
                  onClick={() =>
                    setState({
                      ...state,
                      open: {
                        ...state.open,
                        [id]: open ? undefined : 'diff',
                      },
                    })
                  }
                >
                  {open ? '▾' : '▸'} {group.length} units not counted in this
                  reading
                </button>
                {open && group.map(fold)}
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}

import type { ZkCatalogTag } from '@l2beat/config'
import { Callout } from '~/components/Callout'
import { Markdown } from '~/components/markdown/Markdown'
import { useTableFilterContext } from '~/components/table/filters/TableFilterContext'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import type { ZkCatalogEntry } from '~/server/features/zk-catalog/getZkCatalogEntries'

/**
 * One callout per tech stack tag with a known weakness (e.g. the BN254
 * curve), above the chart and table it qualifies: how many of the listed
 * systems use it, and a button that filters the table down to them.
 */
export function ZkCatalogTagWarnings({
  entries,
}: {
  entries: ZkCatalogEntry[]
}) {
  const warned = getWarnedTags(entries)
  if (warned.length === 0) return null

  return (
    <div className="mb-4 flex flex-col gap-2 max-md:mt-4 max-md:px-4">
      {warned.map(({ tag, count }) => (
        <TagWarning
          key={tagKey(tag)}
          tag={tag}
          count={count}
          total={entries.length}
        />
      ))}
    </div>
  )
}

function TagWarning({
  tag,
  count,
  total,
}: {
  tag: WarnedTag['tag']
  count: number
  total: number
}) {
  const { state, dispatch } = useTableFilterContext()
  const filter = state[tag.type]
  const isFiltered =
    filter?.values.length === 1 &&
    filter.values[0] === tag.name &&
    !filter.inversed

  return (
    <Callout
      className="p-4"
      color="yellow"
      icon={<RoundedWarningIcon sentiment="warning" className="size-5" />}
      body={
        <div className="text-paragraph-15">
          <Markdown inline ignoreGlossary>
            {tag.warning}
          </Markdown>{' '}
          {`${count} of the ${total} proving systems below use ${tag.name}.`}{' '}
          <button
            type="button"
            className="font-medium text-link underline"
            onClick={() =>
              dispatch(
                isFiltered
                  ? { type: 'remove', payload: { id: tag.type } }
                  : {
                      type: 'set',
                      payload: {
                        filters: {
                          ...state,
                          [tag.type]: { values: [tag.name] },
                        },
                      },
                    },
              )
            }
          >
            {isFiltered ? `Clear ${tag.name} filter` : `Show only ${tag.name}`}
          </button>
        </div>
      }
    />
  )
}

interface WarnedTag {
  tag: ZkCatalogTag & { warning: string }
  count: number
}

/** Tags with a warning, each with the number of systems that use it. */
function getWarnedTags(entries: ZkCatalogEntry[]): WarnedTag[] {
  const byKey = new Map<string, WarnedTag>()
  for (const entry of entries) {
    const { zkVM = [], snark = [], finalWrap = [] } = entry.techStack
    // A system lists a tag once per stack it appears in; count it once.
    const tags = new Map(
      [...zkVM, ...snark, ...finalWrap].map((tag) => [tagKey(tag), tag]),
    )
    for (const [key, tag] of tags) {
      if (tag.warning === undefined) continue
      const warned = byKey.get(key)
      if (warned) warned.count++
      else byKey.set(key, { tag: { ...tag, warning: tag.warning }, count: 1 })
    }
  }
  return [...byKey.values()]
}

function tagKey(tag: ZkCatalogTag) {
  return `${tag.type}:${tag.id}`
}

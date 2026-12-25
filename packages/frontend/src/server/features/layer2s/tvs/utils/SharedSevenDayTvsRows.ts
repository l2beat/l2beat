import type { SummedByProjectRow } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import groupBy from 'lodash/groupBy'
import sortBy from 'lodash/sortBy'

/**
 * Some writes do not show in the version: CoinGecko corrections and wiped or
 * trimmed tokens, all on backend start, and the cleaner. This is how long
 * they can stay unseen. Pages are cached for as long.
 */
const MAX_AGE = 5 * UnixTime.MINUTE

/** Statements time out sooner. A load this old lost its connection. */
const MAX_LOAD_TIME = 30

type Rows = readonly Readonly<SummedByProjectRow>[]
type Range = [UnixTime, UnixTime]

interface Dependencies {
  /** Changes with the data. Undefined when it is not known. */
  getVersion: () => Promise<string | undefined>
  load: (projectIds: string[], range: Range) => Promise<Rows>
}

interface Snapshot {
  key: string
  createdAt: UnixTime
  projects: Map<string, ProjectLoad>
}

interface ProjectLoad {
  rows: Promise<Rows>
  startedAt: UnixTime
  isLoaded: boolean
}

/**
 * Keeps the rows of each project until the data changes, so callers asking
 * for different projects share them. A caller loads only the projects of its
 * own that are missing, so the first one never waits for all of them.
 */
export class SharedSevenDayTvsRows {
  private snapshot: Snapshot | undefined

  constructor(private readonly $: Dependencies) {}

  async get(
    projectIds: string[],
    range: Range,
  ): Promise<Readonly<SummedByProjectRow>[]> {
    // Read before the rows: if the data changes in between, newer rows are
    // kept under an older version, and the next call loads them again.
    const version = await this.$.getVersion()
    if (version === undefined) {
      return [...(await this.$.load(projectIds, range))]
    }

    const { projects } = this.getSnapshot([version, ...range].join('/'))
    const missing = projectIds.filter((id) => !isUsable(projects.get(id)))
    if (missing.length > 0) {
      this.startLoad(projects, missing, range)
    }

    const rows = await Promise.all(
      projectIds.map((id) => projects.get(id)?.rows ?? []),
    )
    // The query sorts by timestamp, and callers rely on it
    return sortBy(rows.flat(), (row) => row.timestamp)
  }

  private getSnapshot(key: string): Snapshot {
    if (
      this.snapshot?.key !== key ||
      this.snapshot.createdAt + MAX_AGE <= UnixTime.now()
    ) {
      this.snapshot = { key, createdAt: UnixTime.now(), projects: new Map() }
    }
    return this.snapshot
  }

  private startLoad(
    projects: Snapshot['projects'],
    projectIds: string[],
    range: Range,
  ) {
    const rowsByProject = this.$.load(projectIds, range).then((rows) =>
      groupBy(rows, (row) => row.project),
    )

    for (const id of projectIds) {
      const load: ProjectLoad = {
        rows: rowsByProject.then((byProject) => byProject[id] ?? []),
        startedAt: UnixTime.now(),
        isLoaded: false,
      }
      projects.set(id, load)
      load.rows.then(
        () => {
          load.isLoaded = true
        },
        () => {
          if (projects.get(id) === load) {
            projects.delete(id)
          }
        },
      )
    }
  }
}

function isUsable(load: ProjectLoad | undefined): boolean {
  return (
    load !== undefined &&
    (load.isLoaded || load.startedAt + MAX_LOAD_TIME > UnixTime.now())
  )
}

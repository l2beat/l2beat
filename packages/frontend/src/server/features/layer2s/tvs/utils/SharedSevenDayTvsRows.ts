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
  /** Whether the version was still the same after the rows were read. */
  isCurrent: Promise<boolean>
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
      this.startLoad(projects, missing, range, version)
    }

    const loads = projectIds.flatMap((id) => projects.get(id) ?? [])
    const rows = await Promise.all(loads.map((load) => load.rows))

    // One query sees one state of the data. Rows of several queries belong
    // together only if the data did not change until the last of them ended.
    const checks = new Set(loads.map((load) => load.isCurrent))
    if (checks.size > 1 && (await Promise.all(checks)).includes(false)) {
      return [...(await this.$.load(projectIds, range))]
    }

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
    version: string,
  ) {
    const rowsByProject = this.$.load(projectIds, range).then((rows) =>
      groupBy(rows, (row) => row.project),
    )
    const isCurrent = rowsByProject
      .then(() => this.$.getVersion())
      .then(
        (after) => after === version,
        () => false,
      )

    for (const id of projectIds) {
      const load: ProjectLoad = {
        rows: rowsByProject.then((byProject) => byProject[id] ?? []),
        isCurrent,
        startedAt: UnixTime.now(),
        isLoaded: false,
      }
      projects.set(id, load)
      load.rows.catch(() => {
        if (projects.get(id) === load) {
          projects.delete(id)
        }
      })
      // Not when the rows arrive: a check that never ends would block callers
      isCurrent.then(() => {
        load.isLoaded = true
      })
    }
  }
}

function isUsable(load: ProjectLoad | undefined): boolean {
  return (
    load !== undefined &&
    (load.isLoaded || load.startedAt + MAX_LOAD_TIME > UnixTime.now())
  )
}

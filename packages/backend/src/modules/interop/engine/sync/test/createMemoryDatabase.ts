import { AsyncLocalStorage } from 'node:async_hooks'
import type {
  Database,
  InteropEventRecord,
  InteropPluginSyncedRangeRecord,
  InteropPluginSyncStateRecord,
} from '@l2beat/database'

/**
 * The tables that interop syncers use, for tests with too many steps for
 * Postgres. A failed transaction undoes only its own writes, because syncers of
 * different clusters write at the same time.
 */
export function createMemoryDatabase(): Database {
  const undoLog = new AsyncLocalStorage<(() => void)[]>()

  function createTable<T>() {
    const rows = new Map<string, T>()
    const write = (key: string, row: T | undefined) => {
      const before = rows.get(key)
      undoLog.getStore()?.push(() => put(key, before))
      put(key, row)
    }
    const put = (key: string, row: T | undefined) => {
      if (row === undefined) rows.delete(key)
      else rows.set(key, row)
    }
    const deleteWhere = (matches: (row: T) => boolean) => {
      const keys = [...rows].filter(([, row]) => matches(row)).map(([k]) => k)
      for (const key of keys) write(key, undefined)
      return keys.length
    }
    return { rows, write, deleteWhere }
  }

  const events = createTable<InteropEventRecord>()
  const ranges = createTable<InteropPluginSyncedRangeRecord>()
  const states = createTable<InteropPluginSyncStateRecord>()
  const keyOf = (row: { pluginName: string; chain: string }) =>
    `${row.pluginName}:${row.chain}`

  const patchState = (
    pluginName: string,
    chain: string,
    patch: Partial<InteropPluginSyncStateRecord>,
  ) => {
    const key = keyOf({ pluginName, chain })
    const before = states.rows.get(key) ?? {
      pluginName,
      chain,
      lastError: null,
      resyncRequestedFrom: null,
      wipeRequired: false,
    }
    states.write(key, { ...before, ...patch })
  }

  const interopEvent: Partial<Database['interopEvent']> = {
    insertMany: async (records) => {
      for (const record of records) events.write(record.eventId, record)
      return records.length
    },
    getAll: async () => [...events.rows.values()],
    getOldestEventForPluginAndChain: async (plugins, chain) =>
      [...events.rows.values()]
        .filter((e) => plugins.includes(e.plugin) && e.chain === chain)
        .sort((a, b) => a.timestamp - b.timestamp)[0],
    deleteAllForPlugin: async (plugin) =>
      events.deleteWhere((e) => e.plugin === plugin),
  }

  const interopPluginSyncedRange: Partial<
    Database['interopPluginSyncedRange']
  > = {
    upsert: async (record) => ranges.write(keyOf(record), record),
    extendMany: async (extensions) =>
      extensions.flatMap(({ afterBlock, toBlock, toTimestamp, ...id }) => {
        const range = ranges.rows.get(keyOf(id))
        if (!range || range.toBlock < afterBlock || range.toBlock > toBlock) {
          return []
        }
        ranges.write(keyOf(id), { ...range, toBlock, toTimestamp })
        return [id]
      }),
    getAll: async () => [...ranges.rows.values()],
    findByPluginNameAndChain: async (pluginName, chain) =>
      ranges.rows.get(keyOf({ pluginName, chain })),
    deleteByPluginName: async (pluginName) =>
      ranges.deleteWhere((range) => range.pluginName === pluginName),
  }

  const interopPluginSyncState: Partial<Database['interopPluginSyncState']> = {
    upsert: async (record) => states.write(keyOf(record), record),
    setLastError: async (pluginName, chain, lastError) =>
      patchState(pluginName, chain, { lastError }),
    setResyncRequestedFrom: async (pluginName, chain, resyncRequestedFrom) =>
      patchState(pluginName, chain, {
        resyncRequestedFrom,
        wipeRequired: true,
      }),
    clearResyncRequestUnlessWipePending: async (pluginName, chain) => {
      const state = states.rows.get(keyOf({ pluginName, chain }))
      if (!state || state.wipeRequired) return 0
      patchState(pluginName, chain, { resyncRequestedFrom: null })
      return 1
    },
    updateByPluginName: async (pluginName, patch) => {
      const matching = [...states.rows.values()].filter(
        (state) => state.pluginName === pluginName,
      )
      for (const { chain } of matching) patchState(pluginName, chain, patch)
      return matching.length
    },
    getAll: async () => [...states.rows.values()],
    findByPluginName: async (pluginName) =>
      [...states.rows.values()].filter((s) => s.pluginName === pluginName),
    findByPluginNameAndChain: async (pluginName, chain) =>
      states.rows.get(keyOf({ pluginName, chain })),
  }

  return {
    transaction: async <T>(run: () => Promise<T>): Promise<T> => {
      if (undoLog.getStore()) return await run()
      const undo: (() => void)[] = []
      try {
        return await undoLog.run(undo, run)
      } catch (error) {
        for (const undoWrite of undo.reverse()) undoWrite()
        throw error
      }
    },
    interopEvent,
    interopPluginSyncedRange,
    interopPluginSyncState,
    interopMessage: { deleteForPlugin: async () => 0 },
    interopTransfer: { deleteForPlugin: async () => 0 },
  } as unknown as Database
}

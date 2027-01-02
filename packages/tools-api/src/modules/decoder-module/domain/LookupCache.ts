export interface Expiring<T> {
  value: T
  lifetimeMs: number
}

interface Entry<T> {
  value: Promise<T>
  expiresAt: number
}

/**
 * Holds promises, so callers that ask while a lookup runs share it. A failed
 * lookup is dropped and the next caller tries again. The loader must settle
 * by itself: a load that hangs would hang everyone who asks for its key.
 */
export class LookupCache<T> {
  private entries = new Map<string, Entry<T>>()

  constructor(private sizeMax: number) {}

  get(key: string, load: () => Promise<Expiring<T>>): Promise<T> {
    const cached = this.entries.get(key)
    const entry =
      cached && cached.expiresAt > Date.now() ? cached : this.start(key, load)
    this.keepAsNewest(key, entry)
    return entry.value
  }

  private start(key: string, load: () => Promise<Expiring<T>>): Entry<T> {
    // Counted from the start: a lookup can queue for long after its first read.
    const startedAt = Date.now()
    const loading = load()
    const entry: Entry<T> = {
      value: loading.then(({ value }) => value),
      expiresAt: Number.POSITIVE_INFINITY,
    }
    loading.then(
      ({ lifetimeMs }) => {
        entry.expiresAt = startedAt + lifetimeMs
      },
      () => {
        // The key may already hold a newer lookup, if this one was evicted.
        if (this.entries.get(key) === entry) this.entries.delete(key)
      },
    )
    return entry
  }

  // A Map iterates in insertion order, so its first key is the one that went
  // unused the longest.
  private keepAsNewest(key: string, entry: Entry<T>) {
    this.entries.delete(key)
    this.entries.set(key, entry)
    if (this.entries.size > this.sizeMax) {
      const [oldest] = this.entries.keys()
      if (oldest !== undefined) this.entries.delete(oldest)
    }
  }
}

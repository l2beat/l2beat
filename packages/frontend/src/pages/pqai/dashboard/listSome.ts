/** The first `max` items, and how many more there are. */
export function listSome(items: string[], max: number) {
  const more = items.length > max ? ` +${items.length - max} more` : ''
  return `${items.slice(0, max).join(', ')}${more}`
}

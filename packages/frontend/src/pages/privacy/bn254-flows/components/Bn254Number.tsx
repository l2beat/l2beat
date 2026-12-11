import { type ComponentProps, createContext, useContext } from 'react'
import { RollingNumber } from '~/components/RollingNumber'

/** Which figures the tracker shows: live ones, or the hourly ones in their place. */
export const Bn254FiguresSource = createContext<'live' | 'hourly'>('live')

/**
 * Counts between live values, and swaps at once when hourly and live figures
 * change places: counting between the two would read as money moving. Only
 * the number remounts, so the table keeps its scroll position and focus.
 */
export function Bn254Number(props: ComponentProps<typeof RollingNumber>) {
  const source = useContext(Bn254FiguresSource)
  return <RollingNumber key={source} {...props} />
}

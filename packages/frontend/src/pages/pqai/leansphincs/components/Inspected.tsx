import { createContext, type ReactNode, useContext, useState } from 'react'
import { type VerifyTrace, verifyTrace } from '../crypto/trace'
import type { SignedMessage } from '../examples'
import { KAT } from '../kat'

/** The key, message and signature the byte-level widgets show. */
export interface Inspected extends SignedMessage {
  /** Says whose signature it is, e.g. "the Spec.lean known answer". */
  label: string
  /** What the reader typed, when they signed it themselves. */
  text?: string
}

export const KNOWN_ANSWER: Inspected = {
  label: 'the Spec.lean known answer',
  publicKey: KAT.publicKey,
  message: KAT.message,
  signature: KAT.signature,
}

interface InspectedValue {
  inspected: Inspected
  inspect: (next: Inspected) => void
}

const InspectedContext = createContext<InspectedValue | undefined>(undefined)

/** Lets a signature the reader makes replace the known answer in every widget. */
export function InspectedProvider({ children }: { children: ReactNode }) {
  const [inspected, inspect] = useState(KNOWN_ANSWER)
  return (
    <InspectedContext.Provider value={{ inspected, inspect }}>
      {children}
    </InspectedContext.Provider>
  )
}

export function useInspected() {
  const value = useContext(InspectedContext)
  if (!value) {
    throw new Error('useInspected needs an InspectedProvider')
  }
  return value
}

/** The inspected signature's verification, every intermediate value
 *  included. Worked out once per signature, by the first widget that asks. */
export function useInspectedTrace() {
  return traceOf(useInspected().inspected)
}

const traces = new WeakMap<Inspected, VerifyTrace>()

function traceOf(inspected: Inspected) {
  let trace = traces.get(inspected)
  if (!trace) {
    trace = verifyTrace(
      inspected.publicKey,
      inspected.message,
      inspected.signature,
    )
    traces.set(inspected, trace)
  }
  return trace
}

/**
 * The two loops leanXMSS and leanSPHINCS share (`Wots.lean`): a hash chain,
 * and the search for the first trial that gives a codeword.
 */

/**
 * `Wots.chain`: walk a chain for `steps` steps from position `start`. The step
 * that leaves position `k` gets `k`, so a scheme can put it in the address.
 */
export function chain<A>(
  step: (position: number, value: A) => A,
  start: number,
  steps: number,
  value: A,
): A {
  let current = value
  for (let k = start; k < start + steps; k++) current = step(k, current)
  return current
}

/**
 * `Wots.findFirst`: try the trials from `c` onward, at most `fuel` of them,
 * and return the first whose test gives a codeword, with the codeword.
 */
export function findFirst<B>(
  test: (trial: number) => B | null,
  c: number,
  fuel: number,
): { trial: number; value: B } | null {
  for (let trial = c; trial < c + fuel; trial++) {
    const value = test(trial)
    if (value !== null) return { trial, value }
  }
  return null
}

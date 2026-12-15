const REPO_URL = 'https://github.com/l2beat/l2beat/tree/main/packages'
const CONFIG_CODE_URL = `${REPO_URL}/config/src/postQuantum`
const COUNTING_CODE_URL = `${REPO_URL}/backend/src/modules/post-quantum`

/**
 * Where the dashboard's figures come from, shown under it and on the markdown
 * page. Keep it in step with `getPostQuantumInfo` in the config package and
 * with `getCurveVerifyingDayQuery` and `countCurveVerifyingBlock` in the
 * backend: every sentence here is a claim about what that code does.
 */
export const POST_QUANTUM_METHODOLOGY: { title: string; body: string }[] = [
  {
    title: 'Affected contracts',
    body: [
      'For every project we track on Ethereum, discovery scans each contract’s bytecode for calls to the precompiles that verify elliptic-curve cryptography: `ecrecover`, the BN254 and BLS12-381 precompiles, KZG point evaluation and `P256VERIFY`. A call to `modexp` alone does not list a contract, as hash-based verifiers use it too. A reviewer then corrects the list in the project’s `pq.json`: contracts whose flagged cryptography does not protect user funds or the project’s security are excluded, and contracts the scan cannot see (curves written in plain EVM code, and contracts on other chains) are included. A project is listed only after this review, and only if the review leaves it an affected contract or signer. So a project missing here is not counted as unaffected: it has not been reviewed yet, or its review left nothing to list.',
      'Every Safe that holds a permission in a project, and every EOA that holds one itself rather than as a Safe member, is listed too, on any chain: a Safe acts on its owners’ ECDSA signatures, and an EOA’s key is an ECDSA key. Where the bytecode scan could not explore all of a contract’s code, the project is marked, since a contract missing from its list is then no proof that it is safe.',
      `The [code](${CONFIG_CODE_URL}) and every \`pq.json\` are public.`,
    ].join('\n\n'),
  },
  {
    title: 'Migration paths',
    body: [
      'Each affected contract goes into one of four buckets, from discovery’s mutability analysis. **User migration** when discovery finds it immutable, so users have to move to a new deployment. **Protocol upgrade** when it can be upgraded in place, or swapped out in a contract that points at it, and discovery can name who takes each step. **Signers** for the Safes and EOAs that hold permissions. **Unreviewed** when discovery can prove neither of the first two.',
      'A project’s migration path is its highest-friction bucket, in the order user migration, unreviewed, protocol upgrade, signers. A contract shared by several projects is counted once, in the highest-friction bucket any of them puts it in.',
    ].join('\n\n'),
  },
  {
    title: 'Value secured',
    body: 'The value chart adds up the value secured (TVS) of every affected project whose TVS we track, as if its contracts had always been what they are now, and stops counting a project on the day it migrated. Projects without tracked TVS are left out of the sum, and value counted by both an L2 and an L3 on top of it is counted once. Not all of a project’s value necessarily depends on its affected contracts.',
  },
  {
    title: 'Transactions',
    body: [
      'Counted per UTC day on Ethereum mainnet, from Dune’s `ethereum.traces`. No day before December 4, 2025 is counted: `P256VERIFY` arrived with Fusaka on December 3, 2025, so every counted day has the same precompiles. A transaction counts once if, inside the EVM rather than as its top-level call, it makes at least one call that did not itself fail to a precompile that verifies elliptic-curve or RSA cryptography: `ecrecover` (`0x01`), the BN254 precompiles (`0x06`–`0x08`), KZG point evaluation (`0x0a`), the BLS12-381 precompiles (`0x0b`–`0x11`) and `P256VERIFY` (`0x100`), and `modexp` (`0x05`) only when its modulus is a known curve field or group order or is at least 128 bytes long (RSA-1024 and larger). A call that returns nothing, as `ecrecover` and `P256VERIFY` do for an invalid signature, still counts, and so does a call whose transaction reverts later. Verification written in plain EVM code, without a precompile, is not counted, nor is the secp256k1 signature every transaction carries.',
      'A day is shown only when every one of its blocks is whole on Dune: the block’s header is there, its transactions’ gas adds up to the block’s gas used, each transaction has its top-level trace, and every trace those report is there. Where the indexer is set up to read from an Ethereum node, up to 100 blocks a day that Dune lacks are read from the node instead, and one block a day is counted on both to check that they agree. A day that is still not whole three days after it ended is shown as having no data, never as zero.',
      `The [code](${COUNTING_CODE_URL}) is public.`,
    ].join('\n\n'),
  },
]

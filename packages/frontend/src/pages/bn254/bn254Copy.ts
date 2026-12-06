/** Shared by the page, its markdown version and its metadata, so they cannot drift. */
export const BN254_PATH = '/bn254'

export const BN254_TITLE = 'BN254 exposure'

export const BN254_META_DESCRIPTION =
  'Which projects verify proofs over the BN254 elliptic curve, the value they secure, and who can change them.'

export const BN254_DESCRIPTION =
  "Projects whose proofs are verified over the BN254 elliptic curve (also called alt_bn128), with the value they secure. These proofs rely on discrete logarithms on BN254 being hard to compute: if that fails, an attacker could forge proofs the verifiers accept, and for some privacy protocols link or decrypt past activity. This page does not assess the curve. It lists what depends on it, using the ZK Catalog's curve tags and the projects each proof system secures, next to the risk assessments ETHBEAT already publishes for each project."

export const BN254_SECTIONS = {
  immutablePrivacy: {
    title: 'Immutable privacy pools',
    description:
      'No one can upgrade, pause or swap the verifier of the contracts that hold deposits, so their onchain exit window is infinite. No one could stop a forged withdrawal, and moving to another proof system means each user withdraws and deposits into new contracts.',
  },
  upgradeablePrivacy: {
    title: 'Upgradeable privacy protocols',
    description:
      'Someone can change the contracts that hold deposits, or the ones deposits and withdrawals pass through. The onchain exit window shows how long users have before such a change can reach their funds. The same power that could swap the verifier or pause withdrawals could also be misused.',
  },
  scaling: {
    title: 'Rollups and other chains',
    description:
      'Proven by a BN254-based proof system from the ZK Catalog. Who may propose state, how long proven state waits before withdrawals use it, and who can upgrade the bridge decide what a forged proof could reach. The columns repeat each project’s published risk assessment.',
  },
  otherProvers: {
    title: 'Proof systems without BN254',
    description:
      'Proof systems in the ZK Catalog with no step over BN254, such as STARKs verified directly onchain with hash-based commitments, and the value of the projects they secure.',
  },
} as const

export const BN254_TOOLTIPS = {
  proofSystem:
    'The proof systems from the ZK Catalog that secure this project. Ones with no BN254 step are listed after “Also”.',
  onchainExitWindow:
    'From the project’s exit window: how long users have before anyone can move their deposits or block withdrawals onchain.',
  ellipticCurveBreak:
    'The project’s privacy rating against an adversary who can break elliptic-curve cryptography.',
  stage: 'The project’s stage under ETHBEAT’s Stages framework.',
  stateValidation:
    'How the project proves its state to Ethereum, as rated on its risk page, with any challenge period and execution delay before withdrawals can use a proven state.',
  proposerFailure:
    'What users can do if the permissioned proposers stop. “Self propose” means anyone can propose state with a proof.',
  exitWindow:
    'How long users have to exit before an unwanted upgrade takes effect.',
  tvs: 'Total value secured, the value ETHBEAT tracks for the project.',
  curves: 'Elliptic curves the ZK Catalog tags on the proof system.',
  numberOfProjects: 'Live projects the proof system secures.',
} as const

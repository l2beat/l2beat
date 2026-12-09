/**
 * Whose key each of the most active contracts trusts: the users whose assets
 * move, an operator (keys one organization runs), a committee (keys of
 * independent parties), or no key because it verifies a proof. This decides
 * who has to act when the curves break: users moving to post-quantum accounts
 * fix only the first kind, and only if the contract accepts their new
 * signatures.
 *
 * Each entry names the contract and says what it checks. Unverified contracts
 * cite a transaction that shows the check. A contract that enters the top list
 * without an entry shows as not assessed, and the aggregate prints it so an
 * entry can be added.
 */
import type {
  CensusKeyHolder,
  CensusUpgradeability,
} from '../../src/pages/pqai/census/types'

export interface KeyEntry {
  name: string
  holders: CensusKeyHolder[]
  why: string
  /** ETHBEAT project id, for a link to its page. */
  project?: string
  /** A transaction that shows the check, for unverified code. */
  tx?: string
  /**
   * Whether its code can change, for code the check in upgradeability.ts
   * can't decide: it delegates, but not through a standard proxy slot.
   */
  upgrade?: CensusUpgradeability
}

const UNVERIFIED = 'Its code is unverified.'

export const KEYS: Record<string, KeyEntry> = {
  '0x000000000022d473030f116ddee9f6b43ac78ba3': {
    name: 'Uniswap Permit2',
    holders: ['user'],
    why: 'Checks token owners’ signatures on permits and signature transfers.',
  },
  '0x9008d19f58aabd9ed0d60971565aa8510560ab41': {
    name: 'CoW Protocol settlement',
    holders: ['user'],
    why: 'Recovers each order’s owner from the order signature.',
    upgrade: {
      upgradeable: false,
      basis:
        'Its only delegatecall runs in a simulation that always reverts, so its code can never change.',
    },
  },
  '0xacea761c27a909d4d3895128ebe6370fde2df481': {
    name: 'Pyth Lazer verifier',
    holders: ['operator'],
    why: 'Checks that price updates were signed by a key Pyth Lazer trusts.',
  },
  '0x8f10b468b06c6fd214b65f87778827f7d113f996': {
    name: 'KyberSwap executor',
    holders: ['operator'],
    why: `Checks a route signature from a KyberSwap key before running a swap route. ${UNVERIFIED}`,
    tx: '0x22f27cb6e3663e5455e85b8eace2a9b570fd335366c313ebf67d4e7e4f1bda94',
    upgrade: {
      upgradeable: true,
      basis:
        'It delegatecalls code at addresses kept in its storage, which its owner can set.',
      tx: '0x1afea386fce6dc157a3a0aee1f311c6e6e6a5e6129d5e4296a6bec6b39ed8f21',
    },
  },
  '0x0000000aa232009084bd71a5797d089aa4edfad4': {
    name: 'Angstrom',
    holders: ['user', 'operator'],
    why: 'Checks users’ order signatures, and a node’s signature that unlocks swaps on its pools.',
  },
  '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48': {
    name: 'USDC',
    holders: ['user'],
    why: 'Checks holders’ signatures on permits and transfer authorizations.',
  },
  '0x43f3c2464359f30025fa0374a0f080a7e24aafa8': {
    name: 'Unidentified market maker',
    holders: ['operator'],
    why: `Pays out its own inventory on quotes signed by one key, after reading an oracle price. ${UNVERIFIED}`,
    tx: '0x3d763679c09692955ef93f6f3b0277298fb0ceaa055e53b9b0e46603649f5821',
  },
  '0x6ddab021daedcfba8c4e12911b906a69da0e6795': {
    name: 'Unidentified market maker',
    holders: ['operator'],
    why: `Pays out its own inventory on quotes signed by one key, after reading an oracle price. ${UNVERIFIED}`,
    tx: '0x69dc52ddbfdef7e54f33ec254783a40f9e7c8b8949352a1e77644ec154ab1039',
  },
  '0x696ada227454bd0bf38e8605ab7bacc02a293605': {
    name: 'Unidentified EIP-7702 wallet validator',
    holders: ['user', 'operator'],
    why: `Requires the account’s own signature and a service cosignature before a delegated account pays. ${UNVERIFIED}`,
    tx: '0xf934a6ad6a365cd6ecc7dd60004356e51639e2ffb1cccfe7d70fc153bdc7673e',
  },
  '0xbee3211ab312a8d065c4fef0247448e17a8da000': {
    name: 'Unidentified market maker',
    holders: ['operator'],
    why: `Its signature check accepts one key, which signs RFQ fills that pull the contract’s tokens through Permit2. ${UNVERIFIED}`,
    tx: '0x95acc8242841b84b8b4ca791d72b62d8a72bcf5545add7ab15542db15bb09fa2',
  },
  '0x81d40f21f12a8f0e3252bccb954d722d4c464b64': {
    name: 'Circle CCTP V2',
    holders: ['operator'],
    why: 'Checks 2 of Circle’s attester signatures on crosschain messages, which mint USDC.',
    project: 'cctpv2',
  },
  '0x0000000000000068f116a894984e2db1123eb395': {
    name: 'OpenSea Seaport 1.6',
    holders: ['user'],
    why: 'Checks offerers’ signatures on orders.',
  },
  '0x4cd00e387622c35bddb9b4c962c136462338bc31': {
    name: 'Relay depository',
    holders: ['operator'],
    why: 'Runs calls, including transfers of deposited funds, that Relay’s allocator key signs.',
    project: 'relay',
  },
  '0x000056f7000000ece9003ca63978907a00ffd100': {
    name: 'OpenSea SignedZone',
    holders: ['operator'],
    why: 'Checks an OpenSea signer’s approval before Seaport fills a restricted order.',
  },
  '0xb5378cf59f35e6e8bf5679ec6c22d1c5ff912433': {
    name: 'Unidentified market maker vault',
    holders: ['operator'],
    why: `Its signature check accepts one trader key, which signs Bebop RFQ fills that pull the vault’s tokens. ${UNVERIFIED}`,
    tx: '0x0859cf9598ffb3653fd4bcb56a61072f1b6c85b43cd5b85f58454347fa7cd4e4',
  },
  '0x589dedbd617e0cbcb916a9223f4d1300c294236b': {
    name: 'LayerZero Labs DVN',
    holders: ['operator'],
    why: 'A 2 of 3 multisig run by LayerZero Labs that attests LayerZero messages. Apps such as Stargate and USDT0 require it, alongside other DVNs.',
    project: 'layerzero',
  },
  '0x111111125421ca6dc452d289314280a0f8842a65': {
    name: '1inch Aggregation Router V6',
    holders: ['user'],
    why: 'Checks makers’ signatures on limit orders.',
    upgrade: {
      upgradeable: false,
      basis:
        'It delegatecalls only itself, or in a simulation that always reverts, so its code can never change.',
    },
  },
  '0xda7afeed021eafc1c1af9c362de477dad0396b81': {
    name: 'PrioUpdateRegistry',
    holders: ['operator'],
    why: 'Stores state that market maker contracts read back, on a signature from an updater key each of them registered.',
  },
  '0x00000011f84b9aa48e5f8aa8b9897600006289be': {
    name: 'UniswapX Dutch order reactor',
    holders: ['operator'],
    why: 'Checks the order cosigner’s signature, which may only improve the amounts the swapper signed. Permit2 checks the swapper’s own signature.',
  },
  '0x51c72848c68a965f66fa7a88855f9f7784502a7f': {
    name: 'Unidentified market maker',
    holders: ['operator'],
    why: 'Its signature check accepts one RFQ signer key, which signs Bebop fills that trade the contract’s tokens.',
  },
  '0xe37a2663cc9c119ba41572c40fab0bbb23a5402f': {
    name: 'Aztec rollup',
    holders: ['committee', 'proof'],
    why: 'Checks the validator committee’s attestations on blocks and the KZG openings of their blobs. A separate verifier checks its validity proofs.',
    project: 'aztecnetworkv6',
    upgrade: {
      upgradeable: false,
      basis:
        'Its delegatecalls go to libraries fixed at deployment, so its code can never change.',
    },
  },
  '0x91ff8bbd8ebb07893010d50a48a1609e5ebd8e34': {
    name: 'Aztec rollup, previous version',
    holders: ['committee', 'proof'],
    why: 'The previous Aztec rollup, still producing blocks. Checks committee attestations and KZG openings, like the current one.',
    project: 'aztecnetwork',
    upgrade: {
      upgradeable: false,
      basis:
        'Its delegatecalls go to libraries fixed at deployment, so its code can never change.',
    },
  },
  '0x2c158bc456e027b2affccadf1bdbd9f5fc4c5c8c': {
    name: 'Ondo Global Markets token manager',
    holders: ['operator'],
    why: 'Checks a quote signed by Ondo’s attestation key before minting or redeeming tokenized stocks.',
    upgrade: {
      upgradeable: false,
      basis:
        'Its verified source makes no delegatecall, so its code can never change.',
    },
  },
  '0x26d3681dfc9e4c8c79cfbf461adec8a21d5d73c5': {
    name: 'Chainlink CCIP OffRamp',
    holders: ['committee'],
    why: 'Checks Chainlink node operators’ signatures on the roots of messages from other chains.',
    project: 'ccip',
  },
  '0xa59ba433ac34d2927232918ef5b2eaafcf130ba5': {
    name: 'Nethermind DVN',
    holders: ['operator'],
    why: 'A multisig run by Nethermind that attests LayerZero messages. Apps such as Stargate require it, alongside other DVNs.',
    project: 'layerzero',
  },
  '0x00005ea00ac477b1030ce78506496e8c2de24bf5': {
    name: 'OpenSea SeaDrop',
    holders: ['operator'],
    why: 'Checks signatures from the signers each NFT drop configures, for signed mints.',
  },
  '0x0b93082d9b3c7c97facd250082899bacf3af3885': {
    name: 'Chainlink CRE forwarder',
    holders: ['committee'],
    why: 'Checks signatures from a Chainlink DON on reports before forwarding them to receiver contracts.',
  },
  '0xd72a6ba4a87ddb33e801b3f1c7750b2d0911fc6c': {
    name: 'RedStone price feeds',
    holders: ['operator'],
    why: 'Checks a threshold of RedStone’s authorised signers before storing prices.',
  },
  '0xba412d8b36bfd7d65dff5cc0df7b3c29a7eae687': {
    name: 'Unidentified swap router',
    holders: ['operator'],
    why: `Requires a backend signature bound to the sender and fee terms. Tokens sold come from the sender. ${UNVERIFIED}`,
    tx: '0xf9ebf01bab25b6386838eb848f66af296e333a620357783f1e982eb6d687895d',
    upgrade: {
      upgradeable: false,
      basis:
        'It delegatecalls only addresses written into its code, whose own code makes no delegatecall, so its code can never change.',
    },
  },
  '0x227be0f88ecb7899a0e6e0347888b909d622c8e1': {
    name: 'Unidentified swap router',
    holders: ['operator'],
    why: `Requires a backend signature bound to the sender and fee terms. Tokens sold come from the sender. ${UNVERIFIED}`,
    tx: '0xf354ba39bb47acded2914b5d0f3ff000e7a51c83f0d4eddbd90d0b04d5d6d0b4',
    upgrade: {
      upgradeable: false,
      basis:
        'It delegatecalls only addresses written into its code, whose own code makes no delegatecall, so its code can never change.',
    },
  },
  '0x2e69797d37e888d62974a1ffa20816a5f55f898d': {
    name: 'Unidentified market maker',
    holders: ['operator'],
    why: `Its signature check accepts one signer key, which lets Permit2 and RFQ settlers fill quotes against its tokens. ${UNVERIFIED}`,
    tx: '0xe95f7976848409b30316200fd3160f65fb408d6e82e41e65b6f9a48a36b47060',
  },
  '0x183e9b247521fe2149516c98ce2dd0e2367bb6fa': {
    name: 'Decent fee manager',
    holders: ['operator'],
    why: 'Checks Decent’s signature over swap and fee terms.',
  },
  '0x836b336fca26913176efc45a5a6e5e72cd7bd13b': {
    name: 'Bracket deposit pool',
    holders: ['operator'],
    why: `Checks a backend signature on sell orders. ${UNVERIFIED}`,
    tx: '0xd0a3c5ff3cf090378255ddb3d42858f777d9bd12f62d7f7967277ed1011cab2c',
  },
  '0xbeb0009aca35087ce7ccf11637e24dd1aad3bf2a': {
    name: 'Bebop router',
    holders: ['operator', 'user'],
    why: 'Checks Bebop’s router signature, and in gasless trades the token owner’s signature.',
  },
  '0xbbbbbbb520d69a9775e85b458c58c648259fad5f': {
    name: 'Bebop settlement',
    holders: ['user'],
    why: 'Checks maker and taker signatures, or a signer the maker registered.',
  },
  '0xb69f2584cbcff99a58c4e7002e8b89af54a6f4e2': {
    name: 'SP1 verifier',
    holders: ['proof'],
    why: 'Verifies SP1 proofs, wrapped over BN254, for the rollups and apps that route to it.',
    project: 'sp1hypercube',
  },
  '0xac3ce44b6ff4e402858c99d5699ff63131572baa': {
    name: 'Lighter verifier',
    holders: ['proof'],
    why: 'Verifies the validity proofs that Lighter’s rollup contract needs to accept state updates.',
    project: 'lighter',
  },
  '0x3b4d794a66304f130a4db8f2551b0070dfcf5ca7': {
    name: 'Lighter rollup',
    holders: ['proof'],
    why: 'Checks that each batch’s data matches its blob, with the KZG point evaluation precompile.',
    project: 'lighter',
  },
  '0x2cba4739a9703ba57d5f50476d51c3a9bcc86de8': {
    name: 'Mayan Swift auction verifier',
    holders: ['operator'],
    why: 'Checks the auction result signed by Mayan’s auction key before a solver fills an order.',
    project: 'mayan',
  },
  '0xa4fe5a5b9a846458a70cd0748228aed3bf65c2cd': {
    name: 'Canary DVN',
    holders: ['operator'],
    why: 'A multisig that attests LayerZero messages. Apps such as XAUt0 require it, and LayerZero’s default config uses it on some pathways.',
    project: 'layerzero',
  },
  '0xf9d2c0915cac4c75b7ae359089333c8ac258e12c': {
    name: 'Canary Sponsored DVN',
    holders: ['operator'],
    why: 'A multisig that attests LayerZero messages. Stargate and USDT0 require it, alongside other DVNs.',
    project: 'layerzero',
  },
  '0x3b0531eb02ab4ad72e7a531180beef9493a00dd2': {
    name: 'USDT0 DVN',
    holders: ['operator'],
    why: 'A multisig that attests LayerZero messages. USDT0 and XAUt0 require it, alongside other DVNs.',
    project: 'layerzero',
  },
  '0x380275805876ff19055ea900cdb2b46a94ecf20d': {
    name: 'Horizen DVN',
    holders: ['operator'],
    why: 'A multisig that attests LayerZero messages. Apps such as USAT require it, and LayerZero’s default config uses it on some pathways.',
    project: 'layerzero',
  },
  '0x4777a6b3a9a889abfd4c7666bdd2a7ab633293be': {
    name: 'Native router',
    holders: ['operator'],
    why: `Checks Native’s signature on each RFQ quote before calling the Native pool. ${UNVERIFIED}`,
    tx: '0xefdfbad86e3e2bc3bee7e8f9a355db41306b378c4dbd83e3396aefbb8f992c65',
    upgrade: {
      upgradeable: false,
      basis:
        'It delegatecalls only itself, to batch calls, so its code can never change.',
    },
  },
  '0xef435b99c2108d0309211d0cc05b70d202c0b5df': {
    name: 'Native RFQ pool',
    holders: ['operator'],
    why: `Checks the market maker’s signature on a quote, then pays the taker from Native’s CreditVault. ${UNVERIFIED}`,
    tx: '0xefdfbad86e3e2bc3bee7e8f9a355db41306b378c4dbd83e3396aefbb8f992c65',
  },
  '0x8a2ddc0461fcf96f81a05529bed540d4f1eb2a00': {
    name: 'Native router, earlier version',
    holders: ['operator'],
    why: 'Checks Native’s signature on each RFQ quote before calling the Native pool.',
    upgrade: {
      upgradeable: false,
      basis:
        'It delegatecalls only itself, to batch calls, so its code can never change.',
    },
  },
  '0xc419e67388df0c0cfad15584fc5fc7e67a234c17': {
    name: 'Native RFQ pool, earlier version',
    holders: ['operator'],
    why: 'Checks the market maker’s signature on a quote, then pays the taker from Native’s CreditVault.',
  },
  '0x1231deb6f5749ef6ce6943a275a1d3e7486f4eae': {
    name: 'LI.FI diamond',
    holders: ['operator'],
    why: 'Checks a LI.FI backend signature on bridge quotes.',
    upgrade: {
      upgradeable: true,
      basis:
        'A diamond (EIP-2535): its owner can add, replace and remove the code it delegatecalls.',
    },
  },
  '0x8e33f930051c1a6aca3f0c52adccffa530d0785e': {
    name: 'Across auction planner',
    holders: ['operator'],
    why: 'Checks an auction authority’s signature on auction results inside an Across order.',
    project: 'across',
  },
  '0x20f6ee51340adeed01a59b0e65cb3703f3dc860c': {
    name: 'DexAggregator',
    holders: ['operator'],
    why: 'Requires a signature from a whitelisted backend key over the swap terms.',
    upgrade: {
      upgradeable: false,
      basis:
        'It delegatecalls only itself, in its multicall function, so its code can never change.',
    },
  },
  '0x000000000000765241e6295cd414deabd647a1a1': {
    name: 'Project Zombi',
    holders: ['user'],
    why: 'Mints one free card to an account that signed its own statement of support.',
  },
  '0xcab2fa2eeab7065b45cbcf6e3936dde2506b4f6c': {
    name: 'KyberSwap limit orders',
    holders: ['user', 'operator'],
    why: 'Checks a KyberSwap operator signature and the maker’s order signature.',
  },
  '0x98f3c9e6e3face36baad05fe09d375ef1464288b': {
    name: 'Wormhole Core Bridge',
    holders: ['committee'],
    why: 'Checks 13 of 19 guardian signatures on the messages every Wormhole app on Ethereum trusts.',
    project: 'wormhole',
  },
  '0x2222222d7164433c4c09b0b0d809a9b52c04c205': {
    name: 'Circle Gateway minter',
    holders: ['operator'],
    why: 'Checks a Circle attestation signature, then mints the attested USDC or EURC.',
    project: 'circlegateway',
  },
  '0xcd351d3626dc244730796a3168d315168ebf08be': {
    name: 'Chainflip key manager',
    holders: ['committee'],
    why: 'Checks the Chainflip validators’ aggregate Schnorr signature, which releases funds from the Chainflip Vault.',
  },
  '0xd7f86b4b8cae7d942340ff628f82735b7a20893a': {
    name: 'Chainlink VRF coordinator',
    holders: ['operator'],
    why: 'Checks VRF proofs made with an oracle’s registered key before passing random numbers to consumer contracts.',
  },
  '0x777777777777aec03fd955926dbf81597e66834c': {
    name: 'Pimlico paymaster, EntryPoint v0.7',
    holders: ['operator'],
    why: 'Pays gas for ERC-4337 accounts from its deposit, or for tokens at a price it is given, when one of Pimlico’s signers signs the operation.',
  },
  '0x888888888888ec68a58ab8094cc1ad20ba3d2402': {
    name: 'Pimlico paymaster, EntryPoint v0.8',
    holders: ['operator'],
    why: 'Pays gas for ERC-4337 accounts from its deposit, or for tokens at a price it is given, when one of Pimlico’s signers signs the operation.',
  },
  '0x2cc0c7981d846b9f2a16276556f6e8cb52bfb633': {
    name: 'Alchemy paymaster, EntryPoint v0.7',
    holders: ['operator'],
    why: 'Pays gas for ERC-4337 accounts from its deposit, or for tokens at a price it is given, when Alchemy’s signer signs the operation.',
  },
  '0x4fd9098af9ddcb41da48a1d78f91f1398965addc': {
    name: 'Alchemy paymaster, EntryPoint v0.6',
    holders: ['operator'],
    why: 'Pays gas for ERC-4337 accounts from its deposit, or for tokens at a price it is given, when Alchemy’s signer signs the operation.',
  },
  '0x69a52a0570636ca391175ce619bbb9d348040bbc': {
    name: 'OKX DEX dynamic route',
    holders: ['operator'],
    why: 'Runs a swap through the best of several candidate routes only with an authorization signed by one backend key, fixed at deployment.',
  },
  '0x11111605ef067242653c980b8f6f1ffe50305afe': {
    name: 'Unidentified swap executor',
    holders: ['operator'],
    why: `Executes swaps passed to it by the 1inch router after recovering the same signer key every time. ${UNVERIFIED}`,
    tx: '0x5d868187967190db7d0bffe604bc45cc00c1560512c50ff597298023ff49469d',
  },
  '0x098f47c00f4df22a8030746eb11378236c24b4bc': {
    name: 'Aztec Honk verifier, previous version',
    holders: ['proof'],
    why: 'Verifies BN254 Honk epoch validity proofs for the previous Aztec rollup.',
    project: 'aztecnetwork',
  },
  '0xf9280799c85d376e0425f6fb38e4a674e8bedb56': {
    name: 'Unidentified swap router',
    holders: ['operator'],
    why: `Checks a signature from one stored signer key before taking fees and routing swaps across DEXs. ${UNVERIFIED}`,
    tx: '0x07409a900de5091f07018387df1bc8993ae5287138946eee5eb2598f56570622',
  },
  '0x6442f4729ee8c890d310ef92845d43184a12ee6a': {
    name: 'ShieldedVerifyingPaymasterV6',
    holders: ['operator'],
    why: 'Pays gas for ERC-4337 EntryPoint v0.6 operations signed by an allowlisted paymaster signer.',
  },
  '0x741c939c644576433ca03c368ade3352e3252b35': {
    name: 'Hashflow pool',
    holders: ['operator'],
    why: 'Checks the pool’s market maker signer key on RFQ quotes before trading from the pool’s liquidity.',
  },
}

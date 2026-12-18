Generated with discovered.json: 0x98586e20ae32493572165b06153225a115df6a63

# Diff at Tue, 15 Dec 2026 23:36:13 GMT:

- id: a20cf5fd
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@6202a2927df79ec7e6c41a8665d1b3a830839f2c block: 1793954518
- current timestamp: 1797289629

## Description

DisputeGameFactory: game type 621 now uses a new AggregateVerifier with the same 0.3.0 code and new TEE image hash, SP1 range and aggregation vkeys, built from base/base v1.5.7. The Base Governance Multisig (Base Coordinator Multisig and Base Security Council) switched it. The TEE image hash is the keccak of the PCR0 Base published for that release.

AggregateVerifier: https://disco.l2beat.com/diff/eth:0xc08b8fFAF04Abb1d7013B74a0E57Eccbd7fa5A70/eth:0x25bc6CC6B8731D038d87c5Ca1cB707f16F927f46

## Watched changes

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses. Signer registration requires a valid AWS Nitro attestation document.
+++ description: TEE image hash (PCR0) of the AggregateVerifier registered in the DisputeGameFactory for gameType. Derived, not stored in this contract.
      values.getExpectedImageHash:
-        "0x73181275ec86503b629510176b5bedec00309060b3f4ff5d8e55d9e83dad5cbd"
+        "0x1d046f662cee9bcb549f0b2342cbea3c192c203ab1c16dfd15d110815a7e6c1c"
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
+++ severity: HIGH
      values.game621:
-        "eth:0xc08b8fFAF04Abb1d7013B74a0E57Eccbd7fa5A70"
+        "eth:0x25bc6CC6B8731D038d87c5Ca1cB707f16F927f46"
    }
```

```diff
-   Status: DELETED
    contract AggregateVerifier (eth:0xc08b8fFAF04Abb1d7013B74a0E57Eccbd7fa5A70) [opstack/AggregateVerifier]
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (5d) to FAST_FINALIZATION_DELAY (1d).
```

```diff
+   Status: CREATED
    contract AggregateVerifier (eth:0x25bc6CC6B8731D038d87c5Ca1cB707f16F927f46) [opstack/AggregateVerifier]
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (5d) to FAST_FINALIZATION_DELAY (1d).
```

Generated with discovered.json: 0xc98a5eee1ede6ec26915354cb154bd739e072602

# Diff at Mon, 14 Dec 2026 17:52:43 GMT:

- id: 85cb17be
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1793954518
- current timestamp: 1793954518

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793954518 (main branch discovery), not current.

```diff
    contract FeeDisburser (base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA) [opstack/Layer2/FeeDisburser] {
    +++ description: Contract used to disburse funds from system FeeVault contracts, shares revenue with Optimism and bridges the rest of funds to L1.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L2CrossDomainMessenger (base:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L2StandardBridge (base:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract SequencerFeeVault (base:0x4200000000000000000000000000000000000011) [opstack/Layer2/SequencerFeeVault] {
    +++ description: Collects the sequencer fees, which are withdrawable to the FeesCollector on L1.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract OptimismMintableERC20Factory (base:0x4200000000000000000000000000000000000012) [opstack/OptimismMintableERC20Factory] {
    +++ description: Factory contract to create bridge compliant ERC20 IOU token representations of bridged L1 ERC20 tokens.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L1BlockNumber (base:0x4200000000000000000000000000000000000013) [opstack/Layer2/L1BlockNumber] {
    +++ description: Simple contract that returns the latest L1 block number.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L2ERC721Bridge (base:0x4200000000000000000000000000000000000014) [opstack/Layer2/L2ERC721Bridge] {
    +++ description: The L2ERC721Bridge contract is the main entry point to deposit or withdraw ERC721 tokens from L2 to L1. This contract can store any token.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L1Block (base:0x4200000000000000000000000000000000000015) [opstack/Layer2/L1Block] {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L2ToL1MessagePasser (base:0x4200000000000000000000000000000000000016) [opstack/Layer2/L2ToL1MessagePasser] {
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract OptimismMintableERC721Factory (base:0x4200000000000000000000000000000000000017) [opstack/Layer2/OptimismMintableERC721Factory] {
    +++ description: Factory contract to create bridge compliant ERC721 IOU token representations of bridged L1 ERC721 tokens.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract ProxyAdmin (base:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract BaseFeeVault (base:0x4200000000000000000000000000000000000019) [opstack/Layer2/BaseFeeVault] {
    +++ description: Collects EIP-1559 base fees, which are withdrawable to the FeesCollector on L1.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L1FeeVault (base:0x420000000000000000000000000000000000001A) [opstack/Layer2/BaseFeeVault] {
    +++ description: Collects the L1 portion of the L2 transaction fees, which are withdrawable to the FeesCollector on L1.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract OperatorFeeVault (base:0x420000000000000000000000000000000000001b) [opstack/Layer2/OperatorFeeVault] {
    +++ description: Holds the 'operator fees' for the L2 network, which are part of the L2 fees that users pay.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract SchemaRegistry (base:0x4200000000000000000000000000000000000020) [opstack/Layer2/SchemaRegistry] {
    +++ description: Contracts to register schemas for the Ethereum Attestation Service (EAS).
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract EAS (base:0x4200000000000000000000000000000000000021) [opstack/Layer2/EAS] {
    +++ description: Contract containing the main logic for the Ethereum Attestation Service (EAS).
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract BaseTime (base:0x4200000000000000000000000000000000000030) [N/A] {
    +++ description: Exposes the millisecond part of the current block timestamp. A protocol deposit at tx[1] of every block sets it to 0, 200, 400, 600 or 800; only the depositor account can call the setter.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract HistoryStorage (eth:0x0000F90827F1C53a10cb7A02335B175320002935) [N/A] {
    +++ description: EIP-2935 system contract storing the last 8191 L1 blockhashes. Bytecode is canonical to the EIP, deployed at the same address across networks.
      values.$bytecodeAddresses:
+        ["eth:0xffffFFFfFFffffffffffffffFfFFFfffFFFfFFfE"]
    }
```

```diff
    contract ProxyAdmin (eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Base Multisig 1 (eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses. Signer registration requires a valid AWS Nitro attestation document.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e","eth:0x47C1ab20fac92c789d9e5708D06641c79b03C460"]
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract TEEVerifier (eth:0x1FbA0C57b07Af804A9717e51dec9CC27FBC12228) [base/TEEVerifier] {
    +++ description: Stateless verifier of TEE proofs. Recovers an ECDSA signature over the journal and checks that the signer is registered in the eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA with the expected enclave image hash. Can be permanently nullified.
      values.$bytecodeAddresses:
+        ["eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA","eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72"]
    }
```

```diff
    contract Base Security Council (eth:0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract DelayedWETH (eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract NitroValidator (eth:0x47C1ab20fac92c789d9e5708D06641c79b03C460) [base/NitroValidator] {
    +++ description: Onchain validator of AWS Nitro Enclave attestation documents.
      values.$bytecodeAddresses:
+        ["eth:0x7227d8C477CD0A9EC1446A19b1FCf940Ba3Fba17","eth:0xe0aa6868e14300355001130C6DC29f2f4467D86c"]
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the AggregateVerifier.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1ERC721Bridge (eth:0x608d94945A64503E642E6370Ec598e519a2C1E53) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      values.$bytecodeAddresses:
+        ["eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"]
    }
```

```diff
    contract DelayedWETH (eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract FaultDisputeGame (eth:0x6dDBa09bc4cCB0D6Ca9Fc5350580f74165707499) [opstack/FaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract CertManager (eth:0x7227d8C477CD0A9EC1446A19b1FCf940Ba3Fba17) [base/CertManager] {
    +++ description: Verifies and caches AWS Nitro certificate chains against a pinned root certificate.
      values.$bytecodeAddresses:
+        ["eth:0x6E894Bfff672D989444b5051e534a4b1F6DBE3c0","eth:0xe0aa6868e14300355001130C6DC29f2f4467D86c"]
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProtocolVersions (eth:0x7480Afc8D99a5c645c247dB5A1e4a4f440e6e095) [base/ProtocolVersions] {
    +++ description: Registry of L2 upgrade activation timestamps. Dispute games commit to the upgrades active at their ending L2 block and proofs must match that commitment.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Escrow (eth:0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3) [maker/L1Escrow] {
    +++ description: Simple escrow that accepts tokens and allows to configure permissioned addresses that can access the tokens.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract AddressManager (eth:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Base Coordinator Multisig (eth:0x9855054731540A48b28990B63DcF4f33d8AE46A1) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract wstETHEscrow (eth:0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) [lido/L1ERC20TokenBridge] {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0","eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa","eth:0xac9D11cD4D7eF6e54F14643a393F68Ca014287AB","eth:0xc1CBa3fCea344f92D9239c08C0568f6F2F0ee452"]
    }
```

```diff
    contract SkyLink Bridge (eth:0xA5874756416Fa632257eEA380CAbd2E87cED352A) [maker/SkyLinkBridge] {
    +++ description: Custom bridge for USDS and sUSDS managed by Sky governance.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x130C551BDAd95b909C9a5919D94Bd8db1BDcd959","eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa","eth:0xaeFd31c2e593Dc971f9Cb42cBbD5d4AD7F1970b6","eth:0xee44cdb68D618d58F75d9fe0818B640BD7B8A7B7"]
    }
```

```diff
    contract SuperchainConfig (eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c) [opstack/SuperchainConfig_base] {
    +++ description: Base's own SuperchainConfig, used to manage pause states for the Base chain. The guardian and incident responder roles are immutable and set at construction time. Each pause automatically expires after 3mo 1d.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056","eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"]
    }
```

```diff
    contract ZkVerifier (eth:0xB88D95bDf6972508942d184866890c1834219B75) [base/ZkVerifier] {
    +++ description: Thin router that forwards SP1 ZK proof verification to the eth:0xdc32E228636273285Befa5F001dBB5142517C106. Can be permanently nullified.
      values.$bytecodeAddresses:
+        ["eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72","eth:0xdc32E228636273285Befa5F001dBB5142517C106"]
    }
```

```diff
    contract AggregateVerifier (eth:0xc08b8fFAF04Abb1d7013B74a0E57Eccbd7fa5A70) [opstack/AggregateVerifier] {
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (5d) to FAST_FINALIZATION_DELAY (1d).
      values.$bytecodeAddresses:
+        ["eth:0x1FbA0C57b07Af804A9717e51dec9CC27FBC12228","eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e","eth:0x7480Afc8D99a5c645c247dB5A1e4a4f440e6e095","eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72","eth:0xB88D95bDf6972508942d184866890c1834219B75","eth:0xd0D07924AdD740a87e41Ca8A0d4CBBf6b074EF71"]
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      values.$bytecodeAddresses:
+        ["eth:0x4ebb326341EFa19b0361d9130cD47B26b7488dC6","eth:0x6572726f722072616E646F6D2067656e206B7a67"]
    }
```

```diff
    contract DelayedWETH (eth:0xd0D07924AdD740a87e41Ca8A0d4CBBf6b074EF71) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SP1VerifierGateway (eth:0xdc32E228636273285Befa5F001dBB5142517C106) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract P384Verifier (eth:0xe0aa6868e14300355001130C6DC29f2f4467D86c) [base/P384Verifier] {
    +++ description: Stateless verifier of P-384 ECDSA signatures.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x703284350fa34d1482c17b0ea70428f1d1b310c1

# Diff at Mon, 07 Dec 2026 10:10:22 GMT:

- id: adf5423b
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1793954518
- current timestamp: 1793954518

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793954518 (main branch discovery), not current.

```diff
    contract Base Multisig 1 (eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$precompiles:
+        ["kzgPointEvaluation"]
    }
```

```diff
    contract TEEVerifier (eth:0x1FbA0C57b07Af804A9717e51dec9CC27FBC12228) [base/TEEVerifier] {
    +++ description: Stateless verifier of TEE proofs. Recovers an ECDSA signature over the journal and checks that the signer is registered in the eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA with the expected enclave image hash. Can be permanently nullified.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Base Security Council (eth:0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract NitroValidator (eth:0x47C1ab20fac92c789d9e5708D06641c79b03C460) [base/NitroValidator] {
    +++ description: Onchain validator of AWS Nitro Enclave attestation documents.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Base Coordinator Multisig (eth:0x9855054731540A48b28990B63DcF4f33d8AE46A1) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SkyLink Bridge (eth:0xA5874756416Fa632257eEA380CAbd2E87cED352A) [maker/SkyLinkBridge] {
    +++ description: Custom bridge for USDS and sUSDS managed by Sky governance.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract P384Verifier (eth:0xe0aa6868e14300355001130C6DC29f2f4467D86c) [base/P384Verifier] {
    +++ description: Stateless verifier of P-384 ECDSA signatures.
      values.$precompiles:
+        ["modexp"]
    }
```

Generated with discovered.json: 0x9288384fcb3f168921d8cd0b327f6a8023eaa99d

# Diff at Thu, 03 Dec 2026 12:03:35 GMT:

- id: 4a946dad
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2e23e0d06cc2f6fb5ec0a5960885d37bd3fb88b8
- current timestamp: 1796299415

## Description

Start monitoring published audit reports

## Offchain changes

```diff
    audits {
+     base/contracts:audits/README.md: {"sha":"cd331d0d61785a18acb76f1efa0c8b3382f5b0b7","size":2883}
+     base/contracts:audits/cantina_coinbase_200ms_blocks_oct2026.pdf: {"sha":"2f6ea4ede40b2c92da6f28d9767407ee73e9ad68","size":124029}
+     base/contracts:audits/cantina_coinbase_aggregateverifier_apr2026.pdf: {"sha":"db2acee5b3c076e8dc6bd3208a1caafe2fbbf038","size":502454}
+     base/contracts:audits/cantina_coinbase_cobalt_sep2026.pdf: {"sha":"a96d00b4e64739dbacd9292da5ee4b11e0cc301c","size":431837}
+     base/contracts:audits/cantina_coinbase_dynamic_upgrades_sep2026.pdf: {"sha":"521f8c9b543117950d63eedccc7206288dd8dded","size":166177}
+     base/contracts:audits/cantina_coinbase_multiproof_mar2026.pdf: {"sha":"5debd6359385caa44a6736a0925d88e6e1caaa10","size":540781}
+     base/contracts:audits/cantina_coinbase_nitro_enclave_apr2026.pdf: {"sha":"010b49cd26badb74e4741218fa2e264c9a532429","size":483158}
+     base/contracts:audits/cantina_coinbase_nitro_enclave_mar2026.pdf: {"sha":"fe676717e4039918415697679d720328e08bde6f","size":502376}
+     base/contracts:audits/cantina_coinbase_proof_contracts_update_jun2026.pdf: {"sha":"1bc31958f35a185f95ac923c67d3bdcbb770e3df","size":463827}
    }
```

# Diff at Fri, 06 Nov 2026 19:44:58 GMT:

- id: 560b3731
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@f6e9d3b108c440cd622dae728d8c7d3f27a561e4 block: 1791538610
- current timestamp: 1793954518

## Description

Base's Denim upgrade. The L1 side was executed by the Base Governance Multisig on 2026-11-04; the hardfork activated on Base on 2026-11-05 at 18:00 UTC, moving block production from one block every 2 seconds to one every 200 ms and retiring Flashblocks.

- AggregateVerifier: new implementation with the Denim TEE and SP1 program hashes; once Denim is active it proposes state roots every 6,000 blocks instead of 600, still 20 minutes.
- ProtocolVersions: Denim registered as upgrade 13, minimum node version raised from v1.4.2 to v1.5.1.
- TEEProverRegistry: expects the new enclave image; the manager replaced the registered enclave signers.
- Thirteen L2 predeploys upgraded to base/contracts v8.4.0: the messenger, both bridges, both token factories, L1Block, L2ToL1MessagePasser, the three fee vaults, OperatorFeeVault, SchemaRegistry and EAS. The fee vaults keep their recipient and 2 ETH minimum, now held in storage.
- BaseTime: new predeploy installed by the protocol at activation; it exposes the millisecond part of each block's timestamp, set by a system deposit in every block. Its implementation has no verified source on Basescan because it was installed at the fork rather than deployed.

Diffs:

- AggregateVerifier 0.2.0 -> 0.3.0: https://disco.l2beat.com/diff/eth:0xeF9eCeA15265321753047EBF7D54C858D53cB94f/eth:0xc08b8fFAF04Abb1d7013B74a0E57Eccbd7fa5A70
- L2CrossDomainMessenger 1.4.0 -> 2.2.0: https://disco.l2beat.com/diff/base:0xC0d3c0d3c0D3c0D3C0d3C0D3C0D3c0d3c0d30007/base:0xFe016829CbD44B469a4Bb76Ed95343A9458DCbA6
- L2StandardBridge 1.1.0 -> 1.13.0: https://disco.l2beat.com/diff/base:0xC0d3c0d3c0D3c0d3C0D3c0D3C0d3C0D3C0D30010/base:0xff312C3496f0848CD94d71dC06C434D487A46a10
- L2ERC721Bridge 1.1.0 -> 1.10.0: https://disco.l2beat.com/diff/base:0xC0D3c0d3c0d3c0d3c0D3C0d3C0D3C0D3c0d30014/base:0x6cf5489360C17e648d9009c74019699aa716d60c
- OptimismMintableERC20Factory 1.9.0 -> 1.10.2: https://disco.l2beat.com/diff/base:0x6922ac4DbDfEdEa3a1E5535f12c3171f2b964C91/base:0x87481a9CBf0aABf9a5f92838F51D9Ca635a33878
- OptimismMintableERC721Factory 1.2.0 -> 1.4.2: https://disco.l2beat.com/diff/base:0xc0d3C0d3C0d3C0d3C0d3c0d3C0D3C0d3C0D30017/base:0x6e4f4f3E193880339c79605F88a2CD15370C8e02
- L1Block 1.7.0 -> 1.8.0: https://disco.l2beat.com/diff/base:0x3Ba4007f5C922FBb33C454B41ea7a1f11E83df2C/base:0x8BDE8F549F56D405f07e1aA15Df9e1FC69839881
- L2ToL1MessagePasser 1.0.0 -> 1.2.0: https://disco.l2beat.com/diff/base:0xC0D3C0d3C0d3c0d3C0d3C0D3c0D3c0d3c0D30016/base:0xF729d45aA58A015835A745474D4bd18551C3A92c
- SequencerFeeVault 1.3.0 -> 1.6.0: https://disco.l2beat.com/diff/base:0xd53210eE20948eCFF8B6B8180E29657e0ce8492d/base:0x31574645D1Cc22778e10b394BF3713beA4aa2B68
- BaseFeeVault 1.3.0 -> 1.6.0: https://disco.l2beat.com/diff/base:0x4E207bDF8aece56de86821f5370b2b993D08C9E9/base:0x113B0749737B06D94267fe59e935D38e13849deF
- L1FeeVault 1.3.0 -> 1.6.0: https://disco.l2beat.com/diff/base:0x0c9034b92351cF8f067379a1fFA4fa35f5AF9dCC/base:0x93759deE9D2100Ca0a0e3EA10A0e5Cc5f07b229B
- OperatorFeeVault 1.0.0 -> 1.1.0: https://disco.l2beat.com/diff/base:0x4fa2Be8cd41504037F1838BcE3bCC93bC68Ff537/base:0x47B6C3e3C3d8144c83910D26E3b517DF4f6058c7
- SchemaRegistry 1.0.1 -> 1.3.1-beta.2: https://disco.l2beat.com/diff/base:0x75505a97BD334E7BD3C476893285569C4136Fa0F/base:0xA88AB4351cC11acd42Ca148cd98Cfd91294Aa7BD
- EAS 1.0.1 -> 1.4.1-beta.3: https://disco.l2beat.com/diff/base:0xbEb5Fc579115071764c7423A4f12eDde41f106Ed/base:0xb6288DE3f61E3aCfAf4f1b0923656e2ab78C1Ad4

## Watched changes

```diff
    contract L2CrossDomainMessenger (base:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      sourceHashes.1:
-        "0xc976dd7891ac59d37603c7648ea8e3a566365094a242d169a646ebfed971bab8"
+        "0x2df1086b25c087f24dc6273e2d367f1aa75335963c3591df31378e7edd029ec5"
      values.$implementation:
-        "base:0xC0d3c0d3c0D3c0D3C0d3C0D3C0D3c0d3c0d30007"
+        "base:0xFe016829CbD44B469a4Bb76Ed95343A9458DCbA6"
      values.$pastUpgrades.0:
+        ["2026-11-04T15:32:07.000Z","0x376ad9d1263dc516fc05d0db60e77b6741af3aec2a7f2e2537612fef93a70174",["base:0x690D24732FB1Ed4869dCA5Cd2820FE54272aad09"]]
      values.$pastUpgrades.1:
+        ["2026-11-04T15:32:07.000Z","0x376ad9d1263dc516fc05d0db60e77b6741af3aec2a7f2e2537612fef93a70174",["base:0xFe016829CbD44B469a4Bb76Ed95343A9458DCbA6"]]
      values.$upgradeCount:
-        0
+        2
      values.version:
-        "1.4.0"
+        "2.2.0"
      values.ENCODING_OVERHEAD:
+        260
      values.FLOOR_CALLDATA_OVERHEAD:
+        40
      values.otherMessenger:
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+++ severity: MEDIUM
      values.paused:
+        false
      values.TX_BASE_GAS:
+        21000
      implementationNames.base:0xC0d3c0d3c0D3c0D3C0d3C0D3C0D3c0d3c0d30007:
-        "L2CrossDomainMessenger"
      implementationNames.base:0xFe016829CbD44B469a4Bb76Ed95343A9458DCbA6:
+        "L2CrossDomainMessenger"
    }
```

```diff
    contract L2StandardBridge (base:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      sourceHashes.1:
-        "0x4354fe0c1ae65beab0a93e37ea50f3964a7d5e51a2f4a33c98cb041a1d18d32c"
+        "0x9b2d70fe3bdfea10cc0b8886b8f551b5e2c9179641c33c84deebe30b9d42c815"
      values.$implementation:
-        "base:0xC0d3c0d3c0D3c0d3C0D3c0D3C0d3C0D3C0D30010"
+        "base:0xff312C3496f0848CD94d71dC06C434D487A46a10"
      values.$pastUpgrades.0:
+        ["2026-11-04T15:32:07.000Z","0xce2139adf0f68a73cb55b58b228d196dcee374347f60a9b6e771f2e54536b600",["base:0x690D24732FB1Ed4869dCA5Cd2820FE54272aad09"]]
      values.$pastUpgrades.1:
+        ["2026-11-04T15:32:07.000Z","0xce2139adf0f68a73cb55b58b228d196dcee374347f60a9b6e771f2e54536b600",["base:0xff312C3496f0848CD94d71dC06C434D487A46a10"]]
      values.$upgradeCount:
-        0
+        2
      values.version:
-        "1.1.0"
+        "1.13.0"
      values.otherBridge:
+        "eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+++ severity: MEDIUM
      values.paused:
+        false
      implementationNames.base:0xC0d3c0d3c0D3c0d3C0D3c0D3C0d3C0D3C0D30010:
-        "L2StandardBridge"
      implementationNames.base:0xff312C3496f0848CD94d71dC06C434D487A46a10:
+        "L2StandardBridge"
    }
```

```diff
    contract SequencerFeeVault (base:0x4200000000000000000000000000000000000011) [opstack/Layer2/SequencerFeeVault] {
    +++ description: Collects the sequencer fees, which are withdrawable to the FeesCollector on L1.
      sourceHashes.1:
-        "0x999b85df983a6440f746afe1973bc01ad232f02932cfa2ed42e2bbf7d214bdde"
+        "0x20f11d51c6e1bde3bfc74251f2a524b2686b3be876848ce06eafe717e1f813df"
      values.$implementation:
-        "base:0xd53210eE20948eCFF8B6B8180E29657e0ce8492d"
+        "base:0x31574645D1Cc22778e10b394BF3713beA4aa2B68"
      values.$pastUpgrades.2:
+        ["2026-11-04T15:32:07.000Z","0x2e8d90ade199c2f69dfeab2fcb7f9b1eca263076f2c893f337f547e9490fab73",["base:0x31574645D1Cc22778e10b394BF3713beA4aa2B68"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "1.3.0"
+        "1.6.0"
      values.minWithdrawalAmount:
+        "2000000000000000000"
      values.proxyAdmin:
+        "base:0x4200000000000000000000000000000000000018"
      values.proxyAdminOwner:
+        "base:0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d"
      values.recipient:
+        "base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
      values.withdrawalNetwork:
+        1
      implementationNames.base:0xd53210eE20948eCFF8B6B8180E29657e0ce8492d:
-        "SequencerFeeVault"
      implementationNames.base:0x31574645D1Cc22778e10b394BF3713beA4aa2B68:
+        "SequencerFeeVault"
    }
```

```diff
    contract OptimismMintableERC20Factory (base:0x4200000000000000000000000000000000000012) [opstack/OptimismMintableERC20Factory] {
    +++ description: Factory contract to create bridge compliant ERC20 IOU token representations of bridged L1 ERC20 tokens.
      template:
-        "opstack/Layer2/OptimismMintableERC20Factory"
+        "opstack/OptimismMintableERC20Factory"
      sourceHashes.1:
-        "0xee8e51fe818ec5a2ef914c7dfa2ca739f1197b202e9424a30c945892002ce7e8"
+        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
      values.$implementation:
-        "base:0x6922ac4DbDfEdEa3a1E5535f12c3171f2b964C91"
+        "base:0x87481a9CBf0aABf9a5f92838F51D9Ca635a33878"
      values.$pastUpgrades.1:
+        ["2026-11-04T15:32:07.000Z","0x3074c5c57a89de904165376e7d81e8fa9dfda6090f03454d043710bc4b7f7bd6",["base:0x690D24732FB1Ed4869dCA5Cd2820FE54272aad09"]]
      values.$pastUpgrades.2:
+        ["2026-11-04T15:32:07.000Z","0x3074c5c57a89de904165376e7d81e8fa9dfda6090f03454d043710bc4b7f7bd6",["base:0x87481a9CBf0aABf9a5f92838F51D9Ca635a33878"]]
      values.$upgradeCount:
-        1
+        3
      values.version:
-        "1.9.0"
+        "1.10.2"
      implementationNames.base:0x6922ac4DbDfEdEa3a1E5535f12c3171f2b964C91:
-        "OptimismMintableERC20Factory"
      implementationNames.base:0x87481a9CBf0aABf9a5f92838F51D9Ca635a33878:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract L2ERC721Bridge (base:0x4200000000000000000000000000000000000014) [opstack/Layer2/L2ERC721Bridge] {
    +++ description: The L2ERC721Bridge contract is the main entry point to deposit or withdraw ERC721 tokens from L2 to L1. This contract can store any token.
      sourceHashes.1:
-        "0xe7457c0a0e9e7ba45f45fb369ff94f8a3613c4bb9083999a6eb18eaf6a077cdd"
+        "0x1eaa11bf9caafca99c36bb0ddadf3fe4767ff9ec5dea2958964872280d7a66ef"
      values.$implementation:
-        "base:0xC0D3c0d3c0d3c0d3c0D3C0d3C0D3C0D3c0d30014"
+        "base:0x6cf5489360C17e648d9009c74019699aa716d60c"
      values.$pastUpgrades.0:
+        ["2026-11-04T15:32:07.000Z","0x9c33d0a9cfc2340a155ae5598f2cf4331fda72ac0c230c85da5ac75b3fd2f255",["base:0x690D24732FB1Ed4869dCA5Cd2820FE54272aad09"]]
      values.$pastUpgrades.1:
+        ["2026-11-04T15:32:07.000Z","0x9c33d0a9cfc2340a155ae5598f2cf4331fda72ac0c230c85da5ac75b3fd2f255",["base:0x6cf5489360C17e648d9009c74019699aa716d60c"]]
      values.$upgradeCount:
-        0
+        2
      values.version:
-        "1.1.0"
+        "1.10.0"
      values.paused:
+        false
      implementationNames.base:0xC0D3c0d3c0d3c0d3c0D3C0d3C0D3C0D3c0d30014:
-        "L2ERC721Bridge"
      implementationNames.base:0x6cf5489360C17e648d9009c74019699aa716d60c:
+        "L2ERC721Bridge"
    }
```

```diff
    contract L1Block (base:0x4200000000000000000000000000000000000015) [opstack/Layer2/L1Block] {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      sourceHashes.1:
-        "0x399e57fff478211b47d61c5acb60592a4df8ffa5716959a1a6ee2ccabc44915e"
+        "0x6d917cd4b7dab1626a7916841d01b7b71c990ceeb4bf223920b3af3ecb4fa1ba"
      values.$implementation:
-        "base:0x3Ba4007f5C922FBb33C454B41ea7a1f11E83df2C"
+        "base:0x8BDE8F549F56D405f07e1aA15Df9e1FC69839881"
      values.$pastUpgrades.3:
+        ["2026-11-04T15:32:07.000Z","0xe96cc921e2ed35841913d23405457755d2d86938df02e2faacb7a2db0cb5c890",["base:0x8BDE8F549F56D405f07e1aA15Df9e1FC69839881"]]
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "1.7.0"
+        "1.8.0"
      implementationNames.base:0x3Ba4007f5C922FBb33C454B41ea7a1f11E83df2C:
-        "L1Block"
      implementationNames.base:0x8BDE8F549F56D405f07e1aA15Df9e1FC69839881:
+        "L1Block"
    }
```

```diff
    contract L2ToL1MessagePasser (base:0x4200000000000000000000000000000000000016) [opstack/Layer2/L2ToL1MessagePasser] {
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
      sourceHashes.1:
-        "0xa8bdac224f506426db48b13c4933c57cbe3d88178a3499712638d559204c5eaa"
+        "0xd8aebf68f3dc707d246833290e29301f2329bf5806450ff1fa08e247c042d702"
      values.$implementation:
-        "base:0xC0D3C0d3C0d3c0d3C0d3C0D3c0D3c0d3c0D30016"
+        "base:0xF729d45aA58A015835A745474D4bd18551C3A92c"
      values.$pastUpgrades.0:
+        ["2026-11-04T15:32:07.000Z","0xeeb1233f11885e9c521ca60edd4bc6e82e212e37e1b484df08a053ffbb4ae950",["base:0xF729d45aA58A015835A745474D4bd18551C3A92c"]]
      values.$upgradeCount:
-        0
+        1
      values.version:
-        "1.0.0"
+        "1.2.0"
      implementationNames.base:0xC0D3C0d3C0d3c0d3C0d3C0D3c0D3c0d3c0D30016:
-        "L2ToL1MessagePasser"
      implementationNames.base:0xF729d45aA58A015835A745474D4bd18551C3A92c:
+        "L2ToL1MessagePasser"
    }
```

```diff
    contract OptimismMintableERC721Factory (base:0x4200000000000000000000000000000000000017) [opstack/Layer2/OptimismMintableERC721Factory] {
    +++ description: Factory contract to create bridge compliant ERC721 IOU token representations of bridged L1 ERC721 tokens.
      sourceHashes.1:
-        "0x889f9ffc10090c8df747b3523aa4fde7bcc0aade333f7ddabece6b3f005a2e80"
+        "0x13f42bdbb8758c321b1db29ef1d7cfe4a951bd896d4df295515748114f2848fa"
      values.$implementation:
-        "base:0xc0d3C0d3C0d3C0d3C0d3c0d3C0D3C0d3C0D30017"
+        "base:0x6e4f4f3E193880339c79605F88a2CD15370C8e02"
      values.$pastUpgrades.0:
+        ["2026-11-04T15:32:07.000Z","0x3e46d5f4e5cb28df6f381d14927303413d2d35a4c19e3611af4580bf7d0d5ff5",["base:0x6e4f4f3E193880339c79605F88a2CD15370C8e02"]]
      values.$upgradeCount:
-        0
+        1
      values.version:
-        "1.2.0"
+        "1.4.2"
      values.bridge:
+        "base:0x4200000000000000000000000000000000000014"
      values.remoteChainID:
+        1
      implementationNames.base:0xc0d3C0d3C0d3C0d3C0d3c0d3C0D3C0d3C0D30017:
-        "OptimismMintableERC721Factory"
      implementationNames.base:0x6e4f4f3E193880339c79605F88a2CD15370C8e02:
+        "OptimismMintableERC721Factory"
    }
```

```diff
    contract ProxyAdmin (base:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.15:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000030","role":"admin"}
    }
```

```diff
    contract BaseFeeVault (base:0x4200000000000000000000000000000000000019) [opstack/Layer2/BaseFeeVault] {
    +++ description: Collects EIP-1559 base fees, which are withdrawable to the FeesCollector on L1.
      sourceHashes.1:
-        "0x6984953cd11a9b147f3a7fbf655a7d6046b30101f3e0893c6f6d24df3c437faa"
+        "0x56b9368f9bae6662296148b7c1b9ec209a803b4f664590bd6526707fc58b23ab"
      values.$implementation:
-        "base:0x4E207bDF8aece56de86821f5370b2b993D08C9E9"
+        "base:0x113B0749737B06D94267fe59e935D38e13849deF"
      values.$pastUpgrades.2:
+        ["2026-11-04T15:32:07.000Z","0x455a95f522b323471b89226b9cb1d9e70a13b810554a73bbb78cd211e02299c8",["base:0x113B0749737B06D94267fe59e935D38e13849deF"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "1.3.0"
+        "1.6.0"
      values.minWithdrawalAmount:
+        "2000000000000000000"
      values.proxyAdmin:
+        "base:0x4200000000000000000000000000000000000018"
      values.proxyAdminOwner:
+        "base:0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d"
      values.recipient:
+        "base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
      values.withdrawalNetwork:
+        1
      implementationNames.base:0x4E207bDF8aece56de86821f5370b2b993D08C9E9:
-        "BaseFeeVault"
      implementationNames.base:0x113B0749737B06D94267fe59e935D38e13849deF:
+        "BaseFeeVault"
    }
```

```diff
    contract L1FeeVault (base:0x420000000000000000000000000000000000001A) [opstack/Layer2/BaseFeeVault] {
    +++ description: Collects the L1 portion of the L2 transaction fees, which are withdrawable to the FeesCollector on L1.
      template:
-        "opstack/Layer2/L1FeeVault"
+        "opstack/Layer2/BaseFeeVault"
      sourceHashes.1:
-        "0x4a4c92d8fcf0087704a0745d2ea7824a9670e30bd16ffc8cb6ef253417eb0842"
+        "0x56b9368f9bae6662296148b7c1b9ec209a803b4f664590bd6526707fc58b23ab"
      values.$implementation:
-        "base:0x0c9034b92351cF8f067379a1fFA4fa35f5AF9dCC"
+        "base:0x93759deE9D2100Ca0a0e3EA10A0e5Cc5f07b229B"
      values.$pastUpgrades.2:
+        ["2026-11-04T15:32:07.000Z","0x89e7af994f9a814081d13179e46d88a0c4927b39a2782bc44a392995ef659f14",["base:0x93759deE9D2100Ca0a0e3EA10A0e5Cc5f07b229B"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "1.3.0"
+        "1.6.0"
      values.minWithdrawalAmount:
+        "2000000000000000000"
      values.proxyAdmin:
+        "base:0x4200000000000000000000000000000000000018"
      values.proxyAdminOwner:
+        "base:0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d"
      values.recipient:
+        "base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
      values.withdrawalNetwork:
+        1
      implementationNames.base:0x0c9034b92351cF8f067379a1fFA4fa35f5AF9dCC:
-        "L1FeeVault"
      implementationNames.base:0x93759deE9D2100Ca0a0e3EA10A0e5Cc5f07b229B:
+        "BaseFeeVault"
    }
```

```diff
    contract OperatorFeeVault (base:0x420000000000000000000000000000000000001b) [opstack/Layer2/OperatorFeeVault] {
    +++ description: Holds the 'operator fees' for the L2 network, which are part of the L2 fees that users pay.
      sourceHashes.1:
-        "0x8ee929b67fce68f8daf1dac67514e5e05678a9f554e8d6e676fa28fe81874844"
+        "0x9a24a383551a3f31ec6d4074b497508d7b9948436e0d39ae359d9b7874450180"
      values.$implementation:
-        "base:0x4fa2Be8cd41504037F1838BcE3bCC93bC68Ff537"
+        "base:0x47B6C3e3C3d8144c83910D26E3b517DF4f6058c7"
      values.$pastUpgrades.1:
+        ["2026-11-04T15:32:07.000Z","0xeac20b0d6226f384439ea8da268ce66fa8db3a1dc0ff3d9a28032a353fbd78cd",["base:0x47B6C3e3C3d8144c83910D26E3b517DF4f6058c7"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "1.0.0"
+        "1.1.0"
      values.proxyAdmin:
+        "base:0x4200000000000000000000000000000000000018"
      values.proxyAdminOwner:
+        "base:0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d"
      implementationNames.base:0x4fa2Be8cd41504037F1838BcE3bCC93bC68Ff537:
-        "OperatorFeeVault"
      implementationNames.base:0x47B6C3e3C3d8144c83910D26E3b517DF4f6058c7:
+        "OperatorFeeVault"
    }
```

```diff
    contract SchemaRegistry (base:0x4200000000000000000000000000000000000020) [opstack/Layer2/SchemaRegistry] {
    +++ description: Contracts to register schemas for the Ethereum Attestation Service (EAS).
      sourceHashes.1:
-        "0xc94799f3b35c3dedb3578da655614d2690e56477b3e176966113bbf06888e05d"
+        "0xe2a60db541c987ffa9a6ed73b9100c7f62f2574966a20c903a73a8f730c7dfcc"
      values.$implementation:
-        "base:0x75505a97BD334E7BD3C476893285569C4136Fa0F"
+        "base:0xA88AB4351cC11acd42Ca148cd98Cfd91294Aa7BD"
      values.$pastUpgrades.1:
+        ["2026-11-04T15:32:07.000Z","0x4206f1a78045c915ff4d96c2d6c431c587c20a9c551c5b09c34bda16c31cdd1a",["base:0xA88AB4351cC11acd42Ca148cd98Cfd91294Aa7BD"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "1.0.1"
+        "1.3.1-beta.2"
      implementationNames.base:0x75505a97BD334E7BD3C476893285569C4136Fa0F:
-        "SchemaRegistry"
      implementationNames.base:0xA88AB4351cC11acd42Ca148cd98Cfd91294Aa7BD:
+        "SchemaRegistry"
    }
```

```diff
    contract EAS (base:0x4200000000000000000000000000000000000021) [opstack/Layer2/EAS] {
    +++ description: Contract containing the main logic for the Ethereum Attestation Service (EAS).
      sourceHashes.1:
-        "0x22dcc9bc6d8b0463159f8a96f6f2ee61c897a8ae5e1b684e38e74e2b25b48e66"
+        "0xafd9192c0beaaaefebeb6c67c4451684546b8ca9b5f8aca61b867e4fafd225b7"
      values.$implementation:
-        "base:0xbEb5Fc579115071764c7423A4f12eDde41f106Ed"
+        "base:0xb6288DE3f61E3aCfAf4f1b0923656e2ab78C1Ad4"
      values.$pastUpgrades.1:
+        ["2026-11-04T15:32:07.000Z","0xe78769294337de6f3fab7e831d2550940ce85d325ef618de09435f440bef564d",["base:0xb6288DE3f61E3aCfAf4f1b0923656e2ab78C1Ad4"]]
      values.$upgradeCount:
-        1
+        2
      values.getAttestTypeHash:
-        "0xdbfdf8dc2b135c26253e00d5b6cbe6f20457e003fd526d97cea183883570de61"
+        "0xfeb2925a02bae3dae48d424a0437a2b6ac939aa9230ddc55a1a76f065d988076"
      values.getDomainSeparator:
-        "0x441f04bd3fc4b9bbef0e92ccbdd47cebd80211d531918066401ffc7c91fd954b"
+        "0x6c7caf493ff74dde1783161593c0911e74bb65fce09f90837a991e7282d9e71c"
      values.getRevokeTypeHash:
-        "0xa98d02348410c9c76735e0d0bb1396f4015ac2bb9615f9c2611d19d7a8a99650"
+        "0xb5d556f07587ec0f08cf386545cc4362c702a001650c2058002615ee5c9d1e75"
      values.version:
-        "1.0.1"
+        "1.4.1-beta.3"
      implementationNames.base:0xbEb5Fc579115071764c7423A4f12eDde41f106Ed:
-        "EAS"
      implementationNames.base:0xb6288DE3f61E3aCfAf4f1b0923656e2ab78C1Ad4:
+        "EAS"
    }
```

```diff
    contract BaseTime (base:0x4200000000000000000000000000000000000030) [N/A] {
    +++ description: Exposes the millisecond part of the current block timestamp. A protocol deposit at tx[1] of every block sets it to 0, 200, 400, 600 or 800; only the depositor account can call the setter.
      sourceHashes.1:
+        "0x98e0ea35fe01553bc64aade07f8c9dfe6f0dea604f153052fbb140ae7fbde880"
      proxyType:
-        "immutable"
+        "EIP1967 proxy"
      values.$immutable:
-        true
      values.$admin:
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
+        "base:0xc0d3C0D3c0d3c0d3c0d3c0D3c0d3C0D3c0d30030"
      values.$pastUpgrades:
+        []
      values.$upgradeCount:
+        0
      implementationNames.base:0xc0d3C0D3c0d3c0d3c0d3c0D3c0d3C0D3c0d30030:
+        ""
      references:
+        [{"text":"Source Code","href":"https://github.com/base/contracts/blob/v8.4.0/src/L2/BaseTime.sol"}]
    }
```

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses. Signer registration requires a valid AWS Nitro attestation document.
+++ description: TEE image hash (PCR0) of the AggregateVerifier registered in the DisputeGameFactory for gameType. Derived, not stored in this contract.
      values.getExpectedImageHash:
-        "0x45c538bc396fe4a01b3f9ddc999494c3b993480ecac0a917e2f1af230d78b0e0"
+        "0x73181275ec86503b629510176b5bedec00309060b3f4ff5d8e55d9e83dad5cbd"
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
+++ severity: HIGH
      values.game621:
-        "eth:0xeF9eCeA15265321753047EBF7D54C858D53cB94f"
+        "eth:0xc08b8fFAF04Abb1d7013B74a0E57Eccbd7fa5A70"
    }
```

```diff
    contract ProtocolVersions (eth:0x7480Afc8D99a5c645c247dB5A1e4a4f440e6e095) [base/ProtocolVersions] {
    +++ description: Registry of L2 upgrade activation timestamps. Dispute games commit to the upgrades active at their ending L2 block and proofs must match that commitment.
+++ severity: HIGH
      values.getSchedule.13:
+        1793901600
      values.minimumProtocolVersion:
-        "79228162588051313896972091392"
+        "79228162606498057966386675712"
      values.scheduleId:
-        "0x3d6185fc0e020da273b0abec02bd96263cd2f079f9f88db097fa683fb74ac896"
+        "0xa7e0db8fbcc1f948bc5fdb3c8957f40a430e1b24942b3635543abb4d6934b68d"
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.20:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000030","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
    }
```

```diff
-   Status: DELETED
    contract AggregateVerifier (eth:0xeF9eCeA15265321753047EBF7D54C858D53cB94f) [opstack/AggregateVerifier]
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (5d) to FAST_FINALIZATION_DELAY (1d).
```

```diff
+   Status: CREATED
    contract AggregateVerifier (eth:0xc08b8fFAF04Abb1d7013B74a0E57Eccbd7fa5A70) [opstack/AggregateVerifier]
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (5d) to FAST_FINALIZATION_DELAY (1d).
```

## Source code changes

```diff
.../AggregateVerifier.sol                          |  216 +-
 .../BaseFeeVault/BaseFeeVault.sol                  | 4758 +++------------
 .../BaseTime.sol => .flat/BaseTime/Proxy.p.sol}    |    0
 .../base/{.flat@1791538610 => .flat}/EAS/EAS.sol   |  949 +--
 .../L1Block/L1Block.sol                            |   16 +-
 .../base/.flat/L1FeeVault/BaseFeeVault.sol         | 1140 ++++
 .../L1FeeVault/L1FeeVault.sol => /dev/null         | 4534 --------------
 .../L2CrossDomainMessenger.sol                     | 3304 ++++-------
 .../L2ERC721Bridge/L2ERC721Bridge.sol              | 3099 +++-------
 .../L2StandardBridge/L2StandardBridge.sol          | 6245 +++++++-------------
 .../L2ToL1MessagePasser/L2ToL1MessagePasser.sol    | 1129 ++--
 .../OperatorFeeVault/OperatorFeeVault.sol          |  837 ++-
 .../OptimismMintableERC20Factory.sol               | 1121 +++-
 .../OptimismMintableERC721Factory.sol              |  523 +-
 .../SchemaRegistry/SchemaRegistry.sol              |  151 +-
 .../SequencerFeeVault/SequencerFeeVault.sol        | 4759 +++------------
 16 files changed, 9672 insertions(+), 23109 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791538610 (main branch discovery), not current.

```diff
+   Status: CREATED
    contract BaseTime (base:0x4200000000000000000000000000000000000030) [N/A]
    +++ description: Exposes the millisecond part of the current block timestamp. A protocol deposit at tx[1] of every block sets it to 0, 200, 400, 600 or 800; only the depositor account can call the setter.
```

Generated with discovered.json: 0xb5e3bfcf111e835244986574b0343050219f0ee7

# Diff at Thu, 05 Nov 2026 07:13:45 GMT:

- id: 8f7784e3
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@02f1e81176b548fbfa87cd86090398367c11dd2f block: 1791538610
- current timestamp: 1791538610

## Description

Discover the OperatorFeeVault predeploy, so upgrades to it show up in diffs.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791538610 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.12:
+        {"permission":"upgrade","from":"base:0x420000000000000000000000000000000000001b","role":"admin"}
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.17:
+        {"permission":"upgrade","from":"base:0x420000000000000000000000000000000000001b","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
    }
```

```diff
+   Status: CREATED
    contract OperatorFeeVault (base:0x420000000000000000000000000000000000001b) [opstack/Layer2/OperatorFeeVault]
    +++ description: Holds the 'operator fees' for the L2 network, which are part of the L2 fees that users pay.
```

Generated with discovered.json: 0xb014cd6e694ec54707e4443698ca7526db6719a4

# Diff at Sat, 24 Oct 2026 16:41:04 GMT:

- id: a8812653
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@466c0ed155939c67d1118322a0272a7923e178e7 block: 1791538610
- current timestamp: 1791538610

## Description

TEEVerifier and ZkVerifier `nullified` is MEDIUM: a one-way kill switch.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791538610 (main branch discovery), not current.

```diff
    contract TEEVerifier (eth:0x1FbA0C57b07Af804A9717e51dec9CC27FBC12228) [base/TEEVerifier] {
    +++ description: Stateless verifier of TEE proofs. Recovers an ECDSA signature over the journal and checks that the signer is registered in the eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA with the expected enclave image hash. Can be permanently nullified.
      fieldMeta.nullified.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ZkVerifier (eth:0xB88D95bDf6972508942d184866890c1834219B75) [base/ZkVerifier] {
    +++ description: Thin router that forwards SP1 ZK proof verification to the eth:0xdc32E228636273285Befa5F001dBB5142517C106. Can be permanently nullified.
      fieldMeta.nullified.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0xff22924d127c3d6ba9c48fff2b7fc7ee7e1de55c

# Diff at Tue, 20 Oct 2026 12:39:54 GMT:

- id: c4a2de3d
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@be85c00e808a33e3ed3c0a5da0c480a9a9a5bd26 block: 1791538610
- current timestamp: 1791538610

## Description

Undo the L2 alias of L1 addresses

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791538610 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
+++ severity: MEDIUM
      values.owner:
-        "base:0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d"
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.5:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000007","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000010","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000011","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000012","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.9:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000013","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000014","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.11:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000015","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.12:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000016","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.13:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000017","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.14:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000018","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.15:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000019","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.16:
+        {"permission":"upgrade","from":"base:0x420000000000000000000000000000000000001A","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.17:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000020","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.18:
+        {"permission":"upgrade","from":"base:0x4200000000000000000000000000000000000021","role":"admin","via":[{"address":"base:0x4200000000000000000000000000000000000018"}]}
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"base:0x4200000000000000000000000000000000000018","role":".owner"}
    }
```

Generated with discovered.json: 0x67a6245dc85527b7b1743bb70bc3189eb32d19f6

# Diff at Tue, 20 Oct 2026 07:51:27 GMT:

- id: 65ca45bd
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8c721560f0ca14f66f76a097eef3c5dac22be9d6 block: 1791538610
- current timestamp: 1791538610

## Description

Format cross-chain counterpart addresses with the chain they live on

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791538610 (main branch discovery), not current.

```diff
    contract L2ERC721Bridge (base:0x4200000000000000000000000000000000000014) [opstack/Layer2/L2ERC721Bridge] {
    +++ description: The L2ERC721Bridge contract is the main entry point to deposit or withdraw ERC721 tokens from L2 to L1. This contract can store any token.
      values.OTHER_BRIDGE:
-        "base:0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "eth:0x608d94945A64503E642E6370Ec598e519a2C1E53"
      values.otherBridge:
-        "base:0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "eth:0x608d94945A64503E642E6370Ec598e519a2C1E53"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract L1StandardBridge (eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.l2TokenBridge:
-        "eth:0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      values.OTHER_BRIDGE:
-        "eth:0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "eth:0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"base"}}]
    }
```

```diff
    contract L1ERC721Bridge (eth:0x608d94945A64503E642E6370Ec598e519a2C1E53) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.OTHER_BRIDGE:
-        "eth:0x4200000000000000000000000000000000000014"
+        "base:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "eth:0x4200000000000000000000000000000000000014"
+        "base:0x4200000000000000000000000000000000000014"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"base"}}]
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.OTHER_MESSENGER:
-        "eth:0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "eth:0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"base"}}]
    }
```

Generated with discovered.json: 0x6211e043deda35dc351e99d23e117877b931f3ac

# Diff at Fri, 16 Oct 2026 09:37:44 GMT:

- id: cb677374
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1791538610
- current timestamp: 1791538610

## Description

Ossification review: perimeter and severity changes in config, template severities (role holders MEDIUM).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791538610 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses. Signer registration requires a valid AWS Nitro attestation document.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract CertManager (eth:0x7227d8C477CD0A9EC1446A19b1FCf940Ba3Fba17) [base/CertManager] {
    +++ description: Verifies and caches AWS Nitro certificate chains against a pinned root certificate.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP).
+++ severity: HIGH
      values.enabledFeatures:
+        []
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.enabledFeatures:
+        {"severity":"HIGH","description":"Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP)."}
      fieldMeta.isCustomGasToken:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AddressManager (eth:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SuperchainConfig (eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c) [opstack/SuperchainConfig_base] {
    +++ description: Base's own SuperchainConfig, used to manage pause states for the Base chain. The guardian and incident responder roles are immutable and set at construction time. Each pause automatically expires after 3mo 1d.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract SP1VerifierGateway (eth:0xdc32E228636273285Befa5F001dBB5142517C106) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0x90181b0ea77b5240271b4a27e91e1d4997f41b3b

# Diff at Fri, 09 Oct 2026 09:39:26 GMT:

- id: 6a0aeb99
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bc9f5581c70968e9dc5db1fc5cc83d8a0b243555 block: 1790951049
- current timestamp: 1791538610

## Description

OptimismPortal2 6.0.0 → 6.0.1: a failed withdrawal call to a 7702-delegated EOA now reverts instead of finalizing, upgraded by the Base Governance Multisig.
https://disco.l2beat.com/diff/eth:0xcA5ca23502eFf4254bc11Ac0bEC4Dbb7495Bd06C/eth:0x03863Ab7F64B733cFF85C8fF44a86601C568Ca70

## Watched changes

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the AggregateVerifier.
      sourceHashes.1:
-        "0xe19e03ee1eceea55b82f2982dcbf9d11d2a194352be04181edc1b6cfe1e9dcb3"
+        "0xa3692169a2d67b0edeeee11f2dd643e4bebd7d1178b87d899f03ff7c580d5dc2"
      values.$implementation:
-        "eth:0xcA5ca23502eFf4254bc11Ac0bEC4Dbb7495Bd06C"
+        "eth:0x03863Ab7F64B733cFF85C8fF44a86601C568Ca70"
      values.$pastUpgrades.12:
+        ["2026-10-07T17:44:47.000Z","0x12b3bf5bb0a8f921321f9a91303240ce01fde9f99ba9f97234f89d114c077bf6",["eth:0x03863Ab7F64B733cFF85C8fF44a86601C568Ca70"]]
      values.$upgradeCount:
-        12
+        13
      values.version:
-        "6.0.0"
+        "6.0.1"
      implementationNames.eth:0xcA5ca23502eFf4254bc11Ac0bEC4Dbb7495Bd06C:
-        "OptimismPortal2"
      implementationNames.eth:0x03863Ab7F64B733cFF85C8fF44a86601C568Ca70:
+        "OptimismPortal2"
    }
```

## Source code changes

```diff
.../OptimismPortal2/OptimismPortal2.sol            | 36 ++++++++++++++--------
 1 file changed, 24 insertions(+), 12 deletions(-)
```

Generated with discovered.json: 0xbd46189f0ce0eab6de17de34d5379e787f49cfe0

# Diff at Wed, 07 Oct 2026 14:46:31 GMT:

- id: 51b3cdae
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5edde6f8ac69ac3c111b5c401ecf044f7c546310 block: 1790951049
- current timestamp: 1790951049

## Description

The L1 counterpart fields of the L2CrossDomainMessenger and L2StandardBridge are formatted as Ethereum addresses (opstack/Layer2 template change).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790951049 (main branch discovery), not current.

```diff
    contract L2CrossDomainMessenger (base:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      values.l1CrossDomainMessenger:
-        "base:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.OTHER_MESSENGER:
-        "base:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract L2StandardBridge (base:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      values.l1TokenBridge:
-        "base:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      values.OTHER_BRIDGE:
-        "base:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

Generated with discovered.json: 0x5e89c1a13f382a7bfe6fdff026880685ac41f24f

# Diff at Mon, 05 Oct 2026 12:06:35 GMT:

- id: 71d476ea
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@57aafc8ffcefd343a09bd846b1a2ef0f63b2bae3 block: 1785226129
- current timestamp: 1790951049

## Description

Base [Cobalt upgrade](https://github.com/base/contract-deployments/tree/main/archive/evm/2026-09-14-cobalt-upgrade).

Version changes and implementation diffs:

- OptimismPortal2 5.2.0 -> 6.0.0: https://disco.l2beat.com/diff/eth:0x66d94eE8F529b683ED6013729784e8bb44697A64/eth:0xcA5ca23502eFf4254bc11Ac0bEC4Dbb7495Bd06C
- SystemConfig 3.13.2 -> 3.14.0: https://disco.l2beat.com/diff/eth:0x0507Aaa21c678976FCdC7e804836ACd6ebc17a44/eth:0x56ca4f4F5Ba9B42d360B48429e8C4a60C5A0795D
- DisputeGameFactory 1.4.0 -> 1.5.0: https://disco.l2beat.com/diff/eth:0x468C2345D1d409d5b0F2f8bE4aE2082150cC1a0c/eth:0x94eab8f73fd83407D26C006D159923760D483029
- TEEProverRegistry 0.5.0 -> 0.6.1: https://disco.l2beat.com/diff/eth:0xeaB9b34BDD26Ad451B381B0934a30fAa6ED5E316/eth:0x1d8728CabC8BC022005dd08D02a749B8a32Af440
- AggregateVerifier 0.1.0 -> 0.2.0 (new game type 621 implementation): https://disco.l2beat.com/diff/eth:0xeE303bA054c5F1E14A8EF87f1C7E285af45A1ba2/eth:0xeF9eCeA15265321753047EBF7D54C858D53cB94f

OptimismPortal2 and SystemConfig drop ETHLockbox support. DisputeGameFactory deploys games with CREATE2.

AggregateVerifier: new TEE image hash, ZK range hash and ZK aggregation hash. Games commit to the upgrade schedule in the new ProtocolVersions contract (admin ProxyAdmin, incident responder Base Multisig 1).

TEEProverRegistry: signer attestations are validated by the new NitroValidator, CertManager (owner Base Coordinator Multisig, revoker the TEEProverRegistry manager) and P384Verifier. NitroEnclaveVerifier and the RISC Zero verifier contracts with their TimelockController and Safe are removed.

## Watched changes

```diff
    contract ProxyAdmin (eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0x7480Afc8D99a5c645c247dB5A1e4a4f440e6e095","role":"admin"}
    }
```

```diff
-   Status: DELETED
    contract TimelockController (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711) [global/TimelockController]
    +++ description: A timelock with access control. The current minimum delay is 3d.
```

```diff
    contract Base Multisig 1 (eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x7480Afc8D99a5c645c247dB5A1e4a4f440e6e095","description":"delay the activation of a scheduled upgrade.","role":".incidentResponder"}
    }
```

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses. Signer registration requires a valid AWS Nitro attestation document.
      sourceHashes.1:
-        "0x9831f0365a1629899a27a5e77f1445d6b78de4d90376053079da107921dda3a2"
+        "0xede8082a5b614fbd752ea8f214321a92d5c97db36aac1070675b57e45a775d5d"
      values.$implementation:
-        "eth:0xeaB9b34BDD26Ad451B381B0934a30fAa6ED5E316"
+        "eth:0x1d8728CabC8BC022005dd08D02a749B8a32Af440"
      values.$pastUpgrades.1:
+        ["2026-09-28T20:38:11.000Z","0x356e1dd97cb22e3d6129ec91557b1bec8971f0c2e0b4d6c1fb54e8b014dd659b",["eth:0x1d8728CabC8BC022005dd08D02a749B8a32Af440"]]
      values.$upgradeCount:
-        1
+        2
+++ description: TEE image hash (PCR0) of the AggregateVerifier registered in the DisputeGameFactory for gameType. Derived, not stored in this contract.
      values.getExpectedImageHash:
-        "0x58557c709e93357a135041297107aecc4bc6ba616509098a4aa8dbef774d212a"
+        "0x45c538bc396fe4a01b3f9ddc999494c3b993480ecac0a917e2f1af230d78b0e0"
      values.NITRO_VERIFIER:
-        "eth:0x7F3a16E1fe6Fda64c5AC4296E13ECB9F7B44F6fb"
      values.version:
-        "0.5.0"
+        "0.6.1"
      values.NITRO_VALIDATOR:
+        "eth:0x47C1ab20fac92c789d9e5708D06641c79b03C460"
      implementationNames.eth:0xeaB9b34BDD26Ad451B381B0934a30fAa6ED5E316:
-        "TEEProverRegistry"
      implementationNames.eth:0x1d8728CabC8BC022005dd08D02a749B8a32Af440:
+        "TEEProverRegistry"
    }
```

```diff
-   Status: DELETED
    contract RiscZeroVerifierEmergencyStop (eth:0x1efDd13f831ceeEa14940806705A53D3211CD698) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9 that allows pausing (emergency stop) the verifier by its owner.
```

```diff
-   Status: DELETED
    contract RiscZeroGroth16Verifier (eth:0x20ff7C2Cf391a5F096A2Cc181cb41916680f8E97) [taiko/RiscZeroGroth16Verifier]
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 2.0.0-rc.3).
```

```diff
-   Status: DELETED
    contract RiscZeroGroth16Verifier (eth:0x2a098988600d87650Fb061FfAff08B97149Fa84D) [taiko/RiscZeroGroth16Verifier]
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 3.0.0).
```

```diff
-   Status: DELETED
    contract Safe (eth:0x2E5bcc9959dB5F5016F830E47943b07242CB2609) [GnosisSafe]
    +++ description: None
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      sourceHashes.1:
-        "0x780eaf9d8daa77c3325b79e5f3467c1bd8eec57b5d7e84651bdf2d24754d6838"
+        "0x580049b41f9d831de51dfb5920cb1d45c4c229d3eb702b5422231a00759af5a1"
      values.$implementation:
-        "eth:0x468C2345D1d409d5b0F2f8bE4aE2082150cC1a0c"
+        "eth:0x94eab8f73fd83407D26C006D159923760D483029"
      values.$pastUpgrades.6:
+        ["2026-09-28T20:38:11.000Z","0x356e1dd97cb22e3d6129ec91557b1bec8971f0c2e0b4d6c1fb54e8b014dd659b",["eth:0x94eab8f73fd83407D26C006D159923760D483029"]]
      values.$upgradeCount:
-        6
+        7
+++ severity: HIGH
      values.game621:
-        "eth:0xeE303bA054c5F1E14A8EF87f1C7E285af45A1ba2"
+        "eth:0xeF9eCeA15265321753047EBF7D54C858D53cB94f"
      values.version:
-        "1.4.0"
+        "1.5.0"
      implementationNames.eth:0x468C2345D1d409d5b0F2f8bE4aE2082150cC1a0c:
-        "DisputeGameFactory"
      implementationNames.eth:0x94eab8f73fd83407D26C006D159923760D483029:
+        "DisputeGameFactory"
    }
```

```diff
-   Status: DELETED
    contract RiscZeroVerifierEmergencyStop (eth:0x44c220f0598345195cE99AD6A57aDfFcb9Ea33e7) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0xf70aBAb028Eb6F4100A24B203E113D94E87DE93C that allows pausing (emergency stop) the verifier by its owner.
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the AggregateVerifier.
      sourceHashes.1:
-        "0x247eac30dea3a06b4a7142ac53d0b9ad882952c87406f165ec8721b0d97bd6da"
+        "0xe19e03ee1eceea55b82f2982dcbf9d11d2a194352be04181edc1b6cfe1e9dcb3"
      values.$implementation:
-        "eth:0x66d94eE8F529b683ED6013729784e8bb44697A64"
+        "eth:0xcA5ca23502eFf4254bc11Ac0bEC4Dbb7495Bd06C"
      values.$pastUpgrades.11:
+        ["2026-09-28T20:38:11.000Z","0x356e1dd97cb22e3d6129ec91557b1bec8971f0c2e0b4d6c1fb54e8b014dd659b",["eth:0xcA5ca23502eFf4254bc11Ac0bEC4Dbb7495Bd06C"]]
      values.$upgradeCount:
-        11
+        12
+++ severity: HIGH
      values.ethLockbox:
-        "eth:0x0000000000000000000000000000000000000000"
      values.version:
-        "5.2.0"
+        "6.0.0"
      implementationNames.eth:0x66d94eE8F529b683ED6013729784e8bb44697A64:
-        "OptimismPortal2"
      implementationNames.eth:0xcA5ca23502eFf4254bc11Ac0bEC4Dbb7495Bd06C:
+        "OptimismPortal2"
    }
```

```diff
-   Status: DELETED
    contract RiscZeroSetVerifier (eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85) [risc0/RiscZeroSetVerifier]
    +++ description: Set verifier contract for RISC Zero proofs (version 0.9.0). It allows verifying a whole set of proofs identified with a Merkle root at once, afterwards each individual proof could be efficiently verified just by checking Merkle inclusion against the verified root.
```

```diff
-   Status: DELETED
    contract RiscZeroGroth16Verifier (eth:0x54aCE3ED46529B4d4F3770C8Bad5dDC48717B9bF) [taiko/RiscZeroGroth16Verifier]
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 2.0.3).
```

```diff
-   Status: DELETED
    contract RiscZeroVerifierEmergencyStop (eth:0x68dC2cB4e61774873971c499D9b239ec5Ac540E3) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0x20ff7C2Cf391a5F096A2Cc181cb41916680f8E97 that allows pausing (emergency stop) the verifier by its owner.
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x05f19560cc64e41a40dcb3e2efd7011156ab03192fcc0bfadffccd4019c99e8e"
+        "0x8ee185d15557b411e4a37287ec10583b4c685af295ff63b63c09edf12c6dbe9a"
      values.$implementation:
-        "eth:0x0507Aaa21c678976FCdC7e804836ACd6ebc17a44"
+        "eth:0x56ca4f4F5Ba9B42d360B48429e8C4a60C5A0795D"
      values.$pastUpgrades.15:
+        ["2026-09-28T20:38:11.000Z","0x356e1dd97cb22e3d6129ec91557b1bec8971f0c2e0b4d6c1fb54e8b014dd659b",["eth:0x56ca4f4F5Ba9B42d360B48429e8C4a60C5A0795D"]]
      values.$upgradeCount:
-        15
+        16
      values.version:
-        "3.13.2"
+        "3.14.0"
      implementationNames.eth:0x0507Aaa21c678976FCdC7e804836ACd6ebc17a44:
-        "SystemConfig"
      implementationNames.eth:0x56ca4f4F5Ba9B42d360B48429e8C4a60C5A0795D:
+        "SystemConfig"
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x7480Afc8D99a5c645c247dB5A1e4a4f440e6e095","description":"register upgrades, set their activation timestamps and the minimum protocol version, and appoint the incident responder.","role":".proxyAdminOwner"}
      receivedPermissions.14:
+        {"permission":"upgrade","from":"eth:0x7480Afc8D99a5c645c247dB5A1e4a4f440e6e095","role":"admin","via":[{"address":"eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
    }
```

```diff
-   Status: DELETED
    contract NitroEnclaveVerifier (eth:0x7F3a16E1fe6Fda64c5AC4296E13ECB9F7B44F6fb) [base/NitroEnclaveVerifier]
    +++ description: ZK-based verifier of AWS Nitro Enclave attestation documents. Used by TEEProverRegistry to validate new enclave signer registrations against the AWS Nitro PKI.
```

```diff
-   Status: DELETED
    contract RiscZeroVerifierEmergencyStop (eth:0x844D5f01161E3559d36f23d0Aa9E9620949aF782) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85 that allows pausing (emergency stop) the verifier by its owner.
```

```diff
-   Status: DELETED
    contract RiscZeroVerifierRouter (eth:0x8EaB2D97Dfce405A1692a21b3ff3A172d593D319) [risc0/RiscZeroVerifierRouter]
    +++ description: A router proxy that routes to verifiers based on selectors. The mapping can be changed by a permissioned owner (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711).
```

```diff
    contract Base Coordinator Multisig (eth:0x9855054731540A48b28990B63DcF4f33d8AE46A1) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x7227d8C477CD0A9EC1446A19b1FCf940Ba3Fba17","description":"revoke the root certificate, unrevoke certificates and set the revoker.","role":".owner"}
    }
```

```diff
-   Status: DELETED
    contract RiscZeroVerifierEmergencyStop (eth:0x9F9994Eb4Cb5200198FEfb470f8b50301662e696) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0x2a098988600d87650Fb061FfAff08B97149Fa84D that allows pausing (emergency stop) the verifier by its owner.
```

```diff
-   Status: DELETED
    contract RiscZeroGroth16Verifier (eth:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9) [taiko/RiscZeroGroth16Verifier]
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 2.2.0).
```

```diff
    EOA (eth:0xd87488Dbb5b6F47cc6c15Dd95Bb60c83D3031b04) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x7227d8C477CD0A9EC1446A19b1FCf940Ba3Fba17","description":"revoke non-root certificates.","role":".revoker"}
    }
```

```diff
-   Status: DELETED
    contract RiscZeroVerifierEmergencyStop (eth:0xDa8f3de6fBBdb261Ac771B813a578A7aBdA6B2b1) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0x54aCE3ED46529B4d4F3770C8Bad5dDC48717B9bF that allows pausing (emergency stop) the verifier by its owner.
```

```diff
-   Status: DELETED
    contract AggregateVerifier (eth:0xeE303bA054c5F1E14A8EF87f1C7E285af45A1ba2) [opstack/AggregateVerifier]
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (5d) to FAST_FINALIZATION_DELAY (1d).
```

```diff
-   Status: DELETED
    contract RiscZeroGroth16Verifier (eth:0xf70aBAb028Eb6F4100A24B203E113D94E87DE93C) [taiko/RiscZeroGroth16VerifierLegacy]
    +++ description: Verifier contract for RISC Zero Groth16 proofs. This older implementation exposes control-root and selector constants but does not expose a VERSION getter.
```

```diff
+   Status: CREATED
    contract NitroValidator (eth:0x47C1ab20fac92c789d9e5708D06641c79b03C460) [base/NitroValidator]
    +++ description: Onchain validator of AWS Nitro Enclave attestation documents.
```

```diff
+   Status: CREATED
    contract CertManager (eth:0x7227d8C477CD0A9EC1446A19b1FCf940Ba3Fba17) [base/CertManager]
    +++ description: Verifies and caches AWS Nitro certificate chains against a pinned root certificate.
```

```diff
+   Status: CREATED
    contract ProtocolVersions (eth:0x7480Afc8D99a5c645c247dB5A1e4a4f440e6e095) [base/ProtocolVersions]
    +++ description: Registry of L2 upgrade activation timestamps. Dispute games commit to the upgrades active at their ending L2 block and proofs must match that commitment.
```

```diff
+   Status: CREATED
    contract P384Verifier (eth:0xe0aa6868e14300355001130C6DC29f2f4467D86c) [base/P384Verifier]
    +++ description: Stateless verifier of P-384 ECDSA signatures.
```

```diff
+   Status: CREATED
    contract AggregateVerifier (eth:0xeF9eCeA15265321753047EBF7D54C858D53cB94f) [opstack/AggregateVerifier]
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (5d) to FAST_FINALIZATION_DELAY (1d).
```

## Source code changes

```diff
.../AggregateVerifier.sol                          |  156 +-
 .../src/projects/base/.flat/CertManager.sol        | 1368 ++++++++++++
 .../DisputeGameFactory/DisputeGameFactory.sol      |  587 +++---
 .../NitroEnclaveVerifier.sol => /dev/null          | 1393 -------------
 .../src/projects/base/.flat/NitroValidator.sol     | 1045 ++++++++++
 .../OptimismPortal2/OptimismPortal2.sol            | 2196 ++++----------------
 .../src/projects/base/.flat/P384Verifier.sol       | 1282 ++++++++++++
 .../.flat/ProtocolVersions/ProtocolVersions.sol    | 1116 ++++++++++
 .../base/.flat/ProtocolVersions/Proxy.p.sol        | 1389 +++++++++++++
 .../dev/null                                       | 1767 ----------------
 .../dev/null                                       | 1780 ----------------
 .../dev/null                                       | 1779 ----------------
 .../dev/null                                       | 1780 ----------------
 .../dev/null                                       | 1760 ----------------
 .../RiscZeroSetVerifier.sol => /dev/null           |  900 --------
 .../dev/null                                       |  366 ----
 .../dev/null                                       |  366 ----
 .../dev/null                                       |  366 ----
 .../dev/null                                       |  366 ----
 .../dev/null                                       |  366 ----
 .../dev/null                                       |  366 ----
 .../RiscZeroVerifierRouter.sol => /dev/null        |  282 ---
 .../.flat@1785226129/Safe/Safe.sol => /dev/null    | 1216 -----------
 .../Safe/SafeProxy.p.sol => /dev/null              |   42 -
 .../SystemConfig/SystemConfig.sol                  | 1647 ++-------------
 .../TEEProverRegistry/TEEProverRegistry.sol        | 1283 ++++++------
 .../TimelockController.sol => /dev/null            | 1111 ----------
 27 files changed, 7864 insertions(+), 20211 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785226129 (main branch discovery), not current.

```diff
    contract TimelockController (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 3d.
      critical:
-        true
+        {"untilTimestamp":1790627891}
    }
```

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses. Signer registration requires a valid AWS Nitro attestation document.
      description:
-        "Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER."
+        "Registry of authorized TEE enclave signers and proposer addresses. Signer registration requires a valid AWS Nitro attestation document."
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x1efDd13f831ceeEa14940806705A53D3211CD698) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9 that allows pausing (emergency stop) the verifier by its owner.
      critical:
-        true
+        {"untilTimestamp":1790627891}
    }
```

```diff
    contract TEEVerifier (eth:0x1FbA0C57b07Af804A9717e51dec9CC27FBC12228) [base/TEEVerifier] {
    +++ description: Stateless verifier of TEE proofs. Recovers an ECDSA signature over the journal and checks that the signer is registered in the eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA with the expected enclave image hash. Can be permanently nullified.
      description:
-        "Stateless verifier that validates AggregateVerifier TEE proofs by recovering an ECDSA signature over the journal and checking the recovered signer against TEEProverRegistry. Enforces PCR0 match by comparing the signer's registered image hash to the AggregateVerifier's TEE_IMAGE_HASH. Can be permanently nullified by a successful AggregateVerifier.nullify call."
+        "Stateless verifier of TEE proofs. Recovers an ECDSA signature over the journal and checks that the signer is registered in the eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA with the expected enclave image hash. Can be permanently nullified."
    }
```

```diff
    contract RiscZeroGroth16Verifier (eth:0x2a098988600d87650Fb061FfAff08B97149Fa84D) [taiko/RiscZeroGroth16Verifier] {
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 3.0.0).
      critical:
-        true
+        {"untilTimestamp":1790627891}
    }
```

```diff
    contract RiscZeroSetVerifier (eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85) [risc0/RiscZeroSetVerifier] {
    +++ description: Set verifier contract for RISC Zero proofs (version 0.9.0). It allows verifying a whole set of proofs identified with a Merkle root at once, afterwards each individual proof could be efficiently verified just by checking Merkle inclusion against the verified root.
      critical:
-        true
+        {"untilTimestamp":1790627891}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x844D5f01161E3559d36f23d0Aa9E9620949aF782) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85 that allows pausing (emergency stop) the verifier by its owner.
      critical:
-        true
+        {"untilTimestamp":1790627891}
    }
```

```diff
    contract RiscZeroVerifierRouter (eth:0x8EaB2D97Dfce405A1692a21b3ff3A172d593D319) [risc0/RiscZeroVerifierRouter] {
    +++ description: A router proxy that routes to verifiers based on selectors. The mapping can be changed by a permissioned owner (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711).
      critical:
-        true
+        {"untilTimestamp":1790627891}
    }
```

```diff
    contract Base Coordinator Multisig (eth:0x9855054731540A48b28990B63DcF4f33d8AE46A1) [GnosisSafe] {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA","description":"add or remove allowlisted proposers, set the game type, and register or deregister TEE enclave signers.","role":".owner"}]
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x9F9994Eb4Cb5200198FEfb470f8b50301662e696) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x2a098988600d87650Fb061FfAff08B97149Fa84D that allows pausing (emergency stop) the verifier by its owner.
      critical:
-        true
+        {"untilTimestamp":1790627891}
    }
```

```diff
    contract RiscZeroGroth16Verifier (eth:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9) [taiko/RiscZeroGroth16Verifier] {
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 2.2.0).
      critical:
-        true
+        {"untilTimestamp":1790627891}
    }
```

```diff
    contract SuperchainConfig (eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c) [opstack/SuperchainConfig_base] {
    +++ description: Base's own SuperchainConfig, used to manage pause states for the Base chain. The guardian and incident responder roles are immutable and set at construction time. Each pause automatically expires after 3mo 1d.
      description:
-        "Base's own SuperchainConfig, used to manage pause states for the Base chain. The guardian and incident responder roles are immutable and set at construction time. The guardian can pause, unpause, and extend pauses, while the incident responder can only pause. Each pause automatically expires after 3 months."
+        "Base's own SuperchainConfig, used to manage pause states for the Base chain. The guardian and incident responder roles are immutable and set at construction time. Each pause automatically expires after 3mo 1d."
    }
```

```diff
    contract ZkVerifier (eth:0xB88D95bDf6972508942d184866890c1834219B75) [base/ZkVerifier] {
    +++ description: Thin router that forwards SP1 ZK proof verification to the eth:0xdc32E228636273285Befa5F001dBB5142517C106. Can be permanently nullified.
      description:
-        "Thin router that forwards SP1 ZK proof verification from the AggregateVerifier game to the SP1 verifier gateway. Can be permanently nullified by a successful AggregateVerifier.nullify call."
+        "Thin router that forwards SP1 ZK proof verification to the eth:0xdc32E228636273285Befa5F001dBB5142517C106. Can be permanently nullified."
    }
```

```diff
    EOA (eth:0xd87488Dbb5b6F47cc6c15Dd95Bb60c83D3031b04) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA","description":"register and deregister TEE enclave signers and transfer the manager role.","role":".manager"}]
    }
```

Generated with discovered.json: 0x6e6cb492472c6ba59bcfbf527d943b5d7d9cc289

# Diff at Sun, 04 Oct 2026 05:55:31 GMT:

- id: d876f021
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1785226129
- current timestamp: 1785226129

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785226129 (main branch discovery), not current.

```diff
    contract HistoryStorage (eth:0x0000F90827F1C53a10cb7A02335B175320002935) [N/A] {
    +++ description: EIP-2935 system contract storing the last 8191 L1 blockhashes. Bytecode is canonical to the EIP, deployed at the same address across networks.
      critical:
-        true
    }
```

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
      fieldMeta.getExpectedImageHash.severity:
-        "HIGH"
      fieldMeta.getExpectedImageHash.description:
+        "TEE image hash (PCR0) of the AggregateVerifier registered in the DisputeGameFactory for gameType. Derived, not stored in this contract."
      fieldMeta.manager.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      critical:
-        true
+        {"untilTimestamp":1779825599}
    }
```

```diff
    contract DelayedWETH (eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
-        true
+        {"untilTimestamp":1779825599}
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.game5Proposer:
-        {"severity":"HIGH"}
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      critical:
-        true
+        {"untilTimestamp":1779825599}
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      critical:
-        true
+        {"untilTimestamp":1779825599}
    }
```

```diff
    contract DelayedWETH (eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
-        true
+        {"untilTimestamp":1779825599}
    }
```

```diff
    contract FaultDisputeGame (eth:0x6dDBa09bc4cCB0D6Ca9Fc5350580f74165707499) [opstack/FaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      critical:
-        true
+        {"untilTimestamp":1779825599}
    }
```

```diff
    contract NitroEnclaveVerifier (eth:0x7F3a16E1fe6Fda64c5AC4296E13ECB9F7B44F6fb) [base/NitroEnclaveVerifier] {
    +++ description: ZK-based verifier of AWS Nitro Enclave attestation documents. Used by TEEProverRegistry to validate new enclave signer registrations against the AWS Nitro PKI.
      fieldMeta.revoker.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      fieldMeta.retirementTimestamp.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.blacklistedGames.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.disputeGameFinalityDelaySeconds.severity:
-        "HIGH"
      fieldMeta.RespectedGameString:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SP1VerifierGateway (eth:0xdc32E228636273285Befa5F001dBB5142517C106) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x174ec184ed42c1dfe894f4fb29bb92bae281cc10

# Diff at Wed, 30 Sep 2026 22:47:29 GMT:

- id: ecb56a1f
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@65e15aefbf807aa6fcdc89f1109068adc7f4c0e7 block: 1785226129
- current timestamp: 1785226129

## Description

Config-only rerun on the same block number. The DisputeGameFactory template now reads the Upgrade 20 super dispute game types, 9 and 5, together with their init bonds and clone arguments; both types are unset on this chain. No onchain state changed.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785226129 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
+++ severity: HIGH
      values.game5:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game5AnchorStateRegistry:
+        "UNRESOLVED"
      values.game5Args:
+        "0x"
+++ severity: HIGH
      values.game5Proposer:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game9AbsolutePrestate:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9AnchorStateRegistry:
+        "UNRESOLVED"
      values.game9Args:
+        "0x"
+++ severity: HIGH
      values.game9Vm:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9Weth:
+        "UNRESOLVED"
      values.initBondGame5:
+        0
      values.initBondGame9:
+        0
      fieldMeta.game9:
+        {"severity":"HIGH"}
      fieldMeta.game5:
+        {"severity":"HIGH"}
      fieldMeta.game9AbsolutePrestate:
+        {"severity":"HIGH"}
      fieldMeta.game9Vm:
+        {"severity":"HIGH"}
      fieldMeta.game9AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.game9Weth:
+        {"severity":"HIGH"}
      fieldMeta.game5AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.game5Proposer:
+        {"severity":"HIGH"}
      usedTypes.6:
+        {"typeCaster":"SliceAddress","arg":{"offset":0}}
      usedTypes.7:
+        {"typeCaster":"SliceAddress","arg":{"offset":20}}
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the AggregateVerifier.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

Generated with discovered.json: 0xe39a65fcf978dde460e767e94773f8d538aeed08

# Diff at Wed, 30 Sep 2026 07:45:35 GMT:

- id: 468329b6
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1785226129
- current timestamp: 1785226129

## Description

Config: model proposers of open-executor timelocks in the shared TimelockController template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785226129 (main branch discovery), not current.

```diff
    contract TimelockController (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 3d.
      fieldMeta.Executor:
+        {"description":"Executing proposals is only open to all addresses if this resolves to the 0x0 address"}
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
    }
```

Generated with discovered.json: 0xd3856df25b04596eb6c2eb8757dd8c976ac167ed

# Diff at Wed, 23 Sep 2026 05:45:28 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1785226129
- current timestamp: 1785226129

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785226129 (main branch discovery), not current.

```diff
    contract L2CrossDomainMessenger (base:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      fieldMeta.l1CrossDomainMessenger:
-        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L2StandardBridge (base:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      fieldMeta.l1TokenBridge:
-        {"severity":"HIGH"}
      fieldMeta.otherBridge:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
-        {"severity":"HIGH"}
      fieldMeta.messenger:
-        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L2ToL1MessagePasser (base:0x4200000000000000000000000000000000000016) [opstack/Layer2/L2ToL1MessagePasser] {
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (base:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
      directlyReceivedPermissions.3:
+        {"permission":"upgrade","from":"eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec","role":"admin"}
      directlyReceivedPermissions.3.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.3.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract TimelockController (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 3d.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
      fieldMeta.Proposer:
-        {"severity":"HIGH"}
      fieldMeta.Canceller:
-        {"severity":"HIGH"}
      fieldMeta.Executor:
-        {"severity":"HIGH"}
    }
```

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
      fieldMeta.DISPUTE_GAME_FACTORY:
-        {"severity":"HIGH"}
      fieldMeta.NITRO_VERIFIER:
-        {"severity":"HIGH"}
      fieldMeta.MAX_AGE:
-        {"severity":"HIGH"}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x1efDd13f831ceeEa14940806705A53D3211CD698) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9 that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
-        {"severity":"MEDIUM"}
      fieldMeta.verifier:
-        {"severity":"HIGH"}
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract TEEVerifier (eth:0x1FbA0C57b07Af804A9717e51dec9CC27FBC12228) [base/TEEVerifier] {
    +++ description: Stateless verifier that validates AggregateVerifier TEE proofs by recovering an ECDSA signature over the journal and checking the recovered signer against TEEProverRegistry. Enforces PCR0 match by comparing the signer's registered image hash to the AggregateVerifier's TEE_IMAGE_HASH. Can be permanently nullified by a successful AggregateVerifier.nullify call.
      fieldMeta.TEE_PROVER_REGISTRY:
-        {"severity":"HIGH"}
      fieldMeta.ANCHOR_STATE_REGISTRY:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardBridge (eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.messenger:
-        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.otherBridge:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
-        {"severity":"HIGH"}
      fieldMeta.l2TokenBridge:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
+++ severity: HIGH
      values.absolutePrestateFromDGF:
+        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6e"
+++ severity: HIGH
      values.anchorStateRegistryFromDGF:
+        "eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72"
+++ severity: HIGH
      values.chainIdFromDGF:
+        8453
+++ severity: HIGH
      values.game8AbsolutePrestate:
+        "0x0323914d3050e80c3d09da528be54794fde60cd26849cd3410dde0da7cd7d4fa"
+++ severity: HIGH
      values.game8AnchorStateRegistry:
+        "eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72"
+++ severity: HIGH
      values.game8ChainId:
+        8453
+++ severity: HIGH
      values.game8Weth:
+        "eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec"
+++ severity: HIGH
      values.vmFromDGF:
+        "eth:0x6463dEE3828677F6270d83d45408044fc5eDB908"
      fieldMeta.gameImpls:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.owner:
-        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
-        {"severity":"HIGH"}
      fieldMeta.game8Args:
-        {"severity":"HIGH"}
      fieldMeta.absolutePrestateFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.vmFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.game8AbsolutePrestate:
+        {"severity":"HIGH"}
      fieldMeta.game8AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.game8Weth:
+        {"severity":"HIGH"}
      fieldMeta.game8ChainId:
+        {"severity":"HIGH"}
      fieldMeta.anchorStateRegistryFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.chainIdFromDGF:
+        {"severity":"HIGH"}
      usedTypes.0:
+        {"typeCaster":"SliceBytes32","arg":{"offset":0}}
      usedTypes.1:
+        {"typeCaster":"SliceAddress","arg":{"offset":32}}
      usedTypes.3:
+        {"typeCaster":"SliceAddress","arg":{"offset":52}}
      usedTypes.4:
+        {"typeCaster":"SliceAddress","arg":{"offset":72}}
      usedTypes.5:
+        {"typeCaster":"SliceUint256","arg":{"offset":92}}
      usedTypes.3:
-        {"typeCaster":"SliceAddress","arg":{"offset":72}}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x44c220f0598345195cE99AD6A57aDfFcb9Ea33e7) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0xf70aBAb028Eb6F4100A24B203E113D94E87DE93C that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
-        {"severity":"MEDIUM"}
      fieldMeta.verifier:
-        {"severity":"HIGH"}
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the AggregateVerifier.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.proofMaturityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.respectedGameType:
-        {"severity":"HIGH"}
    }
```

```diff
    contract RiscZeroSetVerifier (eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85) [risc0/RiscZeroSetVerifier] {
    +++ description: Set verifier contract for RISC Zero proofs (version 0.9.0). It allows verifying a whole set of proofs identified with a Merkle root at once, afterwards each individual proof could be efficiently verified just by checking Merkle inclusion against the verified root.
      fieldMeta:
-        {"imageInfo":{"severity":"HIGH"},"VERIFIER":{"severity":"HIGH"}}
    }
```

```diff
    contract DelayedWETH (eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x68dC2cB4e61774873971c499D9b239ec5Ac540E3) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x20ff7C2Cf391a5F096A2Cc181cb41916680f8E97 that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
-        {"severity":"MEDIUM"}
      fieldMeta.verifier:
-        {"severity":"HIGH"}
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.owner:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.optimismPortal:
-        {"severity":"HIGH"}
      fieldMeta.l1CrossDomainMessenger:
-        {"severity":"HIGH"}
      fieldMeta.l1StandardBridge:
-        {"severity":"HIGH"}
      fieldMeta.delayedWETH:
-        {"severity":"HIGH"}
      fieldMeta.batchInbox:
-        {"severity":"HIGH"}
      fieldMeta.gasPayingToken:
-        {"severity":"HIGH"}
      fieldMeta.resourceConfig:
-        {"severity":"HIGH"}
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec","role":"admin","via":[{"address":"eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.5.role:
-        ".$admin"
+        "admin"
      receivedPermissions.5.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x844D5f01161E3559d36f23d0Aa9E9620949aF782) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85 that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
-        {"severity":"MEDIUM"}
      fieldMeta.verifier:
-        {"severity":"HIGH"}
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      fieldMeta.ResolvedDelegateProxy_addressManager:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.portal:
-        {"severity":"HIGH"}
      fieldMeta.PORTAL:
-        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

```diff
    contract RiscZeroVerifierRouter (eth:0x8EaB2D97Dfce405A1692a21b3ff3A172d593D319) [risc0/RiscZeroVerifierRouter] {
    +++ description: A router proxy that routes to verifiers based on selectors. The mapping can be changed by a permissioned owner (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711).
      fieldMeta.pendingOwner:
-        {"severity":"MEDIUM"}
      fieldMeta.verifier:
-        {"severity":"HIGH"}
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

```diff
    contract AddressManager (eth:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
+++ severity: HIGH
      values.blacklistedGames:
+        []
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.blacklistedGames:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x9F9994Eb4Cb5200198FEfb470f8b50301662e696) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x2a098988600d87650Fb061FfAff08B97149Fa84D that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
-        {"severity":"MEDIUM"}
      fieldMeta.verifier:
-        {"severity":"HIGH"}
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract SuperchainConfig (eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c) [opstack/SuperchainConfig_base] {
    +++ description: Base's own SuperchainConfig, used to manage pause states for the Base chain. The guardian and incident responder roles are immutable and set at construction time. The guardian can pause, unpause, and extend pauses, while the incident responder can only pause. Each pause automatically expires after 3 months.
      fieldMeta.pauseExpiry:
-        {"severity":"HIGH"}
      fieldMeta.pauseExpiryFmt:
-        {"severity":"HIGH"}
    }
```

```diff
    contract ZkVerifier (eth:0xB88D95bDf6972508942d184866890c1834219B75) [base/ZkVerifier] {
    +++ description: Thin router that forwards SP1 ZK proof verification from the AggregateVerifier game to the SP1 verifier gateway. Can be permanently nullified by a successful AggregateVerifier.nullify call.
      fieldMeta.SP1_VERIFIER:
-        {"severity":"HIGH"}
      fieldMeta.ANCHOR_STATE_REGISTRY:
-        {"severity":"HIGH"}
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract DelayedWETH (eth:0xd0D07924AdD740a87e41Ca8A0d4CBBf6b074EF71) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0xDa8f3de6fBBdb261Ac771B813a578A7aBdA6B2b1) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x54aCE3ED46529B4d4F3770C8Bad5dDC48717B9bF that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
-        {"severity":"MEDIUM"}
      fieldMeta.verifier:
-        {"severity":"HIGH"}
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

Generated with discovered.json: 0xeb92de3b9438904e50e1c9650d05723d65556990

# Diff at Mon, 21 Sep 2026 11:23:57 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1785226129
- current timestamp: 1785226129

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785226129 (main branch discovery), not current.

```diff
    contract L2CrossDomainMessenger (base:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      fieldMeta.l1CrossDomainMessenger:
+        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L2StandardBridge (base:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      fieldMeta.l1TokenBridge:
+        {"severity":"HIGH"}
      fieldMeta.otherBridge:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (base:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract TimelockController (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 3d.
      fieldMeta.getMinDelay:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.Proposer:
+        {"severity":"HIGH"}
      fieldMeta.Canceller:
+        {"severity":"HIGH"}
      fieldMeta.Executor:
+        {"severity":"HIGH"}
    }
```

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
      fieldMeta.getExpectedImageHash:
+        {"severity":"HIGH"}
      fieldMeta.DISPUTE_GAME_FACTORY:
+        {"severity":"HIGH"}
      fieldMeta.NITRO_VERIFIER:
+        {"severity":"HIGH"}
      fieldMeta.MAX_AGE:
+        {"severity":"HIGH"}
      fieldMeta.manager:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x1efDd13f831ceeEa14940806705A53D3211CD698) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9 that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
+        {"severity":"MEDIUM"}
      fieldMeta.verifier:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract TEEVerifier (eth:0x1FbA0C57b07Af804A9717e51dec9CC27FBC12228) [base/TEEVerifier] {
    +++ description: Stateless verifier that validates AggregateVerifier TEE proofs by recovering an ECDSA signature over the journal and checking the recovered signer against TEEProverRegistry. Enforces PCR0 match by comparing the signer's registered image hash to the AggregateVerifier's TEE_IMAGE_HASH. Can be permanently nullified by a successful AggregateVerifier.nullify call.
      fieldMeta.TEE_PROVER_REGISTRY:
+        {"severity":"HIGH"}
      fieldMeta.ANCHOR_STATE_REGISTRY:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardBridge (eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.otherBridge:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
+        {"severity":"HIGH"}
      fieldMeta.l2TokenBridge:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.gameImpls:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x44c220f0598345195cE99AD6A57aDfFcb9Ea33e7) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0xf70aBAb028Eb6F4100A24B203E113D94E87DE93C that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
+        {"severity":"MEDIUM"}
      fieldMeta.verifier:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the AggregateVerifier.
      fieldMeta.anchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.ethLockbox:
+        {"severity":"HIGH"}
      fieldMeta.proofMaturityDelaySeconds:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RiscZeroSetVerifier (eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85) [risc0/RiscZeroSetVerifier] {
    +++ description: Set verifier contract for RISC Zero proofs (version 0.9.0). It allows verifying a whole set of proofs identified with a Merkle root at once, afterwards each individual proof could be efficiently verified just by checking Merkle inclusion against the verified root.
      fieldMeta:
+        {"imageInfo":{"severity":"HIGH"},"VERIFIER":{"severity":"HIGH"}}
    }
```

```diff
    contract DelayedWETH (eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta.delay:
+        {"severity":"HIGH"}
      fieldMeta.config:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x68dC2cB4e61774873971c499D9b239ec5Ac540E3) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x20ff7C2Cf391a5F096A2Cc181cb41916680f8E97 that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
+        {"severity":"MEDIUM"}
      fieldMeta.verifier:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.optimismPortal:
+        {"severity":"HIGH"}
      fieldMeta.l1CrossDomainMessenger:
+        {"severity":"HIGH"}
      fieldMeta.l1StandardBridge:
+        {"severity":"HIGH"}
      fieldMeta.delayedWETH:
+        {"severity":"HIGH"}
      fieldMeta.batchInbox:
+        {"severity":"HIGH"}
      fieldMeta.gasPayingToken:
+        {"severity":"HIGH"}
      fieldMeta.resourceConfig:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract NitroEnclaveVerifier (eth:0x7F3a16E1fe6Fda64c5AC4296E13ECB9F7B44F6fb) [base/NitroEnclaveVerifier] {
    +++ description: ZK-based verifier of AWS Nitro Enclave attestation documents. Used by TEEProverRegistry to validate new enclave signer registrations against the AWS Nitro PKI.
      fieldMeta.revoker:
+        {"severity":"HIGH"}
      fieldMeta.proofSubmitter:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x844D5f01161E3559d36f23d0Aa9E9620949aF782) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85 that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
+        {"severity":"MEDIUM"}
      fieldMeta.verifier:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      fieldMeta.ResolvedDelegateProxy_addressManager:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.portal:
+        {"severity":"HIGH"}
      fieldMeta.PORTAL:
+        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract RiscZeroVerifierRouter (eth:0x8EaB2D97Dfce405A1692a21b3ff3A172d593D319) [risc0/RiscZeroVerifierRouter] {
    +++ description: A router proxy that routes to verifiers based on selectors. The mapping can be changed by a permissioned owner (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711).
      fieldMeta.pendingOwner:
+        {"severity":"MEDIUM"}
      fieldMeta.verifier:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x9F9994Eb4Cb5200198FEfb470f8b50301662e696) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x2a098988600d87650Fb061FfAff08B97149Fa84D that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
+        {"severity":"MEDIUM"}
      fieldMeta.verifier:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SuperchainConfig (eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c) [opstack/SuperchainConfig_base] {
    +++ description: Base's own SuperchainConfig, used to manage pause states for the Base chain. The guardian and incident responder roles are immutable and set at construction time. The guardian can pause, unpause, and extend pauses, while the incident responder can only pause. Each pause automatically expires after 3 months.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.pauseExpiry:
+        {"severity":"HIGH"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
      fieldMeta.incidentResponder:
+        {"severity":"MEDIUM"}
      fieldMeta.pauseExpiryFmt:
+        {"severity":"HIGH"}
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.INCIDENT_RESPONDER:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ZkVerifier (eth:0xB88D95bDf6972508942d184866890c1834219B75) [base/ZkVerifier] {
    +++ description: Thin router that forwards SP1 ZK proof verification from the AggregateVerifier game to the SP1 verifier gateway. Can be permanently nullified by a successful AggregateVerifier.nullify call.
      fieldMeta.SP1_VERIFIER:
+        {"severity":"HIGH"}
      fieldMeta.ANCHOR_STATE_REGISTRY:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract DelayedWETH (eth:0xd0D07924AdD740a87e41Ca8A0d4CBBf6b074EF71) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta.delay:
+        {"severity":"HIGH"}
      fieldMeta.config:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0xDa8f3de6fBBdb261Ac771B813a578A7aBdA6B2b1) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x54aCE3ED46529B4d4F3770C8Bad5dDC48717B9bF that allows pausing (emergency stop) the verifier by its owner.
      fieldMeta.pendingOwner:
+        {"severity":"MEDIUM"}
      fieldMeta.verifier:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x1f98086683f57666b1174b4d03de686b02ed4667

# Diff at Fri, 18 Sep 2026 10:24:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1785226129
- current timestamp: 1785226129

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785226129 (main branch discovery), not current.

```diff
    contract L2CrossDomainMessenger (base:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L2StandardBridge (base:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L2ToL1MessagePasser (base:0x4200000000000000000000000000000000000016) [opstack/Layer2/L2ToL1MessagePasser] {
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (base:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract HistoryStorage (eth:0x0000F90827F1C53a10cb7A02335B175320002935) [N/A] {
    +++ description: EIP-2935 system contract storing the last 8191 L1 blockhashes. Bytecode is canonical to the EIP, deployed at the same address across networks.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) [global/ProxyAdmin] {
    +++ description: None
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract TimelockController (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 3d.
      critical:
+        true
      fieldMeta:
+        {"getMinDelayFormatted":{"severity":"HIGH"},"accessControl":{"severity":"HIGH"}}
    }
```

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
      fieldMeta.NITRO_VERIFIER:
-        {"severity":"HIGH"}
      fieldMeta.DISPUTE_GAME_FACTORY:
-        {"severity":"HIGH"}
      fieldMeta.getExpectedImageHash:
-        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x1efDd13f831ceeEa14940806705A53D3211CD698) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9 that allows pausing (emergency stop) the verifier by its owner.
      critical:
+        true
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      critical:
+        true
    }
```

```diff
    contract TEEVerifier (eth:0x1FbA0C57b07Af804A9717e51dec9CC27FBC12228) [base/TEEVerifier] {
    +++ description: Stateless verifier that validates AggregateVerifier TEE proofs by recovering an ECDSA signature over the journal and checking the recovered signer against TEEProverRegistry. Enforces PCR0 match by comparing the signer's registered image hash to the AggregateVerifier's TEE_IMAGE_HASH. Can be permanently nullified by a successful AggregateVerifier.nullify call.
      fieldMeta.TEE_PROVER_REGISTRY:
-        {"severity":"HIGH"}
      fieldMeta.ANCHOR_STATE_REGISTRY:
-        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract RiscZeroGroth16Verifier (eth:0x2a098988600d87650Fb061FfAff08B97149Fa84D) [taiko/RiscZeroGroth16Verifier] {
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 3.0.0).
      critical:
+        true
    }
```

```diff
    contract L1StandardBridge (eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
+        {"severity":"HIGH"}
      fieldMeta.game8Args:
+        {"severity":"HIGH"}
      fieldMeta.game8Vm:
+        {"severity":"HIGH"}
      fieldMeta.wethFromDGF:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the AggregateVerifier.
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract RiscZeroSetVerifier (eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85) [risc0/RiscZeroSetVerifier] {
    +++ description: Set verifier contract for RISC Zero proofs (version 0.9.0). It allows verifying a whole set of proofs identified with a Merkle root at once, afterwards each individual proof could be efficiently verified just by checking Merkle inclusion against the verified root.
      critical:
+        true
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      critical:
+        true
    }
```

```diff
    contract DelayedWETH (eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract FaultDisputeGame (eth:0x6dDBa09bc4cCB0D6Ca9Fc5350580f74165707499) [opstack/FaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.batcherHash:
+        {"severity":"LOW"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract NitroEnclaveVerifier (eth:0x7F3a16E1fe6Fda64c5AC4296E13ECB9F7B44F6fb) [base/NitroEnclaveVerifier] {
    +++ description: ZK-based verifier of AWS Nitro Enclave attestation documents. Used by TEEProverRegistry to validate new enclave signer registrations against the AWS Nitro PKI.
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.rootCert:
+        {"severity":"HIGH"}
      fieldMeta.maxTimeDiff:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x844D5f01161E3559d36f23d0Aa9E9620949aF782) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85 that allows pausing (emergency stop) the verifier by its owner.
      critical:
+        true
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract RiscZeroVerifierRouter (eth:0x8EaB2D97Dfce405A1692a21b3ff3A172d593D319) [risc0/RiscZeroVerifierRouter] {
    +++ description: A router proxy that routes to verifiers based on selectors. The mapping can be changed by a permissioned owner (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711).
      critical:
+        true
    }
```

```diff
    contract AddressManager (eth:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      fieldMeta.disputeGameFinalityDelaySeconds.description:
+        "Delay between a dispute game resolving and its root claim becoming usable to finalize withdrawals (the air gap)."
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract RiscZeroVerifierEmergencyStop (eth:0x9F9994Eb4Cb5200198FEfb470f8b50301662e696) [risc0/RiscZeroVerifierEmergencyStop] {
    +++ description: A verifier wrapper for the eth:0x2a098988600d87650Fb061FfAff08B97149Fa84D that allows pausing (emergency stop) the verifier by its owner.
      critical:
+        true
    }
```

```diff
    contract RiscZeroGroth16Verifier (eth:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9) [taiko/RiscZeroGroth16Verifier] {
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 2.2.0).
      critical:
+        true
    }
```

```diff
    contract SuperchainConfig (eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c) [opstack/SuperchainConfig_base] {
    +++ description: Base's own SuperchainConfig, used to manage pause states for the Base chain. The guardian and incident responder roles are immutable and set at construction time. The guardian can pause, unpause, and extend pauses, while the incident responder can only pause. Each pause automatically expires after 3 months.
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
      critical:
+        true
    }
```

```diff
    contract ZkVerifier (eth:0xB88D95bDf6972508942d184866890c1834219B75) [base/ZkVerifier] {
    +++ description: Thin router that forwards SP1 ZK proof verification from the AggregateVerifier game to the SP1 verifier gateway. Can be permanently nullified by a successful AggregateVerifier.nullify call.
      fieldMeta.SP1_VERIFIER:
-        {"severity":"HIGH"}
      fieldMeta.ANCHOR_STATE_REGISTRY:
-        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      critical:
+        true
    }
```

```diff
    contract DelayedWETH (eth:0xd0D07924AdD740a87e41Ca8A0d4CBBf6b074EF71) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1VerifierGateway (eth:0xdc32E228636273285Befa5F001dBB5142517C106) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract AggregateVerifier (eth:0xeE303bA054c5F1E14A8EF87f1C7E285af45A1ba2) [opstack/AggregateVerifier] {
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (5d) to FAST_FINALIZATION_DELAY (1d).
      fieldMeta:
-        {"TEE_VERIFIER":{"severity":"HIGH"},"ZK_VERIFIER":{"severity":"HIGH"},"TEE_IMAGE_HASH":{"severity":"HIGH"},"ZK_RANGE_HASH":{"severity":"HIGH"},"ZK_AGGREGATE_HASH":{"severity":"HIGH"},"PROOF_THRESHOLD":{"severity":"HIGH"},"DELAYED_WETH":{"severity":"HIGH"}}
      critical:
+        true
    }
```

Generated with discovered.json: 0x5cd16183cf3ac3dc89ac6eeb8d1ba7b5242c3b58

# Diff at Wed, 09 Sep 2026 09:05:51 GMT:

- author: vilcht (<dawdrobny@gmail.com>)
- comparing to: main@2af5f3bcc4a7752b7cfae3db79baaa5588b97771 block: 1785226129
- current timestamp: 1785226129

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785226129 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the AggregateVerifier.
      values.minimumGasLimitOneByte:
+        21040
      values.minimumGasLimitZeroBytes:
+        21000
    }
```

Generated with discovered.json: 0x65bd8e41dd912cfe1f5a79d74ac1c4109ce96f74

# Diff at Thu, 30 Jul 2026 14:35:25 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@66fa629d20cb3eebcd8a566401e5b4f335fafdf2 block: 1785226129
- current timestamp: 1785226129

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785226129 (main branch discovery), not current.

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      template:
-        "shared-sp1/SP1Verifier"
+        "succinct/SP1Verifier"
      description:
+        "Verifier contract for SP1 proofs (v6.1.0)."
    }
```

Generated with discovered.json: 0x892603d2e05322531ce62805c5975093c1b181d9

# Diff at Tue, 28 Jul 2026 08:10:06 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@fb0b50e4a7f7900d17e186f908b2b3ca3e977527 block: 1784846600
- current timestamp: 1785226129

## Description

Redeployed aggregate verifier with different range and aggregation prog hashes and no code changes: https://disco.l2beat.com/diff/eth:0x1bd8db5139Ba7aC9277684650c15e6E341761919/eth:0xeE303bA054c5F1E14A8EF87f1C7E285af45A1ba2. Both programs are regenreated from sources.

Disabled Groth16 SP1 verifier and enabled Plonk v6.1.0 SP1 verifier. It is an already known contract, regenerated from sources.

## Watched changes

```diff
-   Status: DELETED
    contract AggregateVerifier (eth:0x1bd8db5139Ba7aC9277684650c15e6E341761919) [opstack/AggregateVerifier]
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (5d) to FAST_FINALIZATION_DELAY (1d).
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
+++ severity: HIGH
      values.game621:
-        "eth:0x1bd8db5139Ba7aC9277684650c15e6E341761919"
+        "eth:0xeE303bA054c5F1E14A8EF87f1C7E285af45A1ba2"
    }
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
```

```diff
    contract SP1VerifierGateway (eth:0xdc32E228636273285Befa5F001dBB5142517C106) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      values.activeVerifiers.0.verifier:
-        "eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2"
+        "eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"
      values.activeVerifiers.0.selector:
-        "0x4388a21c"
+        "0x5a093a2f"
+++ description: All verifiers that were ever routed to by this gateway.
      values.allVerifiers.1:
+        {"selector":"0x5a093a2f","verifier":"eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [shared-sp1/SP1Verifier]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AggregateVerifier (eth:0xeE303bA054c5F1E14A8EF87f1C7E285af45A1ba2) [opstack/AggregateVerifier]
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (5d) to FAST_FINALIZATION_DELAY (1d).
```

## Source code changes

```diff
.../{.flat@1784846600 => .flat}/SP1Verifier.sol    | 1831 ++++++++++++++------
 1 file changed, 1297 insertions(+), 534 deletions(-)
```

Generated with discovered.json: 0xe5196d6d60012c7eaeb43e6ccdc7e5a81935ab24

# Diff at Tue, 21 Jul 2026 15:40:09 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fc28078e744c0eaf2d65858a6073cbf1fe48622d block: 1784561613
- current timestamp: 1784648327

## Description

TEEProverRegistry: both registered enclave signers rotated.

## Watched changes

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
+++ severity: LOW
      values.getRegisteredSigners.0:
-        "eth:0x3354226FDDD041367AE68F7245Cd5166e11013f3"
+        "eth:0x9a73d6848BBe8562CBb6BF1c92B33610B80a98cC"
+++ severity: LOW
      values.getRegisteredSigners.1:
-        "eth:0xE32f95a9c06159c3cB3DC39f7573215ddAB86E59"
+        "eth:0xd7D60ED09A8069DedA10d721bDF2F04F0F80F69d"
    }
```

Generated with discovered.json: 0x346812ba409605f633cb86a94abc49bd9a480012

# Diff at Mon, 20 Jul 2026 15:35:42 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@ab4290b6bc5b6a34b8b091245cd07a7a94441102 block: 1784122559
- current timestamp: 1784561613

## Description

Base Multisig 1: one member added, two removed. Threshold 3/13 → 3/12.

## Watched changes

```diff
    contract Base Multisig 1 (eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x7eA56fBD8320F032014C8889C4F6cDC86796Db04"
      values.$members.11:
-        "eth:0xa3D3c103442F162856163d564b983ae538c6202D"
      values.$members.12:
-        "eth:0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
      values.multisigThreshold:
-        "3 of 13 (23%)"
+        "3 of 12 (25%)"
    }
```

Generated with discovered.json: 0xc2d032883b0a42eeda70a6bb3e093ba704d58be2

# Diff at Wed, 15 Jul 2026 13:37:55 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@40c68fc8d6e39f5b4f69bb2e62b69938a949b435 block: 1782850575
- current timestamp: 1784122559

## Description

TEEProverRegistry: both registered enclave signers rotated.

## Watched changes

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
+++ severity: LOW
      values.getRegisteredSigners.0:
-        "eth:0xCD5C52b857A8E4B3883997b856b730D76938B38C"
+        "eth:0x3354226FDDD041367AE68F7245Cd5166e11013f3"
+++ severity: LOW
      values.getRegisteredSigners.1:
-        "eth:0x0BcBdab1Adf24461682e9DE37AFc0548C462ca10"
+        "eth:0xE32f95a9c06159c3cB3DC39f7573215ddAB86E59"
    }
```

Generated with discovered.json: 0xa3e0c1acad0c2197d600a45a5eccf9b2ac562594

# Diff at Tue, 14 Jul 2026 14:38:08 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@40c68fc8d6e39f5b4f69bb2e62b69938a949b435 block: 1782850575
- current timestamp: 1784039760

## Description

TEEProverRegistry: both registered enclave signers rotated.

## Watched changes

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
+++ severity: LOW
      values.getRegisteredSigners.0:
-        "eth:0xCD5C52b857A8E4B3883997b856b730D76938B38C"
+        "eth:0xDbec3b8c62A04f6C4e35BDc0Dac5Ee3c6C1Ce846"
+++ severity: LOW
      values.getRegisteredSigners.1:
-        "eth:0x0BcBdab1Adf24461682e9DE37AFc0548C462ca10"
+        "eth:0xEa459F445D2675027E30E3ebF3AD8716D64DD384"
    }
```

Generated with discovered.json: 0xcbc286ad33355fd5fb2ae809fce45e16934e5001

# Diff at Wed, 01 Jul 2026 10:32:53 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cfafbf3de953d9f519656c89c622fe51a04d547a block: 1782850575
- current timestamp: 1782850575

## Description

Config: small template adjustments

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782850575 (main branch discovery), not current.

```diff
    contract RiscZeroGroth16Verifier (eth:0x20ff7C2Cf391a5F096A2Cc181cb41916680f8E97) [taiko/RiscZeroGroth16Verifier] {
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 2.0.0-rc.3).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RiscZeroGroth16Verifier (eth:0x2a098988600d87650Fb061FfAff08B97149Fa84D) [taiko/RiscZeroGroth16Verifier] {
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 3.0.0).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RiscZeroGroth16Verifier (eth:0x54aCE3ED46529B4d4F3770C8Bad5dDC48717B9bF) [taiko/RiscZeroGroth16Verifier] {
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 2.0.3).
      template:
+        "taiko/RiscZeroGroth16Verifier"
      description:
+        "Verifier contract for RISC Zero Groth16 proofs (version 2.0.3)."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RiscZeroGroth16Verifier (eth:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9) [taiko/RiscZeroGroth16Verifier] {
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 2.2.0).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RiscZeroGroth16Verifier (eth:0xf70aBAb028Eb6F4100A24B203E113D94E87DE93C) [taiko/RiscZeroGroth16VerifierLegacy] {
    +++ description: Verifier contract for RISC Zero Groth16 proofs. This older implementation exposes control-root and selector constants but does not expose a VERSION getter.
      template:
+        "taiko/RiscZeroGroth16VerifierLegacy"
      description:
+        "Verifier contract for RISC Zero Groth16 proofs. This older implementation exposes control-root and selector constants but does not expose a VERSION getter."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0xf58b65eaa755afabaa1c8eafaa939837bc7461d7

# Diff at Tue, 30 Jun 2026 20:17:25 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6a4cf0104ece715f88d9597c7e158a2841e88fd block: 1782377394
- current timestamp: 1782850575

## Description

Rotated TEE signers.

## Watched changes

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
+++ severity: LOW
      values.getRegisteredSigners.0:
-        "eth:0xBb82fe2b294F7a9F74aF2ad32DF3B2d61abd4BEC"
+        "eth:0xCD5C52b857A8E4B3883997b856b730D76938B38C"
+++ severity: LOW
      values.getRegisteredSigners.1:
-        "eth:0x1A095fE4895D142955c36F958be2a9e53c41224f"
+        "eth:0x0BcBdab1Adf24461682e9DE37AFc0548C462ca10"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782377394 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
+++ severity: HIGH
      values.game8:
+        "eth:0x6dDBa09bc4cCB0D6Ca9Fc5350580f74165707499"
      values.game8Args:
+        "0x0323914d3050e80c3d09da528be54794fde60cd26849cd3410dde0da7cd7d4fa6463dee3828677f6270d83d45408044fc5edb908909f6cf47ed12f010a796527f562bfc26c7f4e722453c1216e49704d84ea98a4dacd95738f2fc8ec0000000000000000000000000000000000000000000000000000000000002105"
      values.game8Vm:
+        "eth:0x6463dEE3828677F6270d83d45408044fc5eDB908"
      values.initBondGame8:
+        "80000000000000000"
      fieldMeta.game8:
+        {"severity":"HIGH"}
      usedTypes.0:
+        {"typeCaster":"SliceAddress","arg":{"offset":32}}
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the AggregateVerifier.
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (eth:0x6dDBa09bc4cCB0D6Ca9Fc5350580f74165707499) [opstack/FaultDisputeGame]
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

Generated with discovered.json: 0x3b9671b4fa92f8a963da506b96a98fb9e02856dd

# Diff at Thu, 25 Jun 2026 10:11:05 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@97724e7b196709850ff462946c329b4e37cc602d block: 1782209652
- current timestamp: 1782377394

## Description

Base Beryll upgrade: https://x.com/buildonbase/status/2067693904909189141.

Reduced optimistic path finalization 7d -> 5d: https://disco.l2beat.com/diff/eth:0xeEcb8A5944B217585817E802702b1262a049D259/eth:0x1bd8db5139Ba7aC9277684650c15e6E341761919.

Also deployed a new AggregateVerifier with new program hashes and upgraded the TEE Image hash. All programs are reproduced.

## Watched changes

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
+++ severity: HIGH
      values.getExpectedImageHash:
-        "0xc9536fb5b1387f30d16f6b95a5a26de352f8056866482bca632f7219896ea74c"
+        "0x58557c709e93357a135041297107aecc4bc6ba616509098a4aa8dbef774d212a"
+++ severity: LOW
      values.getRegisteredSigners.0:
-        "eth:0x8a2B99252bad63813e704237Bf2A40A6a4cEBda9"
+        "eth:0xBb82fe2b294F7a9F74aF2ad32DF3B2d61abd4BEC"
+++ severity: LOW
      values.getRegisteredSigners.1:
-        "eth:0xf3aef21F74AD989812D066ad3e51b986ED312875"
+        "eth:0x1A095fE4895D142955c36F958be2a9e53c41224f"
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
+++ severity: HIGH
      values.game621:
-        "eth:0xeEcb8A5944B217585817E802702b1262a049D259"
+        "eth:0x1bd8db5139Ba7aC9277684650c15e6E341761919"
    }
```

```diff
-   Status: DELETED
    contract AggregateVerifier (eth:0xeEcb8A5944B217585817E802702b1262a049D259) [opstack/AggregateVerifier]
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (7d) to FAST_FINALIZATION_DELAY (1d).
```

```diff
+   Status: CREATED
    contract AggregateVerifier (eth:0x1bd8db5139Ba7aC9277684650c15e6E341761919) [opstack/AggregateVerifier]
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (5d) to FAST_FINALIZATION_DELAY (1d).
```

## Source code changes

```diff
.../AggregateVerifier.sol                          | 1522 +++-----------------
 1 file changed, 177 insertions(+), 1345 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782209652 (main branch discovery), not current.

```diff
    contract AggregateVerifier (eth:0xeEcb8A5944B217585817E802702b1262a049D259) [opstack/AggregateVerifier] {
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (7d) to FAST_FINALIZATION_DELAY (1d).
      values.fastFinalizationDelayFmt:
+        "1d"
      values.slowFinalizationDelayFmt:
+        "7d"
    }
```

Generated with discovered.json: 0x389f30067f4f3c3cc47ecff9868a507f4b9dc274

# Diff at Tue, 23 Jun 2026 10:15:42 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@0e360eee2a54a17c6634ebce656a966ffe743da7 block: 1781105531
- current timestamp: 1782209652

## Description

FeeDisburser admin rotated. Not security critical.

## Watched changes

```diff
    contract FeeDisburser (base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA) [opstack/Layer2/FeeDisburser] {
    +++ description: Contract used to disburse funds from system FeeVault contracts, shares revenue with Optimism and bridges the rest of funds to L1.
      values.$admin:
-        "base:0xaD5B57FEB77e294fD7BF5EBE9aB01caA0a90B221"
+        "base:0xa966054731540a48b28990b63Dcf4f33d8aE57B2"
    }
```

Generated with discovered.json: 0xb15162cd79a14842eece0395af8c30ed0da296fb

# Diff at Fri, 12 Jun 2026 10:18:41 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1781105531
- current timestamp: 1781105531

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1781105531 (main branch discovery), not current.

```diff
    contract FeeDisburser (base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA) [opstack/Layer2/FeeDisburser] {
    +++ description: Contract used to disburse funds from system FeeVault contracts, shares revenue with Optimism and bridges the rest of funds to L1.
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract SequencerFeeVault (base:0x4200000000000000000000000000000000000011) [opstack/Layer2/SequencerFeeVault] {
    +++ description: Collects the sequencer fees, which are withdrawable to the FeesCollector on L1.
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract BaseFeeVault (base:0x4200000000000000000000000000000000000019) [opstack/Layer2/BaseFeeVault] {
    +++ description: Collects EIP-1559 base fees, which are withdrawable to the FeesCollector on L1.
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract L1FeeVault (base:0x420000000000000000000000000000000000001A) [opstack/Layer2/L1FeeVault] {
    +++ description: Collects the L1 portion of the L2 transaction fees, which are withdrawable to the FeesCollector on L1.
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    EOA Base Governance Multisig - L2 Alias (base:0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
    }
```

Generated with discovered.json: 0x50e5cf659c693f6a12e82237d0991dc997930805

# Diff at Wed, 10 Jun 2026 15:33:22 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@3d7d193af6bb84bba0cb2817621d9f6c8df11cf4 block: 1780924988
- current timestamp: 1781105531

## Description

Rotated TEE signers.

## Watched changes

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
+++ severity: LOW
      values.getRegisteredSigners.0:
-        "eth:0xBeF9176fa15489735Cc8B1ddD97E53b4a656287e"
+        "eth:0x8a2B99252bad63813e704237Bf2A40A6a4cEBda9"
+++ severity: LOW
      values.getRegisteredSigners.1:
-        "eth:0xB830004297a91c10ed7428f462FCf0cc5073e9A2"
+        "eth:0xf3aef21F74AD989812D066ad3e51b986ED312875"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780924988 (main branch discovery), not current.

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
      fieldMeta.getRegisteredSigners.severity:
-        "HIGH"
+        "LOW"
    }
```

Generated with discovered.json: 0xdcf8bd9b053165cd4698e363f3455912d2a77695

# Diff at Tue, 09 Jun 2026 12:43:31 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780924988
- current timestamp: 1780924988

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780924988 (main branch discovery), not current.

```diff
    EOA  (eth:0x5050F69a9786F081509234F1a7F4684b5E5b76C9) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"guard","from":"eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c","role":".guardian"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian"}
    }
```

Generated with discovered.json: 0xbd232caacd0fb5e78a8737a98659e054ae48a8bb

# Diff at Mon, 08 Jun 2026 13:24:24 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@2833791c759e0b601057d3baef6d5e07a60e296c block: 1780667635
- current timestamp: 1780924988

## Description

Rotated TEE signer.

## Watched changes

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
+++ severity: HIGH
      values.getRegisteredSigners.0:
-        "eth:0xA200e289262F76dD422f688e65C453F5aeF7709B"
+++ severity: HIGH
      values.getRegisteredSigners.1:
+        "eth:0xB830004297a91c10ed7428f462FCf0cc5073e9A2"
    }
```

Generated with discovered.json: 0xde867a7fe5e71e113c1bf7fb9dfe70cdcf0a1fd3

# Diff at Fri, 05 Jun 2026 13:55:04 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@986b95b3ae833105f37e6f39ab1fd37448dc183a block: 1780473821
- current timestamp: 1780667635

## Description

Rotated TEE signer.

## Watched changes

```diff
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry] {
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
+++ severity: HIGH
      values.getRegisteredSigners.0:
-        "eth:0xA4F50DA2549C7E79C175a1359e7DAa97139Dd611"
+++ severity: HIGH
      values.getRegisteredSigners.1:
+        "eth:0xBeF9176fa15489735Cc8B1ddD97E53b4a656287e"
    }
```

Generated with discovered.json: 0xfb18f26a0205fc3ea50fd6a0ecbb7ea4b9a8d8d4

# Diff at Fri, 05 Jun 2026 09:21:41 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1779198836
- current timestamp: 1780473821

## Description

Azul multiproof activated: state validation now combines a TEE attestation arm and an SP1 ZK proof arm, either un-nullified proof resolves a game.

`OptimismPortal2` impl `0x97cEbbf8` → `0x66d94eE8`. `proofMaturityDelaySeconds` 604800 (7d) → 86400 (1d); `disputeGameFinalityDelaySeconds` 302400 (3.5d) → 0; `respectedGameType` 0 → 621 (now read from AnchorStateRegistry). https://disco.l2beat.com/diff/eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B/eth:0x66d94eE8F529b683ED6013729784e8bb44697A64

`DisputeGameFactory` impl `0xc040F392` → `0x468C2345`. https://disco.l2beat.com/diff/eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c/eth:0x468C2345D1d409d5b0F2f8bE4aE2082150cC1a0c

`AnchorStateRegistry` (0x909f6cf4) impl `0x36398155` → `0x4483F964`. Now stores `respectedGameType` (621) and `retirementTimestamp` (1779825599); legacy `vmFromGame`, `wethFromGame`, `oracleFromVm`, `challengePeriodFromOracle`, `absolutePrestateFromGame` removed. https://disco.l2beat.com/diff/eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5/eth:0x4483F964F6711Cb55f633820ED174E780369b99D

Game type 621 = AggregateVerifier `0xeEcb8A5944…D259` v0.1.0, bond 0.05 ETH. `TEE_VERIFIER=0x1FbA0C57…2228` v0.2.0, `ZK_VERIFIER=0xB88D95bDf…9B75` v0.1.0 → `SP1VerifierGateway=0xdc32E22863…C106` → SP1 v6.1.0 `0xb69f2584…f4e2`. `DELAYED_WETH=0xd0D07924…EF71`, `SLOW_FINALIZATION_DELAY=7d`, `FAST_FINALIZATION_DELAY=1d`, `PROOF_THRESHOLD=1`.

Game types registered on the new factory: 1 = `0x58bf355C` (PermissionedDisputeGame v2.2.0, fallback), 621 = AggregateVerifier (respected). All other types empty.

`ProxyAdmin` upgrade rights moved from deleted DelayedWETHs to new `DelayedWETH_PermissionlessGames` and second ASR. `Base Governance Multisig` gained emergency-withdraw on `DelayedWETH_PermissionlessGames`.

## Watched changes

```diff
    contract ProxyAdmin (eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.2.from:
-        "eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec"
+        "eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA"
      directlyReceivedPermissions.12:
+        {"permission":"upgrade","from":"eth:0xd0D07924AdD740a87e41Ca8A0d4CBBf6b074EF71","role":"admin"}
    }
```

```diff
-   Status: DELETED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
-   Status: DELETED
    contract DelayedWETH (eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      template:
-        "opstack/DisputeGameFactory"
+        "opstack/DisputeGameFactory_v2"
      sourceHashes.1:
-        "0x8f21dbc160582c568a2a925ddad1b2bb889a9f72bac2067c6e72d43b662ef538"
+        "0x780eaf9d8daa77c3325b79e5f3467c1bd8eec57b5d7e84651bdf2d24754d6838"
      description:
-        "The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them."
+        "The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation."
      values.$implementation:
-        "eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c"
+        "eth:0x468C2345D1d409d5b0F2f8bE4aE2082150cC1a0c"
      values.$pastUpgrades.5:
+        ["2026-05-26T19:59:59.000Z","0x75b1c9b2090ba2b311d6be08c319340b87dc1aabfae2505d126e7a0f1fc6b11c",["eth:0x468C2345D1d409d5b0F2f8bE4aE2082150cC1a0c"]]
      values.$upgradeCount:
-        5
+        6
      values.game2000:
-        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls:
-        ["eth:0x6dDBa09bc4cCB0D6Ca9Fc5350580f74165707499","eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000"]
      values.initBonds:
-        ["80000000000000000","80000000000000000",0,0,0]
+++ severity: HIGH
      values.game0:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game1:
+        "eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A"
+++ severity: HIGH
      values.game621:
+        "eth:0xeEcb8A5944B217585817E802702b1262a049D259"
      values.initBondGame0:
+        "80000000000000000"
      values.initBondGame1:
+        "80000000000000000"
      values.initBondGame621:
+        "50000000000000000"
      fieldMeta.gameImpls:
-        {"severity":"HIGH"}
      fieldMeta.game2000:
-        {"severity":"HIGH"}
      fieldMeta.game621:
+        {"severity":"HIGH"}
      fieldMeta.game0:
+        {"severity":"HIGH"}
      fieldMeta.game1:
+        {"severity":"HIGH"}
      implementationNames.eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c:
-        "DisputeGameFactory"
      implementationNames.eth:0x468C2345D1d409d5b0F2f8bE4aE2082150cC1a0c:
+        "DisputeGameFactory"
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the AggregateVerifier.
      sourceHashes.1:
-        "0x7883f2d27d696b1fa6259a97c561d651493c2c1324e9646e04dba10adcfd8a21"
+        "0x247eac30dea3a06b4a7142ac53d0b9ad882952c87406f165ec8721b0d97bd6da"
      description:
-        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame."
+        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the AggregateVerifier."
      values.$implementation:
-        "eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B"
+        "eth:0x66d94eE8F529b683ED6013729784e8bb44697A64"
      values.$pastUpgrades.10:
+        ["2026-05-26T19:59:59.000Z","0x75b1c9b2090ba2b311d6be08c319340b87dc1aabfae2505d126e7a0f1fc6b11c",["eth:0x66d94eE8F529b683ED6013729784e8bb44697A64"]]
      values.$upgradeCount:
-        10
+        11
      values.disputeGameFinalityDelaySeconds:
-        302400
+        0
      values.proofMaturityDelaySeconds:
-        604800
+        86400
      values.RespectedGameString:
-        "FaultDisputeGame"
+        "AggregateVerifier"
+++ severity: HIGH
      values.respectedGameType:
-        0
+        621
      values.respectedGameTypeUpdatedAt:
-        1759862579
+        1779825599
      implementationNames.eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B:
-        "OptimismPortal2"
      implementationNames.eth:0x66d94eE8F529b683ED6013729784e8bb44697A64:
+        "OptimismPortal2"
    }
```

```diff
-   Status: DELETED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (eth:0x6dDBa09bc4cCB0D6Ca9Fc5350580f74165707499) [opstack/FaultDisputeGame]
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xdc32E228636273285Befa5F001dBB5142517C106","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"}
      receivedPermissions.3.from:
-        "eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec"
+        "eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA"
      receivedPermissions.14:
+        {"permission":"upgrade","from":"eth:0xd0D07924AdD740a87e41Ca8A0d4CBBf6b074EF71","role":"admin","via":[{"address":"eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      template:
-        "opstack/AnchorStateRegistry_post13"
+        "opstack/AnchorStateRegistry_post20"
      sourceHashes.1:
-        "0xfdabc8b9b4db9b7aa78227b26e936abaf24f058502b96e8d9a293d49b1e89b47"
+        "0x9340bfba7b4bbba23fe6fc74f5da06cee233a4745de93049330a76ef3ce23972"
      description:
-        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame."
+        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation."
      values.$implementation:
-        "eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5"
+        "eth:0x4483F964F6711Cb55f633820ED174E780369b99D"
      values.$pastUpgrades.2:
+        ["2026-05-26T19:59:59.000Z","0x75b1c9b2090ba2b311d6be08c319340b87dc1aabfae2505d126e7a0f1fc6b11c",["eth:0x4483F964F6711Cb55f633820ED174E780369b99D"]]
      values.$upgradeCount:
-        2
+        3
      values.absolutePrestateFromGame:
-        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6e"
      values.challengePeriodFromOracle:
-        86400
+++ severity: HIGH
      values.disputeGameFinalityDelaySeconds:
-        302400
+        0
      values.getStartingAnchorRoot.root:
-        "0x9a37fe32cd2b49385bec0236b7b5c2177e71176bb306d19a49a8a77651ce2cd0"
+        "0xc34c9f98b74b2fb85a516e302f86bc9bedcf5623ab078a671d40beac0e120329"
      values.getStartingAnchorRoot.l2SequenceNumber:
-        36233266
+        46302960
      values.initVersion:
-        1
+        2
      values.oracleFromVm:
-        "eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
      values.RespectedGameString:
-        "FaultDisputeGame"
+        "AggregateVerifier"
+++ severity: HIGH
      values.respectedGameType:
-        0
+        621
+++ severity: HIGH
      values.retirementTimestamp:
-        1759862579
+        1779825599
      values.vmFromGame:
-        "eth:0x6463dEE3828677F6270d83d45408044fc5eDB908"
      values.wethFromGame:
-        "eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec"
      fieldMeta.retirementTimestamp:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH"}
      implementationNames.eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5:
-        "AnchorStateRegistry"
      implementationNames.eth:0x4483F964F6711Cb55f633820ED174E780369b99D:
+        "AnchorStateRegistry"
      usedTypes.0.arg.621:
+        "AggregateVerifier"
    }
```

```diff
+   Status: CREATED
    contract HistoryStorage (eth:0x0000F90827F1C53a10cb7A02335B175320002935) [N/A]
    +++ description: EIP-2935 system contract storing the last 8191 L1 blockhashes. Bytecode is canonical to the EIP, deployed at the same address across networks.
```

```diff
+   Status: CREATED
    contract TimelockController (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711) [global/TimelockController]
    +++ description: A timelock with access control. The current minimum delay is 3d.
```

```diff
+   Status: CREATED
    contract TEEProverRegistry (eth:0x1af2A7E537DE2eE795DE5B8BfbB1Ad0DD513A5aA) [base/TEEProverRegistry]
    +++ description: Registry of authorized TEE enclave signers and proposer addresses used by the TEEVerifier. Owner can add or remove allowlisted proposers via setProposer (onlyOwner) and set the AggregateVerifier game type lookup. Owner and Manager can register or deregister enclave signers via registerSigner / deregisterSigner. Registration requires a Risc0 ZK proof of a valid AWS Nitro attestation document verified by the NITRO_VERIFIER.
```

```diff
+   Status: CREATED
    contract RiscZeroVerifierEmergencyStop (eth:0x1efDd13f831ceeEa14940806705A53D3211CD698) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9 that allows pausing (emergency stop) the verifier by its owner.
```

```diff
+   Status: CREATED
    contract TEEVerifier (eth:0x1FbA0C57b07Af804A9717e51dec9CC27FBC12228) [base/TEEVerifier]
    +++ description: Stateless verifier that validates AggregateVerifier TEE proofs by recovering an ECDSA signature over the journal and checking the recovered signer against TEEProverRegistry. Enforces PCR0 match by comparing the signer's registered image hash to the AggregateVerifier's TEE_IMAGE_HASH. Can be permanently nullified by a successful AggregateVerifier.nullify call.
```

```diff
+   Status: CREATED
    contract RiscZeroGroth16Verifier (eth:0x20ff7C2Cf391a5F096A2Cc181cb41916680f8E97) [taiko/RiscZeroGroth16Verifier]
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 2.0.0-rc.3).
```

```diff
+   Status: CREATED
    contract RiscZeroGroth16Verifier (eth:0x2a098988600d87650Fb061FfAff08B97149Fa84D) [taiko/RiscZeroGroth16Verifier]
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 3.0.0).
```

```diff
+   Status: CREATED
    contract Safe (eth:0x2E5bcc9959dB5F5016F830E47943b07242CB2609) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract RiscZeroVerifierEmergencyStop (eth:0x44c220f0598345195cE99AD6A57aDfFcb9Ea33e7) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0xf70aBAb028Eb6F4100A24B203E113D94E87DE93C that allows pausing (emergency stop) the verifier by its owner.
```

```diff
+   Status: CREATED
    contract RiscZeroSetVerifier (eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85) [risc0/RiscZeroSetVerifier]
    +++ description: Set verifier contract for RISC Zero proofs (version 0.9.0). It allows verifying a whole set of proofs identified with a Merkle root at once, afterwards each individual proof could be efficiently verified just by checking Merkle inclusion against the verified root.
```

```diff
+   Status: CREATED
    contract RiscZeroGroth16Verifier (eth:0x54aCE3ED46529B4d4F3770C8Bad5dDC48717B9bF) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract RiscZeroVerifierEmergencyStop (eth:0x68dC2cB4e61774873971c499D9b239ec5Ac540E3) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0x20ff7C2Cf391a5F096A2Cc181cb41916680f8E97 that allows pausing (emergency stop) the verifier by its owner.
```

```diff
+   Status: CREATED
    contract NitroEnclaveVerifier (eth:0x7F3a16E1fe6Fda64c5AC4296E13ECB9F7B44F6fb) [base/NitroEnclaveVerifier]
    +++ description: ZK-based verifier of AWS Nitro Enclave attestation documents. Used by TEEProverRegistry to validate new enclave signer registrations against the AWS Nitro PKI.
```

```diff
+   Status: CREATED
    contract RiscZeroVerifierEmergencyStop (eth:0x844D5f01161E3559d36f23d0Aa9E9620949aF782) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0x5005aBa3DFf7C940fcc1e48DccCAD611a80eEB85 that allows pausing (emergency stop) the verifier by its owner.
```

```diff
+   Status: CREATED
    contract RiscZeroVerifierRouter (eth:0x8EaB2D97Dfce405A1692a21b3ff3A172d593D319) [risc0/RiscZeroVerifierRouter]
    +++ description: A router proxy that routes to verifiers based on selectors. The mapping can be changed by a permissioned owner (eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711).
```

```diff
+   Status: CREATED
    contract RiscZeroVerifierEmergencyStop (eth:0x9F9994Eb4Cb5200198FEfb470f8b50301662e696) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0x2a098988600d87650Fb061FfAff08B97149Fa84D that allows pausing (emergency stop) the verifier by its owner.
```

```diff
+   Status: CREATED
    contract RiscZeroGroth16Verifier (eth:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9) [taiko/RiscZeroGroth16Verifier]
    +++ description: Verifier contract for RISC Zero Groth16 proofs (version 2.2.0).
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
```

```diff
+   Status: CREATED
    contract ZkVerifier (eth:0xB88D95bDf6972508942d184866890c1834219B75) [base/ZkVerifier]
    +++ description: Thin router that forwards SP1 ZK proof verification from the AggregateVerifier game to the SP1 verifier gateway. Can be permanently nullified by a successful AggregateVerifier.nullify call.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0xd0D07924AdD740a87e41Ca8A0d4CBBf6b074EF71) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract RiscZeroVerifierEmergencyStop (eth:0xDa8f3de6fBBdb261Ac771B813a578A7aBdA6B2b1) [risc0/RiscZeroVerifierEmergencyStop]
    +++ description: A verifier wrapper for the eth:0x54aCE3ED46529B4d4F3770C8Bad5dDC48717B9bF that allows pausing (emergency stop) the verifier by its owner.
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (eth:0xdc32E228636273285Befa5F001dBB5142517C106) [succinct/SP1VerifierGateway]
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract AggregateVerifier (eth:0xeEcb8A5944B217585817E802702b1262a049D259) [opstack/AggregateVerifier]
    +++ description: Game type implementation that combines a TEE attestation arm and a ZK proof arm. A single un-nullified proof of either type can resolve a game (PROOF_THRESHOLD = 1). When both arms commit, the finalization window collapses from SLOW_FINALIZATION_DELAY (7d) to FAST_FINALIZATION_DELAY (1d).
```

```diff
+   Status: CREATED
    contract RiscZeroGroth16Verifier (eth:0xf70aBAb028Eb6F4100A24B203E113D94E87DE93C) [N/A]
    +++ description: None
```

## Source code changes

```diff
.../AggregateVerifier.sol}                         | 3948 ++++++------------
 .../AnchorStateRegistry/AnchorStateRegistry.sol    |  181 +-
 .../Proxy.p.sol => /dev/null                       | 1389 ------
 .../DelayedWETH.sol                                |  160 +-
 .../Proxy.p.sol                                    |  244 ++
 .../DisputeGameFactory/DisputeGameFactory.sol      |  124 +-
 .../base/.flat@1779198836/MIPS.sol => /dev/null    | 3274 ---------------
 .../projects/base/.flat/NitroEnclaveVerifier.sol   | 1393 +++++++
 .../OptimismPortal2/OptimismPortal2.sol            |  461 +-
 .../PreimageOracle.sol => /dev/null                | 1463 -------
 ...:0x20ff7C2Cf391a5F096A2Cc181cb41916680f8E97.sol | 1767 ++++++++
 ...:0x2a098988600d87650Fb061FfAff08B97149Fa84D.sol | 1780 ++++++++
 ...:0x54aCE3ED46529B4d4F3770C8Bad5dDC48717B9bF.sol | 1779 ++++++++
 ...:0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9.sol | 1780 ++++++++
 ...:0xf70aBAb028Eb6F4100A24B203E113D94E87DE93C.sol | 1760 ++++++++
 .../projects/base/.flat/RiscZeroSetVerifier.sol    |  900 ++++
 ...:0x1efDd13f831ceeEa14940806705A53D3211CD698.sol |  366 ++
 ...:0x44c220f0598345195cE99AD6A57aDfFcb9Ea33e7.sol |  366 ++
 ...:0x68dC2cB4e61774873971c499D9b239ec5Ac540E3.sol |  366 ++
 ...:0x844D5f01161E3559d36f23d0Aa9E9620949aF782.sol |  366 ++
 ...:0x9F9994Eb4Cb5200198FEfb470f8b50301662e696.sol |  366 ++
 ...:0xDa8f3de6fBBdb261Ac771B813a578A7aBdA6B2b1.sol |  366 ++
 .../projects/base/.flat/RiscZeroVerifierRouter.sol |  282 ++
 .../src/projects/base/.flat/SP1Verifier.sol        |  664 +++
 .../src/projects/base/.flat/SP1VerifierGateway.sol |  271 ++
 .../src/projects/base/.flat/Safe/Safe.sol          | 1216 ++++++
 .../src/projects/base/.flat/Safe/SafeProxy.p.sol   |   42 +
 .../base/.flat/TEEProverRegistry/Proxy.p.sol       |  244 ++
 .../.flat/TEEProverRegistry/TEEProverRegistry.sol  | 2364 +++++++++++
 .../src/projects/base/.flat/TEEVerifier.sol        | 4402 ++++++++++++++++++++
 .../src/projects/base/.flat/TimelockController.sol | 1111 +++++
 .../src/projects/base/.flat/ZkVerifier.sol         | 1862 +++++++++
 32 files changed, 27953 insertions(+), 9104 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779198836 (main branch discovery), not current.

```diff
    contract Base Multisig 1 (eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"guard","from":"eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c","role":".INCIDENT_RESPONDER"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c","description":"can pause for up to 3mo 1d, but cannot unpause or extend pauses.","role":".INCIDENT_RESPONDER"}
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      usedTypes.0.arg.621:
+        "AggregateVerifier"
    }
```

```diff
    contract SkyLink Bridge (eth:0xA5874756416Fa632257eEA380CAbd2E87cED352A) [maker/SkyLinkBridge] {
    +++ description: Custom bridge for USDS and sUSDS managed by Sky governance.
      template:
+        "maker/SkyLinkBridge"
      fieldMeta:
+        {"escrow":{"severity":"HIGH"},"messenger":{"severity":"HIGH"},"otherBridge":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x2527024ac04992905aab58dbe5d4a3b956093038

# Diff at Wed, 20 May 2026 10:24:31 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@307f5c3dfdab6a4f88448861a0bb75f0043b762b block: 1775028919
- current timestamp: 1779198836

## Description

Base Multisig 1: 4 signers swapped (4 added, 4 removed). Threshold unchanged at 3.

## Watched changes

```diff
    contract Base Multisig 1 (eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0xD56C6462DC3A943596c7a54d6B0Dba404490E206"
      values.$members.1:
+        "eth:0x8faB0B6b31A0b50A2c3d1FFBE6C0e1125699aE9d"
      values.$members.2:
+        "eth:0x0c1Ea3aCA9fc2cFa3640fec98a3214A849715b43"
      values.$members.3:
+        "eth:0x082Cc00d1031a57d53496aBf6dAD8A6247159452"
      values.$members.3:
-        "eth:0x4427683AA1f0ff25ccDC4a5Db83010c1DE9b5fF4"
      values.$members.4:
-        "eth:0xA31E1c38d5c37D8ECd0e94C80C0F7FD624d009A3"
      values.$members.6:
-        "eth:0x24c3AE1AeDB8142D32BB6d3B988f5910F272D53b"
      values.$members.9:
-        "eth:0x5468985B560D966dEDEa2DAF493f5756101137DC"
    }
```

Generated with discovered.json: 0x3469650e4f081da242b2615e6f1b59785f3d8436

# Diff at Fri, 08 May 2026 07:51:08 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1775028919
- current timestamp: 1775028919

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775028919 (main branch discovery), not current.

```diff
    contract FeeDisburser (base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA) [opstack/Layer2/FeeDisburser] {
    +++ description: Contract used to disburse funds from system FeeVault contracts, shares revenue with Optimism and bridges the rest of funds to L1.
      sourceHashes.1:
-        "0x3191b674fc342aed9eded2ad3c79eead2fb38e8a2b0589a8ec5058dadfe2d5be"
+        "0xa148110f199cc44cf63e134b936505af8e1b8912da8834107398451c5b5b888c"
    }
```

```diff
    contract L2CrossDomainMessenger (base:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      sourceHashes.1:
-        "0x54d303632c7acb15a0f8c319289166a6c178e02f2c930685ab3cdcbe5b19ca29"
+        "0xc976dd7891ac59d37603c7648ea8e3a566365094a242d169a646ebfed971bab8"
    }
```

```diff
    contract L2StandardBridge (base:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      sourceHashes.1:
-        "0xb1264cdbc9eb25c5d5f9542dc05d942009b4443379d97b246c66b11e2319215f"
+        "0x4354fe0c1ae65beab0a93e37ea50f3964a7d5e51a2f4a33c98cb041a1d18d32c"
    }
```

```diff
    contract SequencerFeeVault (base:0x4200000000000000000000000000000000000011) [opstack/Layer2/SequencerFeeVault] {
    +++ description: Collects the sequencer fees, which are withdrawable to the FeesCollector on L1.
      sourceHashes.1:
-        "0xa6e80925a541b18f301edb66231f85cc8aee7aba084674ca3e2822f55d5295d1"
+        "0x999b85df983a6440f746afe1973bc01ad232f02932cfa2ed42e2bbf7d214bdde"
    }
```

```diff
    contract OptimismMintableERC20Factory (base:0x4200000000000000000000000000000000000012) [opstack/Layer2/OptimismMintableERC20Factory] {
    +++ description: Factory contract to create bridge compliant ERC20 IOU token representations of bridged L1 ERC20 tokens.
      sourceHashes.1:
-        "0xaf8d1aec41a22039c90d3ea23d8b660cbe441037e0fe15f90b7c39c46c34d07d"
+        "0xee8e51fe818ec5a2ef914c7dfa2ca739f1197b202e9424a30c945892002ce7e8"
    }
```

```diff
    contract L1BlockNumber (base:0x4200000000000000000000000000000000000013) [opstack/Layer2/L1BlockNumber] {
    +++ description: Simple contract that returns the latest L1 block number.
      sourceHashes.1:
-        "0x0ac40be66f726a1d64904e03831f746ee3fd847922d5e54ba4ad0e509602ccf8"
+        "0xbbb8ccc7d5265fef9343b1084b2b73e3fa883345355a70c2c6f99bd6d7a8c138"
    }
```

```diff
    contract L2ERC721Bridge (base:0x4200000000000000000000000000000000000014) [opstack/Layer2/L2ERC721Bridge] {
    +++ description: The L2ERC721Bridge contract is the main entry point to deposit or withdraw ERC721 tokens from L2 to L1. This contract can store any token.
      sourceHashes.1:
-        "0x5e60fa0150197ecbd302b46ad0cc0b6f3f024342d97f052ed2f9a8c2a6ed3846"
+        "0xe7457c0a0e9e7ba45f45fb369ff94f8a3613c4bb9083999a6eb18eaf6a077cdd"
    }
```

```diff
    contract L1Block (base:0x4200000000000000000000000000000000000015) [opstack/Layer2/L1Block] {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      sourceHashes.1:
-        "0x1d69ab3b3edee9b7eeccc72b0980f9041777fdc5f5224f97aa5e69f0a8b68c7c"
+        "0x399e57fff478211b47d61c5acb60592a4df8ffa5716959a1a6ee2ccabc44915e"
    }
```

```diff
    contract L2ToL1MessagePasser (base:0x4200000000000000000000000000000000000016) [opstack/Layer2/L2ToL1MessagePasser] {
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
      sourceHashes.1:
-        "0x362ef15b4c72a78e42b10222a63ec31da455fc051e5fc3e6bade09de4d19bdd9"
+        "0xa8bdac224f506426db48b13c4933c57cbe3d88178a3499712638d559204c5eaa"
    }
```

```diff
    contract OptimismMintableERC721Factory (base:0x4200000000000000000000000000000000000017) [opstack/Layer2/OptimismMintableERC721Factory] {
    +++ description: Factory contract to create bridge compliant ERC721 IOU token representations of bridged L1 ERC721 tokens.
      sourceHashes.1:
-        "0x8dc81ca02eba8fc262038825d8c633ed5542af30e92e629f65787cf7161c0b69"
+        "0x889f9ffc10090c8df747b3523aa4fde7bcc0aade333f7ddabece6b3f005a2e80"
    }
```

```diff
    contract BaseFeeVault (base:0x4200000000000000000000000000000000000019) [opstack/Layer2/BaseFeeVault] {
    +++ description: Collects EIP-1559 base fees, which are withdrawable to the FeesCollector on L1.
      sourceHashes.1:
-        "0x0834e3a66bf6d3446ab3f5e42dde52e5ce5072d98b3b4a7e049ca96280b9f635"
+        "0x6984953cd11a9b147f3a7fbf655a7d6046b30101f3e0893c6f6d24df3c437faa"
    }
```

```diff
    contract L1FeeVault (base:0x420000000000000000000000000000000000001A) [opstack/Layer2/L1FeeVault] {
    +++ description: Collects the L1 portion of the L2 transaction fees, which are withdrawable to the FeesCollector on L1.
      sourceHashes.1:
-        "0x2bbc4761e06b3858a304723900de8a855d85d9eb247116f2315f3714a47ad71b"
+        "0x4a4c92d8fcf0087704a0745d2ea7824a9670e30bd16ffc8cb6ef253417eb0842"
    }
```

```diff
    contract SchemaRegistry (base:0x4200000000000000000000000000000000000020) [opstack/Layer2/SchemaRegistry] {
    +++ description: Contracts to register schemas for the Ethereum Attestation Service (EAS).
      sourceHashes.1:
-        "0x612d21c1676a505153f40dceb55f1251798affb5ed211cfc9c00efa2a51fcbfd"
+        "0xc94799f3b35c3dedb3578da655614d2690e56477b3e176966113bbf06888e05d"
    }
```

```diff
    contract EAS (base:0x4200000000000000000000000000000000000021) [opstack/Layer2/EAS] {
    +++ description: Contract containing the main logic for the Ethereum Attestation Service (EAS).
      sourceHashes.1:
-        "0x662edc082d445c579bb50a631e8c4137c8d9d9016da29683e3f1ccf24b835092"
+        "0x22dcc9bc6d8b0463159f8a96f6f2ee61c897a8ae5e1b684e38e74e2b25b48e66"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x25bad2bdb7df4347412a48e271dea1489299460192b43b8ca52ed191b4940992"
+        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
    }
```

```diff
    contract Base Multisig 1 (eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      sourceHashes.0:
-        "0xd9838f1f137bd5397f583f33c414ec9c0fc3dc69401213fae0f09c36d4ac8e47"
+        "0x16701fcaa0e04e5481701a81736e7c8ee2c8aa32da272bf74e0589e6a90c3615"
    }
```

```diff
    contract Base Security Council (eth:0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract DelayedWETH (eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x6ad951c662b7a889a64dd91252b0b8bc9694fd4df15a08bdec6693673a44dda1"
+        "0xee6bf3279fe5b849ed7e945391e2f05982b56336bdd0c0764e365d9efe3a70b9"
    }
```

```diff
    contract L1StandardBridge (eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x0114d3af66179d6404d14360203dc6bcf404f23e2db4ee1b5848e923e131bc00"
+        "0xcacd38e7b52353ad3463da40b7e7a29b028f95500a82590d2b8f8ffd26b83f6d"
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x0fdb3ea7873ad716dd0f5f9d2fdbab989f3b308066977be182ddc31d150e12f5"
+        "0x8f21dbc160582c568a2a925ddad1b2bb889a9f72bac2067c6e72d43b662ef538"
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      sourceHashes.1:
-        "0x3410684a7a8c16c4f87db990b834ce7c3be33136857c103791b132b824bfd951"
+        "0x7883f2d27d696b1fa6259a97c561d651493c2c1324e9646e04dba10adcfd8a21"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x282b981348a4ab1395edfcf6b2e0eeb3e9cfa9df3decce6b4d2cdd480825613d"
+        "0xc36a2d08c78e94899e169e68b8ae59394b021eb370f8b104550c3892e4ca8cad"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x608d94945A64503E642E6370Ec598e519a2C1E53) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x75cd470a9d1c1afc343b599b1c14731f55bb36fe8a4e844ddb88a0b791918795"
+        "0x1f65fda230b6d0df44e466b06418b2e12a401ef82c07521ad18d2f4ae6c70fb2"
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0xff203abbbb6edba7fff3caefb2752c4e7b786992b19c4f0f8ab568bc0a5fbf04"
+        "0x4a578c18a0b50fb7778c6a6b805dcb18427478d4002c8f7f28c2146dcfbf3a33"
    }
```

```diff
    contract DelayedWETH (eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x6ad951c662b7a889a64dd91252b0b8bc9694fd4df15a08bdec6693673a44dda1"
+        "0xee6bf3279fe5b849ed7e945391e2f05982b56336bdd0c0764e365d9efe3a70b9"
    }
```

```diff
    contract FaultDisputeGame (eth:0x6dDBa09bc4cCB0D6Ca9Fc5350580f74165707499) [opstack/FaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      sourceHashes.0:
-        "0x127a5a9b6364f01a1835b317e119b9e894fc7eedf3e9a939569f741f74378a8f"
+        "0x2987fcaf908b3baa0ae4ff6ad30ef75935c87c0b317ba03f034967803c7778ca"
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xe6e96ed1643d7aa0bde96b58e278bd6716600479c36623c8cbca4da634304c97"
+        "0x05f19560cc64e41a40dcb3e2efd7011156ab03192fcc0bfadffccd4019c99e8e"
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xfa9c986019a03bd66efb7584a7064e708f6fb71956643a9d4daa2c0972a29c03"
+        "0x1f2c13ad1144ce6548e578b834c33b0d65b1564aeb0d5c708ed4e7fb50535cc6"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      sourceHashes.1:
-        "0xa1c629e3a86e4cba49482956c04d921b52551c4ee9833ddda7e44ca155bc6cab"
+        "0xfdabc8b9b4db9b7aa78227b26e936abaf24f058502b96e8d9a293d49b1e89b47"
    }
```

```diff
    contract Base Coordinator Multisig (eth:0x9855054731540A48b28990B63DcF4f33d8AE46A1) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract wstETHEscrow (eth:0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) [lido/L1ERC20TokenBridge] {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      sourceHashes.1:
-        "0xc4b0423b7d0fcada3862027e805c2fc79676feb6f4bc3978e5a86b390bfd7be3"
+        "0x40e05a5687c31241ba914eeb7831d870e410c699c2cc59094759947e8d4148fa"
    }
```

```diff
    contract SkyLink Bridge (eth:0xA5874756416Fa632257eEA380CAbd2E87cED352A) [N/A] {
    +++ description: Custom bridge for USDS and sUSDS managed by Sky governance.
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
    }
```

```diff
    contract SuperchainConfig (eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c) [opstack/SuperchainConfig_base] {
    +++ description: Base's own SuperchainConfig, used to manage pause states for the Base chain. The guardian and incident responder roles are immutable and set at construction time. The guardian can pause, unpause, and extend pauses, while the incident responder can only pause. Each pause automatically expires after 3 months.
      sourceHashes.1:
-        "0x96cc0e27c01fa6d20f27d851526b1c6c638f8051e7951254dabb531bed30d6d5"
+        "0x90c9d86019dbb1478cc3800cbd0ff9e6716aa05485a870ab6624490ce3739ee8"
    }
```

Generated with discovered.json: 0x9cb7dd088b7e3153e6d23b2dd055bb47d04b6bd9

# Diff at Tue, 05 May 2026 10:21:59 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1775028919
- current timestamp: 1775028919

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775028919 (main branch discovery), not current.

```diff
    contract FeeDisburser (base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA) {
    +++ description: Contract used to disburse funds from system FeeVault contracts, shares revenue with Optimism and bridges the rest of funds to L1.
      deployerAddress:
+        "base:0x0cF966857325db9a9B4dada66e80cE581C18Aca1"
    }
```

```diff
    contract L2CrossDomainMessenger (base:0x4200000000000000000000000000000000000007) {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L2StandardBridge (base:0x4200000000000000000000000000000000000010) {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SequencerFeeVault (base:0x4200000000000000000000000000000000000011) {
    +++ description: Collects the sequencer fees, which are withdrawable to the FeesCollector on L1.
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OptimismMintableERC20Factory (base:0x4200000000000000000000000000000000000012) {
    +++ description: Factory contract to create bridge compliant ERC20 IOU token representations of bridged L1 ERC20 tokens.
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1BlockNumber (base:0x4200000000000000000000000000000000000013) {
    +++ description: Simple contract that returns the latest L1 block number.
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L2ERC721Bridge (base:0x4200000000000000000000000000000000000014) {
    +++ description: The L2ERC721Bridge contract is the main entry point to deposit or withdraw ERC721 tokens from L2 to L1. This contract can store any token.
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1Block (base:0x4200000000000000000000000000000000000015) {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L2ToL1MessagePasser (base:0x4200000000000000000000000000000000000016) {
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OptimismMintableERC721Factory (base:0x4200000000000000000000000000000000000017) {
    +++ description: Factory contract to create bridge compliant ERC721 IOU token representations of bridged L1 ERC721 tokens.
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ProxyAdmin (base:0x4200000000000000000000000000000000000018) {
    +++ description: None
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract BaseFeeVault (base:0x4200000000000000000000000000000000000019) {
    +++ description: Collects EIP-1559 base fees, which are withdrawable to the FeesCollector on L1.
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1FeeVault (base:0x420000000000000000000000000000000000001A) {
    +++ description: Collects the L1 portion of the L2 transaction fees, which are withdrawable to the FeesCollector on L1.
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SchemaRegistry (base:0x4200000000000000000000000000000000000020) {
    +++ description: Contracts to register schemas for the Ethereum Attestation Service (EAS).
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract EAS (base:0x4200000000000000000000000000000000000021) {
    +++ description: Contract containing the main logic for the Ethereum Attestation Service (EAS).
      deployerAddress:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ProxyAdmin (eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      deployerAddress:
+        "eth:0x6606D3c20CC94cc7aA1D430C0E83a5129976153A"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0x6606D3c20CC94cc7aA1D430C0E83a5129976153A"
    }
```

```diff
    contract Base Multisig 1 (eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      deployerAddress:
+        "eth:0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract Base Security Council (eth:0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd) {
    +++ description: None
      deployerAddress:
+        "eth:0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc"
    }
```

```diff
    contract DelayedWETH (eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
+        "eth:0x1841CB3C2ce6870D0417844C817849da64E6e937"
    }
```

```diff
    contract L1StandardBridge (eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x6606D3c20CC94cc7aA1D430C0E83a5129976153A"
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
+        "eth:0x4B7FcC44F12b1F7A61D0E5f34521cF37E38e23E5"
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      deployerAddress:
+        "eth:0x6606D3c20CC94cc7aA1D430C0E83a5129976153A"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
+        "eth:0x926E9595fb147A376800022a554C8c05444EB658"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x6606D3c20CC94cc7aA1D430C0E83a5129976153A"
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract DelayedWETH (eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
+        "eth:0x1841CB3C2ce6870D0417844C817849da64E6e937"
    }
```

```diff
    contract FaultDisputeGame (eth:0x6dDBa09bc4cCB0D6Ca9Fc5350580f74165707499) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      deployerAddress:
+        "eth:0x926E9595fb147A376800022a554C8c05444EB658"
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0x6606D3c20CC94cc7aA1D430C0E83a5129976153A"
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      deployerAddress:
+        "eth:0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
    }
```

```diff
    contract Escrow (eth:0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3) {
    +++ description: Simple escrow that accepts tokens and allows to configure permissioned addresses that can access the tokens.
      deployerAddress:
+        "eth:0x54eAde20f7DD1A67624626A3DB9408185eD0039e"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0x6606D3c20CC94cc7aA1D430C0E83a5129976153A"
    }
```

```diff
    contract AddressManager (eth:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x6606D3c20CC94cc7aA1D430C0E83a5129976153A"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      deployerAddress:
+        "eth:0x1841CB3C2ce6870D0417844C817849da64E6e937"
    }
```

```diff
    contract Base Coordinator Multisig (eth:0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      deployerAddress:
+        "eth:0xf9e320f3dA12E68af219d9E2A490Dd649f6B177c"
    }
```

```diff
    contract wstETHEscrow (eth:0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      deployerAddress:
+        "eth:0xfa8123fE01e71ec5e749b66B71821B4Ee2BA4Ed2"
    }
```

```diff
    contract SkyLink Bridge (eth:0xA5874756416Fa632257eEA380CAbd2E87cED352A) {
    +++ description: Custom bridge for USDS and sUSDS managed by Sky governance.
      deployerAddress:
+        "eth:0x54eAde20f7DD1A67624626A3DB9408185eD0039e"
    }
```

```diff
    contract SuperchainConfig (eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c) {
    +++ description: Base's own SuperchainConfig, used to manage pause states for the Base chain. The guardian and incident responder roles are immutable and set at construction time. The guardian can pause, unpause, and extend pauses, while the incident responder can only pause. Each pause automatically expires after 3 months.
      deployerAddress:
+        "eth:0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc"
    }
```

Generated with discovered.json: 0x9c517e0124bac89a5dcd0287da1df6bb1bdf52b3

# Diff at Wed, 01 Apr 2026 07:37:03 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@f7ea9128001c4f5cbcec9e8c1da7ffb72aff3ffe block: 1774387648
- current timestamp: 1775028919

## Description

Gas parameter changes: daFootprintGasScalar increased, eip1559Denominator lowered from 125 to 100 and eip1559Elasticity from 6 to 5 for quicker L2 fee adjustments.

## Watched changes

```diff
    contract L1Block (base:0x4200000000000000000000000000000000000015) {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      values.daFootprintGasScalar:
-        139
+        148
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.daFootprintGasScalar:
-        139
+        148
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
-        125
+        100
      values.eip1559Elasticity:
-        6
+        5
    }
```

Generated with discovered.json: 0x5591a3365d8cc9d0d9e1d61949f341ce62f8e615

# Diff at Tue, 24 Mar 2026 21:28:34 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5f335de80b3c24849b3bcc1271bae84dc6e931f7 block: 1773160404
- current timestamp: 1774387648

## Description

FeeDisburser implementation upgraded (base:0xDa70b4cd0Cd8193f665A7D49CeFD5f79F11FCc75 → base:0x72984FeF9c2123eBB66912CeAB9e47C5E9B738e6). The only code change is the version string from `1.0.0` to `1.0.0+fee-vault-withdraw-compat`, indicating compatibility with a new FeeVault withdrawal interface. No functional changes to the contract logic. [Diff](https://disco.l2beat.com/diff/base:0xDa70b4cd0Cd8193f665A7D49CeFD5f79F11FCc75/base:0x72984FeF9c2123eBB66912CeAB9e47C5E9B738e6)

## Watched changes

```diff
    contract FeeDisburser (base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA) {
    +++ description: Contract used to disburse funds from system FeeVault contracts, shares revenue with Optimism and bridges the rest of funds to L1.
      sourceHashes.1:
-        "0x9e4d8a31512b7aaafcbf23f817cbdc9bbe404a0fa262aaf98220120c52fde7cb"
+        "0x3191b674fc342aed9eded2ad3c79eead2fb38e8a2b0589a8ec5058dadfe2d5be"
      values.$implementation:
-        "base:0xDa70b4cd0Cd8193f665A7D49CeFD5f79F11FCc75"
+        "base:0x72984FeF9c2123eBB66912CeAB9e47C5E9B738e6"
      values.$pastUpgrades.2:
+        ["2026-03-13T21:06:31.000Z","0x68c2a1b66361dcb9ec2f8b1fe26ae275021b6d78751d0577fc0bd410dfd47518",["base:0x72984FeF9c2123eBB66912CeAB9e47C5E9B738e6"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "1.0.0"
+        "1.0.0+fee-vault-withdraw-compat"
      implementationNames.base:0xDa70b4cd0Cd8193f665A7D49CeFD5f79F11FCc75:
-        "FeeDisburser"
      implementationNames.base:0x72984FeF9c2123eBB66912CeAB9e47C5E9B738e6:
+        "FeeDisburser"
    }
```

## Source code changes

```diff
.../base/{.flat@1773160404 => .flat}/FeeDisburser/FeeDisburser.sol    | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
```

Generated with discovered.json: 0x29f8c3eeca9cab5e3e253c55ad66a37fa4b5dd30

# Diff at Wed, 04 Mar 2026 20:35:16 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1f42a041d14cb36a5f8712dbec0c3046cea37573 block: 1772198381
- current timestamp: 1772656450

## Description

Base decouples from the shared Optimism SuperchainConfig (`0x95703e...`) and deploys its own SuperchainConfig v2.5.0 at `0xb535ff7F118260a952CE65e7fF41B1743De8EE6c`. Compared to the previous v2.4.0, the new version adds an immutable incident responder role (Base Multisig 1) and makes the guardian immutable in the constructor. All L1 contracts (OptimismPortal2, L1StandardBridge, L1ERC721Bridge, L1CrossDomainMessenger, AnchorStateRegistry, DelayedWETH x2) now reference the new SuperchainConfig.

Guardian changed from Optimism Guardian Multisig (`0x09f7150D...`) to Base Governance Multisig (`0x7bB41C3...`). All Optimism shared governance contracts removed from discovery scope (SuperchainProxyAdmin, SuperchainProxyAdminOwner, OpFoundationUpgradeSafe, OpFoundationOperationsSafe, Optimism Security Council, LivenessModule, LivenessGuard, DeputyPauseModule, SaferSafes).

SystemConfig upgraded from v3.13.1 to v3.13.2 — implementation change is only a ReinitializableBase version bump from 3 to 4. The reinit sets new runtime values (guardian, superchainConfig now point to Base's own contracts). [Diff](https://disco.l2beat.com/diff/eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2/eth:0x0507Aaa21c678976FCdC7e804836ACd6ebc17a44)

FeeDisburser upgraded (impl `0x45969D...` → `0xDa70b4...`), removing on-chain Optimism revenue sharing (previously 2.5% gross / 15% net to OPTIMISM_WALLET). Now bridges 100% of collected fees to L1_WALLET. Revenue sharing likely moved off-chain or to a different mechanism. [Diff](https://disco.l2beat.com/diff/base:0x45969D00739d518f0Dde41920B67cE30395135A0/base:0xDa70b4cd0Cd8193f665A7D49CeFD5f79F11FCc75)

Pause mechanics: the Incident Responder (Base Multisig 1, 3/13) can trigger a single pause lasting up to 3 months. It cannot unpause, extend, or re-pause after expiry — only the Guardian (Base Governance Multisig, 2/2) can do that. The Guardian can extend pauses indefinitely. This prevents the operator from permanently censoring withdrawals without Security Council approval.

Base Security Council threshold increased from 7/10 to 8/11 (new member added). The upgrade path changed from 3 parties (Coordinator + SC + OP Foundation) to 2 parties (Coordinator 3/6 + SC 8/11), with an effective entity-level quorum of 9/12 (75%). The Coordinator Multisig absorbed the old Base Multisig 2 members directly (same 6 EOAs) and the OP Foundation was removed as a signer on the Governance Multisig.

## Watched changes

```diff
    contract FeeDisburser (base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA) {
    +++ description: Contract used to disburse funds from system FeeVault contracts, shares revenue with Optimism and bridges the rest of funds to L1.
      sourceHashes.1:
-        "0x62c0410a08a90b339fd9d345a563e2f93aa3afb72082cb32c23ab6dee23706ed"
+        "0x9e4d8a31512b7aaafcbf23f817cbdc9bbe404a0fa262aaf98220120c52fde7cb"
      values.$implementation:
-        "base:0x45969D00739d518f0Dde41920B67cE30395135A0"
+        "base:0xDa70b4cd0Cd8193f665A7D49CeFD5f79F11FCc75"
      values.$pastUpgrades.1:
+        ["2026-03-03T17:36:17.000Z","0x055b31e8fb8689e5e72d9c41c1c38b5a165fd145aa76bf118194f86a066d0650",["base:0xDa70b4cd0Cd8193f665A7D49CeFD5f79F11FCc75"]]
      values.$upgradeCount:
-        1
+        2
      values.BASIS_POINT_SCALE:
-        10000
      values.OPTIMISM_GROSS_REVENUE_SHARE_BASIS_POINTS:
-        250
      values.OPTIMISM_NET_REVENUE_SHARE_BASIS_POINTS:
-        1500
      values.OPTIMISM_WALLET:
-        "base:0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05"
      values.version:
+        "1.0.0"
      implementationNames.base:0x45969D00739d518f0Dde41920B67cE30395135A0:
-        "FeeDisburser"
      implementationNames.base:0xDa70b4cd0Cd8193f665A7D49CeFD5f79F11FCc75:
+        "FeeDisburser"
    }
```

```diff
-   Status: DELETED
    contract GnosisSafeL2 (base:0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05)
    +++ description: None
```

```diff
-   Status: DELETED
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748)
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
```

```diff
    contract ProxyAdmin (eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c","role":"admin"}
    }
```

```diff
-   Status: DELETED
    contract Optimism Guardian Multisig (eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2)
    +++ description: None
```

```diff
    contract Base Multisig 1 (eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"guard","from":"eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c","role":".INCIDENT_RESPONDER"}
    }
```

```diff
    contract Base Security Council (eth:0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd) {
    +++ description: None
      values.$members.0:
+        "eth:0xbDE1845c879942fC326F247Ad708677733Dd5594"
      values.$threshold:
-        7
+        8
      values.multisigThreshold:
-        "7 of 10 (70%)"
+        "8 of 11 (73%)"
    }
```

```diff
-   Status: DELETED
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25)
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
```

```diff
    contract DelayedWETH (eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.config:
-        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c"
    }
```

```diff
    contract L1StandardBridge (eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.superchainConfig:
-        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c"
    }
```

```diff
-   Status: DELETED
    contract GnosisSafe (eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      values.guardian:
-        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      values.superchainConfig:
-        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c"
    }
```

```diff
-   Status: DELETED
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04)
    +++ description: None
```

```diff
-   Status: DELETED
    contract SuperchainProxyAdminOwner (eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A)
    +++ description: None
```

```diff
    contract L1ERC721Bridge (eth:0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.superchainConfig:
-        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c"
    }
```

```diff
    contract DelayedWETH (eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.config:
-        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c"
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x86dc9ef5cbf4cc436d50678ad7b2abbf9cc1905641ebbeccddbf1adf9b724403"
+        "0xe6e96ed1643d7aa0bde96b58e278bd6716600479c36623c8cbca4da634304c97"
      values.$implementation:
-        "eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2"
+        "eth:0x0507Aaa21c678976FCdC7e804836ACd6ebc17a44"
      values.$pastUpgrades.14:
+        ["2026-03-03T17:30:59.000Z","0xa2dc938704977d2f3d0765832e79e1239d97aa6912efadc21a9705ef7dca42eb",["eth:0x0507Aaa21c678976FCdC7e804836ACd6ebc17a44"]]
      values.$upgradeCount:
-        14
+        15
      values.guardian:
-        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      values.initVersion:
-        3
+        4
      values.superchainConfig:
-        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c"
      values.version:
-        "3.13.1"
+        "3.13.2"
      implementationNames.eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2:
-        "SystemConfig"
      implementationNames.eth:0x0507Aaa21c678976FCdC7e804836ACd6ebc17a44:
+        "SystemConfig"
    }
```

```diff
-   Status: DELETED
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754)
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      values.$members.1:
-        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd"
      receivedPermissions.0:
+        {"permission":"guard","from":"eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c","role":".guardian"}
      receivedPermissions.12:
+        {"permission":"upgrade","from":"eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c","role":"admin","via":[{"address":"eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
    }
```

```diff
-   Status: DELETED
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92)
    +++ description: None
```

```diff
    contract L1CrossDomainMessenger (eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.superchainConfig:
-        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      values.superchainConfig:
-        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c"
    }
```

```diff
-   Status: DELETED
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
```

```diff
    contract Base Coordinator Multisig (eth:0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      values.$members.0:
+        "eth:0xf9e320f3dA12E68af219d9E2A490Dd649f6B177c"
      values.$members.1:
+        "eth:0xB011a32ED8b4F70D9943A2199F539bbeCd7b62F7"
      values.$members.2:
+        "eth:0x3Dad2200849925Bb46d9bF05aFa5f7F213F4c18E"
      values.$members.3:
+        "eth:0x1c870776B168A9ffAE80c51f050C611eDd246741"
      values.$members.0:
-        "eth:0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd"
+        "eth:0x3cd692eCE8b6573A2220ae00d0dEb98f0DfFA9a1"
      values.$members.1:
-        "eth:0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110"
+        "eth:0x6CD3850756b7894774Ab715D136F9dD02837De50"
      values.$threshold:
-        2
+        3
      values.multisigThreshold:
-        "2 of 2 (100%)"
+        "3 of 6 (50%)"
    }
```

```diff
-   Status: DELETED
    contract OpFoundationOperationsSafe (eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A)
    +++ description: None
```

```diff
-   Status: DELETED
    contract Base Multisig 2 (eth:0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110)
    +++ description: None
```

```diff
-   Status: DELETED
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a)
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
```

```diff
-   Status: DELETED
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03)
    +++ description: None
```

```diff
-   Status: DELETED
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (eth:0xb535ff7F118260a952CE65e7fF41B1743De8EE6c)
    +++ description: Base's own SuperchainConfig, used to manage pause states for the Base chain. The guardian and incident responder roles are immutable and set at construction time. The guardian can pause, unpause, and extend pauses, while the incident responder can only pause. Each pause automatically expires after 3 months.
```

## Source code changes

```diff
.../dev/null                                       |  152 -
 .../AddressManager.sol}                            |    0
 .../Base Multisig 2/Safe.sol => /dev/null          | 1088 ------
 .../Base Multisig 2/SafeProxy.p.sol => /dev/null   |   37 -
 .../DeputyPauseModule.sol => /dev/null             | 1305 --------
 .../FeeDisburser/FeeDisburser.sol                  |  985 +++---
 .../GnosisSafe/GnosisSafe.sol => /dev/null         |  953 ------
 .../GnosisSafe/GnosisSafeProxy.p.sol => /dev/null  |   35 -
 .../GnosisSafeL2/GnosisSafeL2.sol => /dev/null     | 1032 ------
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 .../LivenessGuard.sol => /dev/null                 |  582 ----
 .../LivenessModule.sol => /dev/null                |  258 --
 .../Proxy.p.sol => /dev/null                       |   39 -
 .../Safe.sol => /dev/null                          | 1088 ------
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 .../OpFoundationUpgradeSafe/Safe.sol => /dev/null  | 1088 ------
 .../GnosisSafe.sol => /dev/null                    |  953 ------
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 .../GnosisSafe.sol => /dev/null                    |  953 ------
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 .../.flat@1772198381/SaferSafes.sol => /dev/null   | 3535 --------------------
 .../SuperchainConfig/Proxy.p.sol                   |   17 +-
 .../SuperchainConfig/SuperchainConfig.sol          |  409 +--
 .../SuperchainProxyAdmin.sol => /dev/null          |  298 --
 .../GnosisSafe.sol => /dev/null                    |  953 ------
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 .../SystemConfig/SystemConfig.sol                  |    9 +-
 27 files changed, 455 insertions(+), 15489 deletions(-)
```

Generated with discovered.json: 0x265e940ca2444d20ae88c6477f97e2284c2a3e45

# Diff at Fri, 27 Feb 2026 13:20:57 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@17ff9ba367ef55b34e16f082bde7902f4760911e block: 1771857552
- current timestamp: 1772198381

## Description

Optimism Security Council: 2 members replaced.

## Watched changes

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      values.$members.0:
-        "eth:0x07dC0893cAfbF810e3E72505041f2865726Fd073"
+        "eth:0xE61F12136bA47De67D15a1D59fE2f383ec5176aE"
      values.$members.2:
-        "eth:0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
+        "eth:0x5c1f9E9384Ca9fE0499277F6a015a2ac0A317a81"
    }
```

Generated with discovered.json: 0x4ee1f3fb8b064042f6b9508f7739c927e7dea4b4

# Diff at Mon, 23 Feb 2026 14:40:22 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@223ad9100b05447b13e88b350a283f0fcdd967a4 block: 1770994155
- current timestamp: 1771857552

## Description

SystemConfig minBaseFee increased from 2,000,000 to 5,000,000 (2.5x increase).

## Watched changes

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.minBaseFee:
-        2000000
+        5000000
    }
```

Generated with discovered.json: 0xa46e06817bdd23a01cfdc26ceac7ccdae4872b35

# Diff at Fri, 13 Feb 2026 14:50:21 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@e1a04313e06de62db68bde894bcda2e7a6630a45 block: 1770329869
- current timestamp: 1770994155

## Description

OP Contracts Upgrade 18 (op-contracts/v6.0.0). Same implementations as OP Mainnet.

OptimismPortal2 v5.1.1→v5.2.0: adds Custom Gas Token safety guards preventing ETH value operations in CGT mode. ([diff](https://disco.l2beat.com/diff/eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202/eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B))

AnchorStateRegistry v3.5.0→v3.7.0: adds safe re-initialization guard for retirementTimestamp and a new getStartingAnchorRoot() getter. ([diff](https://disco.l2beat.com/diff/eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E/eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5))

SystemConfig v3.11.0→v3.13.1: adds DelayedWETH storage slot, setBatcherHash(address) convenience setter, and isCustomGasToken() legacy getter. ([diff](https://disco.l2beat.com/diff/eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED/eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2))

DisputeGameFactory v1.3.0→v1.4.0: cloning logic now embeds gameType in clone bytecode when gameArgs are present. ([diff](https://disco.l2beat.com/diff/eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50/eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c))

New PermissionedDisputeGameV2 and FaultDisputeGameV2 move game parameters (VM, WETH, anchor registry, etc.) from constructor immutables into clone bytecode, allowing the factory to configure per-clone without separate implementations.

## Watched changes

```diff
    contract OptimismMintableERC20Factory (eth:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades.5:
+        ["2026-02-10T16:49:59.000Z","0x7407256ae44170125b2d82c71f0d03cb6ade3c2268e8cd33dcb07fe259fbfd0b",["eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"]]
      values.$upgradeCount:
-        5
+        6
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x19f3f7c7ee3977705261bfb86f826d5f97b885796f2246be7cc3e815c3e95dca"
+        "0x0fdb3ea7873ad716dd0f5f9d2fdbab989f3b308066977be182ddc31d150e12f5"
      values.$implementation:
-        "eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"
+        "eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c"
      values.$pastUpgrades.4:
+        ["2026-02-10T16:49:59.000Z","0x7407256ae44170125b2d82c71f0d03cb6ade3c2268e8cd33dcb07fe259fbfd0b",["eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c"]]
      values.$upgradeCount:
-        4
+        5
      values.challengerFromDGF:
-        "UNRESOLVED"
+        "eth:0x8Ca1E12404d16373Aef756179B185F27b2994F3a"
+++ severity: HIGH
      values.gameImpls.0:
-        "eth:0x979Cb7E329bA213fB9d6c5F7771eC6a3109BDC93"
+        "eth:0x6dDBa09bc4cCB0D6Ca9Fc5350580f74165707499"
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x6f8c1Ea88CB410571739d36EB00811B250574cB2"
+        "eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A"
      values.proposerFromDGF:
-        "UNRESOLVED"
+        "eth:0x642229f238fb9dE03374Be34B0eD8D9De80752c5"
      values.version:
-        "1.3.0"
+        "1.4.0"
      values.wethFromDGF:
-        "UNRESOLVED"
+        "eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D"
      implementationNames.eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50:
-        "DisputeGameFactory"
      implementationNames.eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c:
+        "DisputeGameFactory"
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      sourceHashes.1:
-        "0xec3fef2865ee3bd465fea37851bfc490f143eba36d1e45d220832d39770aa8f2"
+        "0x3410684a7a8c16c4f87db990b834ce7c3be33136857c103791b132b824bfd951"
      values.$implementation:
-        "eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"
+        "eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B"
      values.$pastUpgrades.9:
+        ["2026-02-10T16:49:59.000Z","0x7407256ae44170125b2d82c71f0d03cb6ade3c2268e8cd33dcb07fe259fbfd0b",["eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B"]]
      values.$upgradeCount:
-        9
+        10
      values.version:
-        "5.1.1"
+        "5.2.0"
      implementationNames.eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202:
-        "OptimismPortal2"
      implementationNames.eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B:
+        "OptimismPortal2"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.7:
+        ["2026-02-10T16:49:59.000Z","0x7407256ae44170125b2d82c71f0d03cb6ade3c2268e8cd33dcb07fe259fbfd0b",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$upgradeCount:
-        7
+        8
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x6f8c1Ea88CB410571739d36EB00811B250574cB2)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x09e12b8c0307a4da75a8b84ed7c88ced81e386ec09025ec5b36873b4f69614d0"
+        "0x86dc9ef5cbf4cc436d50678ad7b2abbf9cc1905641ebbeccddbf1adf9b724403"
      values.$implementation:
-        "eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"
+        "eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2"
      values.$pastUpgrades.13:
+        ["2026-02-10T16:49:59.000Z","0x7407256ae44170125b2d82c71f0d03cb6ade3c2268e8cd33dcb07fe259fbfd0b",["eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2"]]
      values.$upgradeCount:
-        13
+        14
      values.getAddresses.delayedWETH:
+        "eth:0x0000000000000000000000000000000000000000"
      values.version:
-        "3.11.0"
+        "3.13.1"
      values.DELAYED_WETH_SLOT:
+        "0x51547f31a231e1007dca33017faa3da20d959b95087c588a7768bfb922fd58ff"
      values.delayedWETH:
+        "eth:0x0000000000000000000000000000000000000000"
      values.isCustomGasToken:
+        false
      implementationNames.eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED:
-        "SystemConfig"
      implementationNames.eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2:
+        "SystemConfig"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.8:
+        ["2026-02-10T16:49:59.000Z","0x7407256ae44170125b2d82c71f0d03cb6ade3c2268e8cd33dcb07fe259fbfd0b",["eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"]]
      values.$upgradeCount:
-        8
+        9
    }
```

```diff
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      sourceHashes.1:
-        "0x1601463fd2e47d8994c28a90b556c6933f38e8685214f702dc41a5ae08d9787c"
+        "0xa1c629e3a86e4cba49482956c04d921b52551c4ee9833ddda7e44ca155bc6cab"
      values.$implementation:
-        "eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E"
+        "eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5"
      values.$pastUpgrades.1:
+        ["2026-02-10T16:49:59.000Z","0x7407256ae44170125b2d82c71f0d03cb6ade3c2268e8cd33dcb07fe259fbfd0b",["eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "3.5.0"
+        "3.7.0"
      values.getStartingAnchorRoot:
+        {"root":"0x9a37fe32cd2b49385bec0236b7b5c2177e71176bb306d19a49a8a77651ce2cd0","l2SequenceNumber":36233266}
      implementationNames.eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E:
-        "AnchorStateRegistry"
      implementationNames.eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5:
+        "AnchorStateRegistry"
    }
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (eth:0x979Cb7E329bA213fB9d6c5F7771eC6a3109BDC93)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (eth:0x6dDBa09bc4cCB0D6Ca9Fc5350580f74165707499)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  24 +-
 .../DisputeGameFactory/DisputeGameFactory.sol      |  56 ++--
 .../FaultDisputeGame.sol                           | 242 ++++++++-------
 .../OptimismPortal2/OptimismPortal2.sol            |  44 ++-
 .../PermissionedDisputeGame.sol                    | 340 +++++++++++----------
 .../SystemConfig/SystemConfig.sol                  |  40 ++-
 6 files changed, 441 insertions(+), 305 deletions(-)
```

Generated with discovered.json: 0x03aea88fb2472d0587a315f05e1cc64d801e8b36

# Diff at Fri, 13 Feb 2026 11:33:07 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@55ab80636f1e0c000e757a7a146f11035a19e9c0 block: 1770329869
- current timestamp: 1770329869

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1770329869 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.challengerFromDGF:
+        "UNRESOLVED"
      values.proposerFromDGF:
+        "UNRESOLVED"
      values.wethFromDGF:
+        "UNRESOLVED"
      usedTypes:
+        [{"typeCaster":"SliceAddress","arg":{"offset":124}},{"typeCaster":"SliceAddress","arg":{"offset":144}},{"typeCaster":"SliceAddress","arg":{"offset":72}}]
    }
```

Generated with discovered.json: 0x143adb58eef24c3c4934937d23aa0023585d310a

# Diff at Thu, 05 Feb 2026 22:18:56 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@79ed122ff93f3ecacc6642a02e5352d633b2da3b block: 1769272127
- current timestamp: 1770329869

## Description

SystemConfig EIP-1559 parameter update: `eip1559Denominator` increased from 50 to 125 (2.5x) and `minBaseFee` doubled from 1000000 to 2000000. The higher denominator means slower/smoother fee adjustments on L2, while the higher minimum base fee sets a new floor for transaction costs.

## Watched changes

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
-        50
+        125
      values.minBaseFee:
-        1000000
+        2000000
    }
```

Generated with discovered.json: 0xce1bcf83d4a15941a21ea5cdadff361cd8dc2c5d

# Diff at Mon, 26 Jan 2026 09:08:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@ac37c78dd7a10d019f852f76f0bb7435768a0edc block: 1766405804
- current timestamp: 1769272127

## Description

Gas parameter changes (daFootprintGasScalar, minBaseFee) on SystemConfig. GnosisSafe member rotation in base FeeDisburser admin. SaferSafes module (LivenessModule + TimelockGuard) added to OpFoundationUpgradeSafe and OpFoundationOperationsSafe. Timelock delays currently 0.

## Watched changes

```diff
    contract L1Block (base:0x4200000000000000000000000000000000000015) {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      values.daFootprintGasScalar:
-        325
+        139
    }
```

```diff
    contract GnosisSafeL2 (base:0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05) {
    +++ description: None
      values.$members.1:
-        "base:0x4d494C5F61b60752D3A10062276a0eFC22596151"
+        "base:0xe4149Acb6F5DA74b760a1007F05FB5514F3351ea"
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.daFootprintGasScalar:
-        325
+        139
      values.minBaseFee:
-        500000
+        1000000
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      values.GnosisSafe_modules.0:
+        "eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a"
    }
```

```diff
    contract OpFoundationOperationsSafe (eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      values.GnosisSafe_modules.0:
+        "eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a"
    }
```

```diff
+   Status: CREATED
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a)
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
```

## Source code changes

```diff
.../src/projects/base/.flat/SaferSafes.sol         | 3535 ++++++++++++++++++++
 1 file changed, 3535 insertions(+)
```

Generated with discovered.json: 0x14ace90c2e224e69046e314c458ade0dd7f007af

# Diff at Mon, 22 Dec 2025 12:18:06 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec298bd11932360ded4da7b1d8484fb988e7cc02 block: 1766048031
- current timestamp: 1766405804

## Description

fee market config changes.

## Watched changes

```diff
    contract L1Block (base:0x4200000000000000000000000000000000000015) {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      values.daFootprintGasScalar:
-        312
+        325
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.daFootprintGasScalar:
-        312
+        325
      values.eip1559Elasticity:
-        5
+        6
      values.minBaseFee:
-        200000
+        500000
    }
```

Generated with discovered.json: 0x0c83b76276c2fc8f2ccc88b513719dceb30815a8

# Diff at Thu, 18 Dec 2025 08:55:12 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6cd29a835d734750c830e20a8c0a6b2f1cef086b block: 1765550303
- current timestamp: 1766048031

## Description

upgrade to safe 1.4.1

## Watched changes

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
      values.$implementation:
-        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.VERSION:
-        "1.3.0"
+        "1.4.1"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    contract OpFoundationOperationsSafe (eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      sourceHashes.1:
-        "0x263aadde480629cd3ca5704cc7d4e7df809d437e68f8d9864039801ddf820367"
+        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
      values.$implementation:
-        "eth:0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.domainSeparator:
-        "0x4e6a6554de0308f5ece8ff736beed8a1b876d16f5c27cac8e466d7de0c703890"
+        "0x2e5ad244d335c45fbace4ebd1736b0fad81b01591a2819baedad311ead5bce76"
      values.getModules:
-        []
      values.NAME:
-        "Gnosis Safe"
      values.VERSION:
-        "1.1.1"
+        "1.4.1"
      values.getChainId:
+        1
      implementationNames.eth:0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F:
-        "GnosisSafe"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

## Source code changes

```diff
.../GnosisSafe.sol => /dev/null                    |  959 -----------------
 .../OpFoundationOperationsSafe/Safe.sol}           |  685 +++++++-----
 .../base/.flat/OpFoundationUpgradeSafe/Safe.sol    | 1088 ++++++++++++++++++++
 3 files changed, 1498 insertions(+), 1234 deletions(-)
```

Generated with discovered.json: 0x3776919069c1548f798ddd9ce74ff2e96b6d8cc3

# Diff at Fri, 12 Dec 2025 16:19:48 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d2235ef7f5c90cb4a3a617fea7d52a655dc22fa1 block: 1765358732
- current timestamp: 1765550303

## Description

Added game 42 to template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765358732 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game2000:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game42:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initBondGame42:
+        0
      fieldMeta.game2000:
+        {"severity":"HIGH"}
      fieldMeta.game42:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x872ecb267c1b71a6d66b32768056ca17ec9a69bd

# Diff at Thu, 11 Dec 2025 14:14:15 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f33847f925c13483ce2ffd9595b070f8d1c55730 block: 1765358732
- current timestamp: 1765358732

## Description

Config: remove challenger from template and move to config.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765358732 (main branch discovery), not current.

```diff
    EOA  (eth:0x642229f238fb9dE03374Be34B0eD8D9De80752c5) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"propose","from":"eth:0x6f8c1Ea88CB410571739d36EB00811B250574cB2","role":".proposer"}]
    }
```

```diff
    EOA  (eth:0x8Ca1E12404d16373Aef756179B185F27b2994F3a) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"challenge","from":"eth:0x6f8c1Ea88CB410571739d36EB00811B250574cB2","role":".challenger"}]
    }
```

Generated with discovered.json: 0x471641f72ce1ee37d4531f0a7761b0702566c9ce

# Diff at Wed, 10 Dec 2025 09:26:38 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@04275b546f812ce77c24c8dee6392da7b07741e9 block: 1764322933
- current timestamp: 1765358732

## Description

'Jovian' Upgrade + Fusaka Readiness: https://gov.optimism.io/t/upgrade-17-jovian-hardfork-and-fusaka-readiness/10400

Starting in Jovian, every non-deposit L2 tx gets a DA usage estimate and the block sums those up into a new resource called DA footprint. Each non-deposit tx compute daUsageEstimate using the Fjord linear model using the tx fastlzSize, and then multiply by the scalar (daFootprintGasScalar). The scalar essentially is a bytes-to-gas conversion factor, e.g. higher daFootprintGasScalar -> each estimated DA byte costs more footprint-gas -> stricter DA-per-block cap. In practice:
- blocks can become “DA-full” before they are “gas-full” (daFootprint(block) <= gasLimit)
- base fee now responds to DA-heavy blocks - base fee update uses gasMetered := max(gasUsed, blobGasUsed)
and Jovian repurposes blobGasUsed to store daFootprint
- DA-heavy transactions become pricier to include (DA-heavy blocks push gasMetered up, which pushes EIP-1559 base fee up, which feeds back into tx pricing)

L1Block - setL1BlockValuesJovian() that introduces daFootprintGasScalar  (400 default value)
https://disco.l2beat.com/diff/base:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12/base:0x3Ba4007f5C922FBb33C454B41ea7a1f11E83df2C

Already templatized (minimal diff):

OptimismMintableERC20Factory
https://disco.l2beat.com/diff/eth:0x5493f4677A186f64805fe7317D6993ba4863988F/eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB

L1StandardBridge
https://disco.l2beat.com/diff/eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb/eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A

DisputeGameFactory
https://disco.l2beat.com/diff/eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D/eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50

OptimismPortal2
https://disco.l2beat.com/diff/eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999/eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202

L1ERC721Bridge
https://disco.l2beat.com/diff/eth:0x7f1d12fB2911EB095278085f721e644C1f675696/eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9

SystemConfig
https://disco.l2beat.com/diff/eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557/eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED

L1CrossDomainMessenger
https://disco.l2beat.com/diff/eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6/eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0

## Watched changes

```diff
    contract L1Block (base:0x4200000000000000000000000000000000000015) {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      sourceHashes.1:
-        "0xb3745d52050d9a2c6bfa6e6e091bdfa43e7c87a22542aa276d323a29431ec108"
+        "0x1d69ab3b3edee9b7eeccc72b0980f9041777fdc5f5224f97aa5e69f0a8b68c7c"
      values.$implementation:
-        "base:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"
+        "base:0x3Ba4007f5C922FBb33C454B41ea7a1f11E83df2C"
      values.$pastUpgrades.2:
+        ["2025-12-02T16:00:01.000Z","0xcd60191626fa3124e7031235c52f0adf6be545ebbd7cf55641bd9dabcbedaf6a",["base:0x3Ba4007f5C922FBb33C454B41ea7a1f11E83df2C"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "1.6.0"
+        "1.7.0"
      values.daFootprintGasScalar:
+        312
      implementationNames.base:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12:
-        "L1Block"
      implementationNames.base:0x3Ba4007f5C922FBb33C454B41ea7a1f11E83df2C:
+        "L1Block"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
+        "0x25bad2bdb7df4347412a48e271dea1489299460192b43b8ca52ed191b4940992"
      values.$implementation:
-        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
+        "eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"
      values.$pastUpgrades.4:
+        ["2025-12-01T15:58:23.000Z","0x9b9aa2d8e857e1a28e55b124e931eac706b3ae04c1b33ba949f0366359860993",["eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"]]
      values.$upgradeCount:
-        4
+        5
      values.version:
-        "1.10.1"
+        "1.10.2"
      implementationNames.eth:0x5493f4677A186f64805fe7317D6993ba4863988F:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB:
+        "OptimismMintableERC20Factory"
    }
```

```diff
-   Status: DELETED
    contract MIPS (eth:0x07BABE08EE4D07dBA236530183B24055535A7011)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract L1StandardBridge (eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x29b630d028d2dfddff75dc128b41ae51836c874dcd31a62c9d7313599e6261fb"
+        "0x0114d3af66179d6404d14360203dc6bcf404f23e2db4ee1b5848e923e131bc00"
      values.$implementation:
-        "eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb"
+        "eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"
      values.version:
-        "2.7.0"
+        "2.8.0"
      implementationNames.eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb:
-        "L1StandardBridge"
      implementationNames.eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A:
+        "L1StandardBridge"
    }
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x93342e3d1e616bd6c727a5f73b09c0811bdab764dc9ad7346278593fb66b3689"
+        "0x19f3f7c7ee3977705261bfb86f826d5f97b885796f2246be7cc3e815c3e95dca"
      values.$implementation:
-        "eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"
+        "eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"
      values.$pastUpgrades.3:
+        ["2025-12-01T15:58:23.000Z","0x9b9aa2d8e857e1a28e55b124e931eac706b3ae04c1b33ba949f0366359860993",["eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"]]
      values.$upgradeCount:
-        3
+        4
+++ severity: HIGH
      values.gameImpls.0:
-        "eth:0xe4066890367BF8A51d58377431808083A01b1E0c"
+        "eth:0x979Cb7E329bA213fB9d6c5F7771eC6a3109BDC93"
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0xe3803582fd5BCdc62720D2b80f35e8dDeA94e2ec"
+        "eth:0x6f8c1Ea88CB410571739d36EB00811B250574cB2"
      values.version:
-        "1.2.0"
+        "1.3.0"
      implementationNames.eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D:
-        "DisputeGameFactory"
      implementationNames.eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50:
+        "DisputeGameFactory"
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      sourceHashes.1:
-        "0x8ca0818fc584e81a5cead0efc1c32f3273182323dcbd08a60779d55cb0aa90c9"
+        "0xec3fef2865ee3bd465fea37851bfc490f143eba36d1e45d220832d39770aa8f2"
      values.$implementation:
-        "eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"
+        "eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"
      values.$pastUpgrades.8:
+        ["2025-12-01T15:58:23.000Z","0x9b9aa2d8e857e1a28e55b124e931eac706b3ae04c1b33ba949f0366359860993",["eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"]]
      values.$upgradeCount:
-        8
+        9
      values.version:
-        "5.0.0"
+        "5.1.1"
      implementationNames.eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999:
-        "OptimismPortal2"
      implementationNames.eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202:
+        "OptimismPortal2"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xab560cdc633c64552a47cd693ebc9aaab91fe80bec99e9e89b9d13d89a994c22"
+        "0x75cd470a9d1c1afc343b599b1c14731f55bb36fe8a4e844ddb88a0b791918795"
      values.$implementation:
-        "eth:0x7f1d12fB2911EB095278085f721e644C1f675696"
+        "eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"
      values.$pastUpgrades.6:
+        ["2025-12-01T15:58:23.000Z","0x9b9aa2d8e857e1a28e55b124e931eac706b3ae04c1b33ba949f0366359860993",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$upgradeCount:
-        6
+        7
      values.version:
-        "2.8.0"
+        "2.9.0"
      implementationNames.eth:0x7f1d12fB2911EB095278085f721e644C1f675696:
-        "L1ERC721Bridge"
      implementationNames.eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (eth:0x642229f238fb9dE03374Be34B0eD8D9De80752c5) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0xe3803582fd5BCdc62720D2b80f35e8dDeA94e2ec"
+        "eth:0x6f8c1Ea88CB410571739d36EB00811B250574cB2"
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xc64176b1425d9639f5082ecef5e30b3b365111e2be71596ab1bd831edba65bd9"
+        "0x09e12b8c0307a4da75a8b84ed7c88ced81e386ec09025ec5b36873b4f69614d0"
      values.$implementation:
-        "eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"
+        "eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"
      values.$pastUpgrades.12:
+        ["2025-12-01T15:58:23.000Z","0x9b9aa2d8e857e1a28e55b124e931eac706b3ae04c1b33ba949f0366359860993",["eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"]]
      values.$upgradeCount:
-        12
+        13
      values.version:
-        "3.7.0"
+        "3.11.0"
      values.daFootprintGasScalar:
+        312
      values.minBaseFee:
+        200000
      implementationNames.eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557:
-        "SystemConfig"
      implementationNames.eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED:
+        "SystemConfig"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x12cf78bcfa479caaee8133c0f935dcdcc333cdc116805f6b81bd80f6ba52128c"
+        "0xfa9c986019a03bd66efb7584a7064e708f6fb71956643a9d4daa2c0972a29c03"
      values.$implementation:
-        "eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"
+        "eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"
      values.$pastUpgrades.7:
+        ["2025-12-01T15:58:23.000Z","0x9b9aa2d8e857e1a28e55b124e931eac706b3ae04c1b33ba949f0366359860993",["eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"]]
      values.$upgradeCount:
-        7
+        8
      values.version:
-        "2.10.0"
+        "2.11.0"
      implementationNames.eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0:
+        "L1CrossDomainMessenger"
    }
```

```diff
    EOA  (eth:0x8Ca1E12404d16373Aef756179B185F27b2994F3a) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0xe3803582fd5BCdc62720D2b80f35e8dDeA94e2ec"
+        "eth:0x6f8c1Ea88CB410571739d36EB00811B250574cB2"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0xe3803582fd5BCdc62720D2b80f35e8dDeA94e2ec)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (eth:0xe4066890367BF8A51d58377431808083A01b1E0c)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x6f8c1Ea88CB410571739d36EB00811B250574cB2)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (eth:0x979Cb7E329bA213fB9d6c5F7771eC6a3109BDC93)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

## Source code changes

```diff
.../DisputeGameFactory/DisputeGameFactory.sol      |  47 +++++++---
 .../FaultDisputeGame.sol                           |  80 ++++++++++++-----
 .../L1Block/L1Block.sol                            |  73 +++++++--------
 .../L1CrossDomainMessenger.sol                     |  58 +++++++++---
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  14 +--
 .../L1StandardBridge/L1StandardBridge.sol          |  14 +--
 .../base/{.flat@1764322933 => .flat}/MIPS.sol      |  33 ++-----
 .../OptimismMintableERC20Factory.sol               |   4 +-
 .../OptimismPortal2/OptimismPortal2.sol            |  64 +++++++++----
 .../PermissionedDisputeGame.sol                    |  40 ++++-----
 .../SystemConfig/SystemConfig.sol                  | 100 +++++++++++++++------
 11 files changed, 328 insertions(+), 199 deletions(-)
```

Generated with discovered.json: 0xf94bcef3a738aa5d853969d15197093618e21426

# Diff at Fri, 28 Nov 2025 09:43:20 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@10f814ec1e4e08d34183a00c458ece2b8605dede block: 1763378474
- current timestamp: 1764322933

## Description

'Jovian' Upgrade + Fusaka Readiness: https://gov.optimism.io/t/upgrade-17-jovian-hardfork-and-fusaka-readiness/10400 is deployed, but base only upgrades the SuperchainConfi with minimal diff.

## Watched changes

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      sourceHashes.1:
-        "0x5a0e73c7d129cc83e1c387b55df0141890c02d2cb4111b8a1b6376d737d88f6b"
+        "0x53a6b3db7f270298025bbfef7f6c77b420a9808341212fa9cf54a5e157a18567"
      values.$implementation:
-        "eth:0xCe28685EB204186b557133766eCA00334EB441E4"
+        "eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"
      values.$pastUpgrades.5:
+        ["2025-11-25T17:46:35.000Z","0xf556934cb4de1ab40a4cfba17856cd601cbc8b875b96a9ccd8ee32bcd363abf5",["eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"]]
      values.$upgradeCount:
-        5
+        6
      values.version:
-        "2.3.0"
+        "2.4.0"
      implementationNames.eth:0xCe28685EB204186b557133766eCA00334EB441E4:
-        "SuperchainConfig"
      implementationNames.eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957:
+        "SuperchainConfig"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol          | 26 ++--------------------
 1 file changed, 2 insertions(+), 24 deletions(-)
```

Generated with discovered.json: 0xb03df30177b1cb0c2ce84f6b8bcb816cddc0c26b

# Diff at Mon, 17 Nov 2025 11:23:19 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1ced7b6309befc68bef18813184f322d7f7507fd block: 1761757489
- current timestamp: 1763378474

## Description

Increase in EIP-1559 elasticity (from 4 to 5), meaning that in periods of high demand the block can expand up to 5x the block gas target, and block gas target is now gasLimit/5.

## Watched changes

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.eip1559Elasticity:
-        4
+        5
    }
```

Generated with discovered.json: 0xd851da31d2821ec4ae22fa5547663f5db9158e18

# Diff at Tue, 04 Nov 2025 11:32:26 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1761757489
- current timestamp: 1761757489

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1761757489 (main branch discovery), not current.

```diff
    contract MIPS (eth:0x07BABE08EE4D07dBA236530183B24055535A7011) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0x4bde2f6a5214eb2f1bd8caaeb2a6700260f66f1ae8f389a13763187c11634d03"
+        "0xbb4d6f68705092044f28ad3a6bd721dfca9c2ba8a561025495d950aca06b10ee"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xe3803582fd5BCdc62720D2b80f35e8dDeA94e2ec) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x6e19dedf2965b6aaae0af2c98a6df46b1caac3ffc191eaf1d10ca5570076252f"
+        "0x78ef988441111e9471e72a55f764cd7f35a0f81de503ac5d7ea03765b043da3b"
    }
```

```diff
    contract FaultDisputeGame (eth:0xe4066890367BF8A51d58377431808083A01b1E0c) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      sourceHashes.0:
-        "0x825c4efedd1d48e3087fc99ff4e29a742c8e2a95498e4165e580f93ae5d23e74"
+        "0xa84a2c287a4758ce3cd3e4fd5e99b5cc94278297c2be14317401ae973d4dd23e"
    }
```

Generated with discovered.json: 0x779a22331fff04185da232d404e771c568e8d7b5

# Diff at Mon, 03 Nov 2025 17:43:51 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6b72018cd9706ce7cba8ec489b67d7193f34dc20 block: 1761757489
- current timestamp: 1761757489

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1761757489 (main branch discovery), not current.

```diff
    EOA  (eth:0x642229f238fb9dE03374Be34B0eD8D9De80752c5) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"propose","from":"eth:0xe3803582fd5BCdc62720D2b80f35e8dDeA94e2ec","role":".proposer"}]
    }
```

```diff
    EOA  (eth:0x8Ca1E12404d16373Aef756179B185F27b2994F3a) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"challenge","from":"eth:0xe3803582fd5BCdc62720D2b80f35e8dDeA94e2ec","role":".challenger"}]
    }
```

Generated with discovered.json: 0xcc3a0f6cd3403e5e9d329ab304eacaadb91581a5

# Diff at Wed, 29 Oct 2025 17:06:08 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@cd3acb30978545d875852451e86e15a019f3b00a block: 1761222889
- current timestamp: 1761757489

## Description

msig changes.

## Watched changes

```diff
    contract Base Multisig 1 (eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      values.$members.0:
+        "eth:0x1841CB3C2ce6870D0417844C817849da64E6e937"
      values.$members.1:
+        "eth:0x5B154B8587168CB984Ff610F5De74289D8f68874"
      values.$members.3:
-        "eth:0x9bF96DCf51959915c8c343a3E50820Ad069A1859"
      values.$members.10:
-        "eth:0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
      values.$members.11:
-        "eth:0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
      values.multisigThreshold:
-        "3 of 14 (21%)"
+        "3 of 13 (23%)"
    }
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.eip1559Elasticity:
-        3
+        4
    }
```

Generated with discovered.json: 0x13de4c889c5a91e8f049d91cfe455ad0d95e5967

# Diff at Mon, 20 Oct 2025 15:11:35 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@bfe80e92f67656ee716f7ab40cc8f3f9e92dc7d6 block: 1759995304
- current timestamp: 1760973016

## Description

Optimism wallet for fee collection changed threshold 67%->60%.
Op foundation multisig member change.

## Watched changes

```diff
    contract GnosisSafeL2 (base:0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05) {
    +++ description: None
      values.$members.0:
+        "base:0x23d85C88792454DcCffD460bC06C349A21aDb102"
      values.$members.1:
+        "base:0x4d494C5F61b60752D3A10062276a0eFC22596151"
      values.$members.0:
-        "base:0x1084092Ac2f04c866806CF3d4a385Afa4F6A6C97"
+        "base:0xB2433A0C418Bda24a771489918EF3a7EBC57e24C"
      values.$threshold:
-        2
+        3
      values.multisigThreshold:
-        "2 of 3 (67%)"
+        "3 of 5 (60%)"
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      values.$members.5:
-        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x69acfE2096Dfb8d5A041eF37693553c48d9BFd02"
    }
```

```diff
    contract OpFoundationOperationsSafe (eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      values.$members.5:
-        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x69acfE2096Dfb8d5A041eF37693553c48d9BFd02"
    }
```

Generated with discovered.json: 0x84ea2fbab6fbef39dab55b93251def51c24d9224

# Diff at Thu, 09 Oct 2025 07:36:13 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@f32418a9ca4c7dd42a8f413b52c28044d7f07e45 block: 1759250277
- current timestamp: 1759995304

## Description

Upgrade to 16/16a contracts.

L1StandardBridge - added SUPERCHAIN_ETH_BRIDGE predeploy address.
https://disco.l2beat.com/diff/eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A/eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb

DisputeGameFactory - https://disco.l2beat.com/diff/eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0/eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D

gameImpls 0 - 
https://disco.l2beat.com/diff/eth:0xAB91FB6cef84199145133f75cBD96B8a31F184ED/eth:0xe4066890367BF8A51d58377431808083A01b1E0c

gameImpls 1 - https://disco.l2beat.com/diff/eth:0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49/eth:0xe3803582fd5BCdc62720D2b80f35e8dDeA94e2ec 

SystemConfig - https://disco.l2beat.com/diff/eth:0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e/eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557

OptimismPortal2 - https://disco.l2beat.com/diff/eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4/eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999

L1ERC721Bridge - https://disco.l2beat.com/diff/eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013/eth:0x7f1d12fB2911EB095278085f721e644C1f675696 

L1CrossDomainMessenger - https://disco.l2beat.com/diff/eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B/eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6


## Watched changes

```diff
    contract ProxyAdmin (eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec","role":"admin"}
      directlyReceivedPermissions.3:
-        {"permission":"upgrade","from":"eth:0x3E8a0B63f57e975c268d610ece93da5f78c01321","role":"admin"}
      directlyReceivedPermissions.6:
-        {"permission":"upgrade","from":"eth:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7","role":"admin"}
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D","role":"admin"}
      directlyReceivedPermissions.10.from:
-        "eth:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72"
    }
```

```diff
    contract L1StandardBridge (eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x4e15d99844dc5a4304c2396a66c95ec41218ea311c8e524b118fad7beed0bb53"
+        "0x29b630d028d2dfddff75dc128b41ae51836c874dcd31a62c9d7313599e6261fb"
      values.$implementation:
-        "eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A"
+        "eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb"
      values.version:
-        "2.3.0"
+        "2.7.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.proxyAdminOwner:
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      values.systemConfig:
+        "eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      implementationNames.eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A:
-        "L1StandardBridge"
      implementationNames.eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb:
+        "L1StandardBridge"
    }
```

```diff
-   Status: DELETED
    contract DelayedWETH_PermissionedGames (eth:0x3E8a0B63f57e975c268d610ece93da5f78c01321)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x85ca17941ef36ac6b28a4f8f89803d0d41ef419c47586dcd3acdb47ee9617285"
+        "0x93342e3d1e616bd6c727a5f73b09c0811bdab764dc9ad7346278593fb66b3689"
      values.$implementation:
-        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
+        "eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"
      values.$pastUpgrades.2:
+        ["2025-10-07T18:42:59.000Z","0x98ef4f3ecc10996b184385bd4ca5b877dce0a3b527d88f4ee0cfe296cf004a38",["eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"]]
      values.$upgradeCount:
-        2
+        3
+++ severity: HIGH
      values.gameImpls.0:
-        "eth:0xAB91FB6cef84199145133f75cBD96B8a31F184ED"
+        "eth:0xe4066890367BF8A51d58377431808083A01b1E0c"
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49"
+        "eth:0xe3803582fd5BCdc62720D2b80f35e8dDeA94e2ec"
      values.version:
-        "1.0.1"
+        "1.2.0"
      values.initVersion:
+        1
      values.proxyAdmin:
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.proxyAdminOwner:
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      implementationNames.eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
-        "DisputeGameFactory"
      implementationNames.eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D:
+        "DisputeGameFactory"
    }
```

```diff
    contract OptimismPortal2 (eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      sourceHashes.1:
-        "0xc483ef9e0a5ec2a0450732e743b3784de0cd3876b8fadfce14c0805a0846d26b"
+        "0x8ca0818fc584e81a5cead0efc1c32f3273182323dcbd08a60779d55cb0aa90c9"
      values.$implementation:
-        "eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
+        "eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"
      values.$pastUpgrades.7:
+        ["2025-10-07T18:42:59.000Z","0x98ef4f3ecc10996b184385bd4ca5b877dce0a3b527d88f4ee0cfe296cf004a38",["eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"]]
      values.$upgradeCount:
-        7
+        8
      values.respectedGameTypeUpdatedAt:
-        1730302883
+        1759862579
      values.version:
-        "3.14.0"
+        "5.0.0"
      values.anchorStateRegistry:
+        "eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72"
      values.ethLockbox:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.proxyAdminOwner:
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      implementationNames.eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4:
-        "OptimismPortal2"
      implementationNames.eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999:
+        "OptimismPortal2"
    }
```

```diff
-   Status: DELETED
    contract AnchorStateRegistry (eth:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
    contract L1ERC721Bridge (eth:0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
+        "0xab560cdc633c64552a47cd693ebc9aaab91fe80bec99e9e89b9d13d89a994c22"
      values.$implementation:
-        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
+        "eth:0x7f1d12fB2911EB095278085f721e644C1f675696"
      values.$pastUpgrades.5:
+        ["2025-10-07T18:42:59.000Z","0x98ef4f3ecc10996b184385bd4ca5b877dce0a3b527d88f4ee0cfe296cf004a38",["eth:0x7f1d12fB2911EB095278085f721e644C1f675696"]]
      values.$upgradeCount:
-        5
+        6
      values.version:
-        "2.4.0"
+        "2.8.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.proxyAdminOwner:
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      values.systemConfig:
+        "eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      implementationNames.eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
-        "L1ERC721Bridge"
      implementationNames.eth:0x7f1d12fB2911EB095278085f721e644C1f675696:
+        "L1ERC721Bridge"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract SystemConfig (eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x44a79df61c4e5a48fa30bc46adf51d2a5ac4d98cdd6a6e9a38aef9f6dee96934"
+        "0xc64176b1425d9639f5082ecef5e30b3b365111e2be71596ab1bd831edba65bd9"
      values.$implementation:
-        "eth:0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e"
+        "eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"
      values.$pastUpgrades.11:
+        ["2025-10-07T18:42:59.000Z","0x98ef4f3ecc10996b184385bd4ca5b877dce0a3b527d88f4ee0cfe296cf004a38",["eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"]]
      values.$upgradeCount:
-        11
+        12
      values.DISPUTE_GAME_FACTORY_SLOT:
-        "0x52322a25d9f59ea17656545543306b7aef62bc0cc53a0e65ccfa0c75b97aa906"
      values.getAddresses.disputeGameFactory:
-        "eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      values.version:
-        "2.5.0+max-gas-limit-500M"
+        "3.7.0"
      values.guardian:
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.initVersion:
+        3
      values.l2ChainId:
+        8453
      values.paused:
+        false
      values.proxyAdmin:
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.proxyAdminOwner:
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      values.superchainConfig:
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.eth:0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e:
-        "SystemConfig"
      implementationNames.eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557:
+        "SystemConfig"
    }
```

```diff
    contract Base Governance Multisig (eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x3E8a0B63f57e975c268d610ece93da5f78c01321","description":"can pull funds from the contract in case of emergency.","role":".owner"}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8","description":"can pull funds from the contract in case of emergency.","role":".owner"}
      receivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec","role":"admin","via":[{"address":"eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.5:
-        {"permission":"upgrade","from":"eth:0x3E8a0B63f57e975c268d610ece93da5f78c01321","role":"admin","via":[{"address":"eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.8:
-        {"permission":"upgrade","from":"eth:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7","role":"admin","via":[{"address":"eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D","role":"admin","via":[{"address":"eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.12.from:
-        "eth:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x03bcdc719cb7bd0a1377c01bb50b30a6122b308f673b7d7b15a3bb8628e6bd8c"
+        "0x12cf78bcfa479caaee8133c0f935dcdcc333cdc116805f6b81bd80f6ba52128c"
      values.$implementation:
-        "eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"
+        "eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"
      values.$pastUpgrades.6:
+        ["2025-10-07T18:42:59.000Z","0x98ef4f3ecc10996b184385bd4ca5b877dce0a3b527d88f4ee0cfe296cf004a38",["eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"]]
      values.$upgradeCount:
-        6
+        7
      values.version:
-        "2.6.0"
+        "2.10.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.proxyAdminOwner:
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      values.systemConfig:
+        "eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      implementationNames.eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6:
+        "L1CrossDomainMessenger"
    }
```

```diff
-   Status: DELETED
    contract DelayedWETH_PermissionlessGames (eth:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (eth:0xAB91FB6cef84199145133f75cBD96B8a31F184ED)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
-   Status: DELETED
    contract MIPS (eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x07BABE08EE4D07dBA236530183B24055535A7011)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x2453c1216E49704d84eA98a4daCd95738F2fC8Ec)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x64AE5250958CdeB83f6b61f913B5Ac6Ebe8EFd4D)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0x909f6cf47ed12f010A796527f562bFc26C7F4E72)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xe3803582fd5BCdc62720D2b80f35e8dDeA94e2ec)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (eth:0xe4066890367BF8A51d58377431808083A01b1E0c)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    | 418 ++++++++-
 .../DelayedWETH.sol                                | 406 ++++++---
 .../Proxy.p.sol                                    |   0
 .../DelayedWETH.sol                                | 406 ++++++---
 .../Proxy.p.sol                                    |   0
 .../DisputeGameFactory/DisputeGameFactory.sol      | 254 +++++-
 .../FaultDisputeGame.sol                           | 343 +++-----
 .../L1CrossDomainMessenger.sol                     | 373 ++++++--
 .../L1ERC721Bridge/L1ERC721Bridge.sol              | 323 ++++++-
 .../L1StandardBridge/L1StandardBridge.sol          | 323 ++++++-
 .../base/{.flat@1759250277 => .flat}/MIPS.sol      | 645 ++++++++------
 .../OptimismPortal2/OptimismPortal2.sol            | 962 +++++++++++++--------
 .../PermissionedDisputeGame.sol                    | 349 +++-----
 .../SystemConfig/SystemConfig.sol                  | 441 ++++++++--
 14 files changed, 3714 insertions(+), 1529 deletions(-)
```

Generated with discovered.json: 0x1ecca8ce8d8c9a4130ff2487ef6b64ef056a1dbf

# Diff at Tue, 30 Sep 2025 16:39:04 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@c66a02d28b2467edd595f8a8468988549dd6d3cf block: 1755525868
- current timestamp: 1759250277

## Description

Period formatting change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755525868 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      description:
-        "used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"
+        "used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"
      values.livenessInterval:
-        "98d"
+        "3mo 8d"
    }
```

```diff
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      receivedPermissions.0.description:
-        "can remove members of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d."
+        "can remove members of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 3mo 8d."
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      values.pauseExpiryFmt:
-        "91d 6h"
+        "3mo 1d"
    }
```

Generated with discovered.json: 0x8fd4abbd344be47837378d373fb5bc1995d9c832

# Diff at Mon, 15 Sep 2025 09:50:20 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@37882e40cb6029f3a2ae2bb177048e3e846b833d block: 1755525868
- current timestamp: 1755525868

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755525868 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.2:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.gameImpls.3:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x724133723519805c0dd6211ea8b3f1a27292440e

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xf39b74a4e6ed26c290fab79f3b75955c1103d956

# Diff at Mon, 18 Aug 2025 14:04:38 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@70881ae705004613dec64296e96ebed823431af6 block: 1754057818
- current timestamp: 1755525868

## Description

Security council members rotation.

## Watched changes

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      values.$members.4:
-        "eth:0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
+        "eth:0x3A53B4B081Eb7Cb00C46497b16Ea22e65E4Faa94"
      values.$members.10:
-        "eth:0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
+        "eth:0x0a8742365a7EB0A3698293ac54357B5Ac04cefE6"
    }
```

Generated with discovered.json: 0x2ccaed346da171abcf0a5469e58b2fdbe52f11f0

# Diff at Fri, 25 Jul 2025 14:44:38 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@85b717d6efe0c0a7691beb49532a0ce49bb7634a block: 22923858
- current block number: 22996831

## Description

Base uses the same SuperchainConfig as OP mainnet, ink, unichain, soneium and swaps the DeputyGuardian Module for the DeputyPauser module in this gov upgrade.

base is now principally compliant albeit with terrible liveness for the SC.

all other changes from upgrade 16 are not followed by base (see op mainnet diffHistory).

## Watched changes

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      values.GnosisSafe_modules.0:
-        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754"
    }
```

```diff
-   Status: DELETED
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C)
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.via.3.address:
-        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754"
      receivedPermissions.0.via.2:
-        {"address":"eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"}
      receivedPermissions.0.via.1:
-        {"address":"eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","condition":"if not revoked by the Security Council"}
      directlyReceivedPermissions.0.from:
-        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754"
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      template:
-        "opstack/SuperchainConfig"
+        "opstack/SuperchainConfig_expiry"
      sourceHashes.1:
-        "0x03dba37173051b02bc81487e181c791bcf1aef664c249e5d035f11f488bdd686"
+        "0x5a0e73c7d129cc83e1c387b55df0141890c02d2cb4111b8a1b6376d737d88f6b"
      description:
-        "Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched."
      values.$implementation:
-        "eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
+        "eth:0xCe28685EB204186b557133766eCA00334EB441E4"
      values.$pastUpgrades.4:
+        ["2025-07-24T17:47:23.000Z","0x46acdce174c8d83ebe2f208d8c76c867e75617483d64c3e407f69ae2f9868716",["eth:0xCe28685EB204186b557133766eCA00334EB441E4"]]
      values.$upgradeCount:
-        4
+        5
      values.GUARDIAN_SLOT:
-        "0xd30e835d3f35624761057ff5b27d558f97bd5be034621e62240e5c0b784abe68"
      values.PAUSED_SLOT:
-        "0x54176ff9944c4784e5857ec4e5ef560a462c483bf534eda43f91bb01a470b1b6"
      values.version:
-        "1.2.0"
+        "2.3.0"
      values.initVersion:
+        2
      values.pauseExpiry:
+        7884000
      values.pauseExpiryFmt:
+        "91d 6h"
      values.proxyAdmin:
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      values.proxyAdminOwner:
+        "eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      implementationNames.eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7:
-        "SuperchainConfig"
      implementationNames.eth:0xCe28685EB204186b557133766eCA00334EB441E4:
+        "SuperchainConfig"
      fieldMeta:
+        {"paused":{"severity":"HIGH"}}
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      values.getModules.0:
-        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      values.GnosisSafe_modules.0:
-        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      receivedPermissions:
-        [{"permission":"guard","from":"eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C","role":".guardian","via":[{"address":"eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","condition":"if not revoked by the Security Council"}]}]
      directlyReceivedPermissions:
-        [{"permission":"act","from":"eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","role":".deputyGuardian","condition":"if not revoked by the Security Council"}]
    }
```

```diff
-   Status: DELETED
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B)
    +++ description: allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract DeputyPauseModule (0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754)
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
```

## Source code changes

```diff
.../DeputyGuardianModule.sol => /dev/null          | 156 -------
 .../DeputyPauseModule.sol                          |  87 ++--
 .../SuperchainConfig/SuperchainConfig.sol          | 487 ++++++++++++++++-----
 3 files changed, 395 insertions(+), 335 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22923858 (main branch discovery), not current.

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      template:
+        "gnosisSafeModules/LivenessGuard"
      description:
+        "Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners."
    }
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.via.3.condition:
-        "though restricted to the global pause function"
+        "though restricted to the SuperchainConfig's `pause()` function"
      directlyReceivedPermissions.0.condition:
-        "though restricted to the global pause function"
+        "though restricted to the SuperchainConfig's `pause()` function"
    }
```

Generated with discovered.json: 0x9d72c703aee303e077fdaa687c4d3558c1aa6be2

# Diff at Thu, 24 Jul 2025 16:48:17 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a3f740c0fd51a5745c45d8f349ab01f4f33f7770 block: 22923858
- current block number: 22923858

## Description

set dispute game impl changes to high severity.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22923858 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta:
+        {"gameImpls":{"severity":"HIGH"},"game1337":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal2 (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      fieldMeta.respectedGameType:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x6b1c667ffacf14ba76b916b885c692d505809979

# Diff at Tue, 22 Jul 2025 14:08:20 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d5d65d1883c757ae790bbd0a6f785c98310d2516 block: 22923858
- current block number: 22923858

## Description

Config: Kailua added to OptimismPortal2 and DisputeGameFactory.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22923858 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.game1337:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OptimismPortal2 (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      usedTypes.0.arg.1337:
+        "KailuaGame"
    }
```

Generated with discovered.json: 0x955e73c089e223413193508b750215df8480a729

# Diff at Tue, 15 Jul 2025 10:05:46 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fe7c3b2343ca7836e6a947e456ab91a6f0f6f592 block: 22779924
- current block number: 22923858

## Description

MS member change.

## Watched changes

```diff
    contract Base Multisig 2 (0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110) {
    +++ description: None
      values.$members.2:
-        "eth:0x5FbEFA105bbd53b43bf537Cbc5cD30804Dd0c993"
+        "eth:0x1c870776B168A9ffAE80c51f050C611eDd246741"
    }
```

Generated with discovered.json: 0x1a8c926450fecd919088086a3541a928bb29d4a1

# Diff at Mon, 14 Jul 2025 12:44:48 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 31338532
- current block number: 31338532

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 31338532 (main branch discovery), not current.

```diff
    contract FeeDisburser (0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA) {
    +++ description: Contract used to disburse funds from system FeeVault contracts, shares revenue with Optimism and bridges the rest of funds to L1.
      address:
-        "0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
+        "base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
      values.$admin:
-        "0xaD5B57FEB77e294fD7BF5EBE9aB01caA0a90B221"
+        "base:0xaD5B57FEB77e294fD7BF5EBE9aB01caA0a90B221"
      values.$implementation:
-        "0x45969D00739d518f0Dde41920B67cE30395135A0"
+        "base:0x45969D00739d518f0Dde41920B67cE30395135A0"
      values.$pastUpgrades.0.2.0:
-        "0x45969D00739d518f0Dde41920B67cE30395135A0"
+        "base:0x45969D00739d518f0Dde41920B67cE30395135A0"
      values.L1_WALLET:
-        "0x23B597f33f6f2621F77DA117523Dffd634cDf4ea"
+        "base:0x23B597f33f6f2621F77DA117523Dffd634cDf4ea"
      values.OPTIMISM_WALLET:
-        "0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05"
+        "base:0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05"
      implementationNames.0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA:
-        "Proxy"
      implementationNames.0x45969D00739d518f0Dde41920B67cE30395135A0:
-        "FeeDisburser"
      implementationNames.base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA:
+        "Proxy"
      implementationNames.base:0x45969D00739d518f0Dde41920B67cE30395135A0:
+        "FeeDisburser"
    }
```

```diff
    EOA  (0x1084092Ac2f04c866806CF3d4a385Afa4F6A6C97) {
    +++ description: None
      address:
-        "0x1084092Ac2f04c866806CF3d4a385Afa4F6A6C97"
+        "base:0x1084092Ac2f04c866806CF3d4a385Afa4F6A6C97"
    }
```

```diff
    EOA  (0x23B597f33f6f2621F77DA117523Dffd634cDf4ea) {
    +++ description: None
      address:
-        "0x23B597f33f6f2621F77DA117523Dffd634cDf4ea"
+        "base:0x23B597f33f6f2621F77DA117523Dffd634cDf4ea"
    }
```

```diff
    EOA  (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: None
      address:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "base:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
    }
```

```diff
    EOA  (0x3FDf3c4bf8783bB94295b9219DF74a648f397360) {
    +++ description: None
      address:
-        "0x3FDf3c4bf8783bB94295b9219DF74a648f397360"
+        "base:0x3FDf3c4bf8783bB94295b9219DF74a648f397360"
    }
```

```diff
    contract L2CrossDomainMessenger (0x4200000000000000000000000000000000000007) {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      address:
-        "0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xC0d3c0d3c0D3c0D3C0d3C0D3C0D3c0d3c0d30007"
+        "base:0xC0d3c0d3c0D3c0D3C0d3C0D3C0D3c0d3c0d30007"
      values.l1CrossDomainMessenger:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "base:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.OTHER_MESSENGER:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "base:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      implementationNames.0x4200000000000000000000000000000000000007:
-        "Proxy"
      implementationNames.0xC0d3c0d3c0D3c0D3C0d3C0D3C0D3c0d3c0d30007:
-        "L2CrossDomainMessenger"
      implementationNames.base:0x4200000000000000000000000000000000000007:
+        "Proxy"
      implementationNames.base:0xC0d3c0d3c0D3c0D3C0d3C0D3C0D3c0d3c0d30007:
+        "L2CrossDomainMessenger"
    }
```

```diff
    contract L2StandardBridge (0x4200000000000000000000000000000000000010) {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      address:
-        "0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xC0d3c0d3c0D3c0d3C0D3c0D3C0d3C0D3C0D30010"
+        "base:0xC0d3c0d3c0D3c0d3C0D3c0D3C0d3C0D3C0D30010"
      values.l1TokenBridge:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "base:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      values.messenger:
-        "0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      values.MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      values.OTHER_BRIDGE:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "base:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      implementationNames.0x4200000000000000000000000000000000000010:
-        "Proxy"
      implementationNames.0xC0d3c0d3c0D3c0d3C0D3c0D3C0d3C0D3C0D30010:
-        "L2StandardBridge"
      implementationNames.base:0x4200000000000000000000000000000000000010:
+        "Proxy"
      implementationNames.base:0xC0d3c0d3c0D3c0d3C0D3c0D3C0d3C0D3C0D30010:
+        "L2StandardBridge"
    }
```

```diff
    contract SequencerFeeVault (0x4200000000000000000000000000000000000011) {
    +++ description: Collects the sequencer fees, which are withdrawable to the FeesCollector on L1.
      address:
-        "0x4200000000000000000000000000000000000011"
+        "base:0x4200000000000000000000000000000000000011"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xd53210eE20948eCFF8B6B8180E29657e0ce8492d"
+        "base:0xd53210eE20948eCFF8B6B8180E29657e0ce8492d"
      values.$pastUpgrades.0.2.0:
-        "0x54d194FaAe439fc3f8024801B0b9EBc91Ebd39f5"
+        "base:0x54d194FaAe439fc3f8024801B0b9EBc91Ebd39f5"
      values.$pastUpgrades.1.2.0:
-        "0xd53210eE20948eCFF8B6B8180E29657e0ce8492d"
+        "base:0xd53210eE20948eCFF8B6B8180E29657e0ce8492d"
      values.l1FeeWallet:
-        "0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
+        "base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
      values.RECIPIENT:
-        "0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
+        "base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
      implementationNames.0x4200000000000000000000000000000000000011:
-        "Proxy"
      implementationNames.0xd53210eE20948eCFF8B6B8180E29657e0ce8492d:
-        "SequencerFeeVault"
      implementationNames.base:0x4200000000000000000000000000000000000011:
+        "Proxy"
      implementationNames.base:0xd53210eE20948eCFF8B6B8180E29657e0ce8492d:
+        "SequencerFeeVault"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4200000000000000000000000000000000000012) {
    +++ description: Factory contract to create bridge compliant ERC20 IOU token representations of bridged L1 ERC20 tokens.
      address:
-        "0x4200000000000000000000000000000000000012"
+        "base:0x4200000000000000000000000000000000000012"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0x6922ac4DbDfEdEa3a1E5535f12c3171f2b964C91"
+        "base:0x6922ac4DbDfEdEa3a1E5535f12c3171f2b964C91"
      values.$pastUpgrades.0.2.0:
-        "0x6922ac4DbDfEdEa3a1E5535f12c3171f2b964C91"
+        "base:0x6922ac4DbDfEdEa3a1E5535f12c3171f2b964C91"
      values.bridge:
-        "0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      values.BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      implementationNames.0x4200000000000000000000000000000000000012:
-        "Proxy"
      implementationNames.0x6922ac4DbDfEdEa3a1E5535f12c3171f2b964C91:
-        "OptimismMintableERC20Factory"
      implementationNames.base:0x4200000000000000000000000000000000000012:
+        "Proxy"
      implementationNames.base:0x6922ac4DbDfEdEa3a1E5535f12c3171f2b964C91:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract L1BlockNumber (0x4200000000000000000000000000000000000013) {
    +++ description: Simple contract that returns the latest L1 block number.
      address:
-        "0x4200000000000000000000000000000000000013"
+        "base:0x4200000000000000000000000000000000000013"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xC0D3C0d3C0D3c0D3C0d3c0D3C0d3c0d3C0d30013"
+        "base:0xC0D3C0d3C0D3c0D3C0d3c0D3C0d3c0d3C0d30013"
      implementationNames.0x4200000000000000000000000000000000000013:
-        "Proxy"
      implementationNames.0xC0D3C0d3C0D3c0D3C0d3c0D3C0d3c0d3C0d30013:
-        "L1BlockNumber"
      implementationNames.base:0x4200000000000000000000000000000000000013:
+        "Proxy"
      implementationNames.base:0xC0D3C0d3C0D3c0D3C0d3c0D3C0d3c0d3C0d30013:
+        "L1BlockNumber"
    }
```

```diff
    contract L2ERC721Bridge (0x4200000000000000000000000000000000000014) {
    +++ description: The L2ERC721Bridge contract is the main entry point to deposit or withdraw ERC721 tokens from L2 to L1. This contract can store any token.
      address:
-        "0x4200000000000000000000000000000000000014"
+        "base:0x4200000000000000000000000000000000000014"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xC0D3c0d3c0d3c0d3c0D3C0d3C0D3C0D3c0d30014"
+        "base:0xC0D3c0d3c0d3c0d3c0D3C0d3C0D3C0D3c0d30014"
      values.messenger:
-        "0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      values.MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      values.OTHER_BRIDGE:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "base:0x608d94945A64503E642E6370Ec598e519a2C1E53"
      values.otherBridge:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "base:0x608d94945A64503E642E6370Ec598e519a2C1E53"
      implementationNames.0x4200000000000000000000000000000000000014:
-        "Proxy"
      implementationNames.0xC0D3c0d3c0d3c0d3c0D3C0d3C0D3C0D3c0d30014:
-        "L2ERC721Bridge"
      implementationNames.base:0x4200000000000000000000000000000000000014:
+        "Proxy"
      implementationNames.base:0xC0D3c0d3c0d3c0d3c0D3C0d3C0D3C0D3c0d30014:
+        "L2ERC721Bridge"
    }
```

```diff
    contract L1Block (0x4200000000000000000000000000000000000015) {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      address:
-        "0x4200000000000000000000000000000000000015"
+        "base:0x4200000000000000000000000000000000000015"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"
+        "base:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"
      values.$pastUpgrades.0.2.0:
-        "0x07dbe8500fc591d1852B76feE44d5a05e13097Ff"
+        "base:0x07dbe8500fc591d1852B76feE44d5a05e13097Ff"
      values.$pastUpgrades.1.2.0:
-        "0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"
+        "base:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"
      values.DEPOSITOR_ACCOUNT:
-        "0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001"
+        "base:0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001"
      values.gasPayingToken.addr_:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "base:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      implementationNames.0x4200000000000000000000000000000000000015:
-        "Proxy"
      implementationNames.0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12:
-        "L1Block"
      implementationNames.base:0x4200000000000000000000000000000000000015:
+        "Proxy"
      implementationNames.base:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12:
+        "L1Block"
    }
```

```diff
    contract L2ToL1MessagePasser (0x4200000000000000000000000000000000000016) {
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
      address:
-        "0x4200000000000000000000000000000000000016"
+        "base:0x4200000000000000000000000000000000000016"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xC0D3C0d3C0d3c0d3C0d3C0D3c0D3c0d3c0D30016"
+        "base:0xC0D3C0d3C0d3c0d3C0d3C0D3c0D3c0d3c0D30016"
      implementationNames.0x4200000000000000000000000000000000000016:
-        "Proxy"
      implementationNames.0xC0D3C0d3C0d3c0d3C0d3C0D3c0D3c0d3c0D30016:
-        "L2ToL1MessagePasser"
      implementationNames.base:0x4200000000000000000000000000000000000016:
+        "Proxy"
      implementationNames.base:0xC0D3C0d3C0d3c0d3C0d3C0D3c0D3c0d3c0D30016:
+        "L2ToL1MessagePasser"
    }
```

```diff
    contract OptimismMintableERC721Factory (0x4200000000000000000000000000000000000017) {
    +++ description: Factory contract to create bridge compliant ERC721 IOU token representations of bridged L1 ERC721 tokens.
      address:
-        "0x4200000000000000000000000000000000000017"
+        "base:0x4200000000000000000000000000000000000017"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xc0d3C0d3C0d3C0d3C0d3c0d3C0D3C0d3C0D30017"
+        "base:0xc0d3C0d3C0d3C0d3C0d3c0d3C0D3C0d3C0D30017"
      values.BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "base:0x4200000000000000000000000000000000000014"
      implementationNames.0x4200000000000000000000000000000000000017:
-        "Proxy"
      implementationNames.0xc0d3C0d3C0d3C0d3C0d3c0d3C0D3C0d3C0D30017:
-        "OptimismMintableERC721Factory"
      implementationNames.base:0x4200000000000000000000000000000000000017:
+        "Proxy"
      implementationNames.base:0xc0d3C0d3C0d3C0d3C0d3c0d3C0D3C0d3C0D30017:
+        "OptimismMintableERC721Factory"
    }
```

```diff
    contract ProxyAdmin (0x4200000000000000000000000000000000000018) {
    +++ description: None
      address:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xC0d3C0D3c0d3C0d3c0d3c0D3C0D3C0d3C0D30018"
+        "base:0xC0d3C0D3c0d3C0d3c0d3c0D3C0D3C0d3C0D30018"
      values.addressManager:
-        "0x0000000000000000000000000000000000000000"
+        "base:0x0000000000000000000000000000000000000000"
      values.owner:
-        "0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d"
+        "base:0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d"
      implementationNames.0x4200000000000000000000000000000000000018:
-        "Proxy"
      implementationNames.0xC0d3C0D3c0d3C0d3c0d3c0D3C0D3C0d3C0D30018:
-        "ProxyAdmin"
      implementationNames.base:0x4200000000000000000000000000000000000018:
+        "Proxy"
      implementationNames.base:0xC0d3C0D3c0d3C0d3c0d3c0D3C0D3C0d3C0D30018:
+        "ProxyAdmin"
    }
```

```diff
    contract BaseFeeVault (0x4200000000000000000000000000000000000019) {
    +++ description: Collects EIP-1559 base fees, which are withdrawable to the FeesCollector on L1.
      address:
-        "0x4200000000000000000000000000000000000019"
+        "base:0x4200000000000000000000000000000000000019"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0x4E207bDF8aece56de86821f5370b2b993D08C9E9"
+        "base:0x4E207bDF8aece56de86821f5370b2b993D08C9E9"
      values.$pastUpgrades.0.2.0:
-        "0xB0B77878bBc76E29aBE7584Bda27ae3CE1A9059a"
+        "base:0xB0B77878bBc76E29aBE7584Bda27ae3CE1A9059a"
      values.$pastUpgrades.1.2.0:
-        "0x4E207bDF8aece56de86821f5370b2b993D08C9E9"
+        "base:0x4E207bDF8aece56de86821f5370b2b993D08C9E9"
      values.RECIPIENT:
-        "0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
+        "base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
      implementationNames.0x4200000000000000000000000000000000000019:
-        "Proxy"
      implementationNames.0x4E207bDF8aece56de86821f5370b2b993D08C9E9:
-        "BaseFeeVault"
      implementationNames.base:0x4200000000000000000000000000000000000019:
+        "Proxy"
      implementationNames.base:0x4E207bDF8aece56de86821f5370b2b993D08C9E9:
+        "BaseFeeVault"
    }
```

```diff
    contract L1FeeVault (0x420000000000000000000000000000000000001A) {
    +++ description: Collects the L1 portion of the L2 transaction fees, which are withdrawable to the FeesCollector on L1.
      address:
-        "0x420000000000000000000000000000000000001A"
+        "base:0x420000000000000000000000000000000000001A"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0x0c9034b92351cF8f067379a1fFA4fa35f5AF9dCC"
+        "base:0x0c9034b92351cF8f067379a1fFA4fa35f5AF9dCC"
      values.$pastUpgrades.0.2.0:
-        "0xD36F11023188134d0f4610fF0C6e01c1B11488f8"
+        "base:0xD36F11023188134d0f4610fF0C6e01c1B11488f8"
      values.$pastUpgrades.1.2.0:
-        "0x0c9034b92351cF8f067379a1fFA4fa35f5AF9dCC"
+        "base:0x0c9034b92351cF8f067379a1fFA4fa35f5AF9dCC"
      values.RECIPIENT:
-        "0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
+        "base:0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA"
      implementationNames.0x420000000000000000000000000000000000001A:
-        "Proxy"
      implementationNames.0x0c9034b92351cF8f067379a1fFA4fa35f5AF9dCC:
-        "L1FeeVault"
      implementationNames.base:0x420000000000000000000000000000000000001A:
+        "Proxy"
      implementationNames.base:0x0c9034b92351cF8f067379a1fFA4fa35f5AF9dCC:
+        "L1FeeVault"
    }
```

```diff
    contract SchemaRegistry (0x4200000000000000000000000000000000000020) {
    +++ description: Contracts to register schemas for the Ethereum Attestation Service (EAS).
      address:
-        "0x4200000000000000000000000000000000000020"
+        "base:0x4200000000000000000000000000000000000020"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0x75505a97BD334E7BD3C476893285569C4136Fa0F"
+        "base:0x75505a97BD334E7BD3C476893285569C4136Fa0F"
      values.$pastUpgrades.0.2.0:
-        "0x75505a97BD334E7BD3C476893285569C4136Fa0F"
+        "base:0x75505a97BD334E7BD3C476893285569C4136Fa0F"
      implementationNames.0x4200000000000000000000000000000000000020:
-        "Proxy"
      implementationNames.0x75505a97BD334E7BD3C476893285569C4136Fa0F:
-        "SchemaRegistry"
      implementationNames.base:0x4200000000000000000000000000000000000020:
+        "Proxy"
      implementationNames.base:0x75505a97BD334E7BD3C476893285569C4136Fa0F:
+        "SchemaRegistry"
    }
```

```diff
    contract EAS (0x4200000000000000000000000000000000000021) {
    +++ description: Contract containing the main logic for the Ethereum Attestation Service (EAS).
      address:
-        "0x4200000000000000000000000000000000000021"
+        "base:0x4200000000000000000000000000000000000021"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "base:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xbEb5Fc579115071764c7423A4f12eDde41f106Ed"
+        "base:0xbEb5Fc579115071764c7423A4f12eDde41f106Ed"
      values.$pastUpgrades.0.2.0:
-        "0xbEb5Fc579115071764c7423A4f12eDde41f106Ed"
+        "base:0xbEb5Fc579115071764c7423A4f12eDde41f106Ed"
      values.getSchemaRegistry:
-        "0x4200000000000000000000000000000000000020"
+        "base:0x4200000000000000000000000000000000000020"
      implementationNames.0x4200000000000000000000000000000000000021:
-        "Proxy"
      implementationNames.0xbEb5Fc579115071764c7423A4f12eDde41f106Ed:
-        "EAS"
      implementationNames.base:0x4200000000000000000000000000000000000021:
+        "Proxy"
      implementationNames.base:0xbEb5Fc579115071764c7423A4f12eDde41f106Ed:
+        "EAS"
    }
```

```diff
    EOA  (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: None
      address:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "base:0x608d94945A64503E642E6370Ec598e519a2C1E53"
    }
```

```diff
    EOA  (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: None
      address:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "base:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
    }
```

```diff
    EOA Base Governance Multisig - L2 Alias (0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d) {
    +++ description: None
      address:
-        "0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d"
+        "base:0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d"
    }
```

```diff
    contract GnosisSafeL2 (0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05) {
    +++ description: None
      address:
-        "0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05"
+        "base:0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05"
      values.$implementation:
-        "0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
+        "base:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
      values.$members.0:
-        "0x1084092Ac2f04c866806CF3d4a385Afa4F6A6C97"
+        "base:0x1084092Ac2f04c866806CF3d4a385Afa4F6A6C97"
      values.$members.1:
-        "0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "base:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
      values.$members.2:
-        "0x3FDf3c4bf8783bB94295b9219DF74a648f397360"
+        "base:0x3FDf3c4bf8783bB94295b9219DF74a648f397360"
      implementationNames.0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05:
-        "GnosisSafeProxy"
      implementationNames.0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
-        "GnosisSafeL2"
      implementationNames.base:0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05:
+        "GnosisSafeProxy"
      implementationNames.base:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0xaD5B57FEB77e294fD7BF5EBE9aB01caA0a90B221) {
    +++ description: None
      address:
-        "0xaD5B57FEB77e294fD7BF5EBE9aB01caA0a90B221"
+        "base:0xaD5B57FEB77e294fD7BF5EBE9aB01caA0a90B221"
    }
```

```diff
    EOA  (0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001) {
    +++ description: None
      address:
-        "0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001"
+        "base:0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001"
    }
```

```diff
    EOA  (0xE7dEA1306D9F829bA469d1904c50903b46ebd02e) {
    +++ description: None
      address:
-        "0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "base:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
    }
```

```diff
    EOA  (0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE) {
    +++ description: None
      address:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "base:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
    }
```

```diff
+   Status: CREATED
    contract FeeDisburser (0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA)
    +++ description: Contract used to disburse funds from system FeeVault contracts, shares revenue with Optimism and bridges the rest of funds to L1.
```

```diff
+   Status: CREATED
    contract L2CrossDomainMessenger (0x4200000000000000000000000000000000000007)
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
```

```diff
+   Status: CREATED
    contract L2StandardBridge (0x4200000000000000000000000000000000000010)
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
```

```diff
+   Status: CREATED
    contract SequencerFeeVault (0x4200000000000000000000000000000000000011)
    +++ description: Collects the sequencer fees, which are withdrawable to the FeesCollector on L1.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x4200000000000000000000000000000000000012)
    +++ description: Factory contract to create bridge compliant ERC20 IOU token representations of bridged L1 ERC20 tokens.
```

```diff
+   Status: CREATED
    contract L1BlockNumber (0x4200000000000000000000000000000000000013)
    +++ description: Simple contract that returns the latest L1 block number.
```

```diff
+   Status: CREATED
    contract L2ERC721Bridge (0x4200000000000000000000000000000000000014)
    +++ description: The L2ERC721Bridge contract is the main entry point to deposit or withdraw ERC721 tokens from L2 to L1. This contract can store any token.
```

```diff
+   Status: CREATED
    contract L1Block (0x4200000000000000000000000000000000000015)
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
```

```diff
+   Status: CREATED
    contract L2ToL1MessagePasser (0x4200000000000000000000000000000000000016)
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC721Factory (0x4200000000000000000000000000000000000017)
    +++ description: Factory contract to create bridge compliant ERC721 IOU token representations of bridged L1 ERC721 tokens.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x4200000000000000000000000000000000000018)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BaseFeeVault (0x4200000000000000000000000000000000000019)
    +++ description: Collects EIP-1559 base fees, which are withdrawable to the FeesCollector on L1.
```

```diff
+   Status: CREATED
    contract L1FeeVault (0x420000000000000000000000000000000000001A)
    +++ description: Collects the L1 portion of the L2 transaction fees, which are withdrawable to the FeesCollector on L1.
```

```diff
+   Status: CREATED
    contract SchemaRegistry (0x4200000000000000000000000000000000000020)
    +++ description: Contracts to register schemas for the Ethereum Attestation Service (EAS).
```

```diff
+   Status: CREATED
    contract EAS (0x4200000000000000000000000000000000000021)
    +++ description: Contract containing the main logic for the Ethereum Attestation Service (EAS).
```

```diff
+   Status: CREATED
    contract GnosisSafeL2 (0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05)
    +++ description: None
```

Generated with discovered.json: 0x06b8809205a4b063daf2c81f483a8126e45eca9d

# Diff at Mon, 14 Jul 2025 12:44:48 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22779924
- current block number: 22779924

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22779924 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      address:
-        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      description:
-        "used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"
+        "used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"
      values.fallbackOwner:
-        "0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
+        "eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
      values.livenessGuard:
-        "0x24424336F04440b1c28685a38303aC33C9D14a25"
+        "eth:0x24424336F04440b1c28685a38303aC33C9D14a25"
      values.safe:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      implementationNames.0x0454092516c9A4d636d3CAfA1e82161376C8a748:
-        "LivenessModule"
      implementationNames.eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748:
+        "LivenessModule"
    }
```

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      address:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.addressManager:
-        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
+        "eth:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
      values.owner:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      implementationNames.0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E:
-        "ProxyAdmin"
      implementationNames.eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E:
+        "ProxyAdmin"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
+        "eth:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      values.$admin:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.$implementation:
-        "0x5493f4677A186f64805fe7317D6993ba4863988F"
+        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
      values.$pastUpgrades.0.2.0:
-        "0x3d2c2f8f95CAba644eA25319c4c08594b8DC0359"
+        "eth:0x3d2c2f8f95CAba644eA25319c4c08594b8DC0359"
      values.$pastUpgrades.1.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.2.2.0:
-        "0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
+        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
      values.$pastUpgrades.3.2.0:
-        "0x5493f4677A186f64805fe7317D6993ba4863988F"
+        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
      values.bridge:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      values.BRIDGE:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      implementationNames.0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84:
-        "Proxy"
      implementationNames.0x5493f4677A186f64805fe7317D6993ba4863988F:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84:
+        "Proxy"
      implementationNames.eth:0x5493f4677A186f64805fe7317D6993ba4863988F:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    EOA  (0x07dC0893cAfbF810e3E72505041f2865726Fd073) {
    +++ description: None
      address:
-        "0x07dC0893cAfbF810e3E72505041f2865726Fd073"
+        "eth:0x07dC0893cAfbF810e3E72505041f2865726Fd073"
    }
```

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      address:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      values.GnosisSafe_modules.0:
-        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      implementationNames.0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x0aA384EB2fedD2741277A0f72909A0d7275575D7) {
    +++ description: None
      address:
-        "0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
+        "eth:0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
    }
```

```diff
    EOA  (0x0E8A99738a50D523871739c6d676554b0E34252f) {
    +++ description: None
      address:
-        "0x0E8A99738a50D523871739c6d676554b0E34252f"
+        "eth:0x0E8A99738a50D523871739c6d676554b0E34252f"
    }
```

```diff
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C) {
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
      address:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      description:
-        "Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module."
+        "Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module."
      values.deputy:
-        "0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
+        "eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
      values.deputyGuardianModule:
-        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      values.eip712Domain.verifyingContract:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      values.foundationSafe:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0x126a736B18E0a64fBA19D421647A530E327E112C:
-        "DeputyPauseModule"
      implementationNames.eth:0x126a736B18E0a64fBA19D421647A530E327E112C:
+        "DeputyPauseModule"
    }
```

```diff
    contract Base Multisig 1 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      address:
-        "0x14536667Cd30e52C0b458BaACcB9faDA7046E056"
+        "eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x541a833E4303EB56a45bE7E8E4A908db97568d1e"
+        "eth:0x541a833E4303EB56a45bE7E8E4A908db97568d1e"
      values.$members.1:
-        "0x4427683AA1f0ff25ccDC4a5Db83010c1DE9b5fF4"
+        "eth:0x4427683AA1f0ff25ccDC4a5Db83010c1DE9b5fF4"
      values.$members.2:
-        "0xA31E1c38d5c37D8ECd0e94C80C0F7FD624d009A3"
+        "eth:0xA31E1c38d5c37D8ECd0e94C80C0F7FD624d009A3"
      values.$members.3:
-        "0x9bF96DCf51959915c8c343a3E50820Ad069A1859"
+        "eth:0x9bF96DCf51959915c8c343a3E50820Ad069A1859"
      values.$members.4:
-        "0xB37B2D42cb0C10ebf96279CcECa2cBFc47C6f236"
+        "eth:0xB37B2D42cb0C10ebf96279CcECa2cBFc47C6f236"
      values.$members.5:
-        "0x24c3AE1AeDB8142D32BB6d3B988f5910F272D53b"
+        "eth:0x24c3AE1AeDB8142D32BB6d3B988f5910F272D53b"
      values.$members.6:
-        "0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc"
+        "eth:0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc"
      values.$members.7:
-        "0x7Ad8E6B7B1f6D66F49559f20053Cef8a7b6c488E"
+        "eth:0x7Ad8E6B7B1f6D66F49559f20053Cef8a7b6c488E"
      values.$members.8:
-        "0x5468985B560D966dEDEa2DAF493f5756101137DC"
+        "eth:0x5468985B560D966dEDEa2DAF493f5756101137DC"
      values.$members.9:
-        "0x26c72586FB396325F58718152FEFA94E93Cf177b"
+        "eth:0x26c72586FB396325F58718152FEFA94E93Cf177b"
      values.$members.10:
-        "0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
+        "eth:0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
      values.$members.11:
-        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
+        "eth:0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
      values.$members.12:
-        "0xa3D3c103442F162856163d564b983ae538c6202D"
+        "eth:0xa3D3c103442F162856163d564b983ae538c6202D"
      values.$members.13:
-        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
+        "eth:0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
      implementationNames.0x14536667Cd30e52C0b458BaACcB9faDA7046E056:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e) {
    +++ description: None
      address:
-        "0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
+        "eth:0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
    }
```

```diff
    EOA  (0x18e982274f8C5B548D5aAc7aBef44D61504e1b3E) {
    +++ description: None
      address:
-        "0x18e982274f8C5B548D5aAc7aBef44D61504e1b3E"
+        "eth:0x18e982274f8C5B548D5aAc7aBef44D61504e1b3E"
    }
```

```diff
    EOA  (0x1C56A6d2A6Af643cea4E62e72B75B9bDe8d62e2B) {
    +++ description: None
      address:
-        "0x1C56A6d2A6Af643cea4E62e72B75B9bDe8d62e2B"
+        "eth:0x1C56A6d2A6Af643cea4E62e72B75B9bDe8d62e2B"
    }
```

```diff
    contract PreimageOracle (0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      address:
-        "0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
+        "eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
      implementationNames.0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3:
-        "PreimageOracle"
      implementationNames.eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3:
+        "PreimageOracle"
    }
```

```diff
    contract Base Security Council (0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd) {
    +++ description: None
      address:
-        "0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd"
+        "eth:0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0x5ff5C78ff194acc24C22DAaDdE4D639ebF18ACC6"
+        "eth:0x5ff5C78ff194acc24C22DAaDdE4D639ebF18ACC6"
      values.$members.1:
-        "0x82C80F34C4b5c153dB76122a11AaD2F77C99E766"
+        "eth:0x82C80F34C4b5c153dB76122a11AaD2F77C99E766"
      values.$members.2:
-        "0xa8ee754FD1d069fb4B5d652730A0ca5e07a3fb06"
+        "eth:0xa8ee754FD1d069fb4B5d652730A0ca5e07a3fb06"
      values.$members.3:
-        "0x1C56A6d2A6Af643cea4E62e72B75B9bDe8d62e2B"
+        "eth:0x1C56A6d2A6Af643cea4E62e72B75B9bDe8d62e2B"
      values.$members.4:
-        "0xA5657B88A0130a626fcDd6aAA59522373438CdFE"
+        "eth:0xA5657B88A0130a626fcDd6aAA59522373438CdFE"
      values.$members.5:
-        "0x21C7D1e6A81Daca071bA94839ab74C39A25f851F"
+        "eth:0x21C7D1e6A81Daca071bA94839ab74C39A25f851F"
      values.$members.6:
-        "0xa5959a39cA67b9fb473E4A3A898C611EEAc9CB73"
+        "eth:0xa5959a39cA67b9fb473E4A3A898C611EEAc9CB73"
      values.$members.7:
-        "0x18e982274f8C5B548D5aAc7aBef44D61504e1b3E"
+        "eth:0x18e982274f8C5B548D5aAc7aBef44D61504e1b3E"
      values.$members.8:
-        "0x99DB5BbA0db16e9aD05e3ff53310683CC3C971D2"
+        "eth:0x99DB5BbA0db16e9aD05e3ff53310683CC3C971D2"
      values.$members.9:
-        "0x0E8A99738a50D523871739c6d676554b0E34252f"
+        "eth:0x0E8A99738a50D523871739c6d676554b0E34252f"
      implementationNames.0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    EOA  (0x21C7D1e6A81Daca071bA94839ab74C39A25f851F) {
    +++ description: None
      address:
-        "0x21C7D1e6A81Daca071bA94839ab74C39A25f851F"
+        "eth:0x21C7D1e6A81Daca071bA94839ab74C39A25f851F"
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      address:
-        "0x24424336F04440b1c28685a38303aC33C9D14a25"
+        "eth:0x24424336F04440b1c28685a38303aC33C9D14a25"
      receivedPermissions.0.description:
-        "can remove members of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d."
+        "can remove members of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d."
      values.safe:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      implementationNames.0x24424336F04440b1c28685a38303aC33C9D14a25:
-        "LivenessGuard"
      implementationNames.eth:0x24424336F04440b1c28685a38303aC33C9D14a25:
+        "LivenessGuard"
    }
```

```diff
    EOA  (0x24c3AE1AeDB8142D32BB6d3B988f5910F272D53b) {
    +++ description: None
      address:
-        "0x24c3AE1AeDB8142D32BB6d3B988f5910F272D53b"
+        "eth:0x24c3AE1AeDB8142D32BB6d3B988f5910F272D53b"
    }
```

```diff
    EOA  (0x26c72586FB396325F58718152FEFA94E93Cf177b) {
    +++ description: None
      address:
-        "0x26c72586FB396325F58718152FEFA94E93Cf177b"
+        "eth:0x26c72586FB396325F58718152FEFA94E93Cf177b"
    }
```

```diff
    EOA  (0x3041BA32f451F5850c147805F5521AC206421623) {
    +++ description: None
      address:
-        "0x3041BA32f451F5850c147805F5521AC206421623"
+        "eth:0x3041BA32f451F5850c147805F5521AC206421623"
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      values.$admin:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.$implementation:
-        "0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A"
+        "eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.MESSENGER:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0x3154Cf16ccdb4C6d922629664174b904d80F2C35:
-        "L1ChugSplashProxy"
      implementationNames.0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A:
-        "L1StandardBridge"
      implementationNames.eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A:
+        "L1StandardBridge"
    }
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      address:
-        "0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
+        "eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
    }
```

```diff
    EOA  (0x3cd692eCE8b6573A2220ae00d0dEb98f0DfFA9a1) {
    +++ description: None
      address:
-        "0x3cd692eCE8b6573A2220ae00d0dEb98f0DfFA9a1"
+        "eth:0x3cd692eCE8b6573A2220ae00d0dEb98f0DfFA9a1"
    }
```

```diff
    EOA  (0x3Dad2200849925Bb46d9bF05aFa5f7F213F4c18E) {
    +++ description: None
      address:
-        "0x3Dad2200849925Bb46d9bF05aFa5f7F213F4c18E"
+        "eth:0x3Dad2200849925Bb46d9bF05aFa5f7F213F4c18E"
    }
```

```diff
    contract DelayedWETH_PermissionedGames (0x3E8a0B63f57e975c268d610ece93da5f78c01321) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      address:
-        "0x3E8a0B63f57e975c268d610ece93da5f78c01321"
+        "eth:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      values.$admin:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.$implementation:
-        "0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
+        "eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
      values.$pastUpgrades.0.2.0:
-        "0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
+        "eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
      values.$pastUpgrades.1.2.0:
-        "0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
+        "eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
      values.config:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.owner:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      implementationNames.0x3E8a0B63f57e975c268d610ece93da5f78c01321:
-        "Proxy"
      implementationNames.0x5e40B9231B86984b5150507046e354dbFbeD3d9e:
-        "DelayedWETH"
      implementationNames.eth:0x3E8a0B63f57e975c268d610ece93da5f78c01321:
+        "Proxy"
      implementationNames.eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e:
+        "DelayedWETH"
    }
```

```diff
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64) {
    +++ description: None
      address:
-        "0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
+        "eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
+        "eth:0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
      values.$members.1:
-        "0x4665374939642965EfD8357D4568D2A77f677429"
+        "eth:0x4665374939642965EfD8357D4568D2A77f677429"
      implementationNames.0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      address:
-        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
+        "eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      values.$admin:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.$implementation:
-        "0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
+        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
      values.$pastUpgrades.0.2.0:
-        "0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
+        "eth:0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
      values.$pastUpgrades.1.2.0:
-        "0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
+        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
      values.gameImpls.0:
-        "0xAB91FB6cef84199145133f75cBD96B8a31F184ED"
+        "eth:0xAB91FB6cef84199145133f75cBD96B8a31F184ED"
      values.gameImpls.1:
-        "0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49"
+        "eth:0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49"
      values.gameImpls.2:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.3:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.4:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.owner:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      implementationNames.0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e:
-        "Proxy"
      implementationNames.0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
-        "DisputeGameFactory"
      implementationNames.eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e:
+        "Proxy"
      implementationNames.eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
+        "DisputeGameFactory"
    }
```

```diff
    EOA  (0x4427683AA1f0ff25ccDC4a5Db83010c1DE9b5fF4) {
    +++ description: None
      address:
-        "0x4427683AA1f0ff25ccDC4a5Db83010c1DE9b5fF4"
+        "eth:0x4427683AA1f0ff25ccDC4a5Db83010c1DE9b5fF4"
    }
```

```diff
    EOA  (0x4665374939642965EfD8357D4568D2A77f677429) {
    +++ description: None
      address:
-        "0x4665374939642965EfD8357D4568D2A77f677429"
+        "eth:0x4665374939642965EfD8357D4568D2A77f677429"
    }
```

```diff
    contract OptimismPortal2 (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      address:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      values.$admin:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.$implementation:
-        "0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
+        "eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
      values.$pastUpgrades.0.2.0:
-        "0x5FB30336A8d0841cf15d452afA297cB6D10877D7"
+        "eth:0x5FB30336A8d0841cf15d452afA297cB6D10877D7"
      values.$pastUpgrades.1.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.2.2.0:
-        "0x2D778797049FE9259d947D1ED8e5442226dFB589"
+        "eth:0x2D778797049FE9259d947D1ED8e5442226dFB589"
      values.$pastUpgrades.3.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.4.2.0:
-        "0xe2F826324b2faf99E513D16D266c3F80aE87832B"
+        "eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"
      values.$pastUpgrades.5.2.0:
-        "0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"
+        "eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"
      values.$pastUpgrades.6.2.0:
-        "0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
+        "eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
      values.disputeGameFactory:
-        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
+        "eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      values.guardian:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.systemConfig:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      implementationNames.0x49048044D57e1C92A77f79988d21Fa8fAF74E97e:
-        "Proxy"
      implementationNames.0xB443Da3e07052204A02d630a8933dAc05a0d6fB4:
-        "OptimismPortal2"
      implementationNames.eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e:
+        "Proxy"
      implementationNames.eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4:
+        "OptimismPortal2"
    }
```

```diff
    EOA  (0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839) {
    +++ description: None
      address:
-        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
+        "eth:0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
    }
```

```diff
    contract AnchorStateRegistry (0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      address:
-        "0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
+        "eth:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
      values.$admin:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.$implementation:
-        "0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2"
+        "eth:0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2"
      values.$pastUpgrades.0.2.0:
-        "0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2"
+        "eth:0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2"
      values.disputeGameFactory:
-        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
+        "eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      values.portal:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7:
-        "Proxy"
      implementationNames.0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2:
-        "AnchorStateRegistry"
      implementationNames.eth:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7:
+        "Proxy"
      implementationNames.eth:0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2:
+        "AnchorStateRegistry"
    }
```

```diff
    EOA  (0x4A7322258c9E690e4CB8Cea6e5251443E956e61E) {
    +++ description: None
      address:
-        "0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
+        "eth:0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
    }
```

```diff
    EOA  (0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15) {
    +++ description: None
      address:
-        "0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
+        "eth:0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
    }
```

```diff
    EOA  (0x5050F69a9786F081509234F1a7F4684b5E5b76C9) {
    +++ description: None
      address:
-        "0x5050F69a9786F081509234F1a7F4684b5E5b76C9"
+        "eth:0x5050F69a9786F081509234F1a7F4684b5E5b76C9"
    }
```

```diff
    EOA  (0x51aCb8e1205De850D1b512584FeE9C29C3813dDa) {
    +++ description: None
      address:
-        "0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
+        "eth:0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
    }
```

```diff
    EOA  (0x541a833E4303EB56a45bE7E8E4A908db97568d1e) {
    +++ description: None
      address:
-        "0x541a833E4303EB56a45bE7E8E4A908db97568d1e"
+        "eth:0x541a833E4303EB56a45bE7E8E4A908db97568d1e"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      address:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      values.addressManager:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      values.owner:
-        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
+        "eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      implementationNames.0x543bA4AADBAb8f9025686Bd03993043599c6fB04:
-        "ProxyAdmin"
      implementationNames.eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x5468985B560D966dEDEa2DAF493f5756101137DC) {
    +++ description: None
      address:
-        "0x5468985B560D966dEDEa2DAF493f5756101137DC"
+        "eth:0x5468985B560D966dEDEa2DAF493f5756101137DC"
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      address:
-        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
+        "eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
+        "eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
      values.$members.1:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      implementationNames.0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x5FbEFA105bbd53b43bf537Cbc5cD30804Dd0c993) {
    +++ description: None
      address:
-        "0x5FbEFA105bbd53b43bf537Cbc5cD30804Dd0c993"
+        "eth:0x5FbEFA105bbd53b43bf537Cbc5cD30804Dd0c993"
    }
```

```diff
    EOA  (0x5ff5C78ff194acc24C22DAaDdE4D639ebF18ACC6) {
    +++ description: None
      address:
-        "0x5ff5C78ff194acc24C22DAaDdE4D639ebF18ACC6"
+        "eth:0x5ff5C78ff194acc24C22DAaDdE4D639ebF18ACC6"
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "eth:0x608d94945A64503E642E6370Ec598e519a2C1E53"
      values.$admin:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.$implementation:
-        "0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
+        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
      values.$pastUpgrades.0.2.0:
-        "0x3311aC7F72bb4108d9f4D5d50E7623B1498A9eC0"
+        "eth:0x3311aC7F72bb4108d9f4D5d50E7623B1498A9eC0"
      values.$pastUpgrades.1.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.2.2.0:
-        "0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
+        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      values.$pastUpgrades.3.2.0:
-        "0x276d3730f219f7ec22274f7263180b8452B46d47"
+        "eth:0x276d3730f219f7ec22274f7263180b8452B46d47"
      values.$pastUpgrades.4.2.0:
-        "0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
+        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
      values.messenger:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.MESSENGER:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0x608d94945A64503E642E6370Ec598e519a2C1E53:
-        "Proxy"
      implementationNames.0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
-        "L1ERC721Bridge"
      implementationNames.eth:0x608d94945A64503E642E6370Ec598e519a2C1E53:
+        "Proxy"
      implementationNames.eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865) {
    +++ description: None
      address:
-        "0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
+        "eth:0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
    }
```

```diff
    EOA  (0x642229f238fb9dE03374Be34B0eD8D9De80752c5) {
    +++ description: None
      address:
-        "0x642229f238fb9dE03374Be34B0eD8D9De80752c5"
+        "eth:0x642229f238fb9dE03374Be34B0eD8D9De80752c5"
    }
```

```diff
    EOA  (0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc) {
    +++ description: None
      address:
-        "0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc"
+        "eth:0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc"
    }
```

```diff
    EOA  (0x652BC529E171847E2fFddCeA13567643C84ccB5f) {
    +++ description: None
      address:
-        "0x652BC529E171847E2fFddCeA13567643C84ccB5f"
+        "eth:0x652BC529E171847E2fFddCeA13567643C84ccB5f"
    }
```

```diff
    EOA  (0x6CD3850756b7894774Ab715D136F9dD02837De50) {
    +++ description: None
      address:
-        "0x6CD3850756b7894774Ab715D136F9dD02837De50"
+        "eth:0x6CD3850756b7894774Ab715D136F9dD02837De50"
    }
```

```diff
    contract PermissionedDisputeGame (0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      address:
-        "0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49"
+        "eth:0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49"
      values.anchorStateRegistry:
-        "0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
+        "eth:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
      values.challenger:
-        "0x8Ca1E12404d16373Aef756179B185F27b2994F3a"
+        "eth:0x8Ca1E12404d16373Aef756179B185F27b2994F3a"
      values.gameCreator:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.l2BlockNumberChallenger:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.proposer:
-        "0x642229f238fb9dE03374Be34B0eD8D9De80752c5"
+        "eth:0x642229f238fb9dE03374Be34B0eD8D9De80752c5"
      values.vm:
-        "0xF027F4A985560fb13324e943edf55ad6F1d15Dc1"
+        "eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1"
      values.weth:
-        "0x3E8a0B63f57e975c268d610ece93da5f78c01321"
+        "eth:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      implementationNames.0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49:
-        "PermissionedDisputeGame"
      implementationNames.eth:0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49:
+        "PermissionedDisputeGame"
    }
```

```diff
    EOA  (0x73565876170a336Fa02fDe34EeD03E3121f70bA6) {
    +++ description: None
      address:
-        "0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
+        "eth:0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      values.$admin:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.$implementation:
-        "0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e"
+        "eth:0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e"
      values.$pastUpgrades.0.2.0:
-        "0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"
+        "eth:0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"
      values.$pastUpgrades.1.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.2.2.0:
-        "0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"
+        "eth:0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"
      values.$pastUpgrades.3.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.4.2.0:
-        "0xF56D96B2535B932656d3c04Ebf51baBff241D886"
+        "eth:0xF56D96B2535B932656d3c04Ebf51baBff241D886"
      values.$pastUpgrades.5.2.0:
-        "0x45C4e267aE21E90f72C8AbF43ddB5941c953482F"
+        "eth:0x45C4e267aE21E90f72C8AbF43ddB5941c953482F"
      values.$pastUpgrades.6.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.7.2.0:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.$pastUpgrades.8.2.0:
-        "0x760C48C62A85045A6B69f07F4a9f22868659CbCc"
+        "eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc"
      values.$pastUpgrades.9.2.0:
-        "0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
+        "eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
      values.$pastUpgrades.10.2.0:
-        "0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e"
+        "eth:0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e"
      values.batcherHash:
-        "0x5050F69a9786F081509234F1a7F4684b5E5b76C9"
+        "eth:0x5050F69a9786F081509234F1a7F4684b5E5b76C9"
      values.batchInbox:
-        "0xFf00000000000000000000000000000000008453"
+        "eth:0xFf00000000000000000000000000000000008453"
      values.disputeGameFactory:
-        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
+        "eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      values.getAddresses.l1CrossDomainMessenger:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.getAddresses.l1ERC721Bridge:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "eth:0x608d94945A64503E642E6370Ec598e519a2C1E53"
      values.getAddresses.l1StandardBridge:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      values.getAddresses.disputeGameFactory:
-        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
+        "eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      values.getAddresses.optimismPortal:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      values.getAddresses.optimismMintableERC20Factory:
-        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
+        "eth:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      values.l1CrossDomainMessenger:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.l1ERC721Bridge:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "eth:0x608d94945A64503E642E6370Ec598e519a2C1E53"
      values.l1StandardBridge:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      values.optimismMintableERC20Factory:
-        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
+        "eth:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      values.optimismPortal:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      values.owner:
-        "0x14536667Cd30e52C0b458BaACcB9faDA7046E056"
+        "eth:0x14536667Cd30e52C0b458BaACcB9faDA7046E056"
      values.sequencerInbox:
-        "0xFf00000000000000000000000000000000008453"
+        "eth:0xFf00000000000000000000000000000000008453"
      values.unsafeBlockSigner:
-        "0xAf6E19BE0F9cE7f8afd49a1824851023A8249e8a"
+        "eth:0xAf6E19BE0F9cE7f8afd49a1824851023A8249e8a"
      implementationNames.0x73a79Fab69143498Ed3712e519A88a918e1f4072:
-        "Proxy"
      implementationNames.0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e:
-        "SystemConfig"
      implementationNames.eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072:
+        "Proxy"
      implementationNames.eth:0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e:
+        "SystemConfig"
    }
```

```diff
    EOA  (0x7Ad8E6B7B1f6D66F49559f20053Cef8a7b6c488E) {
    +++ description: None
      address:
-        "0x7Ad8E6B7B1f6D66F49559f20053Cef8a7b6c488E"
+        "eth:0x7Ad8E6B7B1f6D66F49559f20053Cef8a7b6c488E"
    }
```

```diff
    contract Base Governance Multisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      address:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x9855054731540A48b28990B63DcF4f33d8AE46A1"
+        "eth:0x9855054731540A48b28990B63DcF4f33d8AE46A1"
      values.$members.1:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      implementationNames.0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x7cB07FE039a92B3D784f284D919503A381BEC54f) {
    +++ description: None
      address:
-        "0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
    }
```

```diff
    EOA  (0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39) {
    +++ description: None
      address:
-        "0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
+        "eth:0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
    }
```

```diff
    contract Escrow (0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3) {
    +++ description: Simple escrow that accepts tokens and allows to configure permissioned addresses that can access the tokens.
      address:
-        "0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3"
+        "eth:0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3"
      values.wards.0:
-        "0xBE8E3e3618f7474F8cB1d074A26afFef007E98FB"
+        "eth:0xBE8E3e3618f7474F8cB1d074A26afFef007E98FB"
      implementationNames.0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3:
-        "Escrow"
      implementationNames.eth:0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3:
+        "Escrow"
    }
```

```diff
    EOA  (0x82C80F34C4b5c153dB76122a11AaD2F77C99E766) {
    +++ description: None
      address:
-        "0x82C80F34C4b5c153dB76122a11AaD2F77C99E766"
+        "eth:0x82C80F34C4b5c153dB76122a11AaD2F77C99E766"
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      address:
-        "0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
+        "eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
      receivedPermissions.0.via.2.condition:
-        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
      directlyReceivedPermissions.0.condition:
-        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
      directlyReceivedPermissions.0.description:
-        "takes ownership of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "takes ownership of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
+        "eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
      values.$members.1:
-        "0x3041BA32f451F5850c147805F5521AC206421623"
+        "eth:0x3041BA32f451F5850c147805F5521AC206421623"
      values.$members.2:
-        "0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "eth:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
      values.$members.3:
-        "0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
+        "eth:0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
      values.$members.4:
-        "0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
+        "eth:0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
      values.$members.5:
-        "0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
      values.$members.6:
-        "0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
+        "eth:0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
      implementationNames.0x847B5c174615B1B7fDF770882256e2D3E95b9D92:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.$admin:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.$implementation:
-        "0x5D5a095665886119693F0B41d8DFeE78da033e8B"
+        "eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"
      values.$pastUpgrades.0.2.0:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.$pastUpgrades.1.2.0:
-        "0x81C4Bd600793EBd1C0323604E1F455fE50A951F8"
+        "eth:0x81C4Bd600793EBd1C0323604E1F455fE50A951F8"
      values.$pastUpgrades.2.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.3.2.0:
-        "0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
      values.$pastUpgrades.4.2.0:
-        "0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"
+        "eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"
      values.$pastUpgrades.5.2.0:
-        "0x5D5a095665886119693F0B41d8DFeE78da033e8B"
+        "eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      values.PORTAL:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      values.ResolvedDelegateProxy_addressManager:
-        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
+        "eth:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0x866E82a600A1414e583f7F13623F1aC5d58b0Afa:
-        "ResolvedDelegateProxy"
      implementationNames.0x5D5a095665886119693F0B41d8DFeE78da033e8B:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B:
+        "L1CrossDomainMessenger"
    }
```

```diff
    EOA  (0x8Ca1E12404d16373Aef756179B185F27b2994F3a) {
    +++ description: None
      address:
-        "0x8Ca1E12404d16373Aef756179B185F27b2994F3a"
+        "eth:0x8Ca1E12404d16373Aef756179B185F27b2994F3a"
    }
```

```diff
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
+        "eth:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
      values.owner:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      implementationNames.0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2:
-        "AddressManager"
      implementationNames.eth:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2:
+        "AddressManager"
    }
```

```diff
    EOA  (0x92827223f6b397CE9F208eE352bacA710765cACb) {
    +++ description: None
      address:
-        "0x92827223f6b397CE9F208eE352bacA710765cACb"
+        "eth:0x92827223f6b397CE9F208eE352bacA710765cACb"
    }
```

```diff
    EOA  (0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447) {
    +++ description: None
      address:
-        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
+        "eth:0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.$admin:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      values.$implementation:
-        "0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
+        "eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
      values.$pastUpgrades.0.2.0:
-        "0x53c165169401764778F780a69701385eb0FF19B7"
+        "eth:0x53c165169401764778F780a69701385eb0FF19B7"
      values.$pastUpgrades.1.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.2.2.0:
-        "0x53c165169401764778F780a69701385eb0FF19B7"
+        "eth:0x53c165169401764778F780a69701385eb0FF19B7"
      values.$pastUpgrades.3.2.0:
-        "0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
+        "eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
      values.guardian:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      implementationNames.0x95703e0982140D16f8ebA6d158FccEde42f04a4C:
-        "Proxy"
      implementationNames.0x4da82a327773965b8d4D85Fa3dB8249b387458E7:
-        "SuperchainConfig"
      implementationNames.eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C:
+        "Proxy"
      implementationNames.eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7:
+        "SuperchainConfig"
    }
```

```diff
    contract Base Coordinator Multisig (0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      address:
-        "0x9855054731540A48b28990B63DcF4f33d8AE46A1"
+        "eth:0x9855054731540A48b28990B63DcF4f33d8AE46A1"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd"
+        "eth:0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd"
      values.$members.1:
-        "0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110"
+        "eth:0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110"
      implementationNames.0x9855054731540A48b28990B63DcF4f33d8AE46A1:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x9855054731540A48b28990B63DcF4f33d8AE46A1:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x99DB5BbA0db16e9aD05e3ff53310683CC3C971D2) {
    +++ description: None
      address:
-        "0x99DB5BbA0db16e9aD05e3ff53310683CC3C971D2"
+        "eth:0x99DB5BbA0db16e9aD05e3ff53310683CC3C971D2"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      address:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      values.$implementation:
-        "0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F"
+        "eth:0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F"
      values.$members.0:
-        "0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
+        "eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
      values.$members.1:
-        "0x3041BA32f451F5850c147805F5521AC206421623"
+        "eth:0x3041BA32f451F5850c147805F5521AC206421623"
      values.$members.2:
-        "0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "eth:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
      values.$members.3:
-        "0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
+        "eth:0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
      values.$members.4:
-        "0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
+        "eth:0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
      values.$members.5:
-        "0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
      values.$members.6:
-        "0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
+        "eth:0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
      values.getModules.0:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      values.GnosisSafe_modules.0:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      implementationNames.0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A:
-        "Proxy"
      implementationNames.0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F:
-        "GnosisSafe"
      implementationNames.eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A:
+        "Proxy"
      implementationNames.eth:0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa) {
    +++ description: None
      address:
-        "0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
+        "eth:0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
    }
```

```diff
    EOA  (0x9bF96DCf51959915c8c343a3E50820Ad069A1859) {
    +++ description: None
      address:
-        "0x9bF96DCf51959915c8c343a3E50820Ad069A1859"
+        "eth:0x9bF96DCf51959915c8c343a3E50820Ad069A1859"
    }
```

```diff
    contract Base Multisig 2 (0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110) {
    +++ description: None
      address:
-        "0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110"
+        "eth:0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0x6CD3850756b7894774Ab715D136F9dD02837De50"
+        "eth:0x6CD3850756b7894774Ab715D136F9dD02837De50"
      values.$members.1:
-        "0x3cd692eCE8b6573A2220ae00d0dEb98f0DfFA9a1"
+        "eth:0x3cd692eCE8b6573A2220ae00d0dEb98f0DfFA9a1"
      values.$members.2:
-        "0x5FbEFA105bbd53b43bf537Cbc5cD30804Dd0c993"
+        "eth:0x5FbEFA105bbd53b43bf537Cbc5cD30804Dd0c993"
      values.$members.3:
-        "0x3Dad2200849925Bb46d9bF05aFa5f7F213F4c18E"
+        "eth:0x3Dad2200849925Bb46d9bF05aFa5f7F213F4c18E"
      values.$members.4:
-        "0xB011a32ED8b4F70D9943A2199F539bbeCd7b62F7"
+        "eth:0xB011a32ED8b4F70D9943A2199F539bbeCd7b62F7"
      values.$members.5:
-        "0xf9e320f3dA12E68af219d9E2A490Dd649f6B177c"
+        "eth:0xf9e320f3dA12E68af219d9E2A490Dd649f6B177c"
      implementationNames.0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    contract wstETHEscrow (0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      address:
-        "0x9de443AdC5A411E83F1878Ef24C3F52C61571e72"
+        "eth:0x9de443AdC5A411E83F1878Ef24C3F52C61571e72"
      values.$admin:
-        "0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.$implementation:
-        "0x313819736457910aC1Dd21a712a37f3d7595645A"
+        "eth:0x313819736457910aC1Dd21a712a37f3d7595645A"
      values.$pastUpgrades.0.2.0:
-        "0x313819736457910aC1Dd21a712a37f3d7595645A"
+        "eth:0x313819736457910aC1Dd21a712a37f3d7595645A"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.accessControl.0x4b43b36766bde12c5e9cbbc37d15f8d1f769f08f54720ab370faeb4ce893753a.members.0:
-        "0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.accessControl.0x63f736f21cb2943826cd50b191eb054ebbea670e4e962d0527611f830cd399d6.members.0:
-        "0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.accessControl.0x63f736f21cb2943826cd50b191eb054ebbea670e4e962d0527611f830cd399d6.members.1:
-        "0x73b047fe6337183A454c5217241D780a932777bD"
+        "eth:0x73b047fe6337183A454c5217241D780a932777bD"
      values.accessControl.0x9ab8816a3dc0b3849ec1ac00483f6ec815b07eee2fd766a353311c823ad59d0d.members.0:
-        "0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.accessControl.0x94a954c0bc99227eddbc0715a62a7e1056ed8784cd719c2303b685683908857c.members.0:
-        "0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.accessControl.0x94a954c0bc99227eddbc0715a62a7e1056ed8784cd719c2303b685683908857c.members.1:
-        "0x73b047fe6337183A454c5217241D780a932777bD"
+        "eth:0x73b047fe6337183A454c5217241D780a932777bD"
      values.l1Token:
-        "0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0"
+        "eth:0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0"
      values.l2Token:
-        "0xc1CBa3fCea344f92D9239c08C0568f6F2F0ee452"
+        "eth:0xc1CBa3fCea344f92D9239c08C0568f6F2F0ee452"
      values.l2TokenBridge:
-        "0xac9D11cD4D7eF6e54F14643a393F68Ca014287AB"
+        "eth:0xac9D11cD4D7eF6e54F14643a393F68Ca014287AB"
      values.messenger:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.proxy__getAdmin:
-        "0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.proxy__getImplementation:
-        "0x313819736457910aC1Dd21a712a37f3d7595645A"
+        "eth:0x313819736457910aC1Dd21a712a37f3d7595645A"
      implementationNames.0x9de443AdC5A411E83F1878Ef24C3F52C61571e72:
-        "OssifiableProxy"
      implementationNames.0x313819736457910aC1Dd21a712a37f3d7595645A:
-        "L1ERC20TokenBridge"
      implementationNames.eth:0x9de443AdC5A411E83F1878Ef24C3F52C61571e72:
+        "OssifiableProxy"
      implementationNames.eth:0x313819736457910aC1Dd21a712a37f3d7595645A:
+        "L1ERC20TokenBridge"
    }
```

```diff
    EOA  (0x9Eb11A55132c851b9991F148b3Af791ca498fD7A) {
    +++ description: None
      address:
-        "0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
+        "eth:0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
    }
```

```diff
    contract DelayedWETH_PermissionlessGames (0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      address:
-        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "eth:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      values.$admin:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.$implementation:
-        "0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
+        "eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
      values.$pastUpgrades.0.2.0:
-        "0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
+        "eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
      values.$pastUpgrades.1.2.0:
-        "0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
+        "eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
      values.config:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.owner:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
+        "eth:0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      implementationNames.0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8:
-        "Proxy"
      implementationNames.0x5e40B9231B86984b5150507046e354dbFbeD3d9e:
-        "DelayedWETH"
      implementationNames.eth:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8:
+        "Proxy"
      implementationNames.eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e:
+        "DelayedWETH"
    }
```

```diff
    EOA  (0xA31E1c38d5c37D8ECd0e94C80C0F7FD624d009A3) {
    +++ description: None
      address:
-        "0xA31E1c38d5c37D8ECd0e94C80C0F7FD624d009A3"
+        "eth:0xA31E1c38d5c37D8ECd0e94C80C0F7FD624d009A3"
    }
```

```diff
    EOA  (0xa3D3c103442F162856163d564b983ae538c6202D) {
    +++ description: None
      address:
-        "0xa3D3c103442F162856163d564b983ae538c6202D"
+        "eth:0xa3D3c103442F162856163d564b983ae538c6202D"
    }
```

```diff
    EOA  (0xA5657B88A0130a626fcDd6aAA59522373438CdFE) {
    +++ description: None
      address:
-        "0xA5657B88A0130a626fcDd6aAA59522373438CdFE"
+        "eth:0xA5657B88A0130a626fcDd6aAA59522373438CdFE"
    }
```

```diff
    contract SkyLink Bridge (0xA5874756416Fa632257eEA380CAbd2E87cED352A) {
    +++ description: Custom bridge for USDS and sUSDS managed by Sky governance.
      address:
-        "0xA5874756416Fa632257eEA380CAbd2E87cED352A"
+        "eth:0xA5874756416Fa632257eEA380CAbd2E87cED352A"
      values.$admin:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.$implementation:
-        "0xaeFd31c2e593Dc971f9Cb42cBbD5d4AD7F1970b6"
+        "eth:0xaeFd31c2e593Dc971f9Cb42cBbD5d4AD7F1970b6"
      values.$pastUpgrades.0.2.0:
-        "0xaeFd31c2e593Dc971f9Cb42cBbD5d4AD7F1970b6"
+        "eth:0xaeFd31c2e593Dc971f9Cb42cBbD5d4AD7F1970b6"
      values.escrow:
-        "0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3"
+        "eth:0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3"
      values.getImplementation:
-        "0xaeFd31c2e593Dc971f9Cb42cBbD5d4AD7F1970b6"
+        "eth:0xaeFd31c2e593Dc971f9Cb42cBbD5d4AD7F1970b6"
      values.messenger:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.otherBridge:
-        "0xee44cdb68D618d58F75d9fe0818B640BD7B8A7B7"
+        "eth:0xee44cdb68D618d58F75d9fe0818B640BD7B8A7B7"
      implementationNames.0xA5874756416Fa632257eEA380CAbd2E87cED352A:
-        "ERC1967Proxy"
      implementationNames.0xaeFd31c2e593Dc971f9Cb42cBbD5d4AD7F1970b6:
-        "L1TokenBridge"
      implementationNames.eth:0xA5874756416Fa632257eEA380CAbd2E87cED352A:
+        "ERC1967Proxy"
      implementationNames.eth:0xaeFd31c2e593Dc971f9Cb42cBbD5d4AD7F1970b6:
+        "L1TokenBridge"
    }
```

```diff
    EOA  (0xa5959a39cA67b9fb473E4A3A898C611EEAc9CB73) {
    +++ description: None
      address:
-        "0xa5959a39cA67b9fb473E4A3A898C611EEAc9CB73"
+        "eth:0xa5959a39cA67b9fb473E4A3A898C611EEAc9CB73"
    }
```

```diff
    EOA  (0xa8ee754FD1d069fb4B5d652730A0ca5e07a3fb06) {
    +++ description: None
      address:
-        "0xa8ee754FD1d069fb4B5d652730A0ca5e07a3fb06"
+        "eth:0xa8ee754FD1d069fb4B5d652730A0ca5e07a3fb06"
    }
```

```diff
    contract FaultDisputeGame (0xAB91FB6cef84199145133f75cBD96B8a31F184ED) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      address:
-        "0xAB91FB6cef84199145133f75cBD96B8a31F184ED"
+        "eth:0xAB91FB6cef84199145133f75cBD96B8a31F184ED"
      values.anchorStateRegistry:
-        "0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
+        "eth:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
      values.gameCreator:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.l2BlockNumberChallenger:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.vm:
-        "0xF027F4A985560fb13324e943edf55ad6F1d15Dc1"
+        "eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1"
      values.weth:
-        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "eth:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      implementationNames.0xAB91FB6cef84199145133f75cBD96B8a31F184ED:
-        "FaultDisputeGame"
      implementationNames.eth:0xAB91FB6cef84199145133f75cBD96B8a31F184ED:
+        "FaultDisputeGame"
    }
```

```diff
    EOA  (0xAf6E19BE0F9cE7f8afd49a1824851023A8249e8a) {
    +++ description: None
      address:
-        "0xAf6E19BE0F9cE7f8afd49a1824851023A8249e8a"
+        "eth:0xAf6E19BE0F9cE7f8afd49a1824851023A8249e8a"
    }
```

```diff
    EOA  (0xB011a32ED8b4F70D9943A2199F539bbeCd7b62F7) {
    +++ description: None
      address:
-        "0xB011a32ED8b4F70D9943A2199F539bbeCd7b62F7"
+        "eth:0xB011a32ED8b4F70D9943A2199F539bbeCd7b62F7"
    }
```

```diff
    EOA  (0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5) {
    +++ description: None
      address:
-        "0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
+        "eth:0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
    }
```

```diff
    EOA  (0xB37B2D42cb0C10ebf96279CcECa2cBFc47C6f236) {
    +++ description: None
      address:
-        "0xB37B2D42cb0C10ebf96279CcECa2cBFc47C6f236"
+        "eth:0xB37B2D42cb0C10ebf96279CcECa2cBFc47C6f236"
    }
```

```diff
    EOA  (0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8) {
    +++ description: None
      address:
-        "0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
+        "eth:0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
    }
```

```diff
    EOA  (0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9) {
    +++ description: None
      address:
-        "0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
+        "eth:0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      address:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x07dC0893cAfbF810e3E72505041f2865726Fd073"
+        "eth:0x07dC0893cAfbF810e3E72505041f2865726Fd073"
      values.$members.1:
-        "0x652BC529E171847E2fFddCeA13567643C84ccB5f"
+        "eth:0x652BC529E171847E2fFddCeA13567643C84ccB5f"
      values.$members.2:
-        "0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
+        "eth:0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
      values.$members.3:
-        "0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
+        "eth:0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
      values.$members.4:
-        "0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
+        "eth:0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
      values.$members.5:
-        "0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
+        "eth:0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
      values.$members.6:
-        "0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
+        "eth:0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
      values.$members.7:
-        "0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
+        "eth:0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
      values.$members.8:
-        "0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
+        "eth:0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
      values.$members.9:
-        "0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
+        "eth:0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
      values.$members.10:
-        "0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
+        "eth:0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
      values.$members.11:
-        "0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
+        "eth:0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
      values.$members.12:
-        "0x92827223f6b397CE9F208eE352bacA710765cACb"
+        "eth:0x92827223f6b397CE9F208eE352bacA710765cACb"
      values.GnosisSafe_modules.0:
-        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      implementationNames.0xc2819DC788505Aac350142A7A707BF9D03E3Bd03:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      address:
-        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      description:
-        "allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe."
+        "allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe."
      values.deputyGuardian:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      values.safe:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B:
-        "DeputyGuardianModule"
      implementationNames.eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B:
+        "DeputyGuardianModule"
    }
```

```diff
    EOA  (0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90) {
    +++ description: None
      address:
-        "0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
+        "eth:0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
    }
```

```diff
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      values.owner:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      implementationNames.0xdE1FCfB0851916CA5101820A69b13a4E276bd81F:
-        "Lib_AddressManager"
      implementationNames.eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F:
+        "Lib_AddressManager"
    }
```

```diff
    EOA  (0xE7dEA1306D9F829bA469d1904c50903b46ebd02e) {
    +++ description: None
      address:
-        "0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "eth:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
    }
```

```diff
    EOA  (0xee44cdb68D618d58F75d9fe0818B640BD7B8A7B7) {
    +++ description: None
      address:
-        "0xee44cdb68D618d58F75d9fe0818B640BD7B8A7B7"
+        "eth:0xee44cdb68D618d58F75d9fe0818B640BD7B8A7B7"
    }
```

```diff
    EOA  (0xEF9A98511939eEe6Ec69af62082E3F2ff606877c) {
    +++ description: None
      address:
-        "0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
+        "eth:0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
    }
```

```diff
    contract MIPS (0xF027F4A985560fb13324e943edf55ad6F1d15Dc1) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      address:
-        "0xF027F4A985560fb13324e943edf55ad6F1d15Dc1"
+        "eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1"
      values.oracle:
-        "0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
+        "eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
      implementationNames.0xF027F4A985560fb13324e943edf55ad6F1d15Dc1:
-        "MIPS64"
      implementationNames.eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1:
+        "MIPS64"
    }
```

```diff
    EOA  (0xf9e320f3dA12E68af219d9E2A490Dd649f6B177c) {
    +++ description: None
      address:
-        "0xf9e320f3dA12E68af219d9E2A490Dd649f6B177c"
+        "eth:0xf9e320f3dA12E68af219d9E2A490Dd649f6B177c"
    }
```

```diff
    EOA  (0xFf00000000000000000000000000000000008453) {
    +++ description: None
      address:
-        "0xFf00000000000000000000000000000000008453"
+        "eth:0xFf00000000000000000000000000000000008453"
    }
```

```diff
+   Status: CREATED
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748)
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C)
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
```

```diff
+   Status: CREATED
    contract Base Multisig 1 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract Base Security Council (0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract DelayedWETH_PermissionedGames (0x3E8a0B63f57e975c268d610ece93da5f78c01321)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract OptimismPortal2 (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e)
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract Base Governance Multisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Escrow (0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3)
    +++ description: Simple escrow that accepts tokens and allows to configure permissioned addresses that can access the tokens.
```

```diff
+   Status: CREATED
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract Base Coordinator Multisig (0x9855054731540A48b28990B63DcF4f33d8AE46A1)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Base Multisig 2 (0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110)
    +++ description: None
```

```diff
+   Status: CREATED
    contract wstETHEscrow (0x9de443AdC5A411E83F1878Ef24C3F52C61571e72)
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
```

```diff
+   Status: CREATED
    contract DelayedWETH_PermissionlessGames (0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract SkyLink Bridge (0xA5874756416Fa632257eEA380CAbd2E87cED352A)
    +++ description: Custom bridge for USDS and sUSDS managed by Sky governance.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0xAB91FB6cef84199145133f75cBD96B8a31F184ED)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B)
    +++ description: allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract MIPS (0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

Generated with discovered.json: 0x9eab3caf5d5c89c565322841e493295c86693652

# Diff at Mon, 14 Jul 2025 08:02:43 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22779924
- current block number: 22779924

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22779924 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x7c9caf743ff203f254ac2ac72a3bd31d874e9305

# Diff at Fri, 04 Jul 2025 12:18:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22779924
- current block number: 22779924

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22779924 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      directlyReceivedPermissions.0.from:
-        "ethereum:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
    }
```

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
+        "eth:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
+        "eth:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
+        "eth:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
+        "eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
+        "eth:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
      directlyReceivedPermissions.7.from:
-        "ethereum:0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "eth:0x608d94945A64503E642E6370Ec598e519a2C1E53"
      directlyReceivedPermissions.8.from:
-        "ethereum:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      directlyReceivedPermissions.9.from:
-        "ethereum:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      directlyReceivedPermissions.10.from:
-        "ethereum:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "eth:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
    }
```

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C) {
    +++ description: Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
      directlyReceivedPermissions.0.from:
-        "ethereum:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
    }
```

```diff
    contract Base Multisig 1 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
    }
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.via.3.address:
-        "ethereum:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      receivedPermissions.0.via.2.address:
-        "ethereum:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      receivedPermissions.0.via.1.address:
-        "ethereum:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      receivedPermissions.0.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
    }
```

```diff
    EOA  (0x5050F69a9786F081509234F1a7F4684b5E5b76C9) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      receivedPermissions.0.from:
-        "ethereum:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      receivedPermissions.1.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
    }
```

```diff
    contract Base Governance Multisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
+        "eth:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      receivedPermissions.1.from:
-        "ethereum:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
+        "eth:0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
      receivedPermissions.2.from:
-        "ethereum:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "eth:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      receivedPermissions.3.from:
-        "ethereum:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
+        "eth:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      receivedPermissions.4.from:
-        "ethereum:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "eth:0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      receivedPermissions.5.from:
-        "ethereum:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
+        "eth:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      receivedPermissions.6.from:
-        "ethereum:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
+        "eth:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      receivedPermissions.7.from:
-        "ethereum:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "eth:0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      receivedPermissions.8.from:
-        "ethereum:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
+        "eth:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      receivedPermissions.9.from:
-        "ethereum:0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "eth:0x608d94945A64503E642E6370Ec598e519a2C1E53"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      receivedPermissions.10.from:
-        "ethereum:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "eth:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      receivedPermissions.11.via.0.address:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      receivedPermissions.11.from:
-        "ethereum:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      receivedPermissions.12.via.0.address:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      receivedPermissions.12.from:
-        "ethereum:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "eth:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "eth:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions.0.via.2.address:
-        "ethereum:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      receivedPermissions.0.via.1.address:
-        "ethereum:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      receivedPermissions.0.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.0.via.1.address:
-        "ethereum:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      receivedPermissions.0.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      directlyReceivedPermissions.0.from:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
    }
```

Generated with discovered.json: 0xd098a354da45625a55e6a232868e4a4870ffeab9

# Diff at Wed, 25 Jun 2025 07:27:27 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4bade41aedf0f9269688f2c05f04d2992bb2ca38 block: 22744050
- current block number: 22779924

## Description

Upgrade to new SystemConfig with single line change: maximumGasLimit = 500M (prev 200M, current 150M).

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.0:
-        "0x921de6fc906d159fdcef862d2b9559063f5e7b9b7588fa5f33153360ddf296e7"
+        "0x44a79df61c4e5a48fa30bc46adf51d2a5ac4d98cdd6a6e9a38aef9f6dee96934"
      values.$implementation:
-        "0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
+        "0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e"
      values.$pastUpgrades.10:
+        ["2024-12-11T23:00:59.000Z","0x1fdbb2443b479fedc7a6e43400a5f09c883aa00d3e7b40bc7238a08e43625294",["0x45C4e267aE21E90f72C8AbF43ddB5941c953482F"]]
      values.$pastUpgrades.9.2:
-        "0x1fdbb2443b479fedc7a6e43400a5f09c883aa00d3e7b40bc7238a08e43625294"
+        "2025-02-04T20:28:47.000Z"
      values.$pastUpgrades.9.1.0:
-        "0x45C4e267aE21E90f72C8AbF43ddB5941c953482F"
+        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.9.0:
-        "2024-12-11T23:00:59.000Z"
+        "0x765a2eb3c7eecea5722b120037123eaec9e6ef4b6a53ba2bcfb88ef08fae074b"
      values.$pastUpgrades.8.2:
-        "2025-02-04T20:28:47.000Z"
+        ["0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]
      values.$pastUpgrades.8.1:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "2025-02-04T20:28:47.000Z"
      values.$pastUpgrades.7.2.0:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"
      values.$pastUpgrades.7.1:
-        "2025-02-04T20:28:47.000Z"
+        "2023-06-15T01:51:47.000Z"
      values.$pastUpgrades.7.0:
-        "0x765a2eb3c7eecea5722b120037123eaec9e6ef4b6a53ba2bcfb88ef08fae074b"
+        "0x0a7442e325dac626d8c16a7a052e9a2ee8cd08a5b8c9796228b4d297e20ea3cc"
      values.$pastUpgrades.6.2.0:
-        "0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"
+        "0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"
      values.$pastUpgrades.6.1:
-        "2023-06-15T01:51:47.000Z"
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.6.0:
-        "0x0a7442e325dac626d8c16a7a052e9a2ee8cd08a5b8c9796228b4d297e20ea3cc"
+        "2024-06-28T16:32:47.000Z"
      values.$pastUpgrades.5.2:
-        ["0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"]
+        "0x289aeed24a156bbb3b03cbbe0ef4e5fc873436d41cf50c746cdd380ff26be89b"
      values.$pastUpgrades.5.1:
-        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
+        ["0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e"]
      values.$pastUpgrades.5.0:
-        "2024-06-28T16:32:47.000Z"
+        "2025-06-24T20:34:47.000Z"
      values.$upgradeCount:
-        10
+        11
      values.maximumGasLimit:
-        200000000
+        500000000
      values.version:
-        "2.5.0"
+        "2.5.0+max-gas-limit-500M"
      implementationNames.0x340f923E5c7cbB2171146f64169EC9d5a9FfE647:
-        "SystemConfig"
      implementationNames.0x78FFE9209dFF6Fe1c9B6F3EFdF996BeE60346D0e:
+        "SystemConfig"
    }
```

## Source code changes

```diff
.../{.flat@22744050 => .flat}/SystemConfig/SystemConfig.sol         | 6 +++---
 1 file changed, 3 insertions(+), 3 deletions(-)
```

Generated with discovered.json: 0x5c5688c0fc1f37774dcc36991c8f73335f130f91

# Diff at Fri, 20 Jun 2025 06:58:24 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@70109db050355e01a50f54497c60fdd17bbdbc2d block: 22631283
- current block number: 22744050

## Description

elasticity +50%.

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.eip1559Elasticity:
-        2
+        3
    }
```

Generated with discovered.json: 0x7c51dfb9be4110c40daae1719d6b0574cbfa5172

# Diff at Mon, 16 Jun 2025 08:41:43 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22631283
- current block number: 22631283

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22631283 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions.10:
+        {"permission":"upgrade","from":"ethereum:0x3E8a0B63f57e975c268d610ece93da5f78c01321","role":"admin"}
      directlyReceivedPermissions.9.from:
-        "ethereum:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
+        "ethereum:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
      directlyReceivedPermissions.8.from:
-        "ethereum:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
+        "ethereum:0x608d94945A64503E642E6370Ec598e519a2C1E53"
      directlyReceivedPermissions.7.from:
-        "ethereum:0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "ethereum:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
+        "ethereum:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "ethereum:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      directlyReceivedPermissions.4.from:
-        "ethereum:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "ethereum:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
+        "ethereum:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
    }
```

```diff
    contract Base Governance Multisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      receivedPermissions.12:
+        {"permission":"upgrade","from":"ethereum:0x3E8a0B63f57e975c268d610ece93da5f78c01321","role":"admin","via":[{"address":"ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.11.from:
-        "ethereum:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
+        "ethereum:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
      receivedPermissions.10.from:
-        "ethereum:0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
+        "ethereum:0x608d94945A64503E642E6370Ec598e519a2C1E53"
      receivedPermissions.9.from:
-        "ethereum:0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "ethereum:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      receivedPermissions.8.from:
-        "ethereum:0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
+        "ethereum:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      receivedPermissions.7.from:
-        "ethereum:0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "ethereum:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      receivedPermissions.6.from:
-        "ethereum:0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "ethereum:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      receivedPermissions.5.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.5.from:
-        "ethereum:0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
+        "ethereum:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      receivedPermissions.5.role:
-        "admin"
+        ".owner"
      receivedPermissions.5.via:
-        [{"address":"ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]
      receivedPermissions.5.description:
+        "can pull funds from the contract in case of emergency."
      receivedPermissions.4.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.4.from:
-        "ethereum:0x3E8a0B63f57e975c268d610ece93da5f78c01321"
+        "ethereum:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      receivedPermissions.4.description:
-        "can pull funds from the contract in case of emergency."
      receivedPermissions.4.role:
-        ".owner"
+        "admin"
      receivedPermissions.4.via:
+        [{"address":"ethereum:0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
    }
```

Generated with discovered.json: 0xc791677705c423cfe7535507bb866e27fce879c4

# Diff at Mon, 09 Jun 2025 10:53:58 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7cc006dadcc55e6cce3be3eb03d491835943fb43 block: 30124700
- current block number: 31338532

## Description

FeeDisburser admin moved to EOA.

## Watched changes

```diff
    contract FeeDisburser (0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA) {
    +++ description: Contract used to disburse funds from system FeeVault contracts, shares revenue with Optimism and bridges the rest of funds to L1.
      values.$admin:
-        "0xd94E416cf2c7167608B2515B7e4102B41efff94f"
+        "0xaD5B57FEB77e294fD7BF5EBE9aB01caA0a90B221"
    }
```

```diff
-   Status: DELETED
    contract GnosisSafeL2 (0xd94E416cf2c7167608B2515B7e4102B41efff94f)
    +++ description: None
```

## Source code changes

```diff
.../GnosisSafeL2}/GnosisSafeL2.sol                 |    0
 .../GnosisSafeL2}/GnosisSafeProxy.p.sol            |    0
 .../GnosisSafeL2.sol => /dev/null                  | 1032 --------------------
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 4 files changed, 1067 deletions(-)
```

Generated with discovered.json: 0x459fd1149f8160317e48b6c68f151414ba0a1be1

# Diff at Fri, 06 Jun 2025 12:28:27 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@53e2933f99050c9e14880373922d3232f9074832 block: 22631283
- current block number: 22631283

## Description

config: silent maker/sky escrow template added.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22631283 (main branch discovery), not current.

```diff
    contract Escrow (0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3) {
    +++ description: Simple escrow that accepts tokens and allows to configure permissioned addresses that can access the tokens.
      values.wards:
+        ["0xBE8E3e3618f7474F8cB1d074A26afFef007E98FB"]
      template:
+        "maker/L1Escrow"
      description:
+        "Simple escrow that accepts tokens and allows to configure permissioned addresses that can access the tokens."
    }
```

Generated with discovered.json: 0x2a2d62314698afd8359e9b7614d29b2b5ac58df5

# Diff at Wed, 04 Jun 2025 12:31:49 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@243ef5b7e32e78ae0ff8985c4f129996d0c48c80 block: 22593373
- current block number: 22631283

## Description

Base Multisig 1 signer rotation.

## Watched changes

```diff
    contract Base Multisig 1 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      values.$members.13:
-        "0xe32868ec7762650DdE723e945D638A05900974F4"
+        "0x9bF96DCf51959915c8c343a3E50820Ad069A1859"
      values.$members.12:
-        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
+        "0x541a833E4303EB56a45bE7E8E4A908db97568d1e"
      values.$members.7:
-        "0x5468985B560D966dEDEa2DAF493f5756101137DC"
+        "0x4427683AA1f0ff25ccDC4a5Db83010c1DE9b5fF4"
      values.$members.6:
-        "0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc"
+        "0x5468985B560D966dEDEa2DAF493f5756101137DC"
      values.$members.5:
-        "0x24c3AE1AeDB8142D32BB6d3B988f5910F272D53b"
+        "0xA31E1c38d5c37D8ECd0e94C80C0F7FD624d009A3"
      values.$members.4:
-        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
+        "0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc"
      values.$members.3:
-        "0xa3D3c103442F162856163d564b983ae538c6202D"
+        "0x24c3AE1AeDB8142D32BB6d3B988f5910F272D53b"
      values.$members.2:
-        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
+        "0xa3D3c103442F162856163d564b983ae538c6202D"
      values.$members.1:
-        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
+        "0xB37B2D42cb0C10ebf96279CcECa2cBFc47C6f236"
    }
```

Generated with discovered.json: 0x9ea22db911b764a132aeb53caa4cf572aaaa7ee0

# Diff at Fri, 30 May 2025 05:26:00 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22437733
- current block number: 22593373

## Description

eip1559Denominator decrease: fees now react faster to block fill.

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
-        250
+        50
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437733 (main branch discovery), not current.

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0x19328ddd500cced0eba3e94b8c99a49450604791

# Diff at Fri, 23 May 2025 09:41:14 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 30124700
- current block number: 30124700

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30124700 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x4200000000000000000000000000000000000018) {
    +++ description: None
      directlyReceivedPermissions.13.role:
+        "admin"
      directlyReceivedPermissions.12.role:
+        "admin"
      directlyReceivedPermissions.11.role:
+        "admin"
      directlyReceivedPermissions.10.role:
+        "admin"
      directlyReceivedPermissions.9.role:
+        "admin"
      directlyReceivedPermissions.8.role:
+        "admin"
      directlyReceivedPermissions.7.role:
+        "admin"
      directlyReceivedPermissions.6.role:
+        "admin"
      directlyReceivedPermissions.5.role:
+        "admin"
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    EOA Base Governance Multisig - L2 Alias (0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d) {
    +++ description: None
      receivedPermissions.13.role:
+        "admin"
      receivedPermissions.12.role:
+        "admin"
      receivedPermissions.11.role:
+        "admin"
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract GnosisSafeL2 (0xd94E416cf2c7167608B2515B7e4102B41efff94f) {
    +++ description: None
      receivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0x4cef582890332868d564fc987b62e23f5b9e8a83

# Diff at Fri, 23 May 2025 09:41:14 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22437733
- current block number: 22437733

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437733 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions.9.role:
+        "admin"
      directlyReceivedPermissions.8.role:
+        "admin"
      directlyReceivedPermissions.7.role:
+        "admin"
      directlyReceivedPermissions.6.role:
+        "admin"
      directlyReceivedPermissions.5.role:
+        "admin"
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.3.from:
-        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
+        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      directlyReceivedPermissions.3.description:
-        "set and change address mappings."
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.from:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      directlyReceivedPermissions.2.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.from:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      directlyReceivedPermissions.1.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.0.from:
-        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
+        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C) {
    +++ description: Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

```diff
    contract Base Multisig 1 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      receivedPermissions.0.role:
+        ".livenessGuard"
    }
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
      directlyReceivedPermissions.0.role:
+        ".deputy"
    }
```

```diff
    EOA  (0x5050F69a9786F081509234F1a7F4684b5E5b76C9) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      directlyReceivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.1.from:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.1.description:
-        "set and change address mappings."
      directlyReceivedPermissions.1.role:
+        "admin"
      directlyReceivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.0.from:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      receivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.1.from:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      receivedPermissions.1.description:
-        "set and change address mappings."
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      receivedPermissions.0.description:
+        "set and change address mappings."
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract Base Governance Multisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      receivedPermissions.11.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.11.from:
-        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
      receivedPermissions.11.description:
-        "can pull funds from the contract in case of emergency."
      receivedPermissions.11.role:
+        "admin"
      receivedPermissions.11.via:
+        [{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]
      receivedPermissions.10.from:
-        "0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
+        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.9.from:
-        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.from:
-        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
+        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.7.description:
-        "can pull funds from the contract in case of emergency."
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.7.via:
+        [{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]
      receivedPermissions.6.from:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.from:
-        "0x3E8a0B63f57e975c268d610ece93da5f78c01321"
+        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.4.from:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      receivedPermissions.4.via:
-        [{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]
      receivedPermissions.4.description:
+        "can pull funds from the contract in case of emergency."
      receivedPermissions.4.role:
+        ".owner"
      receivedPermissions.3.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.3.from:
-        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
+        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      receivedPermissions.3.description:
-        "set and change address mappings."
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.2.from:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
+        "0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      receivedPermissions.2.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
+        "can pull funds from the contract in case of emergency."
      receivedPermissions.2.via:
-        [{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]
      receivedPermissions.2.role:
+        ".owner"
      receivedPermissions.1.from:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      receivedPermissions.1.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.1.role:
+        ".$admin"
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
+        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
      receivedPermissions.0.description:
+        "set and change address mappings."
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
      directlyReceivedPermissions.0.role:
+        ".fallbackOwner"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
      directlyReceivedPermissions.0.role:
+        ".deputyGuardian"
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

Generated with discovered.json: 0x4f1047f67add04421f57aa7e98a4547d3560fe44

# Diff at Mon, 12 May 2025 08:32:37 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4a373705dbec82410d264d404f2ff330f41666ef block: 29605802
- current block number: 30124700

## Description

Isthmus L2 contract upgrades, mainly focusing on support for the new operator fee (standard contracts).

## Watched changes

```diff
    contract L1Block (0x4200000000000000000000000000000000000015) {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      sourceHashes.1:
-        "0xbdd7533735ef92fffadfbee431b476e72f2f048487c921c5570443e3cba5cb30"
+        "0xb3745d52050d9a2c6bfa6e6e091bdfa43e7c87a22542aa276d323a29431ec108"
      values.$implementation:
-        "0x07dbe8500fc591d1852B76feE44d5a05e13097Ff"
+        "0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"
      values.$pastUpgrades.1:
+        ["2024-03-14T00:00:01.000Z","0x9f2b2d34dfa2cb55cceb9860cade0cb03cfbd7ff1dd07d48b4708b29a46b4a24",["0x07dbe8500fc591d1852B76feE44d5a05e13097Ff"]]
      values.$pastUpgrades.0.2:
-        "2024-03-14T00:00:01.000Z"
+        "0xe992e00998b34075506d2726a274db07a62af6cdd9d527bfda9128114603cfbd"
      values.$pastUpgrades.0.1:
-        "0x9f2b2d34dfa2cb55cceb9860cade0cb03cfbd7ff1dd07d48b4708b29a46b4a24"
+        ["0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"]
      values.$pastUpgrades.0.0:
-        ["0x07dbe8500fc591d1852B76feE44d5a05e13097Ff"]
+        "2025-05-09T16:00:01.000Z"
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "1.2.0"
+        "1.6.0"
      values.gasPayingToken:
+        {"addr_":"0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","decimals_":18}
      values.gasPayingTokenName:
+        "Ether"
      values.gasPayingTokenSymbol:
+        "ETH"
      values.isCustomGasToken:
+        false
      implementationNames.0x07dbe8500fc591d1852B76feE44d5a05e13097Ff:
-        "L1Block"
      implementationNames.0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12:
+        "L1Block"
    }
```

## Source code changes

```diff
.../{.flat@29605802 => .flat}/L1Block/L1Block.sol  | 151 ++++++++++++++++++++-
 1 file changed, 144 insertions(+), 7 deletions(-)
```

Generated with discovered.json: 0xff0d3784badb457913ac824373a99cb83cab2979

# Diff at Fri, 09 May 2025 10:09:03 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c3a1d49c07f4092914d62c65181e5fec18a88318 block: 22437733
- current block number: 22437733

## Description

Config related: Move IFs to the editable string for condition configs (yeet IFs from the automatic resolver).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437733 (main branch discovery), not current.

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.via.3.condition:
-        "not revoked by the Security Council"
+        "if not revoked by the Security Council"
      receivedPermissions.0.via.1.address:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.via.1.condition:
-        "restricted to the global pause function"
      receivedPermissions.0.via.0.address:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "0x126a736B18E0a64fBA19D421647A530E327E112C"
      receivedPermissions.0.via.0.condition:
+        "though restricted to the global pause function"
      directlyReceivedPermissions.0.condition:
-        "restricted to the global pause function"
+        "though restricted to the global pause function"
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions.0.via.0.condition:
-        "the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
      directlyReceivedPermissions.0.condition:
-        "the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.0.via.1.condition:
-        "not revoked by the Security Council"
+        "if not revoked by the Security Council"
      directlyReceivedPermissions.0.condition:
-        "not revoked by the Security Council"
+        "if not revoked by the Security Council"
    }
```

Generated with discovered.json: 0x47587faf87ac29005c9c05c8507a966f882ce3f7

# Diff at Thu, 08 May 2025 10:05:11 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e1926142ab0c57cc131de4d8da307e13d9af54d block: 22380607
- current block number: 22437733

## Description

OP stack DeputyPauser upgrade (see op mainnet for more info).

## Watched changes

```diff
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.gameImpls.4:
-        "0xE749aA49c3eDAF1DCb997eA3DAC23dff72bcb826"
+        "0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49"
      values.gameImpls.3:
-        "0xE17d670043c3cDd705a3223B3D89A228A1f07F0f"
+        "0x0000000000000000000000000000000000000000"
      values.gameImpls.0:
-        "0x0000000000000000000000000000000000000000"
+        "0xAB91FB6cef84199145133f75cBD96B8a31F184ED"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      values.getModules.0:
+        "0x126a736B18E0a64fBA19D421647A530E327E112C"
      values.GnosisSafe_modules.0:
+        "0x126a736B18E0a64fBA19D421647A530E327E112C"
    }
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (0xE17d670043c3cDd705a3223B3D89A228A1f07F0f)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (0xE749aA49c3eDAF1DCb997eA3DAC23dff72bcb826)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C)
    +++ description: Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x7344Da3A618b86cdA67f8260C0cc2027D99F5B49)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0xAB91FB6cef84199145133f75cBD96B8a31F184ED)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

## Source code changes

```diff
.../base/ethereum/.flat/DeputyPauseModule.sol      | 1338 ++++++++++++++++++++
 .../{.flat@22380607 => .flat}/FaultDisputeGame.sol |  263 +++-
 .../PermissionedDisputeGame.sol                    |  265 +++-
 3 files changed, 1761 insertions(+), 105 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22380607 (main branch discovery), not current.

```diff
    contract FaultDisputeGame (0xE17d670043c3cDd705a3223B3D89A228A1f07F0f) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      usedTypes.0.arg.0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6:
+        "v1.6.0 (cannon64)"
    }
```

```diff
    contract PermissionedDisputeGame (0xE749aA49c3eDAF1DCb997eA3DAC23dff72bcb826) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      usedTypes.0.arg.0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6:
+        "v1.6.0 (cannon64)"
    }
```

Generated with discovered.json: 0x312ebb30c05ba6bcc9508452a6d414c06c8b828d

# Diff at Tue, 06 May 2025 10:57:04 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@3a394513711f46aa66871603365b6afb40a79057 block: 29605802
- current block number: 29605802

## Description

Marking EOAs if they control the highest number of upgrade permissions in the project.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 29605802 (main branch discovery), not current.

```diff
    EOA Base Governance Multisig - L2 Alias (0x8cC51c3008b3f03Fe483B28B8Db90e19cF076a6d) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0x2539615004f572c22736795bee4e25573a9b3bd3

# Diff at Wed, 30 Apr 2025 09:40:55 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 29605802

## Description

Base l2 initial discovery.

## Initial discovery

```diff
+   Status: CREATED
    contract FeeDisburser (0x09C7bAD99688a55a2e83644BFAed09e62bDcCcBA)
    +++ description: Contract used to disburse funds from system FeeVault contracts, shares revenue with Optimism and bridges the rest of funds to L1.
```

```diff
+   Status: CREATED
    contract L2CrossDomainMessenger (0x4200000000000000000000000000000000000007)
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
```

```diff
+   Status: CREATED
    contract L2StandardBridge (0x4200000000000000000000000000000000000010)
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
```

```diff
+   Status: CREATED
    contract SequencerFeeVault (0x4200000000000000000000000000000000000011)
    +++ description: Collects the sequencer fees, which are withdrawable to the FeesCollector on L1.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x4200000000000000000000000000000000000012)
    +++ description: Factory contract to create bridge compliant ERC20 IOU token representations of bridged L1 ERC20 tokens.
```

```diff
+   Status: CREATED
    contract L1BlockNumber (0x4200000000000000000000000000000000000013)
    +++ description: Simple contract that returns the latest L1 block number.
```

```diff
+   Status: CREATED
    contract L2ERC721Bridge (0x4200000000000000000000000000000000000014)
    +++ description: The L2ERC721Bridge contract is the main entry point to deposit or withdraw ERC721 tokens from L2 to L1. This contract can store any token.
```

```diff
+   Status: CREATED
    contract L1Block (0x4200000000000000000000000000000000000015)
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
```

```diff
+   Status: CREATED
    contract L2ToL1MessagePasser (0x4200000000000000000000000000000000000016)
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC721Factory (0x4200000000000000000000000000000000000017)
    +++ description: Factory contract to create bridge compliant ERC721 IOU token representations of bridged L1 ERC721 tokens.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x4200000000000000000000000000000000000018)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BaseFeeVault (0x4200000000000000000000000000000000000019)
    +++ description: Collects EIP-1559 base fees, which are withdrawable to the FeesCollector on L1.
```

```diff
+   Status: CREATED
    contract L1FeeVault (0x420000000000000000000000000000000000001A)
    +++ description: Collects the L1 portion of the L2 transaction fees, which are withdrawable to the FeesCollector on L1.
```

```diff
+   Status: CREATED
    contract SchemaRegistry (0x4200000000000000000000000000000000000020)
    +++ description: Contracts to register schemas for the Ethereum Attestation Service (EAS).
```

```diff
+   Status: CREATED
    contract EAS (0x4200000000000000000000000000000000000021)
    +++ description: Contract containing the main logic for the Ethereum Attestation Service (EAS).
```

```diff
+   Status: CREATED
    contract GnosisSafeL2 (0x9c3631dDE5c8316bE5B7554B0CcD2631C15a9A05)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GnosisSafeL2 (0xd94E416cf2c7167608B2515B7e4102B41efff94f)
    +++ description: None
```

Generated with discovered.json: 0x5c490dc7a042f282a382586e3a4541855b8d1546

# Diff at Wed, 30 Apr 2025 09:40:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@84235dd5417ade9a370db923dce740dd4503b6dc block: 22346130
- current block number: 22380607

## Description

Base stage 1 upgrade. System upgrades are now governed by a 3/3 setup where upgrades need to be approved by Base Security Council (7/10), a Base multisig (3/6) and Op Operations multisig (5/7).

## Watched changes

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"}]
    }
```

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2","description":"set and change address mappings."},{"permission":"upgrade","from":"0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"},{"permission":"upgrade","from":"0x3154Cf16ccdb4C6d922629664174b904d80F2C35","description":"upgrading the bridge implementation can give access to all funds escrowed therein."},{"permission":"upgrade","from":"0x3E8a0B63f57e975c268d610ece93da5f78c01321"},{"permission":"upgrade","from":"0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"},{"permission":"upgrade","from":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"},{"permission":"upgrade","from":"0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"},{"permission":"upgrade","from":"0x608d94945A64503E642E6370Ec598e519a2C1E53"},{"permission":"upgrade","from":"0x73a79Fab69143498Ed3712e519A88a918e1f4072"},{"permission":"upgrade","from":"0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"}]
    }
```

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"guard","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C"}]
    }
```

```diff
    contract Base Multisig 1 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"0x73a79Fab69143498Ed3712e519A88a918e1f4072","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."}]
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"0x0454092516c9A4d636d3CAfA1e82161376C8a748","description":"can remove members of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d."}]
    }
```

```diff
    contract undefined (0x5050F69a9786F081509234F1a7F4684b5E5b76C9) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"sequence","from":"0x73a79Fab69143498Ed3712e519A88a918e1f4072"}]
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"0xdE1FCfB0851916CA5101820A69b13a4E276bd81F","description":"set and change address mappings."},{"permission":"upgrade","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C"}]
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"0xdE1FCfB0851916CA5101820A69b13a4E276bd81F","description":"set and change address mappings.","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]},{"permission":"upgrade","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]
    }
```

```diff
    contract Base Governance Multisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"0x3E8a0B63f57e975c268d610ece93da5f78c01321","description":"can pull funds from the contract in case of emergency."},{"permission":"interact","from":"0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2","description":"set and change address mappings.","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"interact","from":"0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8","description":"can pull funds from the contract in case of emergency."},{"permission":"upgrade","from":"0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x3154Cf16ccdb4C6d922629664174b904d80F2C35","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x3E8a0B63f57e975c268d610ece93da5f78c01321","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x608d94945A64503E642E6370Ec598e519a2C1E53","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x73a79Fab69143498Ed3712e519A88a918e1f4072","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"guard","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"},{"address":"0x0454092516c9A4d636d3CAfA1e82161376C8a748","condition":"the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0x0454092516c9A4d636d3CAfA1e82161376C8a748","description":"takes ownership of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03","condition":"the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."}]
    }
```

```diff
    contract Base Coordinator Multisig (0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      values.$members.5:
-        "0x5FbEFA105bbd53b43bf537Cbc5cD30804Dd0c993"
      values.$members.4:
-        "0x6CD3850756b7894774Ab715D136F9dD02837De50"
      values.$members.3:
-        "0xB011a32ED8b4F70D9943A2199F539bbeCd7b62F7"
      values.$members.2:
-        "0x3Dad2200849925Bb46d9bF05aFa5f7F213F4c18E"
      values.$members.1:
-        "0x3cd692eCE8b6573A2220ae00d0dEb98f0DfFA9a1"
+        "0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd"
      values.$members.0:
-        "0xf9e320f3dA12E68af219d9E2A490Dd649f6B177c"
+        "0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110"
      values.$threshold:
-        3
+        2
      values.multisigThreshold:
-        "3 of 6 (50%)"
+        "2 of 2 (100%)"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"guard","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","condition":"not revoked by the Security Council"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","condition":"not revoked by the Security Council"}]
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"guard","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]}]
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]
    }
```

```diff
+   Status: CREATED
    contract Base Security Council (0x20AcF55A3DCfe07fC4cecaCFa1628F788EC8A4Dd)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Base Multisig 2 (0x9C4a57Feb77e294Fd7BF5EBE9AB01CAA0a90A110)
    +++ description: None
```

## Source code changes

```diff
.../base/ethereum/.flat/Base Multisig 2/Safe.sol   | 1088 ++++++++++++++++++++
 .../ethereum/.flat/Base Multisig 2/SafeProxy.p.sol |   37 +
 .../ethereum/.flat/Base Security Council/Safe.sol  | 1088 ++++++++++++++++++++
 .../.flat/Base Security Council/SafeProxy.p.sol    |   37 +
 .../L1TokenBridge}/ERC1967Proxy.p.sol              |    0
 .../L1TokenBridge}/L1TokenBridge.sol               |    0
 6 files changed, 2250 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22346130 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      directlyReceivedPermissions:
-        [{"permission":"act","from":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"}]
    }
```

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions:
-        [{"permission":"interact","from":"0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2","description":"set and change address mappings."},{"permission":"upgrade","from":"0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"},{"permission":"upgrade","from":"0x3154Cf16ccdb4C6d922629664174b904d80F2C35","description":"upgrading the bridge implementation can give access to all funds escrowed therein."},{"permission":"upgrade","from":"0x3E8a0B63f57e975c268d610ece93da5f78c01321"},{"permission":"upgrade","from":"0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"},{"permission":"upgrade","from":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"},{"permission":"upgrade","from":"0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"},{"permission":"upgrade","from":"0x608d94945A64503E642E6370Ec598e519a2C1E53"},{"permission":"upgrade","from":"0x73a79Fab69143498Ed3712e519A88a918e1f4072"},{"permission":"upgrade","from":"0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"}]
    }
```

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      directlyReceivedPermissions:
-        [{"permission":"guard","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C"}]
    }
```

```diff
    contract Base Multisig 1 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      name:
-        "Base Multisig 2"
+        "Base Multisig 1"
      receivedPermissions:
-        [{"permission":"interact","from":"0x73a79Fab69143498Ed3712e519A88a918e1f4072","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."}]
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"0x0454092516c9A4d636d3CAfA1e82161376C8a748","description":"can remove members of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d."}]
    }
```

```diff
    contract undefined (0x5050F69a9786F081509234F1a7F4684b5E5b76C9) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"sequence","from":"0x73a79Fab69143498Ed3712e519A88a918e1f4072"}]
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      directlyReceivedPermissions:
-        [{"permission":"interact","from":"0xdE1FCfB0851916CA5101820A69b13a4E276bd81F","description":"set and change address mappings."},{"permission":"upgrade","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C"}]
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"0xdE1FCfB0851916CA5101820A69b13a4E276bd81F","description":"set and change address mappings.","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]},{"permission":"upgrade","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]}]
      directlyReceivedPermissions:
-        [{"permission":"act","from":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]
    }
```

```diff
    contract Base Governance Multisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      name:
-        "Base Multisig 3"
+        "Base Governance Multisig"
      receivedPermissions:
-        [{"permission":"interact","from":"0x3E8a0B63f57e975c268d610ece93da5f78c01321","description":"can pull funds from the contract in case of emergency."},{"permission":"interact","from":"0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2","description":"set and change address mappings.","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"interact","from":"0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8","description":"can pull funds from the contract in case of emergency."},{"permission":"upgrade","from":"0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x3154Cf16ccdb4C6d922629664174b904d80F2C35","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x3E8a0B63f57e975c268d610ece93da5f78c01321","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x608d94945A64503E642E6370Ec598e519a2C1E53","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0x73a79Fab69143498Ed3712e519A88a918e1f4072","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]},{"permission":"upgrade","from":"0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
      directlyReceivedPermissions:
-        [{"permission":"act","from":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"guard","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"},{"address":"0x0454092516c9A4d636d3CAfA1e82161376C8a748","condition":"the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."}]}]
      directlyReceivedPermissions:
-        [{"permission":"act","from":"0x0454092516c9A4d636d3CAfA1e82161376C8a748","description":"takes ownership of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03","condition":"the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."}]
    }
```

```diff
    contract Base Coordinator Multisig (0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      name:
-        "Base Multisig 1"
+        "Base Coordinator Multisig"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"guard","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","condition":"not revoked by the Security Council"}]}]
      directlyReceivedPermissions:
-        [{"permission":"act","from":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","condition":"not revoked by the Security Council"}]
    }
```

```diff
    contract SkyLink Bridge (0xA5874756416Fa632257eEA380CAbd2E87cED352A) {
    +++ description: Custom bridge for USDS and sUSDS managed by Sky governance.
      name:
-        "L1TokenBridge"
+        "SkyLink Bridge"
      description:
+        "Custom bridge for USDS and sUSDS managed by Sky governance."
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"guard","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]}]
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      directlyReceivedPermissions:
-        [{"permission":"act","from":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]
    }
```

Generated with discovered.json: 0x8246338965a6145abfede446b746d7de6f78d0cc

# Diff at Tue, 29 Apr 2025 08:19:00 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22346130
- current block number: 22346130

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22346130 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      issuedPermissions:
-        [{"permission":"interact","to":"0x24424336F04440b1c28685a38303aC33C9D14a25","description":"can remove members of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d.","via":[]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
    }
```

```diff
    contract DelayedWETH_PermissionedGames (0x3E8a0B63f57e975c268d610ece93da5f78c01321) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions:
-        [{"permission":"interact","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","description":"can pull funds from the contract in case of emergency.","via":[]},{"permission":"upgrade","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
    }
```

```diff
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
    }
```

```diff
    contract OptimismPortal2 (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
    }
```

```diff
    contract AnchorStateRegistry (0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x14536667Cd30e52C0b458BaACcB9faDA7046E056","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x5050F69a9786F081509234F1a7F4684b5E5b76C9","via":[]},{"permission":"upgrade","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
    }
```

```diff
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","description":"set and change address mappings.","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x847B5c174615B1B7fDF770882256e2D3E95b9D92","via":[{"address":"0x0454092516c9A4d636d3CAfA1e82161376C8a748","condition":"the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."},{"address":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"},{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]},{"permission":"guard","to":"0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A","via":[{"address":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","condition":"not revoked by the Security Council"},{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]},{"permission":"guard","to":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]},{"permission":"upgrade","to":"0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]}]
    }
```

```diff
    contract DelayedWETH_PermissionlessGames (0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions:
-        [{"permission":"interact","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","description":"can pull funds from the contract in case of emergency.","via":[]},{"permission":"upgrade","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}]
    }
```

```diff
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A","description":"set and change address mappings.","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]}]
    }
```

Generated with discovered.json: 0xea711f9aba179ce5301b29c1d60f6c17dedf17b8

# Diff at Fri, 25 Apr 2025 13:08:10 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@652ccb636c46013db1624f1ac3562cb4dcbc059b block: 22280036
- current block number: 22346130

## Description

[Isthmus upgrade](https://vote.optimism.io/proposals/8705916809146420472067303211131851783087744913535435360574720946039078686841):
- upgraded proof system VM: MIPS (MT-Cannon MIPS64)
- operator fee (fee mechanism to improve fee config for zk proven and alt-DA systems)
- pectra readiness

## Watched changes

```diff
-   Status: DELETED
    contract FaultDisputeGame (0x13FbBDefa7D9B147A1777a8A5B0f30379E007ac3)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x4a2d83507f25be218f504b76815e4494138af88734cc54d34666c631aea88af5"
+        "0xbfb58685ff2f2f07eaa01a3c4e3c33c97686bfd3ae7c50c49f9da6ef5098cb31"
      sourceHashes.0:
-        "0xbfb58685ff2f2f07eaa01a3c4e3c33c97686bfd3ae7c50c49f9da6ef5098cb31"
+        "0x4e15d99844dc5a4304c2396a66c95ec41218ea311c8e524b118fad7beed0bb53"
      values.$implementation:
-        "0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6"
+        "0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A"
      values.version:
-        "2.2.2"
+        "2.3.0"
    }
```

```diff
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.gameImpls.4:
-        "0x13FbBDefa7D9B147A1777a8A5B0f30379E007ac3"
+        "0xE749aA49c3eDAF1DCb997eA3DAC23dff72bcb826"
      values.gameImpls.3:
-        "0x8BD2e80e6D1cf1e5C5f0c69972fE2f02B9C046Aa"
+        "0xE17d670043c3cDd705a3223B3D89A228A1f07F0f"
    }
```

```diff
    contract OptimismPortal2 (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      sourceHashes.1:
-        "0x67ee16b5b6c32cdcc862bea390e45017908e6945cfaa01d3ef75dc9de7c9d946"
+        "0xc483ef9e0a5ec2a0450732e743b3784de0cd3876b8fadfce14c0805a0846d26b"
      values.$implementation:
-        "0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"
+        "0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
      values.$pastUpgrades.6:
+        ["2024-10-30T15:41:23.000Z","0x2476bda1e2cc0f2a501876532cacf1d267fc9be8f07271b75e512e3b6c927639",["0xe2F826324b2faf99E513D16D266c3F80aE87832B"]]
      values.$pastUpgrades.5.2.0:
-        "0xe2F826324b2faf99E513D16D266c3F80aE87832B"
+        "0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
      values.$pastUpgrades.5.1:
-        "2024-10-30T15:41:23.000Z"
+        "2025-04-24T16:41:11.000Z"
      values.$pastUpgrades.5.0:
-        "0x2476bda1e2cc0f2a501876532cacf1d267fc9be8f07271b75e512e3b6c927639"
+        "0xfd06079372fea0ef0c8907b71931fc6907cc88c39f0dc036d3ebf267686fb6da"
      values.$upgradeCount:
-        6
+        7
      values.version:
-        "3.13.0"
+        "3.14.0"
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f"
+        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
      sourceHashes.0:
-        "0x9de28f19e0d1200bf0afda5ab90c9d2dffa44a775e71cfe9232ee1808338996c"
+        "0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f"
      values.$implementation:
-        "0x276d3730f219f7ec22274f7263180b8452B46d47"
+        "0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
      values.$pastUpgrades.4:
+        ["2025-04-24T16:41:11.000Z","0xfd06079372fea0ef0c8907b71931fc6907cc88c39f0dc036d3ebf267686fb6da",["0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"]]
      values.$upgradeCount:
-        4
+        5
      values.version:
-        "2.3.1"
+        "2.4.0"
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.0:
-        "0x6e293d82eb36a83fb5d8b06268cd4fbf46027b87eea77fcc68f78e4b010a3774"
+        "0x921de6fc906d159fdcef862d2b9559063f5e7b9b7588fa5f33153360ddf296e7"
      values.$implementation:
-        "0x760C48C62A85045A6B69f07F4a9f22868659CbCc"
+        "0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
      values.$pastUpgrades.9:
+        ["2024-12-11T23:00:59.000Z","0x1fdbb2443b479fedc7a6e43400a5f09c883aa00d3e7b40bc7238a08e43625294",["0x45C4e267aE21E90f72C8AbF43ddB5941c953482F"]]
      values.$pastUpgrades.8.2:
-        "0x1fdbb2443b479fedc7a6e43400a5f09c883aa00d3e7b40bc7238a08e43625294"
+        "2025-02-04T20:28:47.000Z"
      values.$pastUpgrades.8.1.0:
-        "0x45C4e267aE21E90f72C8AbF43ddB5941c953482F"
+        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.8.0:
-        "2024-12-11T23:00:59.000Z"
+        "0x765a2eb3c7eecea5722b120037123eaec9e6ef4b6a53ba2bcfb88ef08fae074b"
      values.$pastUpgrades.7.2:
-        "2025-02-04T20:28:47.000Z"
+        ["0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]
      values.$pastUpgrades.7.1:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "2025-02-04T20:28:47.000Z"
      values.$pastUpgrades.6.2.0:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"
      values.$pastUpgrades.6.1:
-        "2025-02-04T20:28:47.000Z"
+        "2023-06-15T01:51:47.000Z"
      values.$pastUpgrades.6.0:
-        "0x765a2eb3c7eecea5722b120037123eaec9e6ef4b6a53ba2bcfb88ef08fae074b"
+        "0x0a7442e325dac626d8c16a7a052e9a2ee8cd08a5b8c9796228b4d297e20ea3cc"
      values.$pastUpgrades.5.2.0:
-        "0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"
+        "0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"
      values.$pastUpgrades.5.1:
-        "2023-06-15T01:51:47.000Z"
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.5.0:
-        "0x0a7442e325dac626d8c16a7a052e9a2ee8cd08a5b8c9796228b4d297e20ea3cc"
+        "2024-06-28T16:32:47.000Z"
      values.$pastUpgrades.4.2:
-        ["0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"]
+        "2025-04-24T16:41:11.000Z"
      values.$pastUpgrades.4.1:
-        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
+        ["0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"]
      values.$pastUpgrades.4.0:
-        "2024-06-28T16:32:47.000Z"
+        "0xfd06079372fea0ef0c8907b71931fc6907cc88c39f0dc036d3ebf267686fb6da"
      values.$upgradeCount:
-        9
+        10
      values.version:
-        "2.4.0"
+        "2.5.0"
      values.operatorFeeConstant:
+        0
      values.operatorFeeScalar:
+        0
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xfaa50769db48b1d2c04c06a8a0a4771b87b3c0ff20a508115bfdb2b576fdb454"
+        "0x03bcdc719cb7bd0a1377c01bb50b30a6122b308f673b7d7b15a3bb8628e6bd8c"
      values.$implementation:
-        "0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"
+        "0x5D5a095665886119693F0B41d8DFeE78da033e8B"
      values.$pastUpgrades.5:
+        ["2024-06-28T16:32:47.000Z","0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817",["0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]]
      values.$pastUpgrades.4.2.0:
-        "0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "0x5D5a095665886119693F0B41d8DFeE78da033e8B"
      values.$pastUpgrades.4.1:
-        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
+        "2025-04-24T16:41:11.000Z"
      values.$pastUpgrades.4.0:
-        "2024-06-28T16:32:47.000Z"
+        "0xfd06079372fea0ef0c8907b71931fc6907cc88c39f0dc036d3ebf267686fb6da"
      values.$upgradeCount:
-        5
+        6
      values.version:
-        "2.5.0"
+        "2.6.0"
      values.ENCODING_OVERHEAD:
+        260
      values.FLOOR_CALLDATA_OVERHEAD:
+        40
      values.TX_BASE_GAS:
+        21000
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (0x8BD2e80e6D1cf1e5C5f0c69972fE2f02B9C046Aa)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
-   Status: DELETED
    contract MIPS (0xaA59A0777648BC75cd10364083e878c1cCd6112a)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0xE17d670043c3cDd705a3223B3D89A228A1f07F0f)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0xE749aA49c3eDAF1DCb997eA3DAC23dff72bcb826)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract MIPS (0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

## Source code changes

```diff
.../L1CrossDomainMessenger.sol                     |  350 +++-
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |   21 +-
 .../L1StandardBridge/L1StandardBridge.sol          |   21 +-
 .../ethereum/{.flat@22280036 => .flat}/MIPS.sol    | 1869 ++++++++++++++------
 .../OptimismPortal2/OptimismPortal2.sol            |   83 +-
 .../SystemConfig/SystemConfig.sol                  |   29 +-
 6 files changed, 1793 insertions(+), 580 deletions(-)
```

Generated with discovered.json: 0x4e50136213440bf0ebf3d935e513b0f389748819

# Diff at Wed, 16 Apr 2025 07:23:36 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8675a8596c71e57499f097800e9642657bde9c53 block: 22245750
- current block number: 22280036

## Description

config related: use opstack.ts.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22245750 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      name:
-        "OptimismPortal"
+        "OptimismPortal2"
    }
```

Generated with discovered.json: 0x6a32f810c1d3e3e65262a7c2e7f94188c3ebb8c3

# Diff at Fri, 11 Apr 2025 13:15:32 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b607477490db79d49274f7585039ac7263456118 block: 22194759
- current block number: 22245750

## Description

Upgrade to known contracts.

## Watched changes

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions.9.from:
-        "0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf"
+        "0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.0:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
      values.$implementation:
-        "0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
+        "0x5493f4677A186f64805fe7317D6993ba4863988F"
      values.$pastUpgrades.3:
+        ["2023-06-15T01:51:59.000Z","0xad5179152fdbe7ca60a41fd5a490add905e567c59e6630a7856a379759939a8e",["0x3d2c2f8f95CAba644eA25319c4c08594b8DC0359"]]
      values.$pastUpgrades.2.2.0:
-        "0x3d2c2f8f95CAba644eA25319c4c08594b8DC0359"
+        "0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
      values.$pastUpgrades.2.1:
-        "0xad5179152fdbe7ca60a41fd5a490add905e567c59e6630a7856a379759939a8e"
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.2.0:
-        "2023-06-15T01:51:59.000Z"
+        "2024-06-28T16:32:47.000Z"
      values.$pastUpgrades.1.2.0:
-        "0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
+        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.0.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "0x5493f4677A186f64805fe7317D6993ba4863988F"
      values.$pastUpgrades.0.1:
-        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
+        "2025-04-09T16:07:59.000Z"
      values.$pastUpgrades.0.0:
-        "2024-06-28T16:32:47.000Z"
+        "0x0351fede2eca409c36da1996944ef02aabaa989637ca1bfacd2f3f07547d1134"
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "1.9.0"
+        "1.10.1"
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
+        "0x4a2d83507f25be218f504b76815e4494138af88734cc54d34666c631aea88af5"
      values.$implementation:
-        "0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
+        "0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6"
      values.version:
-        "2.1.0"
+        "2.2.2"
    }
```

```diff
    contract DelayedWETH_PermissionedGames (0x3E8a0B63f57e975c268d610ece93da5f78c01321) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0xfff6f4cca21febd4323222e2ca87ec8b78edfdeeca942468fbf331e537815484"
+        "0x1c7d0fda5ed6d8fc7f5b5f7df5e307f0fcfd173fa5833ea9fce8875d5d44d86a"
      values.$implementation:
-        "0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
+        "0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
      values.$pastUpgrades.1:
+        ["2024-10-07T13:33:47.000Z","0x98ce8ae3a8fe6aa5951eaa841a8fe57bd71a453dd6d60a2690a9886e0e8dfa97",["0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"]]
      values.$pastUpgrades.0.2:
-        "2024-10-07T13:33:47.000Z"
+        ["0x5e40B9231B86984b5150507046e354dbFbeD3d9e"]
      values.$pastUpgrades.0.1:
-        ["0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"]
+        "2025-04-09T16:07:59.000Z"
      values.$pastUpgrades.0.0:
-        "0x98ce8ae3a8fe6aa5951eaa841a8fe57bd71a453dd6d60a2690a9886e0e8dfa97"
+        "0x0351fede2eca409c36da1996944ef02aabaa989637ca1bfacd2f3f07547d1134"
      values.$upgradeCount:
-        1
+        2
      values.delay:
-        604800
+        302400
      values.version:
-        "1.1.0"
+        "1.3.0"
    }
```

```diff
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x7f307d6191215a72b6c24c01b3c2fc87c84f7fb346790132e58736caa2d1dd14"
+        "0x85ca17941ef36ac6b28a4f8f89803d0d41ef419c47586dcd3acdb47ee9617285"
      values.$implementation:
-        "0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
+        "0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
      values.$pastUpgrades.1:
+        ["2024-10-07T13:33:47.000Z","0x60eca85990bf426b85e3f3db9d9215e7fb229dce201a62401ad3d8a08ee5613c",["0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"]]
      values.$pastUpgrades.0.2:
-        "2024-10-07T13:33:47.000Z"
+        ["0x4bbA758F006Ef09402eF31724203F316ab74e4a0"]
      values.$pastUpgrades.0.1:
-        ["0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"]
+        "2025-04-09T16:07:59.000Z"
      values.$pastUpgrades.0.0:
-        "0x60eca85990bf426b85e3f3db9d9215e7fb229dce201a62401ad3d8a08ee5613c"
+        "0x0351fede2eca409c36da1996944ef02aabaa989637ca1bfacd2f3f07547d1134"
      values.$upgradeCount:
-        1
+        2
      values.gameImpls.4:
-        "0xF62c15e2F99d4869A925B8F57076cD85335832A2"
+        "0x13FbBDefa7D9B147A1777a8A5B0f30379E007ac3"
      values.gameImpls.3:
-        "0xc5f3677c3C56DB4031ab005a3C9c98e1B79D438e"
+        "0x8BD2e80e6D1cf1e5C5f0c69972fE2f02B9C046Aa"
      values.version:
-        "1.0.0"
+        "1.0.1"
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      sourceHashes.1:
-        "0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f"
+        "0x67ee16b5b6c32cdcc862bea390e45017908e6945cfaa01d3ef75dc9de7c9d946"
      sourceHashes.0:
-        "0x41be46bdb67af1b7af90e1bd70a1fcd31a3352282beb83b846a5189675c37ac1"
+        "0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f"
      values.$implementation:
-        "0xe2F826324b2faf99E513D16D266c3F80aE87832B"
+        "0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"
      values.$pastUpgrades.5:
+        ["2024-10-30T15:41:23.000Z","0x2476bda1e2cc0f2a501876532cacf1d267fc9be8f07271b75e512e3b6c927639",["0xe2F826324b2faf99E513D16D266c3F80aE87832B"]]
      values.$pastUpgrades.4.2:
-        ["0xe2F826324b2faf99E513D16D266c3F80aE87832B"]
+        "2024-10-30T15:41:23.000Z"
      values.$pastUpgrades.4.1:
-        "2024-10-30T15:41:23.000Z"
+        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
      values.$pastUpgrades.3.2:
-        "2024-10-30T15:41:23.000Z"
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.3.1.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "0x2D778797049FE9259d947D1ED8e5442226dFB589"
      values.$pastUpgrades.3.0:
-        "0x2476bda1e2cc0f2a501876532cacf1d267fc9be8f07271b75e512e3b6c927639"
+        "2024-06-28T16:32:47.000Z"
      values.$pastUpgrades.2.2:
-        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
+        ["0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"]
      values.$pastUpgrades.2.1:
-        ["0x2D778797049FE9259d947D1ED8e5442226dFB589"]
+        "2025-04-09T16:07:59.000Z"
      values.$pastUpgrades.2.0:
-        "2024-06-28T16:32:47.000Z"
+        "0x0351fede2eca409c36da1996944ef02aabaa989637ca1bfacd2f3f07547d1134"
      values.$upgradeCount:
-        5
+        6
      values.version:
-        "3.10.0"
+        "3.13.0"
    }
```

```diff
-   Status: DELETED
    contract MIPS (0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.0:
-        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
+        "0x9de28f19e0d1200bf0afda5ab90c9d2dffa44a775e71cfe9232ee1808338996c"
      values.$implementation:
-        "0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
+        "0x276d3730f219f7ec22274f7263180b8452B46d47"
      values.$pastUpgrades.3:
+        ["2023-06-15T01:51:59.000Z","0xad5179152fdbe7ca60a41fd5a490add905e567c59e6630a7856a379759939a8e",["0x3311aC7F72bb4108d9f4D5d50E7623B1498A9eC0"]]
      values.$pastUpgrades.2.2.0:
-        "0x3311aC7F72bb4108d9f4D5d50E7623B1498A9eC0"
+        "0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      values.$pastUpgrades.2.1:
-        "0xad5179152fdbe7ca60a41fd5a490add905e567c59e6630a7856a379759939a8e"
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.2.0:
-        "2023-06-15T01:51:59.000Z"
+        "2024-06-28T16:32:47.000Z"
      values.$pastUpgrades.1.2.0:
-        "0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
+        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.0.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "0x276d3730f219f7ec22274f7263180b8452B46d47"
      values.$pastUpgrades.0.1:
-        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
+        "2025-04-09T16:07:59.000Z"
      values.$pastUpgrades.0.0:
-        "2024-06-28T16:32:47.000Z"
+        "0x0351fede2eca409c36da1996944ef02aabaa989637ca1bfacd2f3f07547d1134"
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "2.1.0"
+        "2.3.1"
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
+        "0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f"
      sourceHashes.0:
-        "0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f"
+        "0x6e293d82eb36a83fb5d8b06268cd4fbf46027b87eea77fcc68f78e4b010a3774"
      values.$implementation:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "0x760C48C62A85045A6B69f07F4a9f22868659CbCc"
      values.$pastUpgrades.8:
+        ["2024-12-11T23:00:59.000Z","0x1fdbb2443b479fedc7a6e43400a5f09c883aa00d3e7b40bc7238a08e43625294",["0x45C4e267aE21E90f72C8AbF43ddB5941c953482F"]]
      values.$pastUpgrades.7.2:
-        "0x1fdbb2443b479fedc7a6e43400a5f09c883aa00d3e7b40bc7238a08e43625294"
+        "2025-02-04T20:28:47.000Z"
      values.$pastUpgrades.7.1.0:
-        "0x45C4e267aE21E90f72C8AbF43ddB5941c953482F"
+        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.7.0:
-        "2024-12-11T23:00:59.000Z"
+        "0x765a2eb3c7eecea5722b120037123eaec9e6ef4b6a53ba2bcfb88ef08fae074b"
      values.$pastUpgrades.6.2:
-        "2025-02-04T20:28:47.000Z"
+        ["0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]
      values.$pastUpgrades.6.1:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "2025-02-04T20:28:47.000Z"
      values.$pastUpgrades.5.2.0:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"
      values.$pastUpgrades.5.1:
-        "2025-02-04T20:28:47.000Z"
+        "2023-06-15T01:51:47.000Z"
      values.$pastUpgrades.5.0:
-        "0x765a2eb3c7eecea5722b120037123eaec9e6ef4b6a53ba2bcfb88ef08fae074b"
+        "0x0a7442e325dac626d8c16a7a052e9a2ee8cd08a5b8c9796228b4d297e20ea3cc"
      values.$pastUpgrades.4.2.0:
-        "0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"
+        "0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"
      values.$pastUpgrades.4.1:
-        "2023-06-15T01:51:47.000Z"
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.4.0:
-        "0x0a7442e325dac626d8c16a7a052e9a2ee8cd08a5b8c9796228b4d297e20ea3cc"
+        "2024-06-28T16:32:47.000Z"
      values.$pastUpgrades.3.2.0:
-        "0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"
+        "0xF56D96B2535B932656d3c04Ebf51baBff241D886"
      values.$pastUpgrades.3.1:
-        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
+        "2024-10-30T15:41:23.000Z"
      values.$pastUpgrades.3.0:
-        "2024-06-28T16:32:47.000Z"
+        "0x2476bda1e2cc0f2a501876532cacf1d267fc9be8f07271b75e512e3b6c927639"
      values.$pastUpgrades.2.2:
-        ["0xF56D96B2535B932656d3c04Ebf51baBff241D886"]
+        "2024-10-30T15:41:23.000Z"
      values.$pastUpgrades.2.1:
-        "2024-10-30T15:41:23.000Z"
+        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
      values.$pastUpgrades.1.2:
-        "2024-10-30T15:41:23.000Z"
+        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
      values.$pastUpgrades.1.1:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.1.0:
-        "0x2476bda1e2cc0f2a501876532cacf1d267fc9be8f07271b75e512e3b6c927639"
+        "2024-06-28T16:32:47.000Z"
      values.$pastUpgrades.0.2:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "2025-04-09T16:07:59.000Z"
      values.$pastUpgrades.0.1:
-        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
+        "0x0351fede2eca409c36da1996944ef02aabaa989637ca1bfacd2f3f07547d1134"
      values.$pastUpgrades.0.0:
-        "2024-06-28T16:32:47.000Z"
+        ["0x760C48C62A85045A6B69f07F4a9f22868659CbCc"]
      values.$upgradeCount:
-        8
+        9
      values.gasPayingToken:
-        {"addr_":"0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","decimals_":18}
      values.gasPayingTokenName:
-        "Ether"
      values.gasPayingTokenSymbol:
-        "ETH"
      values.isCustomGasToken:
-        false
      values.version:
-        "2.3.0"
+        "2.4.0"
      values.getAddresses:
+        {"l1CrossDomainMessenger":"0x866E82a600A1414e583f7F13623F1aC5d58b0Afa","l1ERC721Bridge":"0x608d94945A64503E642E6370Ec598e519a2C1E53","l1StandardBridge":"0x3154Cf16ccdb4C6d922629664174b904d80F2C35","disputeGameFactory":"0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e","optimismPortal":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","optimismMintableERC20Factory":"0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"}
    }
```

```diff
    contract Base Multisig 3 (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      receivedPermissions.10.from:
-        "0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf"
+        "0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7"
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x20a2eb4d3677fc8a15e944f7b1843acd01b2e92acdc4c7a7f7a35b07b891149b"
+        "0xfaa50769db48b1d2c04c06a8a0a4771b87b3c0ff20a508115bfdb2b576fdb454"
      sourceHashes.0:
-        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
+        "0x20a2eb4d3677fc8a15e944f7b1843acd01b2e92acdc4c7a7f7a35b07b891149b"
      values.$implementation:
-        "0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"
      values.$pastUpgrades.4:
+        ["2024-06-28T16:32:47.000Z","0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817",["0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]]
      values.$pastUpgrades.3.2.0:
-        "0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"
      values.$pastUpgrades.3.1:
-        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
+        "2025-04-09T16:07:59.000Z"
      values.$pastUpgrades.3.0:
-        "2024-06-28T16:32:47.000Z"
+        "0x0351fede2eca409c36da1996944ef02aabaa989637ca1bfacd2f3f07547d1134"
      values.$upgradeCount:
-        4
+        5
      values.version:
-        "2.3.0"
+        "2.5.0"
    }
```

```diff
-   Status: DELETED
    contract PreimageOracle (0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
    contract DelayedWETH_PermissionlessGames (0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0xfff6f4cca21febd4323222e2ca87ec8b78edfdeeca942468fbf331e537815484"
+        "0x1c7d0fda5ed6d8fc7f5b5f7df5e307f0fcfd173fa5833ea9fce8875d5d44d86a"
      values.$implementation:
-        "0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
+        "0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
      values.$pastUpgrades.1:
+        ["2024-10-07T13:33:47.000Z","0xfe935d02346a4d19c5875ab48ddabf3c1391df44114c62c333b79392ea225914",["0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"]]
      values.$pastUpgrades.0.2:
-        "2024-10-07T13:33:47.000Z"
+        ["0x5e40B9231B86984b5150507046e354dbFbeD3d9e"]
      values.$pastUpgrades.0.1:
-        "0xfe935d02346a4d19c5875ab48ddabf3c1391df44114c62c333b79392ea225914"
+        "2025-04-09T16:07:59.000Z"
      values.$pastUpgrades.0.0:
-        ["0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"]
+        "0x0351fede2eca409c36da1996944ef02aabaa989637ca1bfacd2f3f07547d1134"
      values.$upgradeCount:
-        1
+        2
      values.delay:
-        604800
+        302400
      values.version:
-        "1.1.0"
+        "1.3.0"
    }
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (0xc5f3677c3C56DB4031ab005a3C9c98e1B79D438e)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
-   Status: DELETED
    contract AnchorStateRegistry (0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (0xF62c15e2F99d4869A925B8F57076cD85335832A2)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0x13FbBDefa7D9B147A1777a8A5B0f30379E007ac3)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0x496286e5eE7758de84Dd17e6d2d97afC2ACE4cc7)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x8BD2e80e6D1cf1e5C5f0c69972fE2f02B9C046Aa)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract MIPS (0xaA59A0777648BC75cd10364083e878c1cCd6112a)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  292 ++--
 .../DelayedWETH.sol                                |  231 ++--
 .../DelayedWETH.sol                                |  231 ++--
 .../DisputeGameFactory/DisputeGameFactory.sol      |  240 ++--
 .../{.flat@22194759 => .flat}/FaultDisputeGame.sol |  445 +++---
 .../L1CrossDomainMessenger.sol                     |  400 ++++--
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  413 +++---
 .../L1StandardBridge/L1StandardBridge.sol          |  503 ++++---
 .../ethereum/{.flat@22194759 => .flat}/MIPS.sol    |   75 +-
 .../OptimismMintableERC20Factory.sol               |   30 +-
 .../OptimismPortal2/OptimismPortal2.sol            |  439 ++++--
 .../PermissionedDisputeGame.sol                    |  482 ++++---
 .../{.flat@22194759 => .flat}/PreimageOracle.sol   |  216 ++-
 .../SystemConfig/SystemConfig.sol                  | 1414 +-------------------
 14 files changed, 2263 insertions(+), 3148 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22194759 (main branch discovery), not current.

```diff
    contract FaultDisputeGame (0xc5f3677c3C56DB4031ab005a3C9c98e1B79D438e) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      usedTypes.0.arg.0x03ee2917da962ec266b091f4b62121dc9682bb0db534633707325339f99ee405:
+        "v1.5.1-rc.1 (cannon64)"
      usedTypes.0.arg.0x0354eee87a1775d96afee8977ef6d5d6bd3612b256170952a01bf1051610ee01:
+        "v1.5.1-rc.1"
      usedTypes.0.arg.0x039970872142f48b189d18dcbc03a3737338d098b0101713dc2d6710f9deb5ef:
+        "v1.5.0 (cannon64)"
      usedTypes.0.arg.0x039facea52b20c605c05efb0a33560a92de7074218998f75bcdf61e8989cb5d9:
+        "v1.5.0"
      usedTypes.0.arg.0x0336751a224445089ba5456c8028376a0faf2bafa81d35f43fab8730258cdf37:
+        "v1.4.0-unichain"
    }
```

```diff
    contract PermissionedDisputeGame (0xF62c15e2F99d4869A925B8F57076cD85335832A2) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      usedTypes.0.arg.0x03ee2917da962ec266b091f4b62121dc9682bb0db534633707325339f99ee405:
+        "v1.5.1-rc.1 (cannon64)"
      usedTypes.0.arg.0x0354eee87a1775d96afee8977ef6d5d6bd3612b256170952a01bf1051610ee01:
+        "v1.5.1-rc.1"
      usedTypes.0.arg.0x039970872142f48b189d18dcbc03a3737338d098b0101713dc2d6710f9deb5ef:
+        "v1.5.0 (cannon64)"
      usedTypes.0.arg.0x039facea52b20c605c05efb0a33560a92de7074218998f75bcdf61e8989cb5d9:
+        "v1.5.0"
      usedTypes.0.arg.0x0336751a224445089ba5456c8028376a0faf2bafa81d35f43fab8730258cdf37:
+        "v1.4.0-unichain"
    }
```

Generated with discovered.json: 0x401cecc6a669ae10681ed04dc202679015521415

# Diff at Thu, 10 Apr 2025 14:42:13 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 22194759
- current block number: 22194759

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22194759 (main branch discovery), not current.

```diff
    contract DelayedWETH_PermissionedGames (0x3E8a0B63f57e975c268d610ece93da5f78c01321) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      displayName:
-        "DelayedWETH"
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      displayName:
-        "OptimismPortal2"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

```diff
    contract wstETHEscrow (0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      displayName:
-        "L1ERC20TokenBridge"
    }
```

```diff
    contract DelayedWETH_PermissionlessGames (0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      displayName:
-        "DelayedWETH"
    }
```

Generated with discovered.json: 0x74640a17a7013d9e028b3905eda17c0ca5eb5ad4

# Diff at Fri, 04 Apr 2025 09:48:27 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@b3154c4385e52c9ffc0dab984c207390e5ccc13d block: 21880945
- current block number: 22194759

## Description

Discovery rerun on the same block number with only config-related changes.

## Watched changes

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"
+        "0x03dba37173051b02bc81487e181c791bcf1aef664c249e5d035f11f488bdd686"
      values.$implementation:
-        "0x53c165169401764778F780a69701385eb0FF19B7"
+        "0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
      values.$pastUpgrades.3:
+        ["2025-04-02T16:50:23.000Z","0x5f3530e593bbac37c61dc5b7755b6a40c06c20c1a3a1b13fca5b7d00cde65c29",["0x4da82a327773965b8d4D85Fa3dB8249b387458E7"]]
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "1.1.0"
+        "1.2.0"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol                         | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21880945 (main branch discovery), not current.

```diff
    contract DelayedWETH_PermissionedGames (0x3E8a0B63f57e975c268d610ece93da5f78c01321) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.0.via.0:
-        {"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}
      issuedPermissions.0.description:
+        "can pull funds from the contract in case of emergency."
    }
```

```diff
    contract Base Multisig 3 (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"interact","from":"0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8","description":"can pull funds from the contract in case of emergency."}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.9.from:
-        "0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf"
+        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      receivedPermissions.8.from:
-        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
+        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      receivedPermissions.7.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.7.from:
-        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
+        "0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      receivedPermissions.7.via:
-        [{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]
      receivedPermissions.7.description:
+        "can pull funds from the contract in case of emergency."
    }
```

```diff
    contract DelayedWETH_PermissionlessGames (0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.0.via.0:
-        {"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}
      issuedPermissions.0.description:
+        "can pull funds from the contract in case of emergency."
    }
```

```diff
+   Status: CREATED
    contract L1TokenBridge (0xA5874756416Fa632257eEA380CAbd2E87cED352A)
    +++ description: None
```

Generated with discovered.json: 0xc0c8c6eb3bbcebd74d3d6347c458494caadecbd7

# Diff at Thu, 27 Mar 2025 11:14:02 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21880945
- current block number: 21880945

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21880945 (main branch discovery), not current.

```diff
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

```diff
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0xe5cd981681325ef3e6f214959ead57a8db8a723c

# Diff at Tue, 18 Mar 2025 08:12:29 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 21880945
- current block number: 21880945

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21880945 (main branch discovery), not current.

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      name:
-        "SuperchainGuardianMultisig"
+        "Optimism Guardian Multisig"
    }
```

```diff
    contract Base Multisig 2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      name:
-        "BaseMultisig2"
+        "Base Multisig 2"
    }
```

```diff
    contract Base Multisig 3 (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      name:
-        "BaseAdminMultisig"
+        "Base Multisig 3"
    }
```

```diff
    contract Base Multisig 1 (0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      name:
-        "BaseMultisig1"
+        "Base Multisig 1"
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      name:
-        "SecurityCouncilMultisig"
+        "Optimism Security Council"
    }
```

Generated with discovered.json: 0xdce4c477676e47df629e1395056b012d570e1a5e

# Diff at Tue, 04 Mar 2025 11:25:28 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21880945
- current block number: 21880945

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21880945 (main branch discovery), not current.

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0xb9f198b4212ba27309691a05de72bb7b245b0114

# Diff at Tue, 04 Mar 2025 10:38:59 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21880945
- current block number: 21880945

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21880945 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      sinceBlock:
+        19989094
    }
```

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      sinceBlock:
+        17482143
    }
```

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        17482143
    }
```

```diff
    contract SuperchainGuardianMultisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      sinceBlock:
+        19968607
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      sinceBlock:
+        17415345
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      sinceBlock:
+        19989094
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        17482143
    }
```

```diff
    contract DelayedWETH_PermissionedGames (0x3E8a0B63f57e975c268d610ece93da5f78c01321) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sinceBlock:
+        20914005
    }
```

```diff
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64) {
    +++ description: None
      sinceBlock:
+        16780617
    }
```

```diff
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sinceBlock:
+        20914005
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      sinceBlock:
+        17482143
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      sinceBlock:
+        17365800
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      sinceBlock:
+        19185554
    }
```

```diff
    contract MIPS (0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sinceBlock:
+        21379266
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        17482143
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        17482143
    }
```

```diff
    contract BaseAdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      sinceBlock:
+        17730085
    }
```

```diff
    contract Escrow (0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3) {
    +++ description: None
      sinceBlock:
+        20935859
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      sinceBlock:
+        19185544
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        17482143
    }
```

```diff
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        17482143
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        19064589
    }
```

```diff
    contract BaseMultisig1 (0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      sinceBlock:
+        17324450
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      sinceBlock:
+        11670007
    }
```

```diff
    contract PreimageOracle (0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      sinceBlock:
+        20637600
    }
```

```diff
    contract wstETHEscrow (0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      sinceBlock:
+        18236815
    }
```

```diff
    contract DelayedWETH_PermissionlessGames (0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sinceBlock:
+        20914005
    }
```

```diff
    contract SecurityCouncilMultisig (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      sinceBlock:
+        19185517
    }
```

```diff
    contract FaultDisputeGame (0xc5f3677c3C56DB4031ab005a3C9c98e1B79D438e) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      sinceBlock:
+        21439974
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      sinceBlock:
+        20566057
    }
```

```diff
    contract AnchorStateRegistry (0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      sinceBlock:
+        20914005
    }
```

```diff
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        12686687
    }
```

```diff
    contract PermissionedDisputeGame (0xF62c15e2F99d4869A925B8F57076cD85335832A2) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sinceBlock:
+        21439975
    }
```

Generated with discovered.json: 0x5b78416ae30a424a0c2bbb65d4ddaee8193c469b

# Diff at Thu, 27 Feb 2025 12:01:44 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 21880945
- current block number: 21880945

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21880945 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      displayName:
+        "OptimismPortal2"
    }
```

```diff
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      name:
-        "Lib_AddressManager"
+        "AddressManager"
      displayName:
-        "AddressManager"
    }
```

Generated with discovered.json: 0xf75f28f79654bd2676b62f0378f8fdc1cf0593be

# Diff at Wed, 26 Feb 2025 10:32:31 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21880945
- current block number: 21880945

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21880945 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Shared Infrastructure","priority":4}
    }
```

Generated with discovered.json: 0xead69dc0a273dcebe36741336cf6ee653b33ee51

# Diff at Fri, 21 Feb 2025 08:59:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21880945
- current block number: 21880945

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21880945 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      categories:
-        ["Gateways&Escrows"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

Generated with discovered.json: 0x54d9309ea58e6ec90411c849fbe182b737495f41

# Diff at Wed, 19 Feb 2025 14:15:45 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@90e939c93581cd5b2e00d23bb3ba08dde38932e8 block: 21844112
- current block number: 21880945

## Description

BaseMultisig2 signer changes.

## Watched changes

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      values.$members.13:
+        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
      values.$members.12:
-        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
+        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
      values.$members.11:
-        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
+        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
      values.$members.10:
-        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
+        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
      values.$members.9:
-        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
+        "0xa3D3c103442F162856163d564b983ae538c6202D"
      values.$members.8:
-        "0xa3D3c103442F162856163d564b983ae538c6202D"
+        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
      values.$members.7:
-        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
+        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
      values.$members.6:
-        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
+        "0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
      values.$members.5:
-        "0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
+        "0x26c72586FB396325F58718152FEFA94E93Cf177b"
      values.$members.4:
-        "0x26c72586FB396325F58718152FEFA94E93Cf177b"
+        "0x5468985B560D966dEDEa2DAF493f5756101137DC"
      values.$members.3:
-        "0x5468985B560D966dEDEa2DAF493f5756101137DC"
+        "0xe32868ec7762650DdE723e945D638A05900974F4"
      values.$members.2:
-        "0xe32868ec7762650DdE723e945D638A05900974F4"
+        "0x7Ad8E6B7B1f6D66F49559f20053Cef8a7b6c488E"
      values.$members.1:
-        "0x7Ad8E6B7B1f6D66F49559f20053Cef8a7b6c488E"
+        "0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc"
      values.$members.0:
-        "0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc"
+        "0x24c3AE1AeDB8142D32BB6d3B988f5910F272D53b"
      values.multisigThreshold:
-        "3 of 13 (23%)"
+        "3 of 14 (21%)"
    }
```

Generated with discovered.json: 0xbda530e21d16477ac36c4d9f00ff83fde0d09985

# Diff at Fri, 14 Feb 2025 10:30:28 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@166dc249bfa78df836dc8592e4a420bb82432150 block: 21829668
- current block number: 21844112

## Description

Multisig changes.

## Watched changes

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      values.$members.12:
+        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
      values.$members.11:
-        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
+        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
      values.$members.10:
-        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
+        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
      values.$members.9:
-        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
+        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
      values.$members.8:
-        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
+        "0xa3D3c103442F162856163d564b983ae538c6202D"
      values.$members.7:
-        "0xa3D3c103442F162856163d564b983ae538c6202D"
+        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
      values.$members.6:
-        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
+        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
      values.$members.5:
-        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
+        "0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
      values.$members.4:
-        "0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
+        "0x26c72586FB396325F58718152FEFA94E93Cf177b"
      values.$members.3:
-        "0x26c72586FB396325F58718152FEFA94E93Cf177b"
+        "0x5468985B560D966dEDEa2DAF493f5756101137DC"
      values.$members.2:
-        "0x5468985B560D966dEDEa2DAF493f5756101137DC"
+        "0xe32868ec7762650DdE723e945D638A05900974F4"
      values.$members.1:
-        "0xe32868ec7762650DdE723e945D638A05900974F4"
+        "0x7Ad8E6B7B1f6D66F49559f20053Cef8a7b6c488E"
      values.$members.0:
-        "0x7Ad8E6B7B1f6D66F49559f20053Cef8a7b6c488E"
+        "0x644e3DedB0e4F83Bfcf8F9992964d240224B74dc"
      values.multisigThreshold:
-        "3 of 12 (25%)"
+        "3 of 13 (23%)"
    }
```

Generated with discovered.json: 0xb82e51c151ddc4e6cabd5e5330f905e20ce9fb0d

# Diff at Wed, 12 Feb 2025 09:59:28 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@554a6f0e6aa688c758b37653d0be7eb446f9152e block: 21802832
- current block number: 21829668

## Description

Optimism SecurityCouncil rotates signers.

## Watched changes

```diff
    contract SecurityCouncilMultisig (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      values.$members.7:
-        "0x74FAE9a9fbe31d1F69b95f59CaF12736a8b6B310"
+        "0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
      values.$members.5:
-        "0x5C0F529d5B025540c54f71d2BcbB4c78F368C47e"
+        "0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
    }
```

Generated with discovered.json: 0xc337235f39b6d93ea7832ae6bace3b7a131b2689

# Diff at Mon, 10 Feb 2025 19:03:43 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21802832
- current block number: 21802832

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802832 (main branch discovery), not current.

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0x18d39ee23475ffbb9e5cd3bab38c8f1be94251e5

# Diff at Sat, 08 Feb 2025 15:57:06 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ef01ea79812e0d524af00be3fae1170cef6fd662 block: 21786503
- current block number: 21802832

## Description

Single SC member rotated.

## Watched changes

```diff
    contract SecurityCouncilMultisig (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      values.$members.12:
-        "0xE895076cD050F1f042d1040E47b5929bE989E514"
+        "0x92827223f6b397CE9F208eE352bacA710765cACb"
      values.$members.1:
-        "0x0a122d8aA40758FBAFf0360BFB391EdFfD9758b8"
+        "0x652BC529E171847E2fFddCeA13567643C84ccB5f"
    }
```

Generated with discovered.json: 0x6ce975569341330b68a3e0671f5923f8e14d4a1c

# Diff at Thu, 06 Feb 2025 09:16:11 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fa699ce266b15edb364aa471a661f580ea1a4529 block: 21778446
- current block number: 21786503

## Description

OP Stack SC signer rotation.

## Watched changes

```diff
    contract SecurityCouncilMultisig (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      values.$members.9:
-        "0x8Afe777B5A4D1e156435ab44Ad4b73A318cE0EA4"
+        "0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
    }
```

Generated with discovered.json: 0xaf1bb18c41bc80f3b933bc6bdfe541efca344777

# Diff at Wed, 05 Feb 2025 06:17:12 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@24a3610845e7ae2b3cc2daf90feff25e498e4068 block: 21736764
- current block number: 21778446

## Description

Upgrade to new SystemConfig (known implementation). maximumGasLimit halved but due to the new logic effectively minor change in the L2 gas limit.

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x1fdf490a723dc133305fa86c7ce08d98470bf7c9de74ece4ef8bc280d2355d50"
+        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
      values.$implementation:
-        "0x45C4e267aE21E90f72C8AbF43ddB5941c953482F"
+        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.$pastUpgrades.7:
+        ["2025-02-04T20:28:47.000Z","0x765a2eb3c7eecea5722b120037123eaec9e6ef4b6a53ba2bcfb88ef08fae074b",["0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]]
      values.$pastUpgrades.6:
+        ["2025-02-04T20:28:47.000Z","0x765a2eb3c7eecea5722b120037123eaec9e6ef4b6a53ba2bcfb88ef08fae074b",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$upgradeCount:
-        6
+        8
      values.maximumGasLimit:
-        400000000
+        200000000
      values.version:
-        "2.2.0+max-gas-limit-400M"
+        "2.3.0"
      values.basefeeScalar:
+        2269
      values.blobbasefeeScalar:
+        1055762
      values.eip1559Denominator:
+        250
      values.eip1559Elasticity:
+        2
      values.gasPayingToken:
+        {"addr_":"0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","decimals_":18}
      values.gasPayingTokenName:
+        "Ether"
      values.gasPayingTokenSymbol:
+        "ETH"
      values.isCustomGasToken:
+        false
    }
```

## Source code changes

```diff
.../SystemConfig/SystemConfig.sol                  | 1460 +++++++++++++++++++-
 1 file changed, 1437 insertions(+), 23 deletions(-)
```

Generated with discovered.json: 0x28176b14555d05177f0006f71459e066e264c831

# Diff at Tue, 04 Feb 2025 12:30:49 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21736764
- current block number: 21736764

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21736764 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract BaseAdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Lib_AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0xd5cd31f8fa6f7d925004bce737c77931f3e87c9b

# Diff at Thu, 30 Jan 2025 10:30:31 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2da0612158e4fa23c41926c49e88a7b955a8c5dc block: 21628432
- current block number: 21736764

## Description

One signer added to BaseMultisig2.

## Watched changes

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      values.$members.11:
+        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
      values.$members.10:
-        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
+        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
      values.$members.9:
-        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
+        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
      values.$members.8:
-        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
+        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
      values.$members.7:
-        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
+        "0xa3D3c103442F162856163d564b983ae538c6202D"
      values.$members.6:
-        "0xa3D3c103442F162856163d564b983ae538c6202D"
+        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
      values.$members.5:
-        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
+        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
      values.$members.4:
-        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
+        "0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
      values.$members.3:
-        "0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
+        "0x26c72586FB396325F58718152FEFA94E93Cf177b"
      values.$members.2:
-        "0x26c72586FB396325F58718152FEFA94E93Cf177b"
+        "0x5468985B560D966dEDEa2DAF493f5756101137DC"
      values.$members.1:
-        "0x5468985B560D966dEDEa2DAF493f5756101137DC"
+        "0xe32868ec7762650DdE723e945D638A05900974F4"
      values.$members.0:
-        "0xe32868ec7762650DdE723e945D638A05900974F4"
+        "0x7Ad8E6B7B1f6D66F49559f20053Cef8a7b6c488E"
      values.multisigThreshold:
-        "3 of 11 (27%)"
+        "3 of 12 (25%)"
    }
```

Generated with discovered.json: 0x09c4c15f9f3d239b189fbd7735a8ace022d54351

# Diff at Tue, 21 Jan 2025 11:19:01 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@0da84acc479f34212f2c8133869a3eef33d46ecc block: 21628432
- current block number: 21628432

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21628432 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      receivedPermissions:
-        [{"permission":"guard","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"}]}]
      issuedPermissions:
+        [{"permission":"configure","to":"0x24424336F04440b1c28685a38303aC33C9D14a25","description":"can remove members of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d.","via":[]}]
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"configure","from":"0x0454092516c9A4d636d3CAfA1e82161376C8a748","description":"can remove members of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d."}]
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"guard","from":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"},{"address":"0x0454092516c9A4d636d3CAfA1e82161376C8a748","condition":"the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0x0454092516c9A4d636d3CAfA1e82161376C8a748","description":"takes ownership of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03","condition":"the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."}]
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1.via.0.condition:
+        "not revoked by the Security Council"
      issuedPermissions.0.to:
-        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
      issuedPermissions.0.via.2:
+        {"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}
      issuedPermissions.0.via.1.address:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      issuedPermissions.0.via.0.address:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      issuedPermissions.0.via.0.condition:
+        "the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.0.via.1.condition:
+        "not revoked by the Security Council"
      directlyReceivedPermissions.0.condition:
+        "not revoked by the Security Council"
    }
```

Generated with discovered.json: 0xda56e7b36650a041ad97a88c012ce5597dd6309b

# Diff at Mon, 20 Jan 2025 11:09:18 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21628432
- current block number: 21628432

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21628432 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      receivedPermissions.0.target:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      receivedPermissions.0.from:
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.target:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      directlyReceivedPermissions.0.from:
+        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
    }
```

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions.9.target:
-        "0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf"
      directlyReceivedPermissions.9.from:
+        "0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf"
      directlyReceivedPermissions.8.target:
-        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      directlyReceivedPermissions.8.from:
+        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      directlyReceivedPermissions.7.target:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      directlyReceivedPermissions.7.from:
+        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      directlyReceivedPermissions.6.target:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
      directlyReceivedPermissions.6.from:
+        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
      directlyReceivedPermissions.5.target:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      directlyReceivedPermissions.5.from:
+        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      directlyReceivedPermissions.4.target:
-        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      directlyReceivedPermissions.4.from:
+        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      directlyReceivedPermissions.3.target:
-        "0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      directlyReceivedPermissions.3.from:
+        "0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      directlyReceivedPermissions.2.target:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      directlyReceivedPermissions.2.from:
+        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      directlyReceivedPermissions.1.target:
-        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      directlyReceivedPermissions.1.from:
+        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      directlyReceivedPermissions.0.target:
-        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
      directlyReceivedPermissions.0.from:
+        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
    }
```

```diff
    contract SuperchainGuardianMultisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      directlyReceivedPermissions.0.target:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      receivedPermissions.0.from:
+        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract DelayedWETH_PermissionedGames (0x3E8a0B63f57e975c268d610ece93da5f78c01321) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions.0.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
    }
```

```diff
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      issuedPermissions.0.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      issuedPermissions.0.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      directlyReceivedPermissions.1.target:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.1.from:
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.target:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      directlyReceivedPermissions.0.from:
+        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      receivedPermissions.1.target:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      receivedPermissions.1.from:
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      receivedPermissions.0.target:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      receivedPermissions.0.from:
+        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      directlyReceivedPermissions.0.target:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      directlyReceivedPermissions.0.from:
+        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.1.target:
-        "0x5050F69a9786F081509234F1a7F4684b5E5b76C9"
      issuedPermissions.1.to:
+        "0x5050F69a9786F081509234F1a7F4684b5E5b76C9"
      issuedPermissions.0.target:
-        "0x14536667Cd30e52C0b458BaACcB9faDA7046E056"
      issuedPermissions.0.to:
+        "0x14536667Cd30e52C0b458BaACcB9faDA7046E056"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract BaseAdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      receivedPermissions.9.target:
-        "0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf"
      receivedPermissions.9.from:
+        "0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf"
      receivedPermissions.8.target:
-        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      receivedPermissions.8.from:
+        "0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"
      receivedPermissions.7.target:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      receivedPermissions.7.from:
+        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      receivedPermissions.6.target:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
      receivedPermissions.6.from:
+        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
      receivedPermissions.5.target:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      receivedPermissions.5.from:
+        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      receivedPermissions.4.target:
-        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      receivedPermissions.4.from:
+        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      receivedPermissions.3.target:
-        "0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      receivedPermissions.3.from:
+        "0x3E8a0B63f57e975c268d610ece93da5f78c01321"
      receivedPermissions.2.target:
-        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      receivedPermissions.2.from:
+        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      receivedPermissions.1.target:
-        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      receivedPermissions.1.from:
+        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      receivedPermissions.0.target:
-        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
      receivedPermissions.0.from:
+        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
      directlyReceivedPermissions.0.target:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      directlyReceivedPermissions.0.from:
+        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
    }
```

```diff
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.3.target:
-        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      issuedPermissions.3.via.0.delay:
-        0
      issuedPermissions.3.to:
+        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      issuedPermissions.2.target:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      issuedPermissions.1.target:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      issuedPermissions.1.via.1.delay:
-        0
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      issuedPermissions.0.target:
-        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      receivedPermissions.0.from:
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.target:
-        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      directlyReceivedPermissions.0.from:
+        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
    }
```

```diff
    contract DelayedWETH_PermissionlessGames (0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions.0.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
    }
```

```diff
    contract SecurityCouncilMultisig (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      receivedPermissions.0.from:
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      directlyReceivedPermissions.0.target:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      directlyReceivedPermissions.0.from:
+        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
    }
```

```diff
    contract AnchorStateRegistry (0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      issuedPermissions.0.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
    }
```

```diff
    contract Lib_AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

Generated with discovered.json: 0x67609517ee5f224c525b239abae07f43a31e5a0a

# Diff at Thu, 16 Jan 2025 10:14:43 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3513cb068688b9fa7f9ddd40447f5f70d088c2cf block: 21628432
- current block number: 21628432

## Description

Add decoding of absolute prestate hashes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21628432 (main branch discovery), not current.

```diff
    contract FaultDisputeGame (0xc5f3677c3C56DB4031ab005a3C9c98e1B79D438e) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
+++ description: Prestate tag for known prestates.
      values.absolutePrestateDecoded:
+        "v1.4.0 (govApproved)"
      fieldMeta:
+        {"absolutePrestateDecoded":{"description":"Prestate tag for known prestates."}}
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"0x0386cde2f2b1bde1189ac9c9b7d66774e6260eca778223def326bfe680c14ab9":"v1.4.1-rc.2 (cannon64)","0x03045fd433fb5391c40751939d7cb5e9dfe83cf156f9395566a311e7fe9d3aa2":"v1.4.1-rc.2","0x03b7eaa4e3cbce90381921a4b48008f4769871d64f93d113fcadca08ecee503b":"v1.4.0 (cannon64)","0x03f89406817db1ed7fd8b31e13300444652cdb0b9c509a674de43483b2f83568":"v1.4.0 (govApproved)","0x0348ce2059f718af75729c2c56860551b46b665956a641b3cb2cd51e50b7b725":"v1.4.0-rc.2 (cannon64)","0x0364e4e72922e7d649338f558f8a14b50ca31922a1484e73ea03987fb1516095":"v1.4.0-rc.2","0x032e5d6119ee983cb87deae3eef16ea6086f2347433c99f1820d60f36a24a6e6":"v1.4.0-rc.1 (cannon64)","0x03925193e3e89f87835bbdf3a813f60b2aa818a36bbe71cd5d8fd7e79f5e8afe":"v1.4.0-rc.1","0x03c50b9fd04bdadc228205f340767bbf2d01a030aec39903120d3559d94bb8cc":"v1.3.1-ink","0x038512e02c4c3f7bdaec27d00edf55b7155e0905301e1a88083e4e0a6764d54c":"v1.3.1 (govApproved)","0x03e806a2859a875267a563462a06d4d1d1b455a9efee959a46e21e54b6caf69a":"v1.3.1-rc.1","0x030de10d9da911a2b180ecfae2aeaba8758961fc28262ce989458c6f9a547922":"v1.3.0-rc.3","0x0385c3f8ee78491001d92b90b07d0cf387b7b52ab9b83b4d87c994e92cf823ba":"v1.3.0-rc.2","0x0367c4aa897bffbded0b523f277ca892298dc3c691baf37bc2099b86024f9673":"v1.3.0-rc.1","0x03617abec0b255dc7fc7a0513a2c2220140a1dcd7a1c8eca567659bd67e05cea":"v1.2.0 (govApproved)","0x03e69d3de5155f4a80da99dd534561cbddd4f9dd56c9ecc704d6886625711d2b":"v1.1.0","0x0398bdd93e2e9313befdf82beb709da6a4daf35ce1abb42d8a998ec9bc1c572e":"v1.0.1","0x037ef3c1a487960b0e633d3e513df020c43432769f41a634d18a9595cbf53c55":"v1.0.0 (govApproved)","0x034c8cc69f22c35ae386a97136715dd48aaf97fd190942a111bfa680c2f2f421":"v0.3.0","0x031e3b504740d0b1264e8cf72b6dde0d497184cfb3f98e451c6be8b33bd3f808":"v0.2.0","0x038942ec840131a63c49fa514a3f0577ae401fd5584d56ad50cdf5a8b41d4538":"v0.1.0","0x03babef4b4c6d866d56e6356d961839fd9475931d11e0ea507420a87b0cadbdd":"v0.0.1"}}]
    }
```

```diff
    contract PermissionedDisputeGame (0xF62c15e2F99d4869A925B8F57076cD85335832A2) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
+++ description: Prestate tag for known prestates.
      values.absolutePrestateDecoded:
+        "v1.4.0 (govApproved)"
      fieldMeta:
+        {"absolutePrestateDecoded":{"description":"Prestate tag for known prestates."}}
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"0x0386cde2f2b1bde1189ac9c9b7d66774e6260eca778223def326bfe680c14ab9":"v1.4.1-rc.2 (cannon64)","0x03045fd433fb5391c40751939d7cb5e9dfe83cf156f9395566a311e7fe9d3aa2":"v1.4.1-rc.2","0x03b7eaa4e3cbce90381921a4b48008f4769871d64f93d113fcadca08ecee503b":"v1.4.0 (cannon64)","0x03f89406817db1ed7fd8b31e13300444652cdb0b9c509a674de43483b2f83568":"v1.4.0 (govApproved)","0x0348ce2059f718af75729c2c56860551b46b665956a641b3cb2cd51e50b7b725":"v1.4.0-rc.2 (cannon64)","0x0364e4e72922e7d649338f558f8a14b50ca31922a1484e73ea03987fb1516095":"v1.4.0-rc.2","0x032e5d6119ee983cb87deae3eef16ea6086f2347433c99f1820d60f36a24a6e6":"v1.4.0-rc.1 (cannon64)","0x03925193e3e89f87835bbdf3a813f60b2aa818a36bbe71cd5d8fd7e79f5e8afe":"v1.4.0-rc.1","0x03c50b9fd04bdadc228205f340767bbf2d01a030aec39903120d3559d94bb8cc":"v1.3.1-ink","0x038512e02c4c3f7bdaec27d00edf55b7155e0905301e1a88083e4e0a6764d54c":"v1.3.1 (govApproved)","0x03e806a2859a875267a563462a06d4d1d1b455a9efee959a46e21e54b6caf69a":"v1.3.1-rc.1","0x030de10d9da911a2b180ecfae2aeaba8758961fc28262ce989458c6f9a547922":"v1.3.0-rc.3","0x0385c3f8ee78491001d92b90b07d0cf387b7b52ab9b83b4d87c994e92cf823ba":"v1.3.0-rc.2","0x0367c4aa897bffbded0b523f277ca892298dc3c691baf37bc2099b86024f9673":"v1.3.0-rc.1","0x03617abec0b255dc7fc7a0513a2c2220140a1dcd7a1c8eca567659bd67e05cea":"v1.2.0 (govApproved)","0x03e69d3de5155f4a80da99dd534561cbddd4f9dd56c9ecc704d6886625711d2b":"v1.1.0","0x0398bdd93e2e9313befdf82beb709da6a4daf35ce1abb42d8a998ec9bc1c572e":"v1.0.1","0x037ef3c1a487960b0e633d3e513df020c43432769f41a634d18a9595cbf53c55":"v1.0.0 (govApproved)","0x034c8cc69f22c35ae386a97136715dd48aaf97fd190942a111bfa680c2f2f421":"v0.3.0","0x031e3b504740d0b1264e8cf72b6dde0d497184cfb3f98e451c6be8b33bd3f808":"v0.2.0","0x038942ec840131a63c49fa514a3f0577ae401fd5584d56ad50cdf5a8b41d4538":"v0.1.0","0x03babef4b4c6d866d56e6356d961839fd9475931d11e0ea507420a87b0cadbdd":"v0.0.1"}}]
    }
```

Generated with discovered.json: 0x866814316f0b8d05b0e46326753663375d715b3e

# Diff at Wed, 15 Jan 2025 07:37:35 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3ea176aee1470e5ec80e65adfc81a954f84584d8 block: 21585153
- current block number: 21628432

## Description

Config related: displayName.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21585153 (main branch discovery), not current.

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      displayName:
+        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x8162b70f249c2ffb273240611d6848b12ba7114e

# Diff at Thu, 09 Jan 2025 06:32:16 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@edc6acaed84d40aabd5185e0a0b5ebaf1c90143b block: 21573134
- current block number: 21585153

## Description

Note: The PermissionedDisputeGame and FaultDisputeGame contracts are not identical to the ones used by OP mainnet (minor changes).

New MIPS, PermissionedDisputeGame, FaultDisputeGame contracts.

- interop: add `hashL2toL2CrossDomainMessage()` and `_dependencySet` (in 'encoding' and 'hashing' libraries)
- formatting and doc changes
- removal of interfaces (IDisputeGame, IFaultDisputeGame)
- no changes in DelayedWETH

### MIPS

Refactor: [64bit architecture and multithreading support](https://github.com/ethereum-optimism/docs/issues/1066).

## Watched changes

```diff
-   Status: DELETED
    contract MIPS (0x16e83cE5Ce29BF90AD9Da06D2fE6a15d5f344ce4)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (0x19009dEBF8954B610f207D5925EEDe827805986e)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.gameImpls.1:
-        "0x19009dEBF8954B610f207D5925EEDe827805986e"
+        "0xF62c15e2F99d4869A925B8F57076cD85335832A2"
      values.gameImpls.0:
-        "0xCd3c0194db74C23807D4B90A5181e1B28cF7007C"
+        "0xc5f3677c3C56DB4031ab005a3C9c98e1B79D438e"
    }
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (0xCd3c0194db74C23807D4B90A5181e1B28cF7007C)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract MIPS (0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0xc5f3677c3C56DB4031ab005a3C9c98e1B79D438e)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0xF62c15e2F99d4869A925B8F57076cD85335832A2)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

## Source code changes

```diff
.../{.flat@21573134 => .flat}/FaultDisputeGame.sol | 601 +++++++++++---------
 .../ethereum/{.flat@21573134 => .flat}/MIPS.sol    | 444 +++++++++++----
 .../PermissionedDisputeGame.sol                    | 623 ++++++++++++---------
 3 files changed, 1009 insertions(+), 659 deletions(-)
```

Generated with discovered.json: 0x374c33b6877ee2614be249fc8b8cbe8105b4f807

# Diff at Wed, 08 Jan 2025 08:58:35 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 21573134
- current block number: 21573134

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21573134 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0x9bb8d6009e9f1a4109085ffc2c21b7eab10d0e29

# Diff at Tue, 07 Jan 2025 14:18:03 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9139908c611ea9cf6755f22c4be71ff58d7dc547 block: 21388295
- current block number: 21573134

## Description

Add sky / maker USDS escrow (canonical external).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21388295 (main branch discovery), not current.

```diff
+   Status: CREATED
    contract Escrow (0x7F311a4D48377030bD810395f4CCfC03bdbe9Ef3)
    +++ description: None
```

Generated with discovered.json: 0x53bf656cb3e16e506d5d5788ac81e19d0e034b8f

# Diff at Thu, 12 Dec 2024 18:44:40 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@7ee1eeff66f101a0fdb632c7f8a847f7231b20b7 block: 21235652
- current block number: 21388295

## Description

Upgraded to new config version with 400m gas limit.
Gas limit goes against current OP Stack gas limit specification, which states the gas limit may not be set to a value larger than 200m (https://specs.optimism.io/protocol/system-config.html#gaslimit-uint64).

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xbbb92920a096eced30e3ce67bbc443f134b217e8847433fbb192ecb9fdddcbc2"
+        "0x1fdf490a723dc133305fa86c7ce08d98470bf7c9de74ece4ef8bc280d2355d50"
      values.$implementation:
-        "0xF56D96B2535B932656d3c04Ebf51baBff241D886"
+        "0x45C4e267aE21E90f72C8AbF43ddB5941c953482F"
      values.$pastUpgrades.5:
+        ["2024-12-11T23:00:59.000Z","0x1fdbb2443b479fedc7a6e43400a5f09c883aa00d3e7b40bc7238a08e43625294",["0x45C4e267aE21E90f72C8AbF43ddB5941c953482F"]]
      values.$upgradeCount:
-        5
+        6
      values.maximumGasLimit:
-        200000000
+        400000000
      values.version:
-        "2.2.0"
+        "2.2.0+max-gas-limit-400M"
    }
```

## Source code changes

```diff
.../{.flat@21235652 => .flat}/SystemConfig/SystemConfig.sol         | 6 +++---
 1 file changed, 3 insertions(+), 3 deletions(-)
```

Generated with discovered.json: 0xc322ae7a01d53cc98b9f8e28ad3ac6c78adc9bfd

# Diff at Tue, 19 Nov 2024 12:58:27 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@4c4fda2e697ffddc3e55c5773edb75671d0818a1 block: 21098564
- current block number: 21221926

## Description

Multisig renaming.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21098564 (main branch discovery), not current.

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      name:
-        "OptimismFoundationMultisig_1"
+        "OpFoundationUpgradeSafe"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      name:
-        "OptimismFoundationMultisig_2"
+        "OpFoundationOperationsSafe"
    }
```

Generated with discovered.json: 0xfd48d3e8dc6707d3fa398c9807223d7d1b636fbf

# Diff at Sat, 02 Nov 2024 07:48:06 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@93f317513d51e26ce3003e34f6a9147b7f41eb7a block: 21092647
- current block number: 21098564

## Description

CommonAddresses rename.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21092647 (main branch discovery), not current.

```diff
    contract OptimismFoundationMultisig_1 (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      name:
-        "FoundationMultisig_1"
+        "OptimismFoundationMultisig_1"
    }
```

```diff
    contract OptimismFoundationMultisig_2 (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      name:
-        "FoundationMultisig_2"
+        "OptimismFoundationMultisig_2"
    }
```

Generated with discovered.json: 0x7feb00a0bbf6b6c82ba533b4e5f2a5465a20754e

# Diff at Fri, 01 Nov 2024 11:59:02 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 21086252
- current block number: 21092647

## Description

Config related (shape template changes).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21086252 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions.2.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame.
      description:
-        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals."
+        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the FaultDisputeGame."
      values.RespectedGameString:
+        "FaultDisputeGame"
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"0":"FaultDisputeGame","1":"PermissionedDisputeGame"}}]
    }
```

```diff
    contract BaseAdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      receivedPermissions.2.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0x45b950ab298a302d19a6e1345fe3a1b9c671988b

# Diff at Thu, 31 Oct 2024 14:35:49 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f409157dbd8c6fad51290f20e7bd5692f0556969 block: 20941326
- current block number: 21086252

## Description

Fault proofs upgrade: The dispute game contracts use the OP Mainnet implementations and identical parameters. Base risks are now like OP Mainnet except for upgradeability (Exit Window) because there is no SecurityCouncil. A proper Security Council and according upgrade delay are also the only requirements for Base to reach stage 1.

## Watched changes

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      receivedPermissions.1:
-        {"permission":"guard","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"}]}
      receivedPermissions.0.target:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions.9:
+        {"permission":"upgrade","target":"0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf"}
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","target":"0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8"}
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","target":"0x73a79Fab69143498Ed3712e519A88a918e1f4072"}
      directlyReceivedPermissions.6.target:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
      directlyReceivedPermissions.5.target:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      directlyReceivedPermissions.4.target:
-        "0x56315b90c40730925ec5485cf004d835058518A0"
+        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      directlyReceivedPermissions.3.target:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "0x3E8a0B63f57e975c268d610ece93da5f78c01321"
    }
```

```diff
    contract SuperchainGuardianMultisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      directlyReceivedPermissions.1:
-        {"permission":"guard","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C"}
      directlyReceivedPermissions.0.target:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"configure","target":"0x73a79Fab69143498Ed3712e519A88a918e1f4072","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."}
      receivedPermissions.0.permission:
-        "challenge"
+        "configure"
      receivedPermissions.0.target:
-        "0x56315b90c40730925ec5485cf004d835058518A0"
+        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      receivedPermissions.0.via:
-        [{"address":"0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824"}]
      receivedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      directlyReceivedPermissions:
-        [{"permission":"act","target":"0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824"}]
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals.
      template:
-        "opstack/OptimismPortal"
+        "opstack/OptimismPortal2"
      sourceHashes.1:
-        "0xe35fb7bc0433439337b3eadda3d6fb7991918162f62a337a695e8c7f948cdd35"
+        "0x41be46bdb67af1b7af90e1bd70a1fcd31a3352282beb83b846a5189675c37ac1"
      description:
-        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
+        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals."
      issuedPermissions.3:
-        {"permission":"upgrade","target":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}]}
      issuedPermissions.2:
-        {"permission":"guard","target":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2","delay":0}]}
      issuedPermissions.1:
-        {"permission":"guard","target":"0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A","via":[{"address":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","delay":0},{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2","delay":0}]}
      issuedPermissions.0.permission:
-        "guard"
+        "upgrade"
      issuedPermissions.0.target:
-        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.1:
-        {"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2","delay":0}
      issuedPermissions.0.via.0.address:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
      values.$implementation:
-        "0x2D778797049FE9259d947D1ED8e5442226dFB589"
+        "0xe2F826324b2faf99E513D16D266c3F80aE87832B"
      values.$pastUpgrades.4:
+        ["2024-10-30T15:41:23.000Z","0x2476bda1e2cc0f2a501876532cacf1d267fc9be8f07271b75e512e3b6c927639",["0xe2F826324b2faf99E513D16D266c3F80aE87832B"]]
      values.$pastUpgrades.3:
+        ["2024-10-30T15:41:23.000Z","0x2476bda1e2cc0f2a501876532cacf1d267fc9be8f07271b75e512e3b6c927639",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$upgradeCount:
-        3
+        5
      values.GUARDIAN:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.L2_ORACLE:
-        "0x56315b90c40730925ec5485cf004d835058518A0"
      values.l2Oracle:
-        "0x56315b90c40730925ec5485cf004d835058518A0"
      values.SYSTEM_CONFIG:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      values.version:
-        "2.5.0"
+        "3.10.0"
      values.disputeGameFactory:
+        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      values.disputeGameFinalityDelaySeconds:
+        302400
      values.proofMaturityDelaySeconds:
+        604800
      values.respectedGameType:
+        0
      values.respectedGameTypeUpdatedAt:
+        1730302883
      derivedName:
-        "OptimismPortal"
+        "OptimismPortal2"
      fieldMeta:
+        {"paused":{"severity":"HIGH","description":"Whether the contract is paused or not. Determined by the SuperchainConfig contract PAUSED_SLOT. Here it pauses withdrawals. If this is paused, also the L1CrossDomainMessenger and ERC-20, ERC-721 deposits are paused."}}
    }
```

```diff
-   Status: DELETED
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
-   Status: DELETED
    contract Challenger1of2 (0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824)
    +++ description: None
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xdf9a11b46747139bfe0135df8a65a2728a2dbd60a689e2398c45627915cdd752"
+        "0xbbb92920a096eced30e3ce67bbc443f134b217e8847433fbb192ecb9fdddcbc2"
      values.$implementation:
-        "0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"
+        "0xF56D96B2535B932656d3c04Ebf51baBff241D886"
      values.$pastUpgrades.4:
+        ["2024-10-30T15:41:23.000Z","0x2476bda1e2cc0f2a501876532cacf1d267fc9be8f07271b75e512e3b6c927639",["0xF56D96B2535B932656d3c04Ebf51baBff241D886"]]
      values.$pastUpgrades.3:
+        ["2024-10-30T15:41:23.000Z","0x2476bda1e2cc0f2a501876532cacf1d267fc9be8f07271b75e512e3b6c927639",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$upgradeCount:
-        3
+        5
      values.L2_OUTPUT_ORACLE_SLOT:
-        "0xe52a667f71ec761b9b381c7b76ca9b852adf7e8905da0e0ad49986a0a6871815"
      values.l2OutputOracle:
-        "0x56315b90c40730925ec5485cf004d835058518A0"
      values.version:
-        "1.12.0"
+        "2.2.0"
      values.DISPUTE_GAME_FACTORY_SLOT:
+        "0x52322a25d9f59ea17656545543306b7aef62bc0cc53a0e65ccfa0c75b97aa906"
      values.disputeGameFactory:
+        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      values.maximumGasLimit:
+        200000000
    }
```

```diff
    contract BaseAdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      receivedPermissions.9:
+        {"permission":"upgrade","target":"0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","target":"0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0x73a79Fab69143498Ed3712e519A88a918e1f4072","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.6.target:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
      receivedPermissions.5.target:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      receivedPermissions.4.target:
-        "0x56315b90c40730925ec5485cf004d835058518A0"
+        "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e"
      receivedPermissions.3.target:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "0x3E8a0B63f57e975c268d610ece93da5f78c01321"
    }
```

```diff
    contract FoundationMultisig_2 (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.2:
-        {"permission":"guard","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"}]}
      receivedPermissions.1:
-        {"permission":"guard","target":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"}]}
      receivedPermissions.0.permission:
-        "challenge"
+        "guard"
      receivedPermissions.0.target:
-        "0x56315b90c40730925ec5485cf004d835058518A0"
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      receivedPermissions.0.via.1:
+        {"address":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"}
      receivedPermissions.0.via.0.address:
-        "0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824"
+        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      directlyReceivedPermissions.1:
-        {"permission":"act","target":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"}
      directlyReceivedPermissions.0.target:
-        "0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824"
+        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
    }
```

```diff
    contract SecurityCouncilMultisig (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"guard","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]}
      receivedPermissions.0.target:
-        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
+   Status: CREATED
    contract MIPS (0x16e83cE5Ce29BF90AD9Da06D2fE6a15d5f344ce4)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x19009dEBF8954B610f207D5925EEDe827805986e)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract DelayedWETH_PermissionedGames (0x3E8a0B63f57e975c268d610ece93da5f78c01321)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract DelayedWETH_PermissionlessGames (0xa2f2aC6F5aF72e494A227d79Db20473Cf7A1FFE8)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0xCd3c0194db74C23807D4B90A5181e1B28cF7007C)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0xdB9091e48B1C42992A1213e6916184f9eBDbfEDf)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  448 +++
 .../ethereum/.flat/AnchorStateRegistry/Proxy.p.sol |  200 +
 .../.flat@20941326/Challenger1of2.sol => /dev/null |  299 --
 .../DelayedWETH_PermissionedGames/DelayedWETH.sol  |  651 ++++
 .../DelayedWETH_PermissionedGames/Proxy.p.sol      |  200 +
 .../DelayedWETH.sol                                |  651 ++++
 .../DelayedWETH_PermissionlessGames/Proxy.p.sol    |  200 +
 .../DisputeGameFactory/DisputeGameFactory.sol      | 1550 ++++++++
 .../ethereum/.flat/DisputeGameFactory/Proxy.p.sol  |  200 +
 .../base/ethereum/.flat/FaultDisputeGame.sol       | 3959 +++++++++++++++++++
 .../L2OutputOracle/L2OutputOracle.sol => /dev/null |  679 ----
 .../L2OutputOracle/Proxy.p.sol => /dev/null        |  211 -
 .../null => discovery/base/ethereum/.flat/MIPS.sol | 1517 ++++++++
 .../OptimismPortal/OptimismPortal2.sol}            |  512 ++-
 .../ethereum/.flat/PermissionedDisputeGame.sol     | 4074 ++++++++++++++++++++
 .../base/ethereum/.flat/PreimageOracle.sol         | 1353 +++++++
 .../SystemConfig/SystemConfig.sol                  |   48 +-
 17 files changed, 15355 insertions(+), 1397 deletions(-)
```

Generated with discovered.json: 0x933ced072deabf4fc55361a61d965c3db9dd62ef

# Diff at Tue, 29 Oct 2024 13:04:56 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 20941326
- current block number: 20941326

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20941326 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta:
+        {"FINALIZATION_PERIOD_SECONDS":{"description":"Challenge period (Number of seconds until a state root is finalized)."}}
    }
```

Generated with discovered.json: 0x7c8c059bca25f29b19dcdbe53f5f29767adb942a

# Diff at Mon, 21 Oct 2024 12:42:59 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20941326
- current block number: 20941326

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20941326 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      descriptions:
-        ["used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"]
      description:
+        "used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      descriptions:
-        ["A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."]
      description:
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      descriptions:
-        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
      description:
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      descriptions:
-        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
      description:
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
    }
```

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      descriptions:
-        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
      description:
+        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      descriptions:
-        ["Used to bridge ERC-721 tokens from host chain to this chain."]
      description:
+        "Used to bridge ERC-721 tokens from host chain to this chain."
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      descriptions:
-        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      description:
+        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      descriptions:
-        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      description:
+        "Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."
    }
```

```diff
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      descriptions:
-        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      description:
+        "Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      descriptions:
-        ["Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."]
      description:
+        "Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
    }
```

```diff
    contract wstETHEscrow (0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      descriptions:
-        ["Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally."]
      description:
+        "Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally."
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      descriptions:
-        ["allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe."]
      description:
+        "allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe."
    }
```

```diff
    contract Lib_AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      descriptions:
-        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      description:
+        "Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
    }
```

Generated with discovered.json: 0x84f12a9f7a867c616474f374a4cbb165993054f5

# Diff at Mon, 21 Oct 2024 11:04:36 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20941326
- current block number: 20941326

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20941326 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades.2.2:
+        ["0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"]
      values.$pastUpgrades.2.1:
-        ["0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.1.2:
+        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
      values.$pastUpgrades.1.1:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.0.2:
+        ["0x3d2c2f8f95CAba644eA25319c4c08594b8DC0359"]
      values.$pastUpgrades.0.1:
-        ["0x3d2c2f8f95CAba644eA25319c4c08594b8DC0359"]
+        "0xad5179152fdbe7ca60a41fd5a490add905e567c59e6630a7856a379759939a8e"
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades.2.2:
+        ["0x2D778797049FE9259d947D1ED8e5442226dFB589"]
      values.$pastUpgrades.2.1:
-        ["0x2D778797049FE9259d947D1ED8e5442226dFB589"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.1.2:
+        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
      values.$pastUpgrades.1.1:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.0.2:
+        ["0x5FB30336A8d0841cf15d452afA297cB6D10877D7"]
      values.$pastUpgrades.0.1:
-        ["0x5FB30336A8d0841cf15d452afA297cB6D10877D7"]
+        "0xad5179152fdbe7ca60a41fd5a490add905e567c59e6630a7856a379759939a8e"
    }
```

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades.3.2:
+        ["0xF243BEd163251380e78068d317ae10f26042B292"]
      values.$pastUpgrades.3.1:
-        ["0xF243BEd163251380e78068d317ae10f26042B292"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.2.2:
+        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
      values.$pastUpgrades.2.1:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.1.2:
+        ["0xf2460D3433475C8008ceFfe8283F07EB1447E39a"]
      values.$pastUpgrades.1.1:
-        ["0xf2460D3433475C8008ceFfe8283F07EB1447E39a"]
+        "0xb9c57e888d31644af161cd5766236250977ef94ecff01d26e47ec10255777059"
      values.$pastUpgrades.0.2:
+        ["0x7237343c2A746Aa2940E5E4Fbd53eaFBF3049DcA"]
      values.$pastUpgrades.0.1:
-        ["0x7237343c2A746Aa2940E5E4Fbd53eaFBF3049DcA"]
+        "0xad5179152fdbe7ca60a41fd5a490add905e567c59e6630a7856a379759939a8e"
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.2.2:
+        ["0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"]
      values.$pastUpgrades.2.1:
-        ["0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.1.2:
+        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
      values.$pastUpgrades.1.1:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.0.2:
+        ["0x3311aC7F72bb4108d9f4D5d50E7623B1498A9eC0"]
      values.$pastUpgrades.0.1:
-        ["0x3311aC7F72bb4108d9f4D5d50E7623B1498A9eC0"]
+        "0xad5179152fdbe7ca60a41fd5a490add905e567c59e6630a7856a379759939a8e"
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades.2.2:
+        ["0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"]
      values.$pastUpgrades.2.1:
-        ["0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.1.2:
+        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
      values.$pastUpgrades.1.1:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.0.2:
+        ["0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"]
      values.$pastUpgrades.0.1:
-        ["0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"]
+        "0x0a7442e325dac626d8c16a7a052e9a2ee8cd08a5b8c9796228b4d297e20ea3cc"
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.3.2:
+        ["0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]
      values.$pastUpgrades.3.1:
-        ["0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.2.2:
+        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
      values.$pastUpgrades.2.1:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "0xb690dad4829ca8b07b6944d7e937d7d36048ea29a9278cbae012ab4a66aac817"
      values.$pastUpgrades.1.2:
+        ["0x81C4Bd600793EBd1C0323604E1F455fE50A951F8"]
      values.$pastUpgrades.1.1:
-        ["0x81C4Bd600793EBd1C0323604E1F455fE50A951F8"]
+        "0xad5179152fdbe7ca60a41fd5a490add905e567c59e6630a7856a379759939a8e"
      values.$pastUpgrades.0.2:
+        ["0x0000000000000000000000000000000000000000"]
      values.$pastUpgrades.0.1:
-        ["0x0000000000000000000000000000000000000000"]
+        "0x8869b94ddd0ba84b41d937708db7b8aa64948e85b3a11e970f22887a56b0b1d7"
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$pastUpgrades.2.2:
+        ["0x53c165169401764778F780a69701385eb0FF19B7"]
      values.$pastUpgrades.2.1:
-        ["0x53c165169401764778F780a69701385eb0FF19B7"]
+        "0xe361c0d4ae3aebc94b3f281ee372fbb1cbdb0c33ca8b1b35e7f3b009b2fcbdb0"
      values.$pastUpgrades.1.2:
+        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
      values.$pastUpgrades.1.1:
-        ["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]
+        "0xe361c0d4ae3aebc94b3f281ee372fbb1cbdb0c33ca8b1b35e7f3b009b2fcbdb0"
      values.$pastUpgrades.0.2:
+        ["0x53c165169401764778F780a69701385eb0FF19B7"]
      values.$pastUpgrades.0.1:
-        ["0x53c165169401764778F780a69701385eb0FF19B7"]
+        "0x8ba0e42b89cde22310b644ed30fd44e4a348619a165a54c908e7dc341e9bbd0c"
    }
```

```diff
    contract wstETHEscrow (0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      values.$pastUpgrades.0.2:
+        ["0x313819736457910aC1Dd21a712a37f3d7595645A"]
      values.$pastUpgrades.0.1:
-        ["0x313819736457910aC1Dd21a712a37f3d7595645A"]
+        "0xac8580fdfdbb35af667cf9c5c5fa9d10c793486d10fcbea538efd9386b04c106"
    }
```

Generated with discovered.json: 0xd68a92d3de07c60fe6f21315d4cbbea84cafb5f4

# Diff at Fri, 18 Oct 2024 11:34:29 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8bd58d38d84243da335cc86dc9fccafce6e4a0a9 block: 20941326
- current block number: 20941326

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20941326 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      receivedPermissions:
+        [{"permission":"guard","target":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"}]},{"permission":"guard","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"}]
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.3:
+        {"permission":"upgrade","target":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}]}
      issuedPermissions.2:
+        {"permission":"guard","target":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2","delay":0}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.1.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
+        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      issuedPermissions.1.via.1:
+        {"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2","delay":0}
      issuedPermissions.1.via.0.address:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      issuedPermissions.0.target:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      issuedPermissions.0.via.1:
+        {"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.3:
+        {"permission":"upgrade","target":"0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04","delay":0}]}
      issuedPermissions.2:
+        {"permission":"guard","target":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2","delay":0}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.1.target:
-        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
+        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      issuedPermissions.1.via.1:
+        {"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2","delay":0}
      issuedPermissions.1.via.0.address:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      issuedPermissions.0.target:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      issuedPermissions.0.via.1:
+        {"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
    }
```

```diff
    contract FoundationMultisig_2 (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"guard","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"}]}
      receivedPermissions.1:
+        {"permission":"guard","target":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"}]}
      directlyReceivedPermissions.1:
+        {"permission":"act","target":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"}
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]
    }
```

Generated with discovered.json: 0xf1689ceeea80ce01f45838b3c6b3c1e9b1738ae6

# Diff at Wed, 16 Oct 2024 11:35:04 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 20941326
- current block number: 20941326

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20941326 (main branch discovery), not current.

```diff
    contract SuperchainGuardianMultisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      roles:
-        ["Guardian"]
      directlyReceivedPermissions:
+        [{"permission":"guard","target":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"},{"permission":"guard","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C"}]
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"configure","target":"0x73a79Fab69143498Ed3712e519A88a918e1f4072","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."}
      receivedPermissions.0.permission:
-        "configure"
+        "challenge"
      receivedPermissions.0.target:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "0x56315b90c40730925ec5485cf004d835058518A0"
      receivedPermissions.0.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.0.via:
+        [{"address":"0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824"}]
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
+        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      issuedPermissions.0.via.0.address:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
    }
```

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.3:
+        {"permission":"upgrade","target":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}]}
      issuedPermissions.2:
+        {"permission":"propose","target":"0x642229f238fb9dE03374Be34B0eD8D9De80752c5","via":[]}
      issuedPermissions.1:
+        {"permission":"challenge","target":"0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A","via":[{"address":"0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
+        "0x14536667Cd30e52C0b458BaACcB9faDA7046E056"
      issuedPermissions.0.via.0.address:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824"
    }
```

```diff
    contract Challenger1of2 (0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824) {
    +++ description: None
      roles:
-        ["Challenger"]
      directlyReceivedPermissions:
+        [{"permission":"challenge","target":"0x56315b90c40730925ec5485cf004d835058518A0"}]
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.1.target:
-        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
+        "0x5050F69a9786F081509234F1a7F4684b5E5b76C9"
      issuedPermissions.1.via.0:
-        {"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.target:
-        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
+        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      issuedPermissions.0.via.0.address:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
    }
```

```diff
    contract FoundationMultisig_2 (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"challenge","target":"0x56315b90c40730925ec5485cf004d835058518A0","via":[{"address":"0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824"}]}]
    }
```

```diff
    contract SecurityCouncilMultisig (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"guard","target":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]},{"permission":"guard","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]}]
    }
```

Generated with discovered.json: 0x0838e0c759799ca9929e486370bb0bee37e2864a

# Diff at Mon, 14 Oct 2024 10:49:44 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20941326
- current block number: 20941326

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20941326 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      sourceHashes:
+        ["0x998654cb64c7fc216505bdb3322b20e7d7c95704005228ad1f878bc631c4af8d"]
    }
```

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      template:
-        "opstack/ProxyAdmin"
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x96d2f0fa1bd83ebd61ba6a2351c64c7fda7aa580b11ea67bb6bf4338e5c28512"]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"]
    }
```

```diff
    contract SuperchainGuardianMultisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      sourceHashes:
+        ["0xe771f3d1c51456e08e2c93a904b12010870dc4fa79ee82e4bc90433557931f05"]
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      sourceHashes:
+        ["0xbfb58685ff2f2f07eaa01a3c4e3c33c97686bfd3ae7c50c49f9da6ef5098cb31","0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"]
    }
```

```diff
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0xe35fb7bc0433439337b3eadda3d6fb7991918162f62a337a695e8c7f948cdd35"]
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      template:
-        "opstack/ProxyAdmin"
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x96d2f0fa1bd83ebd61ba6a2351c64c7fda7aa580b11ea67bb6bf4338e5c28512"]
    }
```

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"]
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"]
    }
```

```diff
    contract Challenger1of2 (0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824) {
    +++ description: None
      sourceHashes:
+        ["0xb454745206bc5cace3c49dc78acf2be6af8602f7cf48f15a340a0ce854317389"]
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0xdf9a11b46747139bfe0135df8a65a2728a2dbd60a689e2398c45627915cdd752"]
    }
```

```diff
    contract BaseAdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract FoundationMultisig_1 (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes:
+        ["0x20a2eb4d3677fc8a15e944f7b1843acd01b2e92acdc4c7a7f7a35b07b891149b","0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"]
    }
```

```diff
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sourceHashes:
+        ["0xdc86a850f11dc2b5c0472a05d0e3c14f239baf2c3b1ab19631591b0827985380"]
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"]
    }
```

```diff
    contract BaseMultisig1 (0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract FoundationMultisig_2 (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      sourceHashes:
+        ["0xd5a33441170541b7df25812e0e3dff6562b2f09ab835a6b431cb9e7198a47605","0x263aadde480629cd3ca5704cc7d4e7df809d437e68f8d9864039801ddf820367"]
    }
```

```diff
    contract wstETHEscrow (0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      sourceHashes:
+        ["0x698ae88793265d087e07a445b69bf16b450cdcf636b9073b86221936e912a135","0xc4b0423b7d0fcada3862027e805c2fc79676feb6f4bc3978e5a86b390bfd7be3"]
    }
```

```diff
    contract SecurityCouncilMultisig (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      sourceHashes:
+        ["0x9624d67fb3738cf1ce1e1f48e2cf433e9373345386943d12f1d751d6b8475cd6"]
    }
```

```diff
    contract Lib_AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sourceHashes:
+        ["0xe5211497d15a7ea75577cf992ab6093dd0f6083f45c955f0136737810e44c205"]
    }
```

Generated with discovered.json: 0x6757674a13dfee574f8810059dcd95149c32bb2f

# Diff at Wed, 09 Oct 2024 13:07:15 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@37683e2b3d0587372f886eef49e921277810c8bf block: 20891458
- current block number: 20928224

## Description

Optimism Security Council: 2 members replaced.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20891458 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract SuperchainGuardianMultisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      name:
-        "GuardianMultisig"
+        "SuperchainGuardianMultisig"
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824"}]
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      receivedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract Challenger1of2 (0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824) {
    +++ description: None
      template:
+        "base/Challenger1of2"
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
+        144000000
    }
```

```diff
    contract BaseAdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      name:
-        "AdminMultisig"
+        "BaseAdminMultisig"
      receivedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.via.0.description:
+        "set and change address mappings."
      descriptions:
+        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
    }
```

```diff
    contract BaseMultisig1 (0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      name:
-        "BaseMultisig"
+        "BaseMultisig1"
    }
```

```diff
    contract FoundationMultisig_2 (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824"}]
    }
```

```diff
    contract Lib_AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.via.0.description:
+        "set and change address mappings."
      displayName:
+        "AddressManager"
      descriptions:
+        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
    }
```

Generated with discovered.json: 0x0ccc6b74d8d609f5e08581f2fd25e7b41ebbbec5

# Diff at Tue, 08 Oct 2024 16:22:53 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@bca55174129419533cd4173605c170ea99ac6f98 block: 20891458
- current block number: 20891458

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20891458 (main branch discovery), not current.

```diff
    contract wstETHEscrow (0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      template:
+        "lido/L1ERC20TokenBridge"
      displayName:
+        "L1ERC20TokenBridge"
      descriptions:
+        ["Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally."]
    }
```

Generated with discovered.json: 0x81c5b77a9469a833f970d22d1bc8999b9814ca41

# Diff at Fri, 04 Oct 2024 10:08:24 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@000446ee962492b0a3a917c3f907d3277663f719 block: 20878339
- current block number: 20891458

## Description

Weekly gaslimit raise.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20878339 (main branch discovery), not current.

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
-        132000000
    }
```

Generated with discovered.json: 0x2ae125c5616d635ebb58c74568bb9a25ff7e27b8

# Diff at Wed, 02 Oct 2024 14:14:10 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d101c705b5f4fd0b3af2e251678b85e1005b31d8 block: 20871599
- current block number: 20878339

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20871599 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades:
+        [["2023-06-15T01:51:59.000Z",["0x3d2c2f8f95CAba644eA25319c4c08594b8DC0359"]],["2024-06-28T16:32:47.000Z",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]],["2024-06-28T16:32:47.000Z",["0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"]]]
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades:
+        [["2023-06-15T01:51:59.000Z",["0x5FB30336A8d0841cf15d452afA297cB6D10877D7"]],["2024-06-28T16:32:47.000Z",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]],["2024-06-28T16:32:47.000Z",["0x2D778797049FE9259d947D1ED8e5442226dFB589"]]]
    }
```

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades:
+        [["2023-06-15T01:51:59.000Z",["0x7237343c2A746Aa2940E5E4Fbd53eaFBF3049DcA"]],["2023-07-25T19:44:11.000Z",["0xf2460D3433475C8008ceFfe8283F07EB1447E39a"]],["2024-06-28T16:32:47.000Z",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]],["2024-06-28T16:32:47.000Z",["0xF243BEd163251380e78068d317ae10f26042B292"]]]
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades:
+        [["2023-06-15T01:51:59.000Z",["0x3311aC7F72bb4108d9f4D5d50E7623B1498A9eC0"]],["2024-06-28T16:32:47.000Z",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]],["2024-06-28T16:32:47.000Z",["0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"]]]
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades:
+        [["2023-06-15T01:51:47.000Z",["0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"]],["2024-06-28T16:32:47.000Z",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]],["2024-06-28T16:32:47.000Z",["0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"]]]
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades:
+        [["2023-06-15T01:51:47.000Z",["0x0000000000000000000000000000000000000000"]],["2023-06-15T01:51:59.000Z",["0x81C4Bd600793EBd1C0323604E1F455fE50A951F8"]],["2024-06-28T16:32:47.000Z",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]],["2024-06-28T16:32:47.000Z",["0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]]]
      values.$upgradeCount:
+        4
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$pastUpgrades:
+        [["2024-01-22T20:19:59.000Z",["0x53c165169401764778F780a69701385eb0FF19B7"]],["2024-06-10T18:29:23.000Z",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]],["2024-06-10T18:29:23.000Z",["0x53c165169401764778F780a69701385eb0FF19B7"]]]
    }
```

```diff
    contract wstETHEscrow (0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-09-28T21:08:35.000Z",["0x313819736457910aC1Dd21a712a37f3d7595645A"]]]
    }
```

Generated with discovered.json: 0x6d175955ef4edc050319a0ba16d6d9c17491eff8

# Diff at Thu, 26 Sep 2024 06:19:37 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@374d77799a44e3b2fcc4828675ccc0b0ff6146d0 block: 20769544
- current block number: 20832945

## Description

Scheduled gas limit raise.

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
-        120000000
+        132000000
    }
```

Generated with discovered.json: 0x79d67cff869a648204c6809f70c66208c90ece52

# Diff at Tue, 17 Sep 2024 09:51:02 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@a17234c1dfeb209a9842df2b454c07e2b8da435d block: 20532565
- current block number: 20769544

## Description

DeputyGuardianModule upgrade: `setAnchorState()` is now callable by the deputy guardian.

## Watched changes

```diff
    contract GuardianMultisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      values.GnosisSafe_modules.0:
-        "0x5dC91D01290af474CE21DE14c17335a6dEe4d2a8"
+        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
    }
```

```diff
-   Status: DELETED
    contract DeputyGuardianModule (0x5dC91D01290af474CE21DE14c17335a6dEe4d2a8)
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B)
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

## Source code changes

```diff
.../DeputyGuardianModule.sol                         | 20 ++++++++++++++++++--
 1 file changed, 18 insertions(+), 2 deletions(-)
```

Generated with discovered.json: 0x367dae5559aa723af3f65b0cf25925b26e3d5c91

# Diff at Sun, 08 Sep 2024 17:24:21 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fd881462cca0d7ef4519f907f3c6cfd5fe1cde8f block: 20532565
- current block number: 20532565

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20532565 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      descriptions:
-        ["It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component."]
      issuedPermissions:
-        [{"permission":"configure","target":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[]}]
      receivedPermissions:
-        [{"permission":"configure","target":"0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"},{"permission":"upgrade","target":"0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"},{"permission":"upgrade","target":"0x3154Cf16ccdb4C6d922629664174b904d80F2C35"},{"permission":"upgrade","target":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"},{"permission":"upgrade","target":"0x56315b90c40730925ec5485cf004d835058518A0"},{"permission":"upgrade","target":"0x608d94945A64503E642E6370Ec598e519a2C1E53"},{"permission":"upgrade","target":"0x73a79Fab69143498Ed3712e519A88a918e1f4072"}]
      directlyReceivedPermissions:
+        [{"permission":"configure","target":"0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"},{"permission":"upgrade","target":"0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"},{"permission":"upgrade","target":"0x3154Cf16ccdb4C6d922629664174b904d80F2C35","description":"upgrading bridge implementation allows to access all funds and change every system component."},{"permission":"upgrade","target":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"},{"permission":"upgrade","target":"0x56315b90c40730925ec5485cf004d835058518A0"},{"permission":"upgrade","target":"0x608d94945A64503E642E6370Ec598e519a2C1E53"},{"permission":"upgrade","target":"0x73a79Fab69143498Ed3712e519A88a918e1f4072"}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0:
+        {"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      descriptions:
-        ["It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."]
      receivedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      descriptions:
-        ["Liveness Guard of 0x0454092516c9A4d636d3CAfA1e82161376C8a748 - used to remove members inactive for 98d."]
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.target:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0:
+        {"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0,"description":"upgrading bridge implementation allows to access all funds and change every system component."}
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.0.target:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0:
+        {"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"configure","target":"0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A","via":[]}]
      receivedPermissions:
-        [{"permission":"configure","target":"0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"},{"permission":"upgrade","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C"}]
      directlyReceivedPermissions:
+        [{"permission":"configure","target":"0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"},{"permission":"upgrade","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C"}]
    }
```

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.0.target:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0:
+        {"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      descriptions:
-        ["It can act on behalf of 0x543bA4AADBAb8f9025686Bd03993043599c6fB04, inheriting its permissions."]
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]}
      receivedPermissions.0.target:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      receivedPermissions.0.via:
+        [{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]
    }
```

```diff
    contract DeputyGuardianModule (0x5dC91D01290af474CE21DE14c17335a6dEe4d2a8) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      descriptions.0:
-        "allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A (the deputy guardian) to act on behalf of the Gnosis Safe."
+        "allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe."
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0:
+        {"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.1.target:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.1.via.0:
+        {"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}
    }
```

```diff
    contract AdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      descriptions:
-        ["It can act on behalf of 0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E, inheriting its permissions."]
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0x73a79Fab69143498Ed3712e519A88a918e1f4072","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0x608d94945A64503E642E6370Ec598e519a2C1E53","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0x56315b90c40730925ec5485cf004d835058518A0","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","target":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.2:
+        {"permission":"upgrade","target":"0x3154Cf16ccdb4C6d922629664174b904d80F2C35","description":"upgrading bridge implementation allows to access all funds and change every system component.","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84","via":[{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]}
      receivedPermissions.0.target:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"
      receivedPermissions.0.via:
+        [{"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"}]
    }
```

```diff
    contract FoundationMultisig_1 (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      descriptions:
-        ["Fallback Owner of 0x0454092516c9A4d636d3CAfA1e82161376C8a748 - takes ownership of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 if the number of members falls below 8."]
    }
```

```diff
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"
+        "0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c"
      issuedPermissions.0.via.0:
+        {"address":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","delay":0}
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.0.target:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      issuedPermissions.0.via.0:
+        {"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04","delay":0}
    }
```

```diff
    contract FoundationMultisig_2 (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      descriptions:
-        ["Deputy Guardian of 0x5dC91D01290af474CE21DE14c17335a6dEe4d2a8. It can act on behalf of the 0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2."]
    }
```

```diff
    contract Lib_AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      issuedPermissions.0.via.0:
+        {"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04","delay":0}
    }
```

Generated with discovered.json: 0x35332a90618dc477bb35a6380f1733479a064446

# Diff at Fri, 30 Aug 2024 07:51:28 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20532565
- current block number: 20532565

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20532565 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      receivedPermissions.6.via:
-        []
      receivedPermissions.5.via:
-        []
      receivedPermissions.4.via:
-        []
      receivedPermissions.3.via:
-        []
      receivedPermissions.2.via:
-        []
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: It can act on behalf of 0x543bA4AADBAb8f9025686Bd03993043599c6fB04, inheriting its permissions.
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract AdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: It can act on behalf of 0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E, inheriting its permissions.
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x6360b4045dd7e619caf36b08a4f38148c6156eee

# Diff at Fri, 23 Aug 2024 09:51:22 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20532565
- current block number: 20532565

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20532565 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$upgradeCount:
+        3
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      values.$upgradeCount:
+        0
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$upgradeCount:
+        3
    }
```

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$upgradeCount:
+        4
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$upgradeCount:
+        3
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$upgradeCount:
+        3
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$upgradeCount:
+        3
    }
```

```diff
    contract wstETHEscrow (0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

Generated with discovered.json: 0xdbd10e9e5ac120384ca9b7a9f85a9821d8d67418

# Diff at Wed, 21 Aug 2024 10:02:07 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20532565
- current block number: 20532565

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20532565 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      assignedPermissions:
-        {"upgrade":["0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84","0x3154Cf16ccdb4C6d922629664174b904d80F2C35","0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","0x56315b90c40730925ec5485cf004d835058518A0","0x608d94945A64503E642E6370Ec598e519a2C1E53","0x73a79Fab69143498Ed3712e519A88a918e1f4072"],"configure":["0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"]}
      issuedPermissions:
+        [{"permission":"configure","target":"0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c","via":[]}]
      receivedPermissions:
+        [{"permission":"configure","target":"0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2","via":[]},{"permission":"upgrade","target":"0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84","via":[]},{"permission":"upgrade","target":"0x3154Cf16ccdb4C6d922629664174b904d80F2C35","via":[]},{"permission":"upgrade","target":"0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","via":[]},{"permission":"upgrade","target":"0x56315b90c40730925ec5485cf004d835058518A0","via":[]},{"permission":"upgrade","target":"0x608d94945A64503E642E6370Ec598e519a2C1E53","via":[]},{"permission":"upgrade","target":"0x73a79Fab69143498Ed3712e519A88a918e1f4072","via":[]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","via":[]}]
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.
      assignedPermissions:
-        {"configure":["0x73a79Fab69143498Ed3712e519A88a918e1f4072"]}
      receivedPermissions:
+        [{"permission":"configure","target":"0x73a79Fab69143498Ed3712e519A88a918e1f4072","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","via":[]}]
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","via":[]}]
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x95703e0982140D16f8ebA6d158FccEde42f04a4C"],"configure":["0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"]}
      issuedPermissions:
+        [{"permission":"configure","target":"0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A","via":[]}]
      receivedPermissions:
+        [{"permission":"configure","target":"0xdE1FCfB0851916CA5101820A69b13a4E276bd81F","via":[]},{"permission":"upgrade","target":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","via":[]}]
    }
```

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","via":[]}]
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: It can act on behalf of 0x543bA4AADBAb8f9025686Bd03993043599c6fB04, inheriting its permissions.
      assignedPermissions:
-        {"configure":["0x543bA4AADBAb8f9025686Bd03993043599c6fB04"]}
      receivedPermissions:
+        [{"permission":"configure","target":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04","via":[]}]
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","via":[]}]
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
+        [{"permission":"configure","target":"0x14536667Cd30e52C0b458BaACcB9faDA7046E056","via":[]},{"permission":"upgrade","target":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","via":[]}]
    }
```

```diff
    contract AdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: It can act on behalf of 0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E, inheriting its permissions.
      assignedPermissions:
-        {"configure":["0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"]}
      receivedPermissions:
+        [{"permission":"configure","target":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","via":[]}]
    }
```

```diff
    contract AddressManager (0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"configure","target":"0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E","via":[]}]
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04","via":[]}]
    }
```

```diff
    contract Lib_AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"configure","target":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04","via":[]}]
    }
```

Generated with discovered.json: 0x03acf1b829bc4f7b7baff42e9a54638b791fc854

# Diff at Thu, 15 Aug 2024 07:34:38 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@9a07aead4b3726cc622f66fe9a15e06e63af7acd block: 20432677
- current block number: 20532565

## Description

The Base Multisig (that can challenge state roots and is owner of SystemConfig) has two new members.

## Watched changes

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.
      values.$members.10:
+        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
      values.$members.9:
+        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
      values.$members.8:
-        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
+        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
      values.$members.7:
-        "0xBECAbd620cb6675f73C92bc444F7faCddf204DE2"
+        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
      values.$members.6:
-        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
+        "0xa3D3c103442F162856163d564b983ae538c6202D"
      values.$members.5:
-        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
+        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
      values.$members.4:
-        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
+        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
      values.$members.3:
-        "0xa3D3c103442F162856163d564b983ae538c6202D"
+        "0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
      values.$members.2:
-        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
+        "0x26c72586FB396325F58718152FEFA94E93Cf177b"
      values.$members.1:
-        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
+        "0x5468985B560D966dEDEa2DAF493f5756101137DC"
      values.$members.0:
-        "0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
+        "0xe32868ec7762650DdE723e945D638A05900974F4"
      values.multisigThreshold:
-        "3 of 9 (33%)"
+        "3 of 11 (27%)"
    }
```

Generated with discovered.json: 0xa8fa1a17573e2bd744b5118a0a99ffdbfb6d5a0c

# Diff at Fri, 09 Aug 2024 11:58:39 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 20432677
- current block number: 20432677

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20432677 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      assignedPermissions.upgrade.5:
-        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
+        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      assignedPermissions.upgrade.4:
-        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
+        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
      assignedPermissions.upgrade.0:
-        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
+        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
    }
```

Generated with discovered.json: 0xffe5fa5a7aba5fd0d7198c983e203e2cd7e72d7f

# Diff at Fri, 09 Aug 2024 10:08:46 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20432677
- current block number: 20432677

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20432677 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      assignedPermissions.admin:
-        ["0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84","0x3154Cf16ccdb4C6d922629664174b904d80F2C35","0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","0x56315b90c40730925ec5485cf004d835058518A0","0x608d94945A64503E642E6370Ec598e519a2C1E53","0x73a79Fab69143498Ed3712e519A88a918e1f4072"]
      assignedPermissions.owner:
-        ["0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"]
      assignedPermissions.upgrade:
+        ["0x608d94945A64503E642E6370Ec598e519a2C1E53","0x3154Cf16ccdb4C6d922629664174b904d80F2C35","0x49048044D57e1C92A77f79988d21Fa8fAF74E97e","0x56315b90c40730925ec5485cf004d835058518A0","0x73a79Fab69143498Ed3712e519A88a918e1f4072","0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"]
      assignedPermissions.configure:
+        ["0x8EfB6B5c4767B09Dc9AA6Af4eAA89F749522BaE2"]
    }
```

```diff
    contract GuardianMultisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      values.$multisigThreshold:
-        "1 of 1 (100%)"
      values.getOwners:
-        ["0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"]
      values.getThreshold:
-        1
      values.$members:
+        ["0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"]
      values.$threshold:
+        1
      values.multisigThreshold:
+        "1 of 1 (100%)"
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.
      assignedPermissions.owner:
-        ["0x73a79Fab69143498Ed3712e519A88a918e1f4072"]
      assignedPermissions.configure:
+        ["0x73a79Fab69143498Ed3712e519A88a918e1f4072"]
      values.$multisigThreshold:
-        "3 of 9 (33%)"
      values.getOwners:
-        ["0x73565876170a336Fa02fDe34EeD03E3121f70bA6","0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447","0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04","0xa3D3c103442F162856163d564b983ae538c6202D","0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F","0x969ffD102fbF304d4e401999333FE9397DaC653D","0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18","0xBECAbd620cb6675f73C92bc444F7faCddf204DE2","0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"]
      values.getThreshold:
-        3
      values.$members:
+        ["0x73565876170a336Fa02fDe34EeD03E3121f70bA6","0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447","0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04","0xa3D3c103442F162856163d564b983ae538c6202D","0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F","0x969ffD102fbF304d4e401999333FE9397DaC653D","0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18","0xBECAbd620cb6675f73C92bc444F7faCddf204DE2","0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"]
      values.$threshold:
+        3
      values.multisigThreshold:
+        "3 of 9 (33%)"
    }
```

```diff
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64) {
    +++ description: None
      values.$multisigThreshold:
-        "2 of 2 (100%)"
      values.getOwners:
-        ["0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5","0x4665374939642965EfD8357D4568D2A77f677429"]
      values.getThreshold:
-        2
      values.$members:
+        ["0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5","0x4665374939642965EfD8357D4568D2A77f677429"]
      values.$threshold:
+        2
      values.multisigThreshold:
+        "2 of 2 (100%)"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x95703e0982140D16f8ebA6d158FccEde42f04a4C"]
      assignedPermissions.owner:
-        ["0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"]
      assignedPermissions.upgrade:
+        ["0x95703e0982140D16f8ebA6d158FccEde42f04a4C"]
      assignedPermissions.configure:
+        ["0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"]
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: It can act on behalf of 0x543bA4AADBAb8f9025686Bd03993043599c6fB04, inheriting its permissions.
      assignedPermissions.owner:
-        ["0x543bA4AADBAb8f9025686Bd03993043599c6fB04"]
      assignedPermissions.configure:
+        ["0x543bA4AADBAb8f9025686Bd03993043599c6fB04"]
      values.$multisigThreshold:
-        "2 of 2 (100%)"
      values.getOwners:
-        ["0x847B5c174615B1B7fDF770882256e2D3E95b9D92","0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"]
      values.getThreshold:
-        2
      values.$members:
+        ["0x847B5c174615B1B7fDF770882256e2D3E95b9D92","0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"]
      values.$threshold:
+        2
      values.multisigThreshold:
+        "2 of 2 (100%)"
    }
```

```diff
    contract AdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: It can act on behalf of 0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E, inheriting its permissions.
      assignedPermissions.owner:
-        ["0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"]
      assignedPermissions.configure:
+        ["0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E"]
      values.$multisigThreshold:
-        "2 of 2 (100%)"
      values.getOwners:
-        ["0x9855054731540A48b28990B63DcF4f33d8AE46A1","0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"]
      values.getThreshold:
-        2
      values.$members:
+        ["0x9855054731540A48b28990B63DcF4f33d8AE46A1","0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"]
      values.$threshold:
+        2
      values.multisigThreshold:
+        "2 of 2 (100%)"
    }
```

```diff
    contract FoundationMultisig_1 (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: Fallback Owner of 0x0454092516c9A4d636d3CAfA1e82161376C8a748 - takes ownership of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 if the number of members falls below 8.
      values.$multisigThreshold:
-        "5 of 7 (71%)"
      values.getOwners:
-        ["0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64","0x3041BA32f451F5850c147805F5521AC206421623","0xE7dEA1306D9F829bA469d1904c50903b46ebd02e","0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8","0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15","0x7cB07FE039a92B3D784f284D919503A381BEC54f","0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"]
      values.getThreshold:
-        5
      values.$members:
+        ["0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64","0x3041BA32f451F5850c147805F5521AC206421623","0xE7dEA1306D9F829bA469d1904c50903b46ebd02e","0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8","0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15","0x7cB07FE039a92B3D784f284D919503A381BEC54f","0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"]
      values.$threshold:
+        5
      values.multisigThreshold:
+        "5 of 7 (71%)"
    }
```

```diff
    contract BaseMultisig (0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      values.$multisigThreshold:
-        "3 of 6 (50%)"
      values.getOwners:
-        ["0x6CD3850756b7894774Ab715D136F9dD02837De50","0x3cd692eCE8b6573A2220ae00d0dEb98f0DfFA9a1","0x5FbEFA105bbd53b43bf537Cbc5cD30804Dd0c993","0x3Dad2200849925Bb46d9bF05aFa5f7F213F4c18E","0xB011a32ED8b4F70D9943A2199F539bbeCd7b62F7","0xf9e320f3dA12E68af219d9E2A490Dd649f6B177c"]
      values.getThreshold:
-        3
      values.$members:
+        ["0x6CD3850756b7894774Ab715D136F9dD02837De50","0x3cd692eCE8b6573A2220ae00d0dEb98f0DfFA9a1","0x5FbEFA105bbd53b43bf537Cbc5cD30804Dd0c993","0x3Dad2200849925Bb46d9bF05aFa5f7F213F4c18E","0xB011a32ED8b4F70D9943A2199F539bbeCd7b62F7","0xf9e320f3dA12E68af219d9E2A490Dd649f6B177c"]
      values.$threshold:
+        3
      values.multisigThreshold:
+        "3 of 6 (50%)"
    }
```

```diff
    contract FoundationMultisig_2 (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: Deputy Guardian of 0x5dC91D01290af474CE21DE14c17335a6dEe4d2a8. It can act on behalf of the 0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2.
      values.$multisigThreshold:
-        "5 of 7 (71%)"
      values.getOwners:
-        ["0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64","0x3041BA32f451F5850c147805F5521AC206421623","0xE7dEA1306D9F829bA469d1904c50903b46ebd02e","0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8","0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15","0x7cB07FE039a92B3D784f284D919503A381BEC54f","0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"]
      values.getThreshold:
-        5
      values.$members:
+        ["0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64","0x3041BA32f451F5850c147805F5521AC206421623","0xE7dEA1306D9F829bA469d1904c50903b46ebd02e","0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8","0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15","0x7cB07FE039a92B3D784f284D919503A381BEC54f","0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"]
      values.$threshold:
+        5
      values.multisigThreshold:
+        "5 of 7 (71%)"
    }
```

```diff
    contract SecurityCouncilMultisig (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      values.$multisigThreshold:
-        "10 of 13 (77%)"
      values.getOwners:
-        ["0x07dC0893cAfbF810e3E72505041f2865726Fd073","0x0a122d8aA40758FBAFf0360BFB391EdFfD9758b8","0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e","0x4A7322258c9E690e4CB8Cea6e5251443E956e61E","0x51aCb8e1205De850D1b512584FeE9C29C3813dDa","0x5C0F529d5B025540c54f71d2BcbB4c78F368C47e","0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865","0x74FAE9a9fbe31d1F69b95f59CaF12736a8b6B310","0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39","0x8Afe777B5A4D1e156435ab44Ad4b73A318cE0EA4","0x9Eb11A55132c851b9991F148b3Af791ca498fD7A","0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9","0xE895076cD050F1f042d1040E47b5929bE989E514"]
      values.getThreshold:
-        10
      values.$members:
+        ["0x07dC0893cAfbF810e3E72505041f2865726Fd073","0x0a122d8aA40758FBAFf0360BFB391EdFfD9758b8","0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e","0x4A7322258c9E690e4CB8Cea6e5251443E956e61E","0x51aCb8e1205De850D1b512584FeE9C29C3813dDa","0x5C0F529d5B025540c54f71d2BcbB4c78F368C47e","0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865","0x74FAE9a9fbe31d1F69b95f59CaF12736a8b6B310","0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39","0x8Afe777B5A4D1e156435ab44Ad4b73A318cE0EA4","0x9Eb11A55132c851b9991F148b3Af791ca498fD7A","0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9","0xE895076cD050F1f042d1040E47b5929bE989E514"]
      values.$threshold:
+        10
      values.multisigThreshold:
+        "10 of 13 (77%)"
    }
```

Generated with discovered.json: 0xebdc444c5d7de73b961bedf1c76433c6f5b4fb9c

# Diff at Thu, 01 Aug 2024 09:03:28 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@295430f331b68784c13ccda9222bc78df1e833c5 block: 20389614
- current block number: 20432677

## Description

Gas limit raised.

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
-        112500000
+        120000000
    }
```

Generated with discovered.json: 0x4490b2aef6ef07052b52e81d0edadcea693677cd

# Diff at Tue, 30 Jul 2024 11:11:03 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b2b6471ff62871f4956541f42ec025c356c08f7e block: 20389614
- current block number: 20389614

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389614 (main branch discovery), not current.

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta:
+        {"gasLimit":{"severity":"LOW","description":"Gas limit for blocks on L2."}}
    }
```

Generated with discovered.json: 0xb20be9340830e0b18dd8a54c754f5707e636bb19

# Diff at Fri, 26 Jul 2024 08:45:40 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f98f9bf0ba32e20ec33942af664ae6ed27e8172d block: 20331930
- current block number: 20389614

## Description

(Tentative) gas limit raise (+ ~10%).

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
      values.gasLimit:
-        105000000
+        112500000
    }
```

Generated with discovered.json: 0xfab30ad5b7946a5d5787743d2e3ae493a491cfa6

# Diff at Thu, 18 Jul 2024 10:30:00 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@d89fe52cb65d643cef712d1d7910564a7acf2dce block: 20331930
- current block number: 20331930

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20331930 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: None
      values.livenessInterval:
-        8467200
+        "98d"
      template:
+        "gnosisSafeModules/LivenessModule"
      descriptions:
+        ["used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"]
    }
```

```diff
    contract ProxyAdmin (0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E) {
    +++ description: None
      descriptions:
+        ["It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component."]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84) {
    +++ description: None
      template:
+        "opstack/OptimismMintableERC20Factory"
      descriptions:
+        ["A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."]
    }
```

```diff
    contract BaseMultisig2 (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      descriptions:
+        ["It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."]
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      descriptions:
+        ["Liveness Guard of 0x0454092516c9A4d636d3CAfA1e82161376C8a748 - used to remove members inactive for 98d."]
    }
```

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      descriptions.0:
-        "The main entry point to deposit ERC20 tokens from L1 to L2. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
      categories:
+        ["Gateways&Escrows"]
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: None
      descriptions.0:
-        "The main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals."
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      descriptions:
+        ["It can act on behalf of 0x543bA4AADBAb8f9025686Bd03993043599c6fB04, inheriting its permissions."]
    }
```

```diff
    contract DeputyGuardianModule (0x5dC91D01290af474CE21DE14c17335a6dEe4d2a8) {
    +++ description: None
      template:
+        "gnosisSafeModules/DeputyGuardianModule"
      descriptions:
+        ["allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A (the deputy guardian) to act on behalf of the Gnosis Safe."]
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      descriptions.0:
-        "Used to bridge ERC-721 tokens from L1 to L2"
+        "Used to bridge ERC-721 tokens from host chain to this chain."
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
      descriptions.0:
-        "Contains configuration parameters such as the Sequencer address, the L2 gas limit and the unsafe block signer address."
+        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
    }
```

```diff
    contract AdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      descriptions:
+        ["It can act on behalf of 0x0475cBCAebd9CE8AfA5025828d5b98DFb67E059E, inheriting its permissions."]
    }
```

```diff
    contract FoundationMultisig_1 (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      descriptions:
+        ["Fallback Owner of 0x0454092516c9A4d636d3CAfA1e82161376C8a748 - takes ownership of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 if the number of members falls below 8."]
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: None
      descriptions.0:
-        "Sends messages from L1 to L2, and relays messages from L2 onto L1. In the event that a message sent from L1 to L2 is rejected for exceeding the L2 epoch gas limit, it can be resubmitted via this contract's replay function."
+        "Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."
    }
```

```diff
    contract FoundationMultisig_2 (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      descriptions:
+        ["Deputy Guardian of 0x5dC91D01290af474CE21DE14c17335a6dEe4d2a8. It can act on behalf of the 0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2."]
    }
```

Generated with discovered.json: 0x03afd294b80a7fe1069f878499e9ea6e466c3245

# Diff at Thu, 18 Jul 2024 07:32:02 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@14a8b2e13da16d68d776511f98207e5360accba3 block: 20224230
- current block number: 20331930

## Description

Gas limit bumped by 8% to 105M.

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
      values.gasLimit:
-        97500000
+        105000000
    }
```

Generated with discovered.json: 0x34e310f51105c3150b66509fde7d89efe751d8b2

# Diff at Wed, 03 Jul 2024 06:36:00 GMT:

- chain: ethereum
- author: Bartek Kiepuszewski (<bkiepuszewski@gmail.com>)
- comparing to: main@cf42b351c892788d89ff6698567a5c95122d93a1 block: 20124790
- current block number: 20224230

## Description

* L1StandardBridge stops functioning when Rollup is paused by SuperChain Guardian
* L1ERC721Bridge stops functioning when Rollup is paused by SuperChain Guardian
* L1CrossDomainMessenger stops functioning when Rollup is paused by SuperChain Guardian
* OptmismPortal - Guardian could pause/unpause withdrawals. Now guardian that can pause is SuperChain Guardian
* L2OutputOracle, SystemConfig - no significant changes 


## Watched changes

```diff
    contract L1StandardBridge (0x3154Cf16ccdb4C6d922629664174b904d80F2C35) {
    +++ description: The main entry point to deposit ERC20 tokens from L1 to L2. This contract can store any token.
      upgradeability.implementation:
-        "0x3F3C0F6bC115E698E35038E1759E9c31032E590c"
+        "0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
      implementations.0:
-        "0x3F3C0F6bC115E698E35038E1759E9c31032E590c"
+        "0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
      values.version:
-        "1.1.0"
+        "2.1.0"
      values.otherBridge:
+        "0x4200000000000000000000000000000000000010"
      values.paused:
+        false
      values.superchainConfig:
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: None
      upgradeability.implementation:
-        "0x5FB30336A8d0841cf15d452afA297cB6D10877D7"
+        "0x2D778797049FE9259d947D1ED8e5442226dFB589"
      implementations.0:
-        "0x5FB30336A8d0841cf15d452afA297cB6D10877D7"
+        "0x2D778797049FE9259d947D1ED8e5442226dFB589"
      values.GUARDIAN:
-        "0x14536667Cd30e52C0b458BaACcB9faDA7046E056"
+        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.isOutputFinalized:
-        [true,true,true,true,true]
      values.version:
-        "1.7.0"
+        "2.5.0"
      values.guardian:
+        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.l2Oracle:
+        "0x56315b90c40730925ec5485cf004d835058518A0"
      values.superchainConfig:
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.systemConfig:
+        "0x73a79Fab69143498Ed3712e519A88a918e1f4072"
      errors:
-        {"isOutputFinalized":"Too many values. Update configuration to explore fully"}
    }
```

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
    +++ description: None
      upgradeability.implementation:
-        "0xf2460D3433475C8008ceFfe8283F07EB1447E39a"
+        "0xF243BEd163251380e78068d317ae10f26042B292"
      implementations.0:
-        "0xf2460D3433475C8008ceFfe8283F07EB1447E39a"
+        "0xF243BEd163251380e78068d317ae10f26042B292"
      values.computeL2Timestamp:
-        [1686789348,1686789350,1686789352,1686789354,1686789356]
      values.getL2Output:
-        [["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800],["0x04ef6eb5d5d7654d8d4a35a8a514dc5a3a5ed8bdefb5b354293eeb41b397d3a3",1686798023,3600],["0xadba58d47f714a60453283369665d7e4d59a8fed2a104da459dcaaccef836fb3",1686801431,5400],["0xba2976155bd45bd7b1742831fc73a2183103c73f93cc33f5441b228cba69886a",1686804875,7200],["0x24ed985d22ccdf05d8d41fddefe433d34975d41c3cfb0d6329940b9243fc1d0d",1686808343,9000]]
      values.getL2OutputAfter:
-        [["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800],["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800],["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800],["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800],["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800]]
      values.getL2OutputIndexAfter:
-        [0,0,0,0,0]
      values.version:
-        "1.3.0"
+        "1.8.0"
      values.challenger:
+        "0x6F8C5bA3F59ea3E76300E3BEcDC231D656017824"
      values.deletedOutputs:
+        [{"prevNextOutputIndex":1030,"newNextOutputIndex":1027},{"prevNextOutputIndex":1364,"newNextOutputIndex":1359}]
      values.finalizationPeriodSeconds:
+        604800
      values.l2BlockTime:
+        2
      values.proposer:
+        "0x642229f238fb9dE03374Be34B0eD8D9De80752c5"
      values.submissionInterval:
+        1800
      errors:
-        {"computeL2Timestamp":"Too many values. Update configuration to explore fully","getL2Output":"Too many values. Update configuration to explore fully","getL2OutputAfter":"Too many values. Update configuration to explore fully","getL2OutputIndexAfter":"Too many values. Update configuration to explore fully"}
    }
```

```diff
    contract L1ERC721Bridge (0x608d94945A64503E642E6370Ec598e519a2C1E53) {
    +++ description: Used to bridge ERC-721 tokens from L1 to L2
      upgradeability.implementation:
-        "0x3311aC7F72bb4108d9f4D5d50E7623B1498A9eC0"
+        "0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      implementations.0:
-        "0x3311aC7F72bb4108d9f4D5d50E7623B1498A9eC0"
+        "0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      values.version:
-        "1.1.1"
+        "2.1.0"
      values.paused:
+        false
      values.superchainConfig:
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
      upgradeability.implementation:
-        "0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"
+        "0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"
      implementations.0:
-        "0x6481ff79597Fe4F77E1063f615ec5BDaDDEFfd4B"
+        "0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"
      values.batcherHash:
-        "0x0000000000000000000000005050f69a9786f081509234f1a7f4684b5e5b76c9"
+        "0x5050F69a9786F081509234F1a7F4684b5E5b76C9"
      values.version:
-        "1.3.0"
+        "1.12.0"
      values.BATCH_INBOX_SLOT:
+        "0x71ac12829d66ee73d8d95bff50b3589745ce57edae70a3fb111a2342464dc597"
      values.batchInbox:
+        "0xFf00000000000000000000000000000000008453"
      values.L1_CROSS_DOMAIN_MESSENGER_SLOT:
+        "0x383f291819e6d54073bc9a648251d97421076bdd101933c0c022219ce9580636"
      values.L1_ERC_721_BRIDGE_SLOT:
+        "0x46adcbebc6be8ce551740c29c47c8798210f23f7f4086c41752944352568d5a7"
      values.L1_STANDARD_BRIDGE_SLOT:
+        "0x9904ba90dde5696cda05c9e0dab5cbaa0fea005ace4d11218a02ac668dad6376"
      values.l1CrossDomainMessenger:
+        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.l1ERC721Bridge:
+        "0x608d94945A64503E642E6370Ec598e519a2C1E53"
      values.l1StandardBridge:
+        "0x3154Cf16ccdb4C6d922629664174b904d80F2C35"
      values.L2_OUTPUT_ORACLE_SLOT:
+        "0xe52a667f71ec761b9b381c7b76ca9b852adf7e8905da0e0ad49986a0a6871815"
      values.l2OutputOracle:
+        "0x56315b90c40730925ec5485cf004d835058518A0"
      values.opStackDA:
+        {"isSomeTxsLengthEqualToCelestiaDAExample":false,"isSequencerSendingBlobTx":true}
      values.OPTIMISM_MINTABLE_ERC20_FACTORY_SLOT:
+        "0xa04c5bb938ca6fc46d95553abf0a76345ce3e722a30bf4f74928b8e7d852320c"
      values.OPTIMISM_PORTAL_SLOT:
+        "0x4b6c74f9e688cb39801f2112c14a8c57232a3fc5202e1444126d4bce86eb19ac"
      values.optimismMintableERC20Factory:
+        "0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84"
      values.optimismPortal:
+        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      values.sequencerInbox:
+        "0xFf00000000000000000000000000000000008453"
      values.START_BLOCK_SLOT:
+        "0xa11ee3ab75b40e88a0105e935d17cd36c8faee0138320d776c411291bdbbb19f"
      values.startBlock:
+        17482144
    }
```

```diff
    contract L1CrossDomainMessenger (0x866E82a600A1414e583f7F13623F1aC5d58b0Afa) {
    +++ description: None
      upgradeability.implementation:
-        "0x81C4Bd600793EBd1C0323604E1F455fE50A951F8"
+        "0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
      implementations.0:
-        "0x81C4Bd600793EBd1C0323604E1F455fE50A951F8"
+        "0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
      values.version:
-        "1.4.0"
+        "2.3.0"
      values.otherMessenger:
+        "0x4200000000000000000000000000000000000007"
      values.paused:
+        false
      values.portal:
+        "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e"
      values.superchainConfig:
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
+   Status: CREATED
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GuardianMultisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DeputyGuardianModule (0x5dC91D01290af474CE21DE14c17335a6dEe4d2a8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract FoundationMultisig_1 (0x847B5c174615B1B7fDF770882256e2D3E95b9D92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SecurityCouncilMultisig (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Lib_AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F)
    +++ description: None
```

## Source code changes

```diff
.../base/ethereum/.flat/DeputyGuardianModule.sol   |  139 ++
 .../.flat/FoundationMultisig_1/GnosisSafe.sol      |  952 +++++++++
 .../FoundationMultisig_1/GnosisSafeProxy.p.sol     |   34 +
 .../ethereum/.flat/GuardianMultisig/GnosisSafe.sol |  952 +++++++++
 .../.flat/GuardianMultisig/GnosisSafeProxy.p.sol   |   34 +
 .../L1CrossDomainMessenger.sol                     | 1654 +++++++--------
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  611 +++---
 .../L1StandardBridge/L1StandardBridge.sol          | 1459 +++++++------
 .../L2OutputOracle/L2OutputOracle.sol              |  548 ++---
 .../base/ethereum/.flat/Lib_AddressManager.sol     |  151 ++
 .../base/ethereum/.flat/LivenessGuard.sol          |  581 ++++++
 .../base/ethereum/.flat/LivenessModule.sol         |  257 +++
 .../OptimismMintableERC20Factory.sol               |  426 ++++
 .../.flat/OptimismMintableERC20Factory/Proxy.p.sol |  210 ++
 .../OptimismPortal/OptimismPortal.sol              | 2144 ++++++++------------
 .../.flat/SecurityCouncilMultisig/GnosisSafe.sol   |  952 +++++++++
 .../SecurityCouncilMultisig/GnosisSafeProxy.p.sol  |   34 +
 .../ethereum/.flat/SuperchainConfig/Proxy.p.sol    |  199 ++
 .../.flat/SuperchainConfig/SuperchainConfig.sol    |  476 +++++
 .../base/ethereum/.flat/SuperchainProxyAdmin.sol   |  297 +++
 .../.flat/SuperchainProxyAdminOwner/GnosisSafe.sol |  952 +++++++++
 .../GnosisSafeProxy.p.sol                          |   34 +
 .../SystemConfig/SystemConfig.sol                  |  602 +++---
 23 files changed, 9768 insertions(+), 3930 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20124790 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract OptimismMintableERC20Factory (0x05cc379EBD9B30BbA19C6fA282AB29218EC61D84)
    +++ description: None
```

```diff
    contract GuardianMultisig (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      name:
-        "GuardianMultisig"
+        "BaseMultisig2"
    }
```

```diff
    contract OptimismPortal (0x49048044D57e1C92A77f79988d21Fa8fAF74E97e) {
    +++ description: None
      values.isOutputFinalized:
+        [true,true,true,true,true]
      errors:
+        {"isOutputFinalized":"Too many values. Update configuration to explore fully"}
    }
```

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
    +++ description: None
      values.deletedOutputs:
-        [{"prevNextOutputIndex":1030,"newNextOutputIndex":1027},{"prevNextOutputIndex":1364,"newNextOutputIndex":1359}]
      values.computeL2Timestamp:
+        [1686789348,1686789350,1686789352,1686789354,1686789356]
      values.getL2Output:
+        [["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800],["0x04ef6eb5d5d7654d8d4a35a8a514dc5a3a5ed8bdefb5b354293eeb41b397d3a3",1686798023,3600],["0xadba58d47f714a60453283369665d7e4d59a8fed2a104da459dcaaccef836fb3",1686801431,5400],["0xba2976155bd45bd7b1742831fc73a2183103c73f93cc33f5441b228cba69886a",1686804875,7200],["0x24ed985d22ccdf05d8d41fddefe433d34975d41c3cfb0d6329940b9243fc1d0d",1686808343,9000]]
      values.getL2OutputAfter:
+        [["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800],["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800],["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800],["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800],["0x61f4942f1af46203331e11dc496d2205d9585abec165134d8b22c108373ac44e",1686797963,1800]]
      values.getL2OutputIndexAfter:
+        [0,0,0,0,0]
      errors:
+        {"computeL2Timestamp":"Too many values. Update configuration to explore fully","getL2Output":"Too many values. Update configuration to explore fully","getL2OutputAfter":"Too many values. Update configuration to explore fully","getL2OutputIndexAfter":"Too many values. Update configuration to explore fully"}
    }
```

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
      values.batcherHash:
-        "0x5050F69a9786F081509234F1a7F4684b5E5b76C9"
+        "0x0000000000000000000000005050f69a9786f081509234f1a7f4684b5e5b76c9"
      values.opStackDA:
-        {"isSomeTxsLengthEqualToCelestiaDAExample":false,"isSequencerSendingBlobTx":true}
      values.sequencerInbox:
-        "0xFf00000000000000000000000000000000008453"
    }
```

```diff
    contract OptimismMultisig (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      name:
-        "OptimismMultisig"
+        "FoundationMultisig_2"
    }
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

Generated with discovered.json: 0x30d8e15050c1b9b217c2211de9ec9b56f4d22523

# Diff at Wed, 19 Jun 2024 09:08:15 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8fa0a456becead1002fbe41b5a2a1fee09a9dcd2 block: 20060546
- current block number: 20124790

## Description

Gas limit raised by the amount of a baby step.

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
-        90000000
+        97500000
    }
```

Generated with discovered.json: 0x61b72355cab6f0ef3d15d150fddf01ba8bd4a1b7

# Diff at Mon, 10 Jun 2024 09:30:26 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a695176fbb0fada448fda5610aee2cfe2ad4bb92 block: 19982126
- current block number: 20060546

## Description

Change one MS signer and raise L2 gas limit.

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
-        75000000
+        90000000
    }
```

```diff
    contract BaseMultisig (0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      values.getOwners.2:
-        "0x1d0D1f61137E457d4CF13146bBFA9F07B33f8Ec5"
+        "0x5FbEFA105bbd53b43bf537Cbc5cD30804Dd0c993"
    }
```

Generated with discovered.json: 0xc786e1756e9e6064e46a72832b95c71d354efde0

# Diff at Thu, 30 May 2024 10:40:38 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@765e34e8ea83c27680317d1368831e27e3399064 block: 19974223
- current block number: 19982126

## Description

One new signer is added to the Guardian Multisig: `0x73565876170a336Fa02fDe34EeD03E3121f70bA6`.

## Watched changes

```diff
    contract GuardianMultisig (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      upgradeability.threshold:
-        "3 of 8 (38%)"
+        "3 of 9 (33%)"
      values.getOwners.8:
+        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
      values.getOwners.7:
-        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
+        "0xBECAbd620cb6675f73C92bc444F7faCddf204DE2"
      values.getOwners.6:
-        "0xBECAbd620cb6675f73C92bc444F7faCddf204DE2"
+        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
      values.getOwners.5:
-        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
+        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
      values.getOwners.4:
-        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
+        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
      values.getOwners.3:
-        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
+        "0xa3D3c103442F162856163d564b983ae538c6202D"
      values.getOwners.2:
-        "0xa3D3c103442F162856163d564b983ae538c6202D"
+        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
      values.getOwners.1:
-        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
+        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
      values.getOwners.0:
-        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
+        "0x73565876170a336Fa02fDe34EeD03E3121f70bA6"
    }
```

Generated with discovered.json: 0xc1355c527c2a1eb878b3551991fd884894a63382

# Diff at Wed, 29 May 2024 08:09:22 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@4844a9bf46315ea8d6de75161e4361325faaa106 block: 19566961
- current block number: 19974223

## Description

Gas limit on L2 is raised further. With a block time of 2s and elasticity of 10x, this currently puts Base at 3,75 GGas/s on average. This is 3x Ethereum Mainnet's 1,25 GGas/s and has a much higher surge scaling buffer. (elasticity)

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
-        60000000
+        75000000
    }
```

Generated with discovered.json: 0xaa51ff292601beab89225f2adc6e62ead95a27de

# Diff at Tue, 02 Apr 2024 08:35:50 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@f62e2b01d51472dd8c710b0599031b7ba1a58f0d block: 19532859
- current block number: 19566961

## Description

The gas limit for the Base L2 is changed (33% raise). Current block time is 2s, elasticity is 10x.
Context: Plans to raise the gas limit gradually.

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
-        45000000
+        60000000
    }
```

Generated with discovered.json: 0xd85496fdcfa0bcf16ce3b442613d6c777e3cfb01

# Diff at Thu, 28 Mar 2024 13:19:31 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@d6dd20a306b268b851f83df5487b048c1253bb51 block: 19531207
- current block number: 19532859

## Description

Update discovery to include the multisig threshold.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19531207 (main branch discovery), not current.

```diff
    contract GuardianMultisig (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
    +++ description: None
      upgradeability.threshold:
+        "3 of 8 (38%)"
    }
```

```diff
    contract AdminMultisig (0x7bB41C3008B3f03FE483B28b8DB90e19Cf07595c) {
    +++ description: None
      upgradeability.threshold:
+        "2 of 2 (100%)"
    }
```

```diff
    contract BaseMultisig (0x9855054731540A48b28990B63DcF4f33d8AE46A1) {
    +++ description: None
      upgradeability.threshold:
+        "3 of 6 (50%)"
    }
```

```diff
    contract OptimismMultisig (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      upgradeability.threshold:
+        "5 of 7 (71%)"
    }
```

Generated with discovered.json: 0x7a4a21435359044819e1c7ad6454f2e0f5311bf1

# Diff at Thu, 28 Mar 2024 07:45:55 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@5dfb8d5d243e41677914078b08f80de1889c6556 block: 19439852
- current block number: 19531207

## Description

The gas limit for the Base L2 is changed (50% raise). Current block time is 2s, elasticity is 10x.
Context: Congestion on base, plans to raise the gas limit gradually.

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
-        30000000
+        45000000
    }
```

Generated with discovered.json: 0xc4322ab5b04954fb99593b31607ae478be311b36

# Diff at Thu, 14 Mar 2024 00:20:47 GMT:

- chain: ethereum
- author: Michał Sobieraj-Jakubiec (<michalsidzej@gmail.com>)
- comparing to: main@e9ab5d808868ba1ecef1f4a9acee050bd71c3c54 block: 19411971
- current block number: 19429655

## Description

Base uses blobs now.

## Watched changes

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
      values.opStackDA.isSequencerSendingBlobTx:
-        false
+        true
      values.overhead:
-        188
+        0
      values.scalar:
-        684000
+        "452312848583266388373324160190187140051835877600158453279134021569375896653"
    }
```

Generated with discovered.json: 0x344f98dfb9a45ff46b90d16771333c22eec6f0c0

# Diff at Mon, 11 Mar 2024 12:52:00 GMT:

- chain: ethereum
- author: Michał Sobieraj-Jakubiec (<michalsidzej@gmail.com>)
- comparing to: main@64454506aee2b4b4e15b121f096369e92ec4cf20 block: 19176777
- current block number: 19411971

## Description

Update OP stack DA handler

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19176777 (main branch discovery), not current.

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
    +++ description: None
      values.opStackDA.isSequencerSendingBlobTx:
+        false
    }
```

Generated with discovered.json: 0x38be013948f7ef1753cbf9d4a57c31e079275867

# Diff at Wed, 07 Feb 2024 14:02:18 GMT:

- chain: ethereum
- author: Michał Sobieraj-Jakubiec (<michalsidzej@gmail.com>)
- comparing to: main@2e35800e01005d93332a552032058dcd67f3631d block: 19175203
- current block number: 19176777

## Description

Added opStackSequencerInbox handler

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19175203 (main branch discovery), not current.

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
      values.sequencerInbox:
+        "0xFf00000000000000000000000000000000008453"
    }
```

Generated with discovered.json: 0x33c94c5e5a24fee2f8e0a33fd5aedf98a4c4e082

# Diff at Wed, 07 Feb 2024 08:43:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@64f1e0f27f831d3ef860a1c2faad8c77e04e6c29 block: 19090314
- current block number: 19175203

## Description

Updated with the new OpDAHandler to remove the field.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19090314 (main branch discovery), not current.

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
      values.opStackDA.isAllTxsLengthEqualToCelestiaDAExample:
-        false
    }
```

Generated with discovered.json: 0x9b43f3f8ad93357d8d4fc17bfc3e4610e8f1d755

# Diff at Fri, 26 Jan 2024 10:55:04 GMT:

- chain: ethereum
- author: Michał Sobieraj-Jakubiec (<michalsidzej@gmail.com>)
- comparing to: main@bb037f7100968a00265a4787338e51ca81aafe9b block: 18833387
- current block number: 19090314

## Description

Added opStackDa handler

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 18833387 (main branch discovery), not current.

```diff
    contract SystemConfig (0x73a79Fab69143498Ed3712e519A88a918e1f4072) {
      values.opStackDA:
+        {"isAllTxsLengthEqualToCelestiaDAExample":false,"isSomeTxsLengthEqualToCelestiaDAExample":false}
    }
```

Generated with discovered.json: 0x54cf34180e6362e6e293f64a076bc1ff11895384

# Diff at Thu, 21 Dec 2023 09:37:29 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@c849b812aca217350f93ffb1795822cdf02a8dcb

## Description

Two new owners (EOAs) are added to GuardianMultisig (now 3/8).

## Watched changes

```diff
    contract GuardianMultisig (0x14536667Cd30e52C0b458BaACcB9faDA7046E056) {
      values.getOwners[7]:
+        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
      values.getOwners[6]:
+        "0xBECAbd620cb6675f73C92bc444F7faCddf204DE2"
      values.getOwners.5:
-        "0x49243DcE94e0f5A1B08b9556bBEc5a84363c3839"
+        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
      values.getOwners.4:
-        "0xBECAbd620cb6675f73C92bc444F7faCddf204DE2"
+        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
      values.getOwners.3:
-        "0xa7a5e47D3959bf134e3EcdEb1f62e054f0D58a18"
+        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
      values.getOwners.2:
-        "0x969ffD102fbF304d4e401999333FE9397DaC653D"
+        "0xa3D3c103442F162856163d564b983ae538c6202D"
      values.getOwners.1:
-        "0x8e5de5cA219e3FFC9cdEb2Dc7D71B8a199cd2C4F"
+        "0xC29A4a69886d5ee1E08BDBbdd4e35558A668ee04"
      values.getOwners.0:
-        "0xa3D3c103442F162856163d564b983ae538c6202D"
+        "0x92B79E6C995Ee8B267EC1Ac2743D1c1fBFFFc447"
    }
```

# Diff at Fri, 01 Dec 2023 12:33:59 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@1f8562341e47f5b1eafc343e15aa93bc264ed786

## Description

Added wstETHEscrow contract.

## Watched changes

```diff
+   Status: CREATED
    contract wstETHEscrow (0x9de443AdC5A411E83F1878Ef24C3F52C61571e72) {
    }
```

## Source code changes

```diff
.../contracts/access/AccessControl.sol             | 235 +++++++++++++++++++++
 .../contracts/access/IAccessControl.sol            |  88 ++++++++
 .../@openzeppelin/contracts/token/ERC20/IERC20.sol |  82 +++++++
 .../contracts/token/ERC20/utils/SafeERC20.sol      |  99 +++++++++
 .../@openzeppelin/contracts/utils/Address.sol      | 222 +++++++++++++++++++
 .../@openzeppelin/contracts/utils/Context.sol      |  24 +++
 .../@openzeppelin/contracts/utils/Strings.sol      |  67 ++++++
 .../contracts/utils/introspection/ERC165.sol       |  29 +++
 .../contracts/utils/introspection/IERC165.sol      |  25 +++
 .../implementation/contracts/BridgeableTokens.sol  |  49 +++++
 .../implementation/contracts/BridgingManager.sol   | 135 ++++++++++++
 .../contracts/optimism/CrossDomainEnabled.sol      |  46 ++++
 .../contracts/optimism/L1ERC20TokenBridge.sol      | 150 +++++++++++++
 .../optimism/interfaces/ICrossDomainMessenger.sol  |  18 ++
 .../optimism/interfaces/IL1ERC20Bridge.sol         |  84 ++++++++
 .../optimism/interfaces/IL2ERC20Bridge.sol         |  90 ++++++++
 .../.code/wstETHEscrow/implementation/meta.txt     |   2 +
 .../contracts/interfaces/draft-IERC1822.sol        |  20 ++
 .../contracts/proxy/ERC1967/ERC1967Proxy.sol       |  33 +++
 .../contracts/proxy/ERC1967/ERC1967Upgrade.sol     | 185 ++++++++++++++++
 .../proxy/@openzeppelin/contracts/proxy/Proxy.sol  |  86 ++++++++
 .../contracts/proxy/beacon/IBeacon.sol             |  16 ++
 .../@openzeppelin/contracts/utils/Address.sol      | 222 +++++++++++++++++++
 .../@openzeppelin/contracts/utils/StorageSlot.sol  |  84 ++++++++
 .../proxy/contracts/proxy/OssifiableProxy.sol      |  93 ++++++++
 .../ethereum/.code/wstETHEscrow/proxy/meta.txt     |   2 +
 26 files changed, 2186 insertions(+)
```

# Diff at Tue, 26 Sep 2023 08:12:33 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@cfd4e281f2af40c7c69302b16c1308c0c5651be0

## Watched changes

```diff
    contract L2OutputOracle (0x56315b90c40730925ec5485cf004d835058518A0) {
      values.deletedOutputs:
+        [{"prevNextOutputIndex":1030,"newNextOutputIndex":1027},{"prevNextOutputIndex":1364,"newNextOutputIndex":1359}]
    }
```

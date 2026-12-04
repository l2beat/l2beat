Generated with discovered.json: 0xa513607ff0844eced9cf6d4420552e2a1afce151

# Diff at Thu, 03 Dec 2026 13:04:37 GMT:

- id: 1d8bbbfc
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@4c3c48fc5436e7a5f4cd55c28d37825518a5f00a block: 1795614996
- current timestamp: 1795614996

## Description

Remodel permissions with fail-closed Clingo rules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795614996 (main branch discovery), not current.

```diff
    contract L2CrossDomainMessenger (celo:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      unknownControl:
+        {"unaccountedFields":["OTHER_MESSENGER","l1CrossDomainMessenger","otherMessenger"]}
    }
```

```diff
    contract L2StandardBridge (celo:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      unknownControl:
+        {"unaccountedFields":["MESSENGER","OTHER_BRIDGE","l1TokenBridge","messenger","otherBridge"]}
    }
```

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) [gnosisSafeModules/LivenessModule] {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      unknownControl:
+        {"unaccountedFields":["safe"]}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      unknownControl:
+        {"unaccountedFields":["OTHER_MESSENGER","PORTAL","ResolvedDelegateProxy_addressManager","otherMessenger","portal","proxyAdminOwner","superchainConfig","systemConfig"]}
    }
```

```diff
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) [gnosisSafeModules/LivenessGuard] {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748","description":"can remove members of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 3mo 8d.","role":".livenessGuard"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748","description":"can remove members of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 3mo 8d.","role":".livenessGuard"}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["safe"],"receivedPermissions":[{"permission":"interact","from":"eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748","description":"can remove members of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 3mo 8d.","role":".livenessGuard","via":[{"address":"eth:0x24424336F04440b1c28685a38303aC33C9D14a25"}]}]}
    }
```

```diff
    contract CeloSuperchainConfig (eth:0x25035d2233d099f0BA710ca1e5a3834842870C66) [N/A] {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["guardian","superchainConfig"]}
    }
```

```diff
    contract EigenDACertVerifierRouter (eth:0x2ea418AE1852bfC79e18B37E55F278F9c598AA08) [eigenda/EigenDACertVerifierRouter] {
    +++ description: A router contract for DA Certificate verifiers. Verifier routing depends on the certificate reference block number.
      unknownControl:
+        {"unaccountedFields":["DAVerifiers"]}
    }
```

```diff
    contract L1ERC721Bridge (eth:0x3C519816C5BdC0a0199147594F83feD4F5847f13) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      unknownControl:
+        {"unaccountedFields":["MESSENGER","OTHER_BRIDGE","messenger","otherBridge","proxyAdminOwner","superchainConfig","systemConfig"]}
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["addressManager"]}
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      unknownControl:
+        {"unaccountedFields":["BRIDGE","bridge"]}
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      unknownControl:
+        {"unaccountedFields":["foundationSafe","guardianSafe","superchainConfig"]}
    }
```

```diff
    contract ProxyAdmin (eth:0x783A434532Ee94667979213af1711505E8bFE374) [global/ProxyAdmin] {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["addressManager"]}
    }
```

```diff
    external contract EigenDAServiceManager (eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["avsDirectory","blsApkRegistry","delegation","eigenDADisperserRegistry","eigenDARelayRegistry","eigenDAThresholdRegistry","getRestakeableStrategies","paymentVault","registryCoordinator","stakeRegistry"]}
    }
```

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      unknownControl:
+        {"unaccountedFields":["batchInbox","disputeGameFactory","gasPayingToken","getAddresses","guardian","l1CrossDomainMessenger","l1ERC721Bridge","l1StandardBridge","optimismMintableERC20Factory","optimismPortal","proxyAdminOwner","sequencerInbox","superchainConfig","unsafeBlockSigner"]}
    }
```

```diff
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      unknownControl:
+        {"unaccountedFields":["anchorGame","disputeGameFactory","proxyAdminOwner","superchainConfig","systemConfig"]}
    }
```

```diff
    contract DelayedWETH (eth:0x91FA5B653aFe81A79890A93ad83768A04cc011b4) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      unknownControl:
+        {"unaccountedFields":["config","proxyAdminOwner","systemConfig"]}
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      unknownControl:
+        {"unaccountedFields":["proxyAdminOwner"]}
    }
```

```diff
    contract L1StandardBridge (eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      unknownControl:
+        {"unaccountedFields":["MESSENGER","OTHER_BRIDGE","l2TokenBridge","messenger","otherBridge","proxyAdminOwner","superchainConfig","systemConfig"]}
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) [gnosisSafeModules/SaferSafes] {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian","via":[{"address":"eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"},{"address":"eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748","condition":"if the number of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."},{"address":"eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92"}]}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["upgradeSafeFallbackOwner"],"receivedPermissions":[{"permission":"interact","from":"eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian","via":[{"address":"eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"},{"address":"eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748","condition":"if the number of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."},{"address":"eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92"},{"address":"eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a"}]}]}
    }
```

```diff
    contract OptimismPortal2 (eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42.
      unknownControl:
+        {"unaccountedFields":["anchorStateRegistry","disputeGameFactory","guardian","l2Sender","proxyAdminOwner","superchainConfig","systemConfig"]}
    }
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      unknownControl:
+        {"unaccountedFields":["game42","gameImpls","proxyAdminOwner"]}
    }
```

```diff
    external contract (eth:0x006124Ae7976137266feeBFb3F4D2BE4C073139D) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["delegation","quorumStrategies","registryCoordinator"]}
    }
```

```diff
    external contract (eth:0x00A5Fd09F6CeE6AE9C8b0E5e33287F7c82880505) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["registryCoordinator"]}
    }
```

```diff
    external contract (eth:0x0BAAc79acD45A023E19345c352d8a7a83C4e5656) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["blsApkRegistry","ejector","indexRegistry","pauserRegistry","registries","serviceManager","socketRegistry","stakeRegistry"]}
    }
```

```diff
    external contract (eth:0x0Fe4F44beE93503346A3Ac9EE5A26b130a5796d6) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0x0c431C66F4dE941d089625E5B423D00707977060) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["unpauser"]}
    }
```

```diff
    external contract (eth:0x130d8EA0052B45554e4C99079B84df292149Bd5E) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["owner","registryCoordinator","stakeRegistry"]}
    }
```

```diff
    external contract (eth:0x132b466d9d5723531F68797519DfED701aC2C749) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["BN254_CERTIFICATE_VERIFIER","ECDSA_CERTIFICATE_VERIFIER","feeSplitCollector","owner"]}
    }
```

```diff
    external contract (eth:0x135DDa560e946695d6f155dACaFC6f1F25C1F5AF) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["avs","delegation","owner","pauserRegistry"]}
    }
```

```diff
    external contract (eth:0x13760F50a9d7377e4F20CB8CF9e4c26586c658ff) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0x1BeE69b7dFFfA4E2d53C2a2Df135C388AD25dCD2) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0x27a84740FdDed5B7D66d9bb6E5d1DEA6eb0C0129) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["getAllDeployments"]}
    }
```

```diff
    external contract (eth:0x298aFB19A105D59E74658C4C334Ff360BadE6dd2) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0x39053D51B77DC0d36036Fc1fCc8Cb819df8Ef37A) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["allocationManager","beaconChainETHStrategy","eigenPodManager","pauserRegistry","permissionController","strategyManager"]}
    }
```

```diff
    external contract (eth:0x3F55654b2b2b86bB11bE2f72657f9C33bf88120A) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["operatorTableUpdater"]}
    }
```

```diff
    external contract (eth:0x54945180dB7943c0ed0FEE7EdaB2Bd24620256bc) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0x54f4bC6bDEbe479173a2bbDc31dD7178408A57A4) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["allocationManager","permissionController"]}
    }
```

```diff
    external contract (eth:0x5557E1fE3068A1e823cE5Dcd052c6C352E2617B5) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["bn254CertificateVerifier","ecdsaCertificateVerifier","getGenerator","owner","pauserRegistry"]}
    }
```

```diff
    external contract (eth:0x57ba429517c3473B6d34CA9aCd56c0e735b94c02) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0x5a3eD432f2De9645940333e4474bBAAB8cf64cf2) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["registryCoordinator"]}
    }
```

```diff
    external contract (eth:0x5e4C39Ad7A3E881585e383dB9827EB4811f6F647) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["EIGEN","bEIGEN","durationVaultBeacon","owner","pauserRegistry","strategyBeacon","strategyManager"]}
    }
```

```diff
    external contract (eth:0x619F988b4EA2f896ED068d84cE6F52550d6acE84) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["ALLOCATION_MANAGER","BACKING_EIGEN","EIGEN","REWARDS_COORDINATOR","getDistribution","incentiveCouncil","owner","pauserRegistry"]}
    }
```

```diff
    external contract (eth:0x738130BC8eADe1Bc65A9c056DEa636835896bc53) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    external contract (eth:0x7750d328b314EfFa365A0402CcfD489B80B0adda) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["allocationManager","beaconChainETHStrategy","delegationManager","emissionsController","feeRecipient","owner","pauserRegistry","permissionController","rewardsUpdater","strategyManager"]}
    }
```

```diff
    external contract (eth:0x78cb05379a3b66E5227f2C1496432D7FFE794Fad) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["owner"]}
    }
```

```diff
    external contract (eth:0x7CA911E83dabf90C90dD3De5411a10F1A6112184) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0x83E9115d334D248Ce39a6f36144aEaB5b3456e75) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["EIGEN","Minters","owner"]}
    }
```

```diff
    external contract (eth:0x858646372CC42E1A627fcE94aa7A7033e7CF075A) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["DEFAULT_BURN_ADDRESS","allocationManager","delegation","owner","pauserRegistry","strategyWhitelister"]}
    }
```

```diff
    external contract (eth:0x8CA7A5d6f3acd3A7A8bC468a8CD0FB14B6BD28b6) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0x91E677b07F7AF907ec9a428aafA9fc14a0d3A338) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["beaconChainETHStrategy","delegationManager","eigenPodBeacon","ethPOS","owner","pauserRegistry","proofTimestampSetter"]}
    }
```

```diff
    external contract (eth:0x9376A5863F2193cdE13e1aB7c678F22554E2Ea2b) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["allocationManager","getActiveGenerationReservations","getSupportedChains","keyRegistrar","owner","pauserRegistry","permissionController"]}
    }
```

```diff
    external contract (eth:0x93c4b944D05dfe6df7645A86cd2206016c51564D) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0x948a420b8CC1d6BFd0B6087C2E7c344a2CD0bc39) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["delegation","eigenStrategy","pauserRegistry","permissionController","viewImplementation"]}
    }
```

```diff
    external contract (eth:0x9d7eD45EE2E8FC5482fa2428f15C971e6369011d) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0xAe60d8180437b5C34bB956822ac2710972584473) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0xBd35a7a1CDeF403a6a99e4E8BA0974D198455030) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["registryCoordinator"]}
    }
```

```diff
    external contract (eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    external contract (eth:0xD160e6C1543f562fc2B0A5bf090aED32640Ec55B) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["owner"]}
    }
```

```diff
    external contract (eth:0xa4C637e0F704745D182e4D38cAb7E7485321d059) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0xaCB55C530Acdb2849e6d4f36992Cd8c9D50ED8F7) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["pauserRegistry","strategyManager","underlyingToken"]}
    }
```

```diff
    external contract (eth:0xb2e7ef419a2A399472ae22ef5cFcCb8bE97A4B05) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["owner"]}
    }
```

```diff
    external contract (eth:0xd0930ee96D07de4F9d493c259232222e46B6EC25) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["operatorTableUpdater"]}
    }
```

```diff
    external contract (eth:0xeDA3CAd031c0cf367cF3f517Ee0DC98F9bA80C8F) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["permissionController"]}
    }
```

```diff
    external contract (eth:0xec53bF9167f50cDEB3Ae105f56099aaaB9061F83) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["bEIGEN","owner"]}
    }
```

Generated with discovered.json: 0x793e4c49a0af86597ad549f3633cc5532a844431

# Diff at Thu, 03 Dec 2026 12:03:36 GMT:

- id: 9e8c25ed
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2e23e0d06cc2f6fb5ec0a5960885d37bd3fb88b8
- current timestamp: 1796299415

## Description

Start monitoring published audit reports

## Offchain changes

```diff
    audits {
+     {"celo-org/celo-monorepo:packages/protocol/security-reviews/2024_12-Cel2-TrailOfBits.pdf":{"sha":"0a50f43961a687eea5f94a2b654052a9ce4a7cc4","size":990866}}
    }
```

# Diff at Thu, 26 Nov 2026 12:32:45 GMT:

- id: d25e09ba
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fcf64173a13adf4dcd3666a3f552a149525334aa block: 1794994625
- current timestamp: 1795614996

## Description

Same proof system, new ZK programs. Celo's OP Succinct v2.2.0 release (SP1 6.10.0, updated Kona and Hokulea) rebuilt the aggregation and range programs, so game type 42 now uses a new OPSuccinctFaultDisputeGame (2.0.0 → 2.1.0) with the programs' new verification keys and a new rollup config hash. The game code only adds two getters ([diff](https://disco.l2beat.com/diff/eth:0xfF1caC738a5263736AF258e4b3D6a4970C6351FF/eth:0x1736C1014BdcA32aBE1Bd67762bA97673701EDe7)); the SP1 verifier, durations and bond are unchanged. Its new AccessManager has the same owner, proposers and challengers; its 14-day fallback to permissionless proposing now counts from no earlier than its own deployment ([diff](https://disco.l2beat.com/diff/eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816/eth:0x2c4e8F333224139193790fB27Fc99b926061d889)). The permissionless Cannon game (type 0) was removed.

## Watched changes

```diff
    EOA (eth:0x0B7de3F505AD7Fc9b38207CD8E2Adc7a604BFe62) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816"
+        "eth:0x2c4e8F333224139193790fB27Fc99b926061d889"
    }
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (eth:0x25Bd434Aa96EE31D6661c89CF4290281f1ed856F) [opstack/FaultDisputeGame]
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
    contract CeloProxyAdminOwner (eth:0x4092A77bAF58fef0309452cEaCb09221e556E112) [GnosisSafe] {
    +++ description: None
      receivedPermissions.18:
-        {"permission":"upgrade","from":"eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552","role":"admin","via":[{"address":"eth:0x783A434532Ee94667979213af1711505E8bFE374"}]}
    }
```

```diff
    EOA (eth:0x53E8EEAAE0731CCc888513695eC1Bd792ec975Ca) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816"
+        "eth:0x2c4e8F333224139193790fB27Fc99b926061d889"
    }
```

```diff
    EOA (eth:0x56966549e0953e8d6E17Fcd3278b003d81f58cA8) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816"
+        "eth:0x2c4e8F333224139193790fB27Fc99b926061d889"
    }
```

```diff
    EOA (eth:0x7247204E46B381149d99acF88b318713fE12c32f) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816"
+        "eth:0x2c4e8F333224139193790fB27Fc99b926061d889"
    }
```

```diff
    EOA (eth:0x77E831A0A6a680335BB54937E085fF625dfE3f6F) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816"
+        "eth:0x2c4e8F333224139193790fB27Fc99b926061d889"
    }
```

```diff
    contract ProxyAdmin (eth:0x783A434532Ee94667979213af1711505E8bFE374) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.12:
-        {"permission":"upgrade","from":"eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552","role":"admin"}
    }
```

```diff
    EOA (eth:0x79D14553D6B3484F5612272B43c219A882415d33) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816"
+        "eth:0x2c4e8F333224139193790fB27Fc99b926061d889"
    }
```

```diff
    contract Celo cLabs Multisig (eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x2c4e8F333224139193790fB27Fc99b926061d889","description":"Allowed to add or remove proposers and challengers, and transfer ownership of the AccessManager.","role":".owner"}
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816","description":"Allowed to add or remove proposers and challengers, and transfer ownership of the AccessManager.","role":".owner"}
    }
```

```diff
    EOA (eth:0xc6E6836CaCB6fF0a843050DB7F64bb2ab864C463) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816"
+        "eth:0x2c4e8F333224139193790fB27Fc99b926061d889"
    }
```

```diff
-   Status: DELETED
    contract DelayedWETH (eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    EOA (eth:0xe4ce4999b1C4C60C384AC96f370F00796ae9eC78) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816"
+        "eth:0x2c4e8F333224139193790fB27Fc99b926061d889"
    }
```

```diff
-   Status: DELETED
    contract AccessManager (eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816) [succinct/OPSuccinct/AccessManager]
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game42:
-        "eth:0xfF1caC738a5263736AF258e4b3D6a4970C6351FF"
+        "eth:0x1736C1014BdcA32aBE1Bd67762bA97673701EDe7"
+++ severity: HIGH
      values.gameImpls.0:
-        "eth:0x25Bd434Aa96EE31D6661c89CF4290281f1ed856F"
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
-   Status: DELETED
    contract OPSuccinctFaultDisputeGame (eth:0xfF1caC738a5263736AF258e4b3D6a4970C6351FF) [succinct/OPSuccinct/OPSuccinctFaultDisputeGame]
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract OPSuccinctFaultDisputeGame (eth:0x1736C1014BdcA32aBE1Bd67762bA97673701EDe7) [succinct/OPSuccinct/OPSuccinctFaultDisputeGame]
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract AccessManager (eth:0x2c4e8F333224139193790fB27Fc99b926061d889) [succinct/OPSuccinct/AccessManager]
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
```

## Source code changes

```diff
.../{.flat@1794994625 => .flat}/AccessManager.sol  |  116 +-
 .../DelayedWETH}/DelayedWETH.sol                   |    0
 .../DelayedWETH}/Proxy.p.sol                       |    0
 .../DelayedWETH.sol => /dev/null                   | 1080 ----
 .../Proxy.p.sol => /dev/null                       | 1389 -----
 .../FaultDisputeGame.sol => /dev/null              | 5715 --------------------
 .../OPSuccinctFaultDisputeGame.sol                 |   17 +-
 7 files changed, 114 insertions(+), 8203 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794994625 (main branch discovery), not current.

```diff
    contract AccessManager (eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816) [succinct/OPSuccinct/AccessManager] {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      critical:
-        true
+        {"untilTimestamp":1795536647}
    }
```

```diff
    contract OPSuccinctFaultDisputeGame (eth:0xfF1caC738a5263736AF258e4b3D6a4970C6351FF) [succinct/OPSuccinct/OPSuccinctFaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      critical:
-        true
+        {"untilTimestamp":1795536647}
    }
```

Generated with discovered.json: 0x03b1e14f393557a45a9459b0e7a17a60a4e55d93

# Diff at Wed, 18 Nov 2026 12:36:35 GMT:

- id: d1e90909
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d27497be57c78a6ca90ab49e0af81d405b939e7c block: 1792587967
- current timestamp: 1794994625

## Description

Upgrade 21 (op-contracts/v9.0.0) upgraded the shared SuperchainConfig. The new version only adds a view that tells whether the global or a chain-specific pause is active. Pauses still expire after 3 months.

Version changes and implementation diffs:

- SuperchainConfig 2.4.3 -> 2.5.0: https://disco.l2beat.com/diff/eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504/eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7

## Watched changes

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      sourceHashes.1:
-        "0xb74ed3aa109bd981b095c02d6e3bda2b2467d40e9d1060b4c89b01de32ebad3a"
+        "0x16be77d04285e6ef110e395e6664cfa03f06bc550200439779c0b90c43ac3de9"
      values.$implementation:
-        "eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504"
+        "eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"
      values.$pastUpgrades.12:
+        ["2026-11-16T23:23:59.000Z","0x024770b5fba87683ee1466562eefb1bcb408c29c764e24abd07c7d4050a82a99",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.13:
+        ["2026-11-16T23:23:59.000Z","0x024770b5fba87683ee1466562eefb1bcb408c29c764e24abd07c7d4050a82a99",["eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"]]
      values.$pastUpgrades.14:
+        ["2026-11-16T23:23:59.000Z","0x024770b5fba87683ee1466562eefb1bcb408c29c764e24abd07c7d4050a82a99",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.15:
+        ["2026-11-16T23:23:59.000Z","0x024770b5fba87683ee1466562eefb1bcb408c29c764e24abd07c7d4050a82a99",["eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"]]
      values.$upgradeCount:
-        12
+        16
      values.version:
-        "2.4.3"
+        "2.5.0"
      implementationNames.eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504:
-        "SuperchainConfig"
      implementationNames.eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7:
+        "SuperchainConfig"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol             | 19 ++++++++++++++-----
 1 file changed, 14 insertions(+), 5 deletions(-)
```

Generated with discovered.json: 0x45cb553ca3680b6947ffa85b98ab5c7438bcd1a2

# Diff at Wed, 21 Oct 2026 14:10:14 GMT:

- id: 5e3fa88b
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@6e8b22ac5eb065aa899c0bebfee0aec29cde2f3e block: 1791966035
- current timestamp: 1792587967

## Description

OpFoundationUpgradeSafe: Member rotated.

## Watched changes

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      values.$members.3:
-        "eth:0x7F1D4FE689B73B628285454667B93cfd09409f27"
+        "eth:0xa564C83958f7F9fA5a255a540EF5e49445873104"
    }
```

Generated with discovered.json: 0x9cb258d81cfa843d5de40db0338652f58709a3c0

# Diff at Tue, 20 Oct 2026 15:56:47 GMT:

- id: 938fbaf0
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@6335acf52e72d6f0fec94066e4a7cfcd2462ff8a block: 1791966035
- current timestamp: 1791966035

## Description

Config-only rerun on the same block number. Celo's own EigenDA cert verifier router is now discovered: a proxy under Celo's ProxyAdmin and CeloProxyAdminOwner that routes certificates to EigenDA's canonical verifier until block 25,624,000 and to Celo's own verifier after it. EigenDA's contracts are references to the shared-eigenda module.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791966035 (main branch discovery), not current.

```diff
    contract CeloProxyAdminOwner (eth:0x4092A77bAF58fef0309452cEaCb09221e556E112) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x2ea418AE1852bfC79e18B37E55F278F9c598AA08","description":"can add cert verifiers to the router, changing which contract validates DA certificates from a chosen block onwards.","role":".owner"}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0x2ea418AE1852bfC79e18B37E55F278F9c598AA08","role":"admin","via":[{"address":"eth:0x783A434532Ee94667979213af1711505E8bFE374"}]}
    }
```

```diff
    contract ProxyAdmin (eth:0x783A434532Ee94667979213af1711505E8bFE374) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.4:
+        {"permission":"upgrade","from":"eth:0x2ea418AE1852bfC79e18B37E55F278F9c598AA08","role":"admin"}
    }
```

```diff
    external contract (eth:0x002721B4790d97dC140a049936aA710152Ba92D5) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x0BAAc79acD45A023E19345c352d8a7a83C4e5656","description":"can add and remove strategies","role":".owner"},{"permission":"interact","from":"eth:0x1be7258230250Bc6a4548F8D59d576a87D216C12","description":"can add cert verifiers to the router, changing which contract validates DA certificates from a chosen block onwards.","role":".owner"},{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can transfer ownership of the contract, update the metadata URI, set reward initiator and set batch confirmer","role":".owner"},{"permission":"interact","from":"eth:0xdb4c89956eEa6F606135E7d366322F2bDE609F15","description":"can add blob versions with their coding parameters, which define what the cert verifiers accept as a valid blob.","role":".owner"},{"permission":"upgrade","from":"eth:0x006124Ae7976137266feeBFb3F4D2BE4C073139D","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]},{"permission":"upgrade","from":"eth:0x00A5Fd09F6CeE6AE9C8b0E5e33287F7c82880505","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]},{"permission":"upgrade","from":"eth:0x0BAAc79acD45A023E19345c352d8a7a83C4e5656","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]},{"permission":"upgrade","from":"eth:0x130d8EA0052B45554e4C99079B84df292149Bd5E","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]},{"permission":"upgrade","from":"eth:0x1be7258230250Bc6a4548F8D59d576a87D216C12","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]},{"permission":"upgrade","from":"eth:0x5a3eD432f2De9645940333e4474bBAAB8cf64cf2","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]},{"permission":"upgrade","from":"eth:0x78cb05379a3b66E5227f2C1496432D7FFE794Fad","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]},{"permission":"upgrade","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]},{"permission":"upgrade","from":"eth:0xb2e7ef419a2A399472ae22ef5cFcCb8bE97A4B05","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]},{"permission":"upgrade","from":"eth:0xBd35a7a1CDeF403a6a99e4E8BA0974D198455030","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]},{"permission":"upgrade","from":"eth:0xD160e6C1543f562fc2B0A5bf090aED32640Ec55B","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]},{"permission":"upgrade","from":"eth:0xdb4c89956eEa6F606135E7d366322F2bDE609F15","role":"admin","via":[{"address":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x8247EF5705d3345516286B72bFE6D690197C2E99","role":".owner"}]
    }
```

```diff
    external contract (eth:0x0c431C66F4dE941d089625E5B423D00707977060) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry"}]
    }
```

```diff
    external contract (eth:0x178eeeA9E0928dA2153A1d7951FBe30CF8371b8A) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can create rewards submissions.","role":".rewardsInitiator"}]
    }
```

```diff
    external contract (eth:0x27a84740FdDed5B7D66d9bb6E5d1DEA6eb0C0129) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xB8765ed72235d279c3Fb53936E4606db0Ef12806","role":".pausers"}]
    }
```

```diff
    external contract (eth:0x2E158da11961426E2A1Cc9e79f40244486b6845C) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry","via":[{"address":"eth:0x0c431C66F4dE941d089625E5B423D00707977060"},{"address":"eth:0x5050389572f2d220ad927CcbeA0D406831012390"}]}]
    }
```

```diff
    external contract (eth:0x338477FfaF63c04AC06048787f910671eC914B34) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x130d8EA0052B45554e4C99079B84df292149Bd5E","description":"can eject DA operators from a quorum.","role":".ejectors"}]
    }
```

```diff
    external contract (eth:0x347660a632B0Aac5B70dCd5e6C3444a7C933a137) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry","via":[{"address":"eth:0x0c431C66F4dE941d089625E5B423D00707977060"},{"address":"eth:0x5050389572f2d220ad927CcbeA0D406831012390"}]}]
    }
```

```diff
    external contract (eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x0c431C66F4dE941d089625E5B423D00707977060","role":".pausers"},{"permission":"act","from":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444","role":".owner"},{"permission":"act","from":"eth:0xB8765ed72235d279c3Fb53936E4606db0Ef12806","role":".pausers"},{"permission":"interact","from":"eth:0x0fCE0A591D96BB76883323eF555867111E2050a9","description":"change the beacon implementation.","role":".owner"}]
    }
```

```diff
    external contract (eth:0x3f5Ab2D4418d38568705bFd6672630fCC3435CC9) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x83E9115d334D248Ce39a6f36144aEaB5b3456e75","role":"admin"}]
    }
```

```diff
    external contract (eth:0x454Ef2f69f91527856E06659f92a66f464C1ca4e) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can confirm batches to the DA bridge.","role":".batchConfirmers"}]
    }
```

```diff
    external contract (eth:0x45dcD05251F3327EcCd4766a9264DBDAab3A4065) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry","via":[{"address":"eth:0x0c431C66F4dE941d089625E5B423D00707977060"},{"address":"eth:0x5050389572f2d220ad927CcbeA0D406831012390"}]}]
    }
```

```diff
    external contract (eth:0x461854d84Ee845F905e0eCf6C288DDEEb4A9533F) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x0fCE0A591D96BB76883323eF555867111E2050a9","description":"change the beacon implementation.","role":".owner","via":[{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"interact","from":"eth:0x738130BC8eADe1Bc65A9c056DEa636835896bc53","description":"executes scheduled operations after the delay","role":".executors"},{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry","via":[{"address":"eth:0x0c431C66F4dE941d089625E5B423D00707977060"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"interact","from":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","description":"executes scheduled operations after the delay","role":".executors"},{"permission":"upgrade","from":"eth:0x0Fe4F44beE93503346A3Ac9EE5A26b130a5796d6","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x132b466d9d5723531F68797519DfED701aC2C749","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x135DDa560e946695d6f155dACaFC6f1F25C1F5AF","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x13760F50a9d7377e4F20CB8CF9e4c26586c658ff","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x1BeE69b7dFFfA4E2d53C2a2Df135C388AD25dCD2","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x25E5F8B1E7aDf44518d35D5B2271f114e081f0E5","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x27a84740FdDed5B7D66d9bb6E5d1DEA6eb0C0129","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x298aFB19A105D59E74658C4C334Ff360BadE6dd2","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x39053D51B77DC0d36036Fc1fCc8Cb819df8Ef37A","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x3F55654b2b2b86bB11bE2f72657f9C33bf88120A","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x54945180dB7943c0ed0FEE7EdaB2Bd24620256bc","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x54f4bC6bDEbe479173a2bbDc31dD7178408A57A4","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x5557E1fE3068A1e823cE5Dcd052c6C352E2617B5","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x57ba429517c3473B6d34CA9aCd56c0e735b94c02","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x5e4C39Ad7A3E881585e383dB9827EB4811f6F647","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x619F988b4EA2f896ED068d84cE6F52550d6acE84","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x7750d328b314EfFa365A0402CcfD489B80B0adda","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x7CA911E83dabf90C90dD3De5411a10F1A6112184","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x83E9115d334D248Ce39a6f36144aEaB5b3456e75","role":"admin","via":[{"address":"eth:0x3f5Ab2D4418d38568705bFd6672630fCC3435CC9"},{"address":"eth:0x942eaF324971440384e4cA0ffA39fC3bb369D67d"},{"address":"eth:0x738130BC8eADe1Bc65A9c056DEa636835896bc53","delay":2073600}]},{"permission":"upgrade","from":"eth:0x858646372CC42E1A627fcE94aa7A7033e7CF075A","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x8CA7A5d6f3acd3A7A8bC468a8CD0FB14B6BD28b6","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x91E677b07F7AF907ec9a428aafA9fc14a0d3A338","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x9376A5863F2193cdE13e1aB7c678F22554E2Ea2b","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x93c4b944D05dfe6df7645A86cd2206016c51564D","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x948a420b8CC1d6BFd0B6087C2E7c344a2CD0bc39","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x9d7eD45EE2E8FC5482fa2428f15C971e6369011d","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xa4C637e0F704745D182e4D38cAb7E7485321d059","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xaCB55C530Acdb2849e6d4f36992Cd8c9D50ED8F7","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xAe60d8180437b5C34bB956822ac2710972584473","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xd0930ee96D07de4F9d493c259232222e46B6EC25","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xec53bF9167f50cDEB3Ae105f56099aaaB9061F83","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xeDA3CAd031c0cf367cF3f517Ee0DC98F9bA80C8F","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x738130BC8eADe1Bc65A9c056DEa636835896bc53","delay":2073600,"role":".proposers"},{"permission":"act","from":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000,"role":".proposers"}]
    }
```

```diff
    external contract (eth:0x5050389572f2d220ad927CcbeA0D406831012390) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x0c431C66F4dE941d089625E5B423D00707977060","role":".pausers"},{"permission":"act","from":"eth:0xB8765ed72235d279c3Fb53936E4606db0Ef12806","role":".pausers"}]
    }
```

```diff
    external contract (eth:0x57af860e3a1C16641CDDDa92898266D2df7Dfa71) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry","via":[{"address":"eth:0x0c431C66F4dE941d089625E5B423D00707977060"},{"address":"eth:0x5050389572f2d220ad927CcbeA0D406831012390"}]}]
    }
```

```diff
    external contract (eth:0x5A49Bf6c5690E22dFff3eB37F7dd18254eC361ED) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can confirm batches to the DA bridge.","role":".batchConfirmers"}]
    }
```

```diff
    external contract (eth:0x7474E1D80E844e6EdB430841DeEF702a6B747863) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry","via":[{"address":"eth:0x0c431C66F4dE941d089625E5B423D00707977060"},{"address":"eth:0x5050389572f2d220ad927CcbeA0D406831012390"}]}]
    }
```

```diff
    external contract (eth:0x8247EF5705d3345516286B72bFE6D690197C2E99) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x006124Ae7976137266feeBFb3F4D2BE4C073139D","role":"admin"},{"permission":"upgrade","from":"eth:0x00A5Fd09F6CeE6AE9C8b0E5e33287F7c82880505","role":"admin"},{"permission":"upgrade","from":"eth:0x0BAAc79acD45A023E19345c352d8a7a83C4e5656","role":"admin"},{"permission":"upgrade","from":"eth:0x130d8EA0052B45554e4C99079B84df292149Bd5E","role":"admin"},{"permission":"upgrade","from":"eth:0x1be7258230250Bc6a4548F8D59d576a87D216C12","role":"admin"},{"permission":"upgrade","from":"eth:0x5a3eD432f2De9645940333e4474bBAAB8cf64cf2","role":"admin"},{"permission":"upgrade","from":"eth:0x78cb05379a3b66E5227f2C1496432D7FFE794Fad","role":"admin"},{"permission":"upgrade","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","role":"admin"},{"permission":"upgrade","from":"eth:0xb2e7ef419a2A399472ae22ef5cFcCb8bE97A4B05","role":"admin"},{"permission":"upgrade","from":"eth:0xBd35a7a1CDeF403a6a99e4E8BA0974D198455030","role":"admin"},{"permission":"upgrade","from":"eth:0xD160e6C1543f562fc2B0A5bf090aED32640Ec55B","role":"admin"},{"permission":"upgrade","from":"eth:0xdb4c89956eEa6F606135E7d366322F2bDE609F15","role":"admin"}]
    }
```

```diff
    external contract (eth:0x8642473a123FE33b0aaE90bD8604eA1029417236) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x130d8EA0052B45554e4C99079B84df292149Bd5E","description":"can eject DA operators from a quorum.","role":".ejectors"}]
    }
```

```diff
    external contract (eth:0x8ED83c6Bb12E441Ca2C3a544F525d4a3Fb6484D8) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can confirm batches to the DA bridge.","role":".batchConfirmers"}]
    }
```

```diff
    external contract (eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x0Fe4F44beE93503346A3Ac9EE5A26b130a5796d6","role":"admin"},{"permission":"upgrade","from":"eth:0x132b466d9d5723531F68797519DfED701aC2C749","role":"admin"},{"permission":"upgrade","from":"eth:0x135DDa560e946695d6f155dACaFC6f1F25C1F5AF","role":"admin"},{"permission":"upgrade","from":"eth:0x13760F50a9d7377e4F20CB8CF9e4c26586c658ff","role":"admin"},{"permission":"upgrade","from":"eth:0x1BeE69b7dFFfA4E2d53C2a2Df135C388AD25dCD2","role":"admin"},{"permission":"upgrade","from":"eth:0x25E5F8B1E7aDf44518d35D5B2271f114e081f0E5","role":"admin"},{"permission":"upgrade","from":"eth:0x27a84740FdDed5B7D66d9bb6E5d1DEA6eb0C0129","role":"admin"},{"permission":"upgrade","from":"eth:0x298aFB19A105D59E74658C4C334Ff360BadE6dd2","role":"admin"},{"permission":"upgrade","from":"eth:0x39053D51B77DC0d36036Fc1fCc8Cb819df8Ef37A","role":"admin"},{"permission":"upgrade","from":"eth:0x3F55654b2b2b86bB11bE2f72657f9C33bf88120A","role":"admin"},{"permission":"upgrade","from":"eth:0x54945180dB7943c0ed0FEE7EdaB2Bd24620256bc","role":"admin"},{"permission":"upgrade","from":"eth:0x54f4bC6bDEbe479173a2bbDc31dD7178408A57A4","role":"admin"},{"permission":"upgrade","from":"eth:0x5557E1fE3068A1e823cE5Dcd052c6C352E2617B5","role":"admin"},{"permission":"upgrade","from":"eth:0x57ba429517c3473B6d34CA9aCd56c0e735b94c02","role":"admin"},{"permission":"upgrade","from":"eth:0x5e4C39Ad7A3E881585e383dB9827EB4811f6F647","role":"admin"},{"permission":"upgrade","from":"eth:0x619F988b4EA2f896ED068d84cE6F52550d6acE84","role":"admin"},{"permission":"upgrade","from":"eth:0x7750d328b314EfFa365A0402CcfD489B80B0adda","role":"admin"},{"permission":"upgrade","from":"eth:0x7CA911E83dabf90C90dD3De5411a10F1A6112184","role":"admin"},{"permission":"upgrade","from":"eth:0x858646372CC42E1A627fcE94aa7A7033e7CF075A","role":"admin"},{"permission":"upgrade","from":"eth:0x8CA7A5d6f3acd3A7A8bC468a8CD0FB14B6BD28b6","role":"admin"},{"permission":"upgrade","from":"eth:0x91E677b07F7AF907ec9a428aafA9fc14a0d3A338","role":"admin"},{"permission":"upgrade","from":"eth:0x9376A5863F2193cdE13e1aB7c678F22554E2Ea2b","role":"admin"},{"permission":"upgrade","from":"eth:0x93c4b944D05dfe6df7645A86cd2206016c51564D","role":"admin"},{"permission":"upgrade","from":"eth:0x948a420b8CC1d6BFd0B6087C2E7c344a2CD0bc39","role":"admin"},{"permission":"upgrade","from":"eth:0x9d7eD45EE2E8FC5482fa2428f15C971e6369011d","role":"admin"},{"permission":"upgrade","from":"eth:0xa4C637e0F704745D182e4D38cAb7E7485321d059","role":"admin"},{"permission":"upgrade","from":"eth:0xaCB55C530Acdb2849e6d4f36992Cd8c9D50ED8F7","role":"admin"},{"permission":"upgrade","from":"eth:0xAe60d8180437b5C34bB956822ac2710972584473","role":"admin"},{"permission":"upgrade","from":"eth:0xd0930ee96D07de4F9d493c259232222e46B6EC25","role":"admin"},{"permission":"upgrade","from":"eth:0xec53bF9167f50cDEB3Ae105f56099aaaB9061F83","role":"admin"},{"permission":"upgrade","from":"eth:0xeDA3CAd031c0cf367cF3f517Ee0DC98F9bA80C8F","role":"admin"}]
    }
```

```diff
    external contract (eth:0x942eaF324971440384e4cA0ffA39fC3bb369D67d) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x3f5Ab2D4418d38568705bFd6672630fCC3435CC9","role":".owner"}]
    }
```

```diff
    external contract (eth:0x9b2C61521AF4AB9f4BE25297838F72a56462B578) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry","via":[{"address":"eth:0x0c431C66F4dE941d089625E5B423D00707977060"},{"address":"eth:0x5050389572f2d220ad927CcbeA0D406831012390"}]}]
    }
```

```diff
    external contract (eth:0xBE1685C81aA44FF9FB319dD389addd9374383e90) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x0fCE0A591D96BB76883323eF555867111E2050a9","description":"change the beacon implementation.","role":".owner","via":[{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"interact","from":"eth:0x738130BC8eADe1Bc65A9c056DEa636835896bc53","description":"can cancel scheduled operations","role":".cancellers"},{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry","via":[{"address":"eth:0x0c431C66F4dE941d089625E5B423D00707977060"}]},{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry","via":[{"address":"eth:0x0c431C66F4dE941d089625E5B423D00707977060"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"interact","from":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","description":"can cancel scheduled operations","role":".cancellers"},{"permission":"upgrade","from":"eth:0x0Fe4F44beE93503346A3Ac9EE5A26b130a5796d6","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x132b466d9d5723531F68797519DfED701aC2C749","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x135DDa560e946695d6f155dACaFC6f1F25C1F5AF","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x13760F50a9d7377e4F20CB8CF9e4c26586c658ff","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x1BeE69b7dFFfA4E2d53C2a2Df135C388AD25dCD2","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x25E5F8B1E7aDf44518d35D5B2271f114e081f0E5","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x27a84740FdDed5B7D66d9bb6E5d1DEA6eb0C0129","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x298aFB19A105D59E74658C4C334Ff360BadE6dd2","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x39053D51B77DC0d36036Fc1fCc8Cb819df8Ef37A","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x3F55654b2b2b86bB11bE2f72657f9C33bf88120A","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x54945180dB7943c0ed0FEE7EdaB2Bd24620256bc","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x54f4bC6bDEbe479173a2bbDc31dD7178408A57A4","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x5557E1fE3068A1e823cE5Dcd052c6C352E2617B5","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x57ba429517c3473B6d34CA9aCd56c0e735b94c02","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x5e4C39Ad7A3E881585e383dB9827EB4811f6F647","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x619F988b4EA2f896ED068d84cE6F52550d6acE84","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x7750d328b314EfFa365A0402CcfD489B80B0adda","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x7CA911E83dabf90C90dD3De5411a10F1A6112184","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x83E9115d334D248Ce39a6f36144aEaB5b3456e75","role":"admin","via":[{"address":"eth:0x3f5Ab2D4418d38568705bFd6672630fCC3435CC9"},{"address":"eth:0x942eaF324971440384e4cA0ffA39fC3bb369D67d"},{"address":"eth:0x738130BC8eADe1Bc65A9c056DEa636835896bc53","delay":2073600}]},{"permission":"upgrade","from":"eth:0x858646372CC42E1A627fcE94aa7A7033e7CF075A","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x8CA7A5d6f3acd3A7A8bC468a8CD0FB14B6BD28b6","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x91E677b07F7AF907ec9a428aafA9fc14a0d3A338","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x9376A5863F2193cdE13e1aB7c678F22554E2Ea2b","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x93c4b944D05dfe6df7645A86cd2206016c51564D","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x948a420b8CC1d6BFd0B6087C2E7c344a2CD0bc39","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0x9d7eD45EE2E8FC5482fa2428f15C971e6369011d","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xa4C637e0F704745D182e4D38cAb7E7485321d059","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xaCB55C530Acdb2849e6d4f36992Cd8c9D50ED8F7","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xAe60d8180437b5C34bB956822ac2710972584473","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xd0930ee96D07de4F9d493c259232222e46B6EC25","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xec53bF9167f50cDEB3Ae105f56099aaaB9061F83","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]},{"permission":"upgrade","from":"eth:0xeDA3CAd031c0cf367cF3f517Ee0DC98F9bA80C8F","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"},{"address":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x0c431C66F4dE941d089625E5B423D00707977060","role":".pausers"},{"permission":"act","from":"eth:0x738130BC8eADe1Bc65A9c056DEa636835896bc53","delay":2073600,"role":".proposers"},{"permission":"act","from":"eth:0xB8765ed72235d279c3Fb53936E4606db0Ef12806","role":".pausers"},{"permission":"act","from":"eth:0xC06Fd4F821eaC1fF1ae8067b36342899b57BAa2d","delay":864000,"role":".proposers"}]
    }
```

```diff
    external contract (eth:0xD2Ee81Cf07B12140C793FcE5B26313CDd9d78eA8) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x130d8EA0052B45554e4C99079B84df292149Bd5E","description":"can eject DA operators from a quorum.","role":".ejectors"}]
    }
```

```diff
    external contract (eth:0xF3d7C0D52fF8f4CF74A3CD9C53778516f4235bE9) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x78cb05379a3b66E5227f2C1496432D7FFE794Fad","description":"Can disperse EigenDA blobs to the EigenDA node operators.","role":".dispersers"}]
    }
```

```diff
    external contract (eth:0xFEA47018D632A77bA579846c840d5706705Dc598) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x0fCE0A591D96BB76883323eF555867111E2050a9","description":"change the beacon implementation.","role":".owner","via":[{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry","via":[{"address":"eth:0x0c431C66F4dE941d089625E5B423D00707977060"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x0Fe4F44beE93503346A3Ac9EE5A26b130a5796d6","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x132b466d9d5723531F68797519DfED701aC2C749","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x135DDa560e946695d6f155dACaFC6f1F25C1F5AF","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x13760F50a9d7377e4F20CB8CF9e4c26586c658ff","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x1BeE69b7dFFfA4E2d53C2a2Df135C388AD25dCD2","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x25E5F8B1E7aDf44518d35D5B2271f114e081f0E5","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x27a84740FdDed5B7D66d9bb6E5d1DEA6eb0C0129","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x298aFB19A105D59E74658C4C334Ff360BadE6dd2","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x39053D51B77DC0d36036Fc1fCc8Cb819df8Ef37A","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x3F55654b2b2b86bB11bE2f72657f9C33bf88120A","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x54945180dB7943c0ed0FEE7EdaB2Bd24620256bc","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x54f4bC6bDEbe479173a2bbDc31dD7178408A57A4","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x5557E1fE3068A1e823cE5Dcd052c6C352E2617B5","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x57ba429517c3473B6d34CA9aCd56c0e735b94c02","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x5e4C39Ad7A3E881585e383dB9827EB4811f6F647","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x619F988b4EA2f896ED068d84cE6F52550d6acE84","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x7750d328b314EfFa365A0402CcfD489B80B0adda","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x7CA911E83dabf90C90dD3De5411a10F1A6112184","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x83E9115d334D248Ce39a6f36144aEaB5b3456e75","role":"admin","via":[{"address":"eth:0x3f5Ab2D4418d38568705bFd6672630fCC3435CC9"},{"address":"eth:0x942eaF324971440384e4cA0ffA39fC3bb369D67d"}]},{"permission":"upgrade","from":"eth:0x858646372CC42E1A627fcE94aa7A7033e7CF075A","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x8CA7A5d6f3acd3A7A8bC468a8CD0FB14B6BD28b6","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x91E677b07F7AF907ec9a428aafA9fc14a0d3A338","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x9376A5863F2193cdE13e1aB7c678F22554E2Ea2b","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x93c4b944D05dfe6df7645A86cd2206016c51564D","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x948a420b8CC1d6BFd0B6087C2E7c344a2CD0bc39","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0x9d7eD45EE2E8FC5482fa2428f15C971e6369011d","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0xa4C637e0F704745D182e4D38cAb7E7485321d059","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0xaCB55C530Acdb2849e6d4f36992Cd8c9D50ED8F7","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0xAe60d8180437b5C34bB956822ac2710972584473","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0xd0930ee96D07de4F9d493c259232222e46B6EC25","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0xec53bF9167f50cDEB3Ae105f56099aaaB9061F83","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]},{"permission":"upgrade","from":"eth:0xeDA3CAd031c0cf367cF3f517Ee0DC98F9bA80C8F","role":"admin","via":[{"address":"eth:0x8b9566AdA63B64d1E1dcF1418b43fd1433b72444"},{"address":"eth:0x369e6F597e22EaB55fFb173C6d9cD234BD699111"}]}]
    }
```

```diff
    external contract (eth:0xe0550117Cb066D3b330eBd764B0d75D3BA378734) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x0BAAc79acD45A023E19345c352d8a7a83C4e5656","description":"can approve the replacement of churned operators from a quorum","role":".churnApprover"}]
    }
```

```diff
    external contract (eth:0xe8437B66E834B7CdC90cC5D98B8DD6e636b37D7a) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xD160e6C1543f562fc2B0A5bf090aED32640Ec55B","description":"Can store and serve both unencoded blobs as well as encoded chunks.","role":".relayers"}]
    }
```

```diff
    external contract (eth:0xfD636E8EB3839cE82A58936b795043Da7DB0c734) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0","description":"can pause the DA bridge","role":".pauserRegistry","via":[{"address":"eth:0x0c431C66F4dE941d089625E5B423D00707977060"},{"address":"eth:0x5050389572f2d220ad927CcbeA0D406831012390"}]}]
    }
```

```diff
+   Status: CREATED
    contract EigenDACertVerifierRouter (eth:0x2ea418AE1852bfC79e18B37E55F278F9c598AA08) [eigenda/EigenDACertVerifierRouter]
    +++ description: A router contract for DA Certificate verifiers. Verifier routing depends on the certificate reference block number.
```

```diff
+   Status: CREATED
    external contract EigenDACertVerifier (eth:0x61692e93b6B045c444e942A91EcD1527F23A3FB7)
    +++ description: None
```

```diff
+   Status: CREATED
    external contract EigenDAServiceManager (eth:0x870679E138bCdf293b7Ff14dD44b70FC97e12fc0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EigenDACertVerifier (eth:0xd9C4dA492c60e92e2B53abB5Bea7Aa4b8aA5b181) [eigenda/EigenDACertVerifier]
    +++ description: A DA verifier contract for EigenDA V2 certificates. The verifier is used to verify the certificate against operator signatures and stake thresholds.
```

```diff
+   Status: CREATED
    external contract EigenDAThresholdRegistry (eth:0xdb4c89956eEa6F606135E7d366322F2bDE609F15)
    +++ description: None
```

Generated with discovered.json: 0x70c5ae3fda97fec92ad9d04132adc35ab0dbdc43

# Diff at Tue, 20 Oct 2026 12:40:05 GMT:

- id: 63481975
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@be85c00e808a33e3ed3c0a5da0c480a9a9a5bd26 block: 1791966035
- current timestamp: 1791966035

## Description

Undo the L2 alias of L1 addresses

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791966035 (main branch discovery), not current.

```diff
    contract L2ProxyAdmin (celo:0x4200000000000000000000000000000000000018) [opstack/Layer2/L2ProxyAdmin] {
    +++ description: Administration contract for other contract proxies.
+++ severity: MEDIUM
      values.owner:
-        "celo:0x51a3a77baF58fef0309452CeaCB09221e556f223"
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
    }
```

```diff
    contract CeloProxyAdminOwner (eth:0x4092A77bAF58fef0309452cEaCb09221e556E112) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000007","role":"admin","via":[{"address":"celo:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000010","role":"admin","via":[{"address":"celo:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000016","role":"admin","via":[{"address":"celo:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000018","role":"admin","via":[{"address":"celo:0x4200000000000000000000000000000000000018"}]}
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"celo:0x4200000000000000000000000000000000000018","role":".owner"}
    }
```

Generated with discovered.json: 0x1ddd4c11e813075853ef1c9302191008ecf66d48

# Diff at Tue, 20 Oct 2026 07:51:28 GMT:

- id: c8f4a626
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8c721560f0ca14f66f76a097eef3c5dac22be9d6 block: 1791966035
- current timestamp: 1791966035

## Description

Format cross-chain counterpart addresses with the chain they live on

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791966035 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.OTHER_MESSENGER:
-        "eth:0x4200000000000000000000000000000000000007"
+        "celo:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "eth:0x4200000000000000000000000000000000000007"
+        "celo:0x4200000000000000000000000000000000000007"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"celo"}}]
    }
```

```diff
    contract L1StandardBridge (eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.l2TokenBridge:
-        "eth:0x4200000000000000000000000000000000000010"
+        "celo:0x4200000000000000000000000000000000000010"
      values.OTHER_BRIDGE:
-        "eth:0x4200000000000000000000000000000000000010"
+        "celo:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "eth:0x4200000000000000000000000000000000000010"
+        "celo:0x4200000000000000000000000000000000000010"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"celo"}}]
    }
```

Generated with discovered.json: 0x36cf8933a6fd446db8bd01047d5612288bd33f07

# Diff at Fri, 16 Oct 2026 09:37:45 GMT:

- id: 6bffcdf6
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1791966035
- current timestamp: 1791966035

## Description

Ossification review: retired fault-proof contracts, SaferSafes liveness fields, ASR opsuccinct pointers without severity, role holders MEDIUM.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791966035 (main branch discovery), not current.

```diff
    contract L2CrossDomainMessenger (celo:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      deployerAddress:
+        "celo:0x0000000000000000000000000000000000000000"
      sinceTimestamp:
+        1587571205
      sinceBlock:
+        0
    }
```

```diff
    contract L2StandardBridge (celo:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      deployerAddress:
+        "celo:0x0000000000000000000000000000000000000000"
      sinceTimestamp:
+        1587571205
      sinceBlock:
+        0
    }
```

```diff
    contract L2ToL1MessagePasser (celo:0x4200000000000000000000000000000000000016) [opstack/Layer2/L2ToL1MessagePasser] {
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      deployerAddress:
+        "celo:0x0000000000000000000000000000000000000000"
      sinceTimestamp:
+        1587571205
      sinceBlock:
+        0
    }
```

```diff
    contract L2ProxyAdmin (celo:0x4200000000000000000000000000000000000018) [opstack/Layer2/L2ProxyAdmin] {
    +++ description: Administration contract for other contract proxies.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
      deployerAddress:
+        "celo:0x0000000000000000000000000000000000000000"
      sinceTimestamp:
+        1587571205
      sinceBlock:
+        0
    }
```

```diff
    contract Celo native asset Token (eth:0x057898f3C43F129a17517B9056D23851F124b19f) [tokens/CELO] {
    +++ description: None
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      critical:
-        true
+        {"untilTimestamp":1765362251}
    }
```

```diff
    contract CeloSuperchainConfig (eth:0x25035d2233d099f0BA710ca1e5a3834842870C66) [N/A] {
    +++ description: None
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract FaultDisputeGame (eth:0x25Bd434Aa96EE31D6661c89CF4290281f1ed856F) [opstack/FaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      critical:
-        true
+        {"untilTimestamp":1765362251}
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AddressManager (eth:0x55093104b76FAA602F9d6c35A5FFF576bE78d753) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      critical:
-        true
+        {"untilTimestamp":1765362251}
    }
```

```diff
    contract ProxyAdmin (eth:0x783A434532Ee94667979213af1711505E8bFE374) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) [opstack/SystemConfig] {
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
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.RespectedGameString:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DelayedWETH (eth:0x91FA5B653aFe81A79890A93ad83768A04cc011b4) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
-        true
+        {"untilTimestamp":1765362251}
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xa83a2E8595b602aD98C928E9cD123c0E05C84FD9) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      critical:
-        true
+        {"untilTimestamp":1765362251}
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) [gnosisSafeModules/SaferSafes] {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
+++ severity: MEDIUM
      values.upgradeSafeFallbackOwner:
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+++ severity: HIGH
      values.upgradeSafeLivenessResponsePeriod:
+        2592000
      fieldMeta:
+        {"upgradeSafeLivenessResponsePeriod":{"severity":"HIGH"},"upgradeSafeFallbackOwner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract DelayedWETH (eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
-        true
+        {"untilTimestamp":1765362251}
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x44fe30ed4d80479415ba3be8264700d4cb6bf2f3

# Diff at Wed, 14 Oct 2026 08:24:08 GMT:

- id: 7a15041e
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@54e2fac6e37e04c70f7a26682917ed70a7c5e994 block: 1791383565
- current timestamp: 1791966035

## Description

L2 predeploys: genesis placeholders for deployer and deployment block dropped. Metadata only.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791383565 (main branch discovery), not current.

```diff
    contract L2CrossDomainMessenger (celo:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      deployerAddress:
-        "celo:0x0000000000000000000000000000000000000000"
      sinceTimestamp:
-        1587571205
      sinceBlock:
-        0
    }
```

```diff
    contract L2StandardBridge (celo:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      deployerAddress:
-        "celo:0x0000000000000000000000000000000000000000"
      sinceTimestamp:
-        1587571205
      sinceBlock:
-        0
    }
```

```diff
    contract L2ToL1MessagePasser (celo:0x4200000000000000000000000000000000000016) [opstack/Layer2/L2ToL1MessagePasser] {
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
      deployerAddress:
-        "celo:0x0000000000000000000000000000000000000000"
      sinceTimestamp:
-        1587571205
      sinceBlock:
-        0
    }
```

```diff
    contract L2ProxyAdmin (celo:0x4200000000000000000000000000000000000018) [opstack/Layer2/L2ProxyAdmin] {
    +++ description: Administration contract for other contract proxies.
      deployerAddress:
-        "celo:0x0000000000000000000000000000000000000000"
      sinceTimestamp:
-        1587571205
      sinceBlock:
-        0
    }
```

Generated with discovered.json: 0x25ee23bdc352f41c0962f0bf76886577243ebd3d

# Diff at Wed, 07 Oct 2026 14:45:55 GMT:

- id: 50f3fa3d
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5edde6f8ac69ac3c111b5c401ecf044f7c546310 block: 1791217058
- current timestamp: 1791383565

## Description

The L2 predeploy implementations (L2CrossDomainMessenger, L2StandardBridge, L2ToL1MessagePasser, ProxyAdmin) are now verified. Each is templatized with the opstack/Layer2 templates: same logic as the existing shapes, differences are interface-typed calls (ProxyAdmin, L2CrossDomainMessenger), Celo's fee-currency OptimismMintableERC20 import (L2StandardBridge) and unused library functions (L2ToL1MessagePasser, identical bytecode). The L2 ProxyAdmin is renamed to L2ProxyAdmin and its owner, the CeloProxyAdminOwner L2 alias, now receives the predeploy upgrade permissions. The L1 counterpart fields of the L2 messenger and bridge are formatted as Ethereum addresses.

this also lists celo on the ossification page!

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791217058 (main branch discovery), not current.

```diff
    contract L2CrossDomainMessenger (celo:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      unverified:
-        true
      values.l1CrossDomainMessenger:
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
      values.MESSAGE_VERSION:
+        1
      values.MIN_GAS_CALLDATA_OVERHEAD:
+        16
      values.MIN_GAS_DYNAMIC_OVERHEAD_DENOMINATOR:
+        63
      values.MIN_GAS_DYNAMIC_OVERHEAD_NUMERATOR:
+        64
      values.OTHER_MESSENGER:
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
      values.otherMessenger:
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
+++ severity: MEDIUM
      values.paused:
+        false
      values.RELAY_CALL_OVERHEAD:
+        40000
      values.RELAY_CONSTANT_OVERHEAD:
+        200000
      values.RELAY_GAS_CHECK_BUFFER:
+        5000
      values.RELAY_RESERVED_GAS:
+        40000
      values.version:
+        "2.1.1-beta.4"
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
      implementationNames.celo:0xC0d3c0d3c0D3c0D3C0d3C0D3C0D3c0d3c0d30007:
-        ""
+        "L2CrossDomainMessenger"
      template:
+        "opstack/Layer2/L2CrossDomainMessenger"
      sourceHashes:
+        ["0xdb44b7e73254e0314f233ca790b4d44a2f9e3cebc019945c0ef84b9e3579c77a","0xfb9b6038f92aab239c0d4ae0e732ef9ba91590fee841a84ed2aea05732414997"]
      description:
+        "The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function."
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract L2StandardBridge (celo:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      unverified:
-        true
      values.l1TokenBridge:
+        "eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
      values.messenger:
+        "celo:0x4200000000000000000000000000000000000007"
      values.MESSENGER:
+        "celo:0x4200000000000000000000000000000000000007"
      values.OTHER_BRIDGE:
+        "eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
      values.otherBridge:
+        "eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
+++ severity: MEDIUM
      values.paused:
+        false
      values.version:
+        "1.11.1-beta.3"
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
      implementationNames.celo:0xC0d3c0d3c0D3c0d3C0D3c0D3C0d3C0D3C0D30010:
-        ""
+        "L2StandardBridge"
      template:
+        "opstack/Layer2/L2StandardBridge"
      sourceHashes:
+        ["0xdb44b7e73254e0314f233ca790b4d44a2f9e3cebc019945c0ef84b9e3579c77a","0x1d5e294663c579fbf93ce17a16e1ea24409366a02df03e17d4e64c499376ac68"]
      description:
+        "The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token."
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract L2ToL1MessagePasser (celo:0x4200000000000000000000000000000000000016) [opstack/Layer2/L2ToL1MessagePasser] {
    +++ description: Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface.
      unverified:
-        true
      values.MESSAGE_VERSION:
+        1
      values.version:
+        "1.1.1-beta.1"
      implementationNames.celo:0xC0D3C0d3C0d3c0d3C0d3C0D3c0D3c0d3c0D30016:
-        ""
+        "L2ToL1MessagePasser"
      template:
+        "opstack/Layer2/L2ToL1MessagePasser"
      sourceHashes:
+        ["0xdb44b7e73254e0314f233ca790b4d44a2f9e3cebc019945c0ef84b9e3579c77a","0x139a7bcf87ffc29f97c88feb9de39cb420dd36a61aeddf64c01af03d5b91b4ef"]
      description:
+        "Contract used internally by the L2CrossDomainMessenger to send messages to L1, including withdrawals. It can also be used directly as a low-level interface."
    }
```

```diff
    contract L2ProxyAdmin (celo:0x4200000000000000000000000000000000000018) [opstack/Layer2/L2ProxyAdmin] {
    +++ description: Administration contract for other contract proxies.
      name:
-        "ProxyAdmin"
+        "L2ProxyAdmin"
      unverified:
-        true
      values.addressManager:
+        "celo:0x0000000000000000000000000000000000000000"
      values.isUpgrading:
+        false
      fieldMeta.owner.description:
-        "L2 alias of the CeloProxyAdminOwner. It can upgrade the security-critical L2 predeploys."
      implementationNames.celo:0xC0d3C0D3c0d3C0d3c0d3c0D3C0D3C0d3C0D30018:
-        ""
+        "ProxyAdmin"
      receivedPermissions:
-        [{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000007","role":"admin"},{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000010","role":"admin"},{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000016","role":"admin"},{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000018","role":"admin"}]
      template:
+        "opstack/Layer2/L2ProxyAdmin"
      sourceHashes:
+        ["0xdb44b7e73254e0314f233ca790b4d44a2f9e3cebc019945c0ef84b9e3579c77a","0x7f6864f2ed905cae4ebf163729df004c7b19520740e00ee1710427ec016e60ce"]
      description:
+        "Administration contract for other contract proxies."
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000007","role":"admin"},{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000010","role":"admin"},{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000016","role":"admin"},{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000018","role":"admin"}]
    }
```

```diff
    EOA CeloProxyAdminOwner - L2 Alias (celo:0x51a3a77baF58fef0309452CeaCB09221e556f223) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000007","role":"admin","via":[{"address":"celo:0x4200000000000000000000000000000000000018"}]},{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000010","role":"admin","via":[{"address":"celo:0x4200000000000000000000000000000000000018"}]},{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000016","role":"admin","via":[{"address":"celo:0x4200000000000000000000000000000000000018"}]},{"permission":"upgrade","from":"celo:0x4200000000000000000000000000000000000018","role":"admin","via":[{"address":"celo:0x4200000000000000000000000000000000000018"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"celo:0x4200000000000000000000000000000000000018","role":".owner"}]
    }
```

Generated with discovered.json: 0x43ce620514556140ba954b139283d96fa42c5c47

# Diff at Mon, 05 Oct 2026 16:18:47 GMT:

- id: 85ba7009
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fd1ddb46d7e6cc7af90a258f28b6624761350a24 block: 1789044398
- current timestamp: 1791217058

## Description

OP Contracts Upgrade 20 (op-contracts/v8.0.0-rc.3): the shared SuperchainConfig implementation was upgraded v2.4.2 → v2.4.3 on 2026-09-24. Version bump only; no chain-specific contract changed. ([diff](https://disco.l2beat.com/diff/eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550/eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504))

## Watched changes

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      sourceHashes.1:
-        "0x2cd597b7305a446a1df355e6909cbd75fe38aa045faf4876a8e5496eebc1734f"
+        "0xb74ed3aa109bd981b095c02d6e3bda2b2467d40e9d1060b4c89b01de32ebad3a"
      values.$implementation:
-        "eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"
+        "eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504"
      values.$pastUpgrades.8:
+        ["2026-09-24T16:51:23.000Z","0x0a0fe86f7b1a3d3d2d0be990e3f8b15628b885363ae527fa9548cb2c2375741a",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-09-24T16:51:23.000Z","0x0a0fe86f7b1a3d3d2d0be990e3f8b15628b885363ae527fa9548cb2c2375741a",["eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504"]]
      values.$pastUpgrades.10:
+        ["2026-09-24T16:51:23.000Z","0x0a0fe86f7b1a3d3d2d0be990e3f8b15628b885363ae527fa9548cb2c2375741a",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.11:
+        ["2026-09-24T16:51:23.000Z","0x0a0fe86f7b1a3d3d2d0be990e3f8b15628b885363ae527fa9548cb2c2375741a",["eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504"]]
      values.$upgradeCount:
-        8
+        12
      values.version:
-        "2.4.2"
+        "2.4.3"
      implementationNames.eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550:
-        "SuperchainConfig"
      implementationNames.eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504:
+        "SuperchainConfig"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol                         | 8 +++++---
 1 file changed, 5 insertions(+), 3 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044398 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

```diff
    contract OptimismPortal2 (eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

Generated with discovered.json: 0xdb90ccbcd889e7c03abf54097d86902b12a1a7e4

# Diff at Sun, 04 Oct 2026 05:55:31 GMT:

- id: d90f147f
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1789044398
- current timestamp: 1789044398

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044398 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      fieldMeta.retirementTimestamp.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract AccessManager (eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816) [succinct/OPSuccinct/AccessManager] {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x39da7f5242fffee845563d76265e08bae2ec24b6

# Diff at Tue, 29 Sep 2026 17:46:51 GMT:

- id: 1c4eb64f
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1789044398
- current timestamp: 1789044398

## Description

Config: add the DisputeGameFactory owner permission to the shared templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044398 (main branch discovery), not current.

```diff
    contract CeloProxyAdminOwner (eth:0x4092A77bAF58fef0309452cEaCb09221e556E112) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
    }
```

Generated with discovered.json: 0x93fee96f02edc710a34835eb28c5040544a55c47

# Diff at Wed, 23 Sep 2026 05:45:38 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1789044398
- current timestamp: 1789044398

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044398 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) [gnosisSafeModules/LivenessModule] {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      fieldMeta.minOwners:
-        {"severity":"HIGH"}
      fieldMeta.thresholdPercentage:
-        {"severity":"HIGH"}
      fieldMeta.livenessInterval:
-        {"severity":"HIGH"}
      fieldMeta.fallbackOwner:
-        {"severity":"HIGH"}
      fieldMeta.livenessGuard:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95) [opstack/L1CrossDomainMessenger] {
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
    contract CeloSuperchainConfig (eth:0x25035d2233d099f0BA710ca1e5a3834842870C66) [N/A] {
    +++ description: None
      fieldMeta.superchainConfig:
-        {"severity":"HIGH","description":"The shared Superchain-wide SuperchainConfig whose pause state is forwarded to Celo. Changing this pointer changes who can pause Celo from outside."}
    }
```

```diff
    contract CeloProxyAdminOwner (eth:0x4092A77bAF58fef0309452cEaCb09221e556E112) [GnosisSafe] {
    +++ description: None
      receivedPermissions.9.role:
-        ".$admin"
+        "admin"
      receivedPermissions.9.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0x55093104b76FAA602F9d6c35A5FFF576bE78d753) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.foundationSafe:
-        {"severity":"MEDIUM"}
      fieldMeta.guardianSafe:
-        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0x783A434532Ee94667979213af1711505E8bFE374) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
      directlyReceivedPermissions.9.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.9.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) [opstack/SystemConfig] {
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
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH","description":"Delay between a dispute game resolving and its root claim becoming usable to finalize withdrawals (the air gap)."}
      fieldMeta.disputeGameFinalityDelaySeconds_fmt.severity:
-        "HIGH"
    }
```

```diff
    contract DelayedWETH (eth:0x91FA5B653aFe81A79890A93ad83768A04cc011b4) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.pauseExpiry:
-        {"severity":"HIGH"}
      fieldMeta.pauseExpiryFmt:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardBridge (eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe) [opstack/L1StandardBridge] {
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
    contract OptimismPortal2 (eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42.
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
    contract DelayedWETH (eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AccessManager (eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816) [succinct/OPSuccinct/AccessManager] {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      fieldMeta.DISPUTE_GAME_FACTORY:
-        {"severity":"HIGH"}
      fieldMeta.isProposalPermissionlessMode:
-        {"severity":"HIGH"}
      fieldMeta.FALLBACK_TIMEOUT:
-        {"severity":"HIGH"}
      fieldMeta.FALLBACK_TIMEOUT_fmt.severity:
-        "HIGH"
    }
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.permissionedGameArgs:
-        {"severity":"HIGH"}
    }
```

```diff
+   Status: CREATED
    contract L2CrossDomainMessenger (celo:0x4200000000000000000000000000000000000007) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2StandardBridge (celo:0x4200000000000000000000000000000000000010) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2ToL1MessagePasser (celo:0x4200000000000000000000000000000000000016) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (celo:0x4200000000000000000000000000000000000018) [N/A]
    +++ description: None
```

Generated with discovered.json: 0xe67ef39016ae8226b3d2c65f929a4050ab8015de

# Diff at Mon, 21 Sep 2026 11:19:22 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1789044398
- current timestamp: 1789044398

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044398 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) [gnosisSafeModules/LivenessModule] {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      fieldMeta:
+        {"minOwners":{"severity":"HIGH"},"thresholdPercentage":{"severity":"HIGH"},"ownershipTransferredToFallback":{"severity":"HIGH"},"livenessInterval":{"severity":"HIGH"},"fallbackOwner":{"severity":"HIGH"},"livenessGuard":{"severity":"HIGH"}}
    }
```

```diff
    contract Celo native asset Token (eth:0x057898f3C43F129a17517B9056D23851F124b19f) [tokens/CELO] {
    +++ description: None
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95) [opstack/L1CrossDomainMessenger] {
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
    contract CeloSuperchainConfig (eth:0x25035d2233d099f0BA710ca1e5a3834842870C66) [N/A] {
    +++ description: None
      fieldMeta.guardian.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      fieldMeta:
+        {"superchainConfig":{"severity":"HIGH"},"foundationSafe":{"severity":"MEDIUM"},"guardianSafe":{"severity":"MEDIUM"},"deputy":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x783A434532Ee94667979213af1711505E8bFE374) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) [opstack/SystemConfig] {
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
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      fieldMeta.disputeGameFinalityDelaySeconds_fmt.severity:
+        "HIGH"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.retirementTimestamp:
+        {"severity":"HIGH"}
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
    contract DelayedWETH (eth:0x91FA5B653aFe81A79890A93ad83768A04cc011b4) [opstack/DelayedWETH] {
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
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      fieldMeta.guardian.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.pauseExpiry:
+        {"severity":"HIGH"}
      fieldMeta.pauseExpiryFmt:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardBridge (eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe) [opstack/L1StandardBridge] {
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
    contract OptimismPortal2 (eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42.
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
    contract DelayedWETH (eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552) [opstack/DelayedWETH] {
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
    contract AccessManager (eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816) [succinct/OPSuccinct/AccessManager] {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      fieldMeta.FALLBACK_TIMEOUT_fmt.severity:
+        "HIGH"
      fieldMeta.DISPUTE_GAME_FACTORY:
+        {"severity":"HIGH"}
      fieldMeta.isProposalPermissionlessMode:
+        {"severity":"HIGH"}
      fieldMeta.FALLBACK_TIMEOUT:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x9de3b0b14941ee46edd035f17e56e38ff2a8301b

# Diff at Fri, 18 Sep 2026 10:13:08 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d903624f4bbcd7c3db85ae1858dfd3303fa28c5c block: 1789044398
- current timestamp: 1789044398

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044398 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) [gnosisSafeModules/LivenessModule] {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      critical:
+        true
    }
```

```diff
    contract Celo native asset Token (eth:0x057898f3C43F129a17517B9056D23851F124b19f) [tokens/CELO] {
    +++ description: None
      critical:
+        true
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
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
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) [gnosisSafeModules/LivenessGuard] {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      critical:
+        true
    }
```

```diff
    contract CeloSuperchainConfig (eth:0x25035d2233d099f0BA710ca1e5a3834842870C66) [N/A] {
    +++ description: None
      critical:
+        true
      fieldMeta:
+        {"guardian":{"severity":"HIGH","description":"Address that can pause Celo withdrawals on its own, without any other party consenting."},"superchainConfig":{"severity":"HIGH","description":"The shared Superchain-wide SuperchainConfig whose pause state is forwarded to Celo. Changing this pointer changes who can pause Celo from outside."},"paused":{"severity":"MEDIUM"},"celoPaused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract FaultDisputeGame (eth:0x25Bd434Aa96EE31D6661c89CF4290281f1ed856F) [opstack/FaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0x55093104b76FAA602F9d6c35A5FFF576bE78d753) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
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
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x783A434532Ee94667979213af1711505E8bFE374) [global/ProxyAdmin] {
    +++ description: None
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) [opstack/SystemConfig] {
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
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH","description":"Delay between a dispute game resolving and its root claim becoming usable to finalize withdrawals (the air gap)."}
      critical:
+        true
    }
```

```diff
    contract DelayedWETH (eth:0x91FA5B653aFe81A79890A93ad83768A04cc011b4) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.guardian:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract L1StandardBridge (eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xa83a2E8595b602aD98C928E9cD123c0E05C84FD9) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) [gnosisSafeModules/SaferSafes] {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
      critical:
+        true
    }
```

```diff
    contract OptimismPortal2 (eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42.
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
    contract DelayedWETH (eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AccessManager (eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816) [succinct/OPSuccinct/AccessManager] {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      fieldMeta.challengers.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.proposers.severity:
-        "HIGH"
+        "MEDIUM"
      critical:
+        true
    }
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.wethFromDGF:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract OPSuccinctFaultDisputeGame (eth:0xfF1caC738a5263736AF258e4b3D6a4970C6351FF) [succinct/OPSuccinct/OPSuccinctFaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      critical:
+        true
    }
```

Generated with discovered.json: 0x1ea77caa6c42e54c55201b2a59267fa9a19c02f6

# Diff at Thu, 10 Sep 2026 12:48:15 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@35c16d59b7fb15cd8141bb98bfd0e5a0b6c74620 block: 1784282840
- current timestamp: 1789044398

## Description

Optimism Security Council: Member rotated.

## Watched changes

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) [GnosisSafe] {
    +++ description: None
      values.$members.9:
-        "eth:0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
+        "eth:0xd91530dB01c60C6B3b824707D33fb0771aB85930"
    }
```

Generated with discovered.json: 0xca88120255ff4af90ace53d199a198649d596016

# Diff at Mon, 07 Sep 2026 08:37:43 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@25578f132c6c06c4de07ab98ad602d8239829c04 block: 1784282840
- current timestamp: 1784282840

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784282840 (main branch discovery), not current.

```diff
    external contract (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"},{"permission":"interact","from":"eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"}]
    }
```

Generated with discovered.json: 0xf6ad69a392e3a3549ddff44cc6d04ac09cc33a10

# Diff at Thu, 30 Jul 2026 14:32:38 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@66fa629d20cb3eebcd8a566401e5b4f335fafdf2 block: 1784282840
- current timestamp: 1784282840

## Description

Make shared-sp1 use entrypoints and rediscover

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784282840 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
    reference SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: None
      type:
-        "Contract"
+        "Reference"
      template:
-        "succinct/SP1VerifierGateway"
      sourceHashes:
-        ["0xf67f0dc1760fe9589909a16bfef47f76d6dfa71427e034d759a3d8da88a42645"]
      proxyType:
-        "immutable"
      description:
-        "This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract."
      deployerAddress:
-        "eth:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
      sinceTimestamp:
-        1720099223
      sinceBlock:
-        20233410
      values:
-        {"$immutable":true,"activeVerifiers":[{"selector":"0xd4e8ecd2","verifier":"eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"},{"selector":"0xbb1a6f29","verifier":"eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"},{"selector":"0x5a093a2f","verifier":"eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}],"allVerifiers":[{"selector":"0x801c66ac","verifier":"eth:0xfE2bb0Ad7F2c44Bd1289234Af08aD6FDEC0d54a2"},{"selector":"0x8c5bc5e4","verifier":"eth:0x331b350dDA287d0A65ce43103984CD44cb4Da9f0"},{"selector":"0xfedc1fcc","verifier":"eth:0x36B353776AF6EF3A2bD707049e783F52c4209017"},{"selector":"0xc430ff7f","verifier":"eth:0xc350F063C13a3Ca21331610fe159E697a5c9c2FB"},{"selector":"0xc865c1b6","verifier":"eth:0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"},{"selector":"0x4aca240a","verifier":"eth:0x1764C29FBd94865198588f10FC75D4f6636d158d"},{"selector":"0x09069090","verifier":"eth:0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"},{"selector":"0x54bdcae3","verifier":"eth:0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"},{"selector":"0x1b34fe11","verifier":"eth:0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"},{"selector":"0xd4e8ecd2","verifier":"eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"},{"selector":"0xbb1a6f29","verifier":"eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"},{"selector":"0x5a093a2f","verifier":"eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}],"owner":"eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"}
      fieldMeta:
-        {"activeVerifiers":{"description":"Verifiers that are routed to by their selector and not frozen."},"allVerifiers":{"description":"All verifiers that were ever routed to by this gateway."}}
      targetType:
+        "Contract"
      targetProject:
+        "shared-sp1"
    }
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [shared-sp1/SP1Verifier]
    +++ description: None
```

```diff
-   Status: DELETED
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe]
    +++ description: None
```

Generated with discovered.json: 0x429426d92bf17c6cbf4a5b3a8647d78ad10155bd

# Diff at Fri, 17 Jul 2026 10:09:08 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5a5b552776f13efe49c744667945e52e0a8f9718 block: 1783324557
- current timestamp: 1784282840

## Description

OpFoundation shared Safes (UpgradeSafe + OperationsSafe): 2 members rotated.

## Watched changes

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "eth:0x6419F81580343DF023E68715C6e269aFb00a2cc7"
+        "eth:0xf1EfbdC2C0BDC4554E0f1639D7fe88cD870a4639"
      values.$members.3:
-        "eth:0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
+        "eth:0x7F1D4FE689B73B628285454667B93cfd09409f27"
    }
```

Generated with discovered.json: 0x763996b4a500ad8db5b55f2fc24d98cb98f596c7

# Diff at Mon, 06 Jul 2026 07:57:04 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@4572e5b954c85d78517dc66fc4a82b8ddc679e2a block: 1781176085
- current timestamp: 1783324557

## Description

Shared SuperchainConfig upgraded 2.4.0 → 2.4.2 ([diff](https://disco.l2beat.com/diff/eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957/eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550)). No behavioral change — `ProxyAdminOwnedBase` import moved, misleading pause-state warning removed, and 5 new unused constants added to the shared `Constants` library (forward-plumbing for OPCM tooling).

## Watched changes

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      sourceHashes.1:
-        "0x5fb525d1572fb90d060d122143b915059cbff39e0298b345857fd4267d7f6b28"
+        "0x2cd597b7305a446a1df355e6909cbd75fe38aa045faf4876a8e5496eebc1734f"
      values.$implementation:
-        "eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"
+        "eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"
      values.$pastUpgrades.6:
+        ["2026-06-25T23:05:47.000Z","0xbfdac60c9687a2e469159bf2458e73de2915a0a5eb53c4991a7ecde2b1fb3f15",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-06-25T23:05:47.000Z","0xbfdac60c9687a2e469159bf2458e73de2915a0a5eb53c4991a7ecde2b1fb3f15",["eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"]]
      values.$upgradeCount:
-        6
+        8
      values.version:
-        "2.4.0"
+        "2.4.2"
      implementationNames.eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957:
-        "SuperchainConfig"
      implementationNames.eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550:
+        "SuperchainConfig"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol          | 34 ++++++++++++++++++----
 1 file changed, 28 insertions(+), 6 deletions(-)
```

Generated with discovered.json: 0xd4524a91cb3bb7b6cd752a31935cda037b6f15c6

# Diff at Wed, 01 Jul 2026 13:13:41 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@87787fbfe5dbbfa8f87f19557e7045da182d3d21 block: 1781176085
- current timestamp: 1781176085

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1781176085 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
+++ description: Formatted delay after which an unchallenged resolved dispute game can be used for withdrawals.
      values.disputeGameFinalityDelaySeconds_fmt:
+        "3d 12h"
      fieldMeta.disputeGameFinalityDelaySeconds_fmt:
+        {"description":"Formatted delay after which an unchallenged resolved dispute game can be used for withdrawals."}
    }
```

```diff
    contract Celo cLabs Multisig (eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816","description":"Allowed to add or remove proposers and challengers, and transfer ownership of the AccessManager.","role":".owner"}
    }
```

```diff
    contract AccessManager (eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816) [succinct/OPSuccinct/AccessManager] {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
+++ description: Formatted fallback timeout after which proposing becomes permissionless.
      values.FALLBACK_TIMEOUT_fmt:
+        "14d"
      fieldMeta.FALLBACK_TIMEOUT_fmt:
+        {"description":"Formatted fallback timeout after which proposing becomes permissionless."}
      fieldMeta.owner:
+        {"severity":"HIGH","description":"Address that can update the proposer and challenger allowlists and transfer ownership."}
    }
```

```diff
    contract OPSuccinctFaultDisputeGame (eth:0xfF1caC738a5263736AF258e4b3D6a4970C6351FF) [succinct/OPSuccinct/OPSuccinctFaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
+++ description: Formatted maximum time after game creation during which a game can be challenged.
      values.maxChallengeDuration_fmt:
+        "3d 12h"
+++ description: Formatted maximum time after a challenge during which the proposal can be proven.
      values.maxProveDuration_fmt:
+        "1d"
      fieldMeta.maxChallengeDuration_fmt:
+        {"description":"Formatted maximum time after game creation during which a game can be challenged."}
      fieldMeta.maxProveDuration_fmt:
+        {"description":"Formatted maximum time after a challenge during which the proposal can be proven."}
    }
```

Generated with discovered.json: 0x3317554f8eaea96965fb655c6e55ddebac9dc83b

# Diff at Tue, 30 Jun 2026 20:24:39 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6a4cf0104ece715f88d9597c7e158a2841e88fd block: 1781176085
- current timestamp: 1781176085

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1781176085 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42.
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

Generated with discovered.json: 0x81d7690decaa79791e524fbd949d3190192f415e

# Diff at Thu, 11 Jun 2026 11:09:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@91b2eba1ff9c1c8341d0eaf6594dac4179405ef6 block: 1777038237
- current timestamp: 1781176085

## Description

OPSuccinct fault-proof upgrade to `celo/v2.1.0` (SP1 Hypercube).

The respected dispute game implementation (game type 42) was swapped on the
DisputeGameFactory from `0xE7bd695…` to a new `0xfF1caC738…`,
rotating the program verification keys:
- aggregationVkey: `0x004f4bbc…0377` -> `0x00b04647…4be4`
- rangeVkeyCommitment: `0x1fffeb5a…7c2c` -> `0x1dd60be4…5c94`

Both new vkeys reproduce from the `celo/v2.1.0` source (verified; steps in common/programHashes.ts).
On-chain game code change is small and confined to anchoring:
the starting output root now reads `ANCHOR_STATE_REGISTRY.getAnchorRoot()` instead of the deprecated
`anchors(GAME_TYPE)`, and a new invariant requires a parent game's L2 block to be ahead of the anchor
(handles game-type-switch / retirement recovery; prevents duplicate or stale-parent games). The proof
system and proposer/challenger access control are unchanged.
diff: https://disco.l2beat.com/diff/eth:0xE7bd695d6A17970A2D9dB55cfeF7F2024d630aE1/eth:0xfF1caC738a5263736AF258e4b3D6a4970C6351FF

SystemConfig minBaseFee raised 0.1 -> 0.2 gwei.

Routine shared OP governance rotations (not Celo-specific, tracked across OP Stack chains):
- DeputyPauseModule deputy: `0x352f1de…` -> `0x2fA1503…`. Scheduled key hygiene.
- OpFoundationUpgradeSafe member[6]: `0xc222ab08…` -> `0xa2A58E31…`. Member rotated.
- Optimism Security Council member[12]: `0x9282722…` -> `0xcbC7dCe…`. Member rotated.

## Watched changes

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      description:
-        "Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module."
+        "Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module."
      values.deputy:
-        "eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
+        "eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c"
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      values.$members.6:
-        "eth:0xc222ab08333109243B1f4E2a80e3D0A190714AB5"
+        "eth:0xa2A58E31C03C59e34ab4d996d811DA0C035BfDea"
    }
```

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.minBaseFee:
-        100000000000
+        200000000000
    }
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) [GnosisSafe] {
    +++ description: None
      values.$members.12:
-        "eth:0x92827223f6b397CE9F208eE352bacA710765cACb"
+        "eth:0xcbC7dCeb857F0b25523618cCa0A03c419a6d7eA6"
    }
```

```diff
-   Status: DELETED
    contract OPSuccinctFaultDisputeGame (eth:0xE7bd695d6A17970A2D9dB55cfeF7F2024d630aE1) [succinct/OPSuccinct/OPSuccinctFaultDisputeGame]
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game42:
-        "eth:0xE7bd695d6A17970A2D9dB55cfeF7F2024d630aE1"
+        "eth:0xfF1caC738a5263736AF258e4b3D6a4970C6351FF"
    }
```

```diff
+   Status: CREATED
    contract OPSuccinctFaultDisputeGame (eth:0xfF1caC738a5263736AF258e4b3D6a4970C6351FF) [succinct/OPSuccinct/OPSuccinctFaultDisputeGame]
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

## Source code changes

```diff
.../OPSuccinctFaultDisputeGame.sol                      | 17 +++++++++++++----
 1 file changed, 13 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0xd6730e8ba3571bc547007e55c3c8829f07bbd9ba

# Diff at Tue, 09 Jun 2026 12:43:32 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1777038237
- current timestamp: 1777038237

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777038237 (main branch discovery), not current.

```diff
    contract Optimism Guardian Multisig (eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) [GnosisSafe] {
    +++ description: None
      directlyReceivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      directlyReceivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    EOA  (eth:0x0B7de3F505AD7Fc9b38207CD8E2Adc7a604BFe62) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.0.permission:
-        "propose"
+        "interact"
    }
```

```diff
    EOA  (eth:0x0cd08c7f7A96AA9635f761b49216B9eA74C5cA60) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    EOA  (eth:0x53E8EEAAE0731CCc888513695eC1Bd792ec975Ca) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x56966549e0953e8d6E17Fcd3278b003d81f58cA8) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x7247204E46B381149d99acF88b318713fE12c32f) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x77E831A0A6a680335BB54937E085fF625dfE3f6F) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x79D14553D6B3484F5612272B43c219A882415d33) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.0.permission:
-        "propose"
+        "interact"
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) [gnosisSafeModules/SaferSafes] {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    EOA  (eth:0xc6E6836CaCB6fF0a843050DB7F64bb2ab864C463) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xe4ce4999b1C4C60C384AC96f370F00796ae9eC78) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

Generated with discovered.json: 0xbd21cc5cfa33526df047419ddf800f703b567c44

# Diff at Thu, 04 Jun 2026 17:39:03 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1777038237
- current timestamp: 1777038237

## Description

New game name (aggregateVerifier) added to portal.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777038237 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42.
      usedTypes.0.arg.621:
+        "AggregateVerifier"
    }
```

Generated with discovered.json: 0xd168b645a93608ec49545d4b3d93c2a304577e65

# Diff at Tue, 19 May 2026 11:27:14 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1d630d9c64f2d9431ff75a101bb6e0338cdffc9e block: 1777038237
- current timestamp: 1777038237

## Description

All shapes have to be defined on an implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777038237 (main branch discovery), not current.

```diff
    EOA  (eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      name:
-        "Optimism EOA 1"
    }
```

Generated with discovered.json: 0x3732dbc8e83d77670b40d3a445e235e402992d02

# Diff at Fri, 08 May 2026 07:51:12 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777038237
- current timestamp: 1777038237

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777038237 (main branch discovery), not current.

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      sourceHashes.0:
-        "0x3ffef9f4f4cd24743e4612a4c1011ca13c0b983c52bbe8f4a6d40a58e5eeae42"
+        "0x2844ea9f19c8d87b0e033bd0b25983f2503dcc86aceaacbf4785f0f2507f2278"
    }
```

```diff
    contract Optimism Guardian Multisig (eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x9db9942f58670bab2d2f04cd659483dd804b63208c5c83a704972a47b551b85e"
+        "0x95cab01520951dfeea5b263c4a895ff1f547de882c618621b670a6b69ef1c08d"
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
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) [gnosisSafeModules/LivenessGuard] {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      sourceHashes.0:
-        "0xe771f3d1c51456e08e2c93a904b12010870dc4fa79ee82e4bc90433557931f05"
+        "0xe2e33569583c3b0a8186c653cba56130fb30cb26c95500065a6394824546cc2e"
    }
```

```diff
    contract CeloSuperchainConfig (eth:0x25035d2233d099f0BA710ca1e5a3834842870C66) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0x6adf60d6597198813da3e966b64fc439713c0882361ff9683309e7ae89db4aaf"
+        "0x463ca41187306b8ab127bfcef93a737fc34ce6ce6ec920516521e3f6af902c68"
    }
```

```diff
    contract FaultDisputeGame (eth:0x25Bd434Aa96EE31D6661c89CF4290281f1ed856F) [opstack/FaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      sourceHashes.0:
-        "0xefd91bf99438f1ea2fe19cfde2bbab3aefd64672f541c2fa58e9463384b2338d"
+        "0x1dbd21b456d1b37140889b5d2cb2b29169a45399e0e738ea644ee1aa4c610231"
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      sourceHashes.0:
-        "0xc651adcd746b8794c5b6c418aeb146f1b13b207cc9d2712ba66a42bd4b29af37"
+        "0xf67f0dc1760fe9589909a16bfef47f76d6dfa71427e034d759a3d8da88a42645"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x3C519816C5BdC0a0199147594F83feD4F5847f13) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x75cd470a9d1c1afc343b599b1c14731f55bb36fe8a4e844ddb88a0b791918795"
+        "0x1f65fda230b6d0df44e466b06418b2e12a401ef82c07521ad18d2f4ae6c70fb2"
    }
```

```diff
    contract CeloProxyAdminOwner (eth:0x4092A77bAF58fef0309452cEaCb09221e556E112) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract SuperchainProxyAdminOwner (eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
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
    contract OptimismMintableERC20Factory (eth:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x25bad2bdb7df4347412a48e271dea1489299460192b43b8ca52ed191b4940992"
+        "0xa89e0f90e0c290b71f9211dae49c0d75e48970756e68e4a17c4d8228c05b02c1"
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      sourceHashes.0:
-        "0x6d8659eec5f14dbbacd2c5fb2ebcfab040b98237fc8ea869b3317a9e425da7bf"
+        "0xd3119ff100b38f6dbd66a573658509c10d6ddd7ab9dd522bd3401928062b128f"
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xec811d054ae19d6bf9a5a9be07ae9ec060a10d411e1cd81528489e4450a5e313"
+        "0x6e1e3b6b40da8eed7633cfa50191a5d541fa6bd224747838df2b27e7a3b04538"
    }
```

```diff
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      sourceHashes.0:
-        "0x8a1f2f8a442ecce12d0692b2117333692fe151bb272cd1e8b2f92ec437bf8d9c"
+        "0xe1cb8acc21214c3652ccc33caf9aca78a1e818c7cba5652c17c9d1a67bce341b"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      sourceHashes.1:
-        "0x1601463fd2e47d8994c28a90b556c6933f38e8685214f702dc41a5ae08d9787c"
+        "0xf808a203af41f7932eb8e39985e56a7c75c940a260fb17d76d1003a3793281b5"
    }
```

```diff
    contract DelayedWETH (eth:0x91FA5B653aFe81A79890A93ad83768A04cc011b4) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x6ad951c662b7a889a64dd91252b0b8bc9694fd4df15a08bdec6693673a44dda1"
+        "0xee6bf3279fe5b849ed7e945391e2f05982b56336bdd0c0764e365d9efe3a70b9"
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      sourceHashes.1:
-        "0x53a6b3db7f270298025bbfef7f6c77b420a9808341212fa9cf54a5e157a18567"
+        "0x5fb525d1572fb90d060d122143b915059cbff39e0298b345857fd4267d7f6b28"
    }
```

```diff
    contract L1StandardBridge (eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xf687ceb2d3a3ac5806864ef0c440ed6639eb8570b227e7bdb1748d7d24be0d18"
+        "0x2f71a86ad989b3b5efd695a7666a2879c8445e5cbc806096a1a047495f657e90"
    }
```

```diff
    contract Celo cLabs Multisig (eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xa83a2E8595b602aD98C928E9cD123c0E05C84FD9) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x284eddae8c2726c3558d3ce1656fcd222947612b13d4d440519d6a82fc68acec"
+        "0x23375b62bc80656613e6e37217856dbef4aa805d14edc5827ca5e26e87cf4af4"
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) [gnosisSafeModules/SaferSafes] {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
      sourceHashes.0:
-        "0x037b17d0072b90906969c37097eb5ed525df21e4a27ba101d5b0b5de87e66dd7"
+        "0xf3c2f517bc8bfc612fa686bea9f5a85b983b23a9d407b3a4fd3c0f18fc824469"
    }
```

```diff
    contract Celo Security Council (eth:0xC03172263409584f7860C25B6eB4985f0f6F4636) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [shared-sp1/SP1Verifier] {
    +++ description: None
      sourceHashes.0:
-        "0x68780a934a8768b2f68bc94eca4854522d61b8d14187d1dd49909153c10066c7"
+        "0x841e49c8753878bb522d9e0f0d5276aa39929d0cb7d6bd23ca0d5032537b8536"
    }
```

```diff
    contract OptimismPortal2 (eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42.
      sourceHashes.1:
-        "0x2747309564448749b20795c515708ee56536208ae4dadd4096a4819135b2b71f"
+        "0x73aba8dc2f3cfb0ca416668b33fb2b09f25714614c60c8591b1dbd1abe3454c9"
    }
```

```diff
    contract DelayedWETH (eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x6ad951c662b7a889a64dd91252b0b8bc9694fd4df15a08bdec6693673a44dda1"
+        "0xee6bf3279fe5b849ed7e945391e2f05982b56336bdd0c0764e365d9efe3a70b9"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract Safe (eth:0xD1C635987B6Aa287361d08C6461491Fa9df087f2) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract OPSuccinctFaultDisputeGame (eth:0xE7bd695d6A17970A2D9dB55cfeF7F2024d630aE1) [succinct/OPSuccinct/OPSuccinctFaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      sourceHashes.0:
-        "0xf7e6253e33073d03e58dd85db83b34b568e76fe6b4e84c838357ac993d91bf1e"
+        "0x6ee63fad782cceddadfaea5bec5034e5650b11c28070d4ece5dd60daede8f636"
    }
```

```diff
    contract AccessManager (eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816) [succinct/OPSuccinct/AccessManager] {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      sourceHashes.0:
-        "0x5328680aaf3216187a64073bdff9a69e374be581a9be8dc3ec9851276d36ae7e"
+        "0x25e2fd33e56e0f2487c10c9735c4420e3cb4ea27e35fc796bafcc4c8a84569e6"
    }
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x19f3f7c7ee3977705261bfb86f826d5f97b885796f2246be7cc3e815c3e95dca"
+        "0x7daf6049672fd2ab7dc8dd3b6287e1d0a40958346c5e2857c4616a73dcac4da6"
    }
```

Generated with discovered.json: 0x5420cd7ffecd267107f9e76e75917b2341ebc217

# Diff at Tue, 05 May 2026 10:22:03 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777038237
- current timestamp: 1777038237

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777038237 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
+        "eth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract Celo native asset Token (eth:0x057898f3C43F129a17517B9056D23851F124b19f) {
    +++ description: None
      deployerAddress:
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
    }
```

```diff
    contract Optimism Guardian Multisig (eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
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
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract CeloSuperchainConfig (eth:0x25035d2233d099f0BA710ca1e5a3834842870C66) {
    +++ description: None
      deployerAddress:
+        "eth:0x95FFAC468e37DdeEF407FfEf18f0cC9E86D8f13B"
    }
```

```diff
    contract FaultDisputeGame (eth:0x25Bd434Aa96EE31D6661c89CF4290281f1ed856F) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      deployerAddress:
+        "eth:0x95FFAC468e37DdeEF407FfEf18f0cC9E86D8f13B"
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      deployerAddress:
+        "eth:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x3C519816C5BdC0a0199147594F83feD4F5847f13) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
    }
```

```diff
    contract CeloProxyAdminOwner (eth:0x4092A77bAF58fef0309452cEaCb09221e556E112) {
    +++ description: None
      deployerAddress:
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      deployerAddress:
+        "eth:0x354F3f4ECdcA5E0A7acE08d71348cdC1Dab48960"
    }
```

```diff
    contract AddressManager (eth:0x55093104b76FAA602F9d6c35A5FFF576bE78d753) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
    }
```

```diff
    contract SuperchainProxyAdminOwner (eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      deployerAddress:
+        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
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
    contract OptimismMintableERC20Factory (eth:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) {
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract ProxyAdmin (eth:0x783A434532Ee94667979213af1711505E8bFE374) {
    +++ description: None
      deployerAddress:
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      deployerAddress:
+        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
    }
```

```diff
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      deployerAddress:
+        "eth:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      deployerAddress:
+        "eth:0x95FFAC468e37DdeEF407FfEf18f0cC9E86D8f13B"
    }
```

```diff
    contract DelayedWETH (eth:0x91FA5B653aFe81A79890A93ad83768A04cc011b4) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
+        "eth:0x95FFAC468e37DdeEF407FfEf18f0cC9E86D8f13B"
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract L1StandardBridge (eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
    }
```

```diff
    contract Celo cLabs Multisig (eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d) {
    +++ description: None
      deployerAddress:
+        "eth:0xc6Fb0976Cadf6FE320c278a41dE18C721B88d5E7"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xa83a2E8595b602aD98C928E9cD123c0E05C84FD9) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
+        "eth:0x95FFAC468e37DdeEF407FfEf18f0cC9E86D8f13B"
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract Celo Security Council (eth:0xC03172263409584f7860C25B6eB4985f0f6F4636) {
    +++ description: None
      deployerAddress:
+        "eth:0xc6Fb0976Cadf6FE320c278a41dE18C721B88d5E7"
    }
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      deployerAddress:
+        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) {
    +++ description: None
      deployerAddress:
+        "eth:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
    }
```

```diff
    contract OptimismPortal2 (eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42.
      deployerAddress:
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
    }
```

```diff
    contract DelayedWETH (eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
+        "eth:0x95FFAC468e37DdeEF407FfEf18f0cC9E86D8f13B"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      deployerAddress:
+        "eth:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
    }
```

```diff
    contract Safe (eth:0xD1C635987B6Aa287361d08C6461491Fa9df087f2) {
    +++ description: None
      deployerAddress:
+        "eth:0x56fD3F2bEE130e9867942D0F463a16fBE49B8d81"
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x9996571372066A1545D3435C6935e3F9593A7eF5"
    }
```

```diff
    contract OPSuccinctFaultDisputeGame (eth:0xE7bd695d6A17970A2D9dB55cfeF7F2024d630aE1) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      deployerAddress:
+        "eth:0x95FFAC468e37DdeEF407FfEf18f0cC9E86D8f13B"
    }
```

```diff
    contract AccessManager (eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816) {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      deployerAddress:
+        "eth:0x95FFAC468e37DdeEF407FfEf18f0cC9E86D8f13B"
    }
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
    }
```

Generated with discovered.json: 0xcf72f3ec623e57cabbc3e0818c74c522c166ae8d

# Diff at Fri, 24 Apr 2026 13:45:17 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bbeac755425cc0dab000cb7f8f3fa390682be9b7 block: 1776433625
- current timestamp: 1777038237

## Description

SystemConfig minBaseFee raised from 50 gwei to 100 gwei.

## Watched changes

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.minBaseFee:
-        50000000000
+        100000000000
    }
```

Generated with discovered.json: 0x9627ed09d51a483f5ca4bb2f1c17695020f8a249

# Diff at Fri, 17 Apr 2026 13:48:17 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bc806ac97299cdb9b08b4527d848aa09ff20f09c block: 1776331734
- current timestamp: 1776433625

## Description

New SP1 Hypercube Plonk v6.1.0 verifier (0xc3c6dDD) registered in SP1VerifierGateway with selector 0x5a093a2f. Added to `activeVerifiers` and `allVerifiers`; SP1 proofs using this selector are now routed to the new contract. The verifier is the canonical Succinct deployment at that address on Ethereum mainnet (V6_1_0_SP1_VERIFIER_PLONK). Registered in sp1hypercube catalog.

## Watched changes

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
      values.activeVerifiers.2:
+        {"selector":"0x5a093a2f","verifier":"eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}
+++ description: All verifiers that were ever routed to by this gateway.
      values.allVerifiers.11:
+        {"selector":"0x5a093a2f","verifier":"eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A)
    +++ description: None
```

## Source code changes

```diff
...:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A.sol | 1421 ++++++++++++++++++++
 1 file changed, 1421 insertions(+)
```

Generated with discovered.json: 0xb08f85afcb83dae4f26e9f51b6aaca522de385c1

# Diff at Thu, 16 Apr 2026 09:31:01 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@dbe59fab54b844bd6d80a91ca8129ddbc1292028 block: 1775980180
- current timestamp: 1776331734

## Description

SystemConfig minBaseFee raised from 25 gwei to 50 gwei. AccessManager (OPSuccinct proposer/challenger access control) owner transferred from an EIP-7702 delegator EOA (0x95FFAC, now deleted from discovery) to the Celo cLabs Multisig (0x9Eb44D).

## Watched changes

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.minBaseFee:
-        25000000000
+        50000000000
    }
```

```diff
-   Status: DELETED
    EOA  (eth:0x95FFAC468e37DdeEF407FfEf18f0cC9E86D8f13B)
    +++ description: None
```

```diff
    contract AccessManager (eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816) {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      values.owner:
-        "eth:0x95FFAC468e37DdeEF407FfEf18f0cC9E86D8f13B"
+        "eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d"
    }
```

Generated with discovered.json: 0x82014727093a84a11e1570925ed58d2d755c1063

# Diff at Sun, 12 Apr 2026 07:50:49 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@4d0af4fe89d4d4973bad92299c5e52a23c8673da block: 1775057323
- current timestamp: 1775980180

## Description

Celo's first OPSuccinct game resolved and became the AnchorStateRegistry anchor. The standard `post13` template calls Cannon-specific functions (`vm()`, `oracle()`, `weth()`, `absolutePrestate()`, `challengePeriod()`) on `anchorGame` — these revert on OPSuccinct games. New template variant `opstack/AnchorStateRegistry_post13_opsuccinct` omits those fields while keeping everything else.

Cannon vs OPSuccinct game (for reference): [diff](https://disco.l2beat.com/diff/eth:0x25Bd434Aa96EE31D6661c89CF4290281f1ed856F/eth:0xE7bd695d6A17970A2D9dB55cfeF7F2024d630aE1)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775057323 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      template:
-        "opstack/AnchorStateRegistry_post13"
+        "opstack/AnchorStateRegistry_post13_opsuccinct"
      description:
-        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the 42."
+        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game)."
      values.absolutePrestateFromGame:
-        "eth:0x0000000000000000000000000000000000000000"
      values.challengePeriodFromOracle:
-        "eth:0x0000000000000000000000000000000000000000"
      values.oracleFromVm:
-        "eth:0x0000000000000000000000000000000000000000"
      values.RespectedGameString:
-        42
+        "OPSuccinctFaultDisputeGame"
      values.vmFromGame:
-        "eth:0x0000000000000000000000000000000000000000"
      values.wethFromGame:
-        "eth:0x0000000000000000000000000000000000000000"
      usedTypes.0.arg.42:
+        "OPSuccinctFaultDisputeGame"
    }
```

Generated with discovered.json: 0xd11be2c6ff76366ccec43a0489bf9f0f39f3e393

# Diff at Wed, 01 Apr 2026 15:29:57 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@f7ea9128001c4f5cbcec9e8c1da7ffb72aff3ffe block: 1774433146
- current timestamp: 1775057323

## Description

Major upgrade to op-contracts v5.x. Two-phase upgrade executed on 2026-03-31.

OptimismPortal2 v3.14→v5.1.1, SystemConfig v2.5→v3.11, L1CrossDomainMessenger v2.6→v2.11, L1StandardBridge v2.3→v2.8, L1ERC721Bridge v2.4→v2.9, DisputeGameFactory v1.0.1→v1.3.
SuperchainConfigLocal replaced by CeloSuperchainConfig - all contracts now reference the new local superchain config (0x25035d).
Guardian changed to Celo cLabs Multisig (0x9Eb44D). SystemConfig maximumGasLimit increased from 200M to 500M.
New AnchorStateRegistry, DelayedWETH contracts, and redeployed dispute game implementations (FaultDisputeGame, PermissionedDisputeGame, OPSuccinctFaultDisputeGame). New MIPS64 contract.

OptimismPortal2: [diff](https://disco.l2beat.com/diff/eth:0x215A5fF85308A72A772F09B520dA71D3520e9aC7/eth:0x2c431080Fc733E259654f3b91E39468d9A85Ac9b)
SystemConfig: [diff](https://disco.l2beat.com/diff/eth:0x9c61C5a8FF9408B83ac92571278550097A9d2BB5/eth:0xe5Dc3C0a3489b81A6F3AE3bB49bF9CcBFB85a3dB)
L1CrossDomainMessenger: [diff](https://disco.l2beat.com/diff/eth:0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212/eth:0xE45D2d835d0b2D3C7f4fEe1eaa19A068d0ba8A88)
L1StandardBridge: [diff](https://disco.l2beat.com/diff/eth:0x28841965B26d41304905A836Da5C0921DA7dBB84/eth:0xfA707F45A23370d9154AF4457401274E38FA2d8A)
L1ERC721Bridge: [diff](https://disco.l2beat.com/diff/eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013/eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9)
DisputeGameFactory: [diff](https://disco.l2beat.com/diff/eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0/eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50)
OptimismMintableERC20Factory: [diff](https://disco.l2beat.com/diff/eth:0x5493f4677A186f64805fe7317D6993ba4863988F/eth:0x149BD036f5F57D0FF4b5F102C9d46E3c0EB2C016)
MIPS (MIPS32→MIPS64): [diff](https://disco.l2beat.com/diff/eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a/eth:0x6463dEE3828677F6270d83d45408044fc5eDB908)
FaultDisputeGame: [diff](https://disco.l2beat.com/diff/eth:0xcc744008aD3306a716fED303b0A6eA5b5d0690a5/eth:0x25Bd434Aa96EE31D6661c89CF4290281f1ed856F)
PermissionedDisputeGame: [diff](https://disco.l2beat.com/diff/eth:0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02/eth:0xa83a2E8595b602aD98C928E9cD123c0E05C84FD9)
OPSuccinctFaultDisputeGame: [diff](https://disco.l2beat.com/diff/eth:0xc5bd131ceAEb72F15C66418bc2668332AB99DE37/eth:0xE7bd695d6A17970A2D9dB55cfeF7F2024d630aE1)

## Watched changes

```diff
    contract L1CrossDomainMessenger (eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x6831ab5545aca99fd05c64f6718bff61dc5cbdb7d5b248257ea6e95a132024c3"
+        "0x9db9942f58670bab2d2f04cd659483dd804b63208c5c83a704972a47b551b85e"
      values.$implementation:
-        "eth:0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212"
+        "eth:0xE45D2d835d0b2D3C7f4fEe1eaa19A068d0ba8A88"
      values.$pastUpgrades.3:
+        ["2026-03-31T07:05:23.000Z","0x66a97a8a6934d37b3ed077e788fb02fbce53e02ad7d95d3159ba6347ede395c8",["eth:0xA183A771B6c5F6e88cd351bBDC40E1ECD4521Cad"]]
      values.$pastUpgrades.4:
+        ["2026-03-31T07:08:11.000Z","0xce8f5d953104dbe1a793fdcf76a16290f1c8765f87fcef729c2ad7e2e95a07dc",["eth:0xE45D2d835d0b2D3C7f4fEe1eaa19A068d0ba8A88"]]
      values.$upgradeCount:
-        3
+        5
      values.superchainConfig:
-        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0x25035d2233d099f0BA710ca1e5a3834842870C66"
      values.version:
-        "2.6.0"
+        "2.11.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.proxyAdminOwner:
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      implementationNames.eth:0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xE45D2d835d0b2D3C7f4fEe1eaa19A068d0ba8A88:
+        "L1CrossDomainMessenger"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract L1ERC721Bridge (eth:0x3C519816C5BdC0a0199147594F83feD4F5847f13) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
+        "0x75cd470a9d1c1afc343b599b1c14731f55bb36fe8a4e844ddb88a0b791918795"
      values.$implementation:
-        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
+        "eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"
      values.$pastUpgrades.3:
+        ["2026-03-31T07:05:23.000Z","0x66a97a8a6934d37b3ed077e788fb02fbce53e02ad7d95d3159ba6347ede395c8",["eth:0x7f1d12fB2911EB095278085f721e644C1f675696"]]
      values.$pastUpgrades.4:
+        ["2026-03-31T07:08:11.000Z","0xce8f5d953104dbe1a793fdcf76a16290f1c8765f87fcef729c2ad7e2e95a07dc",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$upgradeCount:
-        3
+        5
      values.superchainConfig:
-        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0x25035d2233d099f0BA710ca1e5a3834842870C66"
      values.version:
-        "2.4.0"
+        "2.9.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.proxyAdminOwner:
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      values.systemConfig:
+        "eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
      implementationNames.eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
-        "L1ERC721Bridge"
      implementationNames.eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9:
+        "L1ERC721Bridge"
    }
```

```diff
    contract CeloProxyAdminOwner (eth:0x4092A77bAF58fef0309452cEaCb09221e556E112) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","role":".owner"}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a","description":"can pull funds from the contract in case of emergency.","role":".owner"}
      receivedPermissions.3:
+        {"permission":"upgrade","from":"eth:0x25035d2233d099f0BA710ca1e5a3834842870C66","role":"admin","via":[{"address":"eth:0x783A434532Ee94667979213af1711505E8bFE374"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d","role":"admin","via":[{"address":"eth:0x783A434532Ee94667979213af1711505E8bFE374"}]}
      receivedPermissions.8.from:
-        "eth:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
+        "eth:0x91FA5B653aFe81A79890A93ad83768A04cc011b4"
      receivedPermissions.10:
-        {"permission":"upgrade","from":"eth:0x9F18D91949731E766f294A14027bBFE8F28328CC","role":"admin","via":[{"address":"eth:0x783A434532Ee94667979213af1711505E8bFE374"}]}
      receivedPermissions.11:
-        {"permission":"upgrade","from":"eth:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a","role":"admin","via":[{"address":"eth:0x783A434532Ee94667979213af1711505E8bFE374"}]}
      receivedPermissions.12:
-        {"permission":"upgrade","from":"eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33","role":"admin","via":[{"address":"eth:0x783A434532Ee94667979213af1711505E8bFE374"}]}
      receivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552","role":"admin","via":[{"address":"eth:0x783A434532Ee94667979213af1711505E8bFE374"}]}
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
+        "0x25bad2bdb7df4347412a48e271dea1489299460192b43b8ca52ed191b4940992"
      values.$implementation:
-        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
+        "eth:0x149BD036f5F57D0FF4b5F102C9d46E3c0EB2C016"
      values.$pastUpgrades.2:
+        ["2026-03-31T07:08:11.000Z","0xce8f5d953104dbe1a793fdcf76a16290f1c8765f87fcef729c2ad7e2e95a07dc",["eth:0x149BD036f5F57D0FF4b5F102C9d46E3c0EB2C016"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "1.10.1"
+        "1.10.2"
      implementationNames.eth:0x5493f4677A186f64805fe7317D6993ba4863988F:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x149BD036f5F57D0FF4b5F102C9d46E3c0EB2C016:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract ProxyAdmin (eth:0x783A434532Ee94667979213af1711505E8bFE374) {
    +++ description: None
      directlyReceivedPermissions.3:
+        {"permission":"upgrade","from":"eth:0x25035d2233d099f0BA710ca1e5a3834842870C66","role":"admin"}
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d","role":"admin"}
      directlyReceivedPermissions.6.from:
-        "eth:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
+        "eth:0x91FA5B653aFe81A79890A93ad83768A04cc011b4"
      directlyReceivedPermissions.8:
-        {"permission":"upgrade","from":"eth:0x9F18D91949731E766f294A14027bBFE8F28328CC","role":"admin"}
      directlyReceivedPermissions.9:
-        {"permission":"upgrade","from":"eth:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a","role":"admin"}
      directlyReceivedPermissions.10:
-        {"permission":"upgrade","from":"eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33","role":"admin"}
      directlyReceivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552","role":"admin"}
    }
```

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x91eb7a11bc6b22871adb21c12699c6d110b59393d358aa82559927584f1bf804"
+        "0xec811d054ae19d6bf9a5a9be07ae9ec060a10d411e1cd81528489e4450a5e313"
      values.$implementation:
-        "eth:0x9c61C5a8FF9408B83ac92571278550097A9d2BB5"
+        "eth:0xe5Dc3C0a3489b81A6F3AE3bB49bF9CcBFB85a3dB"
      values.$pastUpgrades.3:
+        ["2026-03-31T07:05:23.000Z","0x66a97a8a6934d37b3ed077e788fb02fbce53e02ad7d95d3159ba6347ede395c8",["eth:0xa9c79551eA70D311f5153a27Cba12396e5128b9c"]]
      values.$pastUpgrades.4:
+        ["2026-03-31T07:08:11.000Z","0xce8f5d953104dbe1a793fdcf76a16290f1c8765f87fcef729c2ad7e2e95a07dc",["eth:0xe5Dc3C0a3489b81A6F3AE3bB49bF9CcBFB85a3dB"]]
      values.$upgradeCount:
-        3
+        5
      values.DISPUTE_GAME_FACTORY_SLOT:
-        "0x52322a25d9f59ea17656545543306b7aef62bc0cc53a0e65ccfa0c75b97aa906"
      values.getAddresses.disputeGameFactory:
-        "eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
      values.maximumGasLimit:
-        200000000
+        500000000
      values.opStackDA.isUsingEigenDA:
-        "v2"
+        "v3"
      values.owner:
-        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
+        "eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d"
      values.version:
-        "2.5.0"
+        "3.11.0"
      values.daFootprintGasScalar:
+        1
      values.guardian:
+        "eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d"
      values.initVersion:
+        3
      values.l2ChainId:
+        42220
      values.minBaseFee:
+        25000000000
      values.paused:
+        false
      values.proxyAdmin:
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.proxyAdminOwner:
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      values.superchainConfig:
+        "eth:0x25035d2233d099f0BA710ca1e5a3834842870C66"
      implementationNames.eth:0x9c61C5a8FF9408B83ac92571278550097A9d2BB5:
-        "SystemConfig"
      implementationNames.eth:0xe5Dc3C0a3489b81A6F3AE3bB49bF9CcBFB85a3dB:
+        "SystemConfig"
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33","description":"act as an override that pauses the SuperchainConfigLocal.","role":".superchainConfig","condition":"if the (global) eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C is paused."}]
    }
```

```diff
-   Status: DELETED
    contract DelayedWETH (eth:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    contract L1StandardBridge (eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xcc038053dba84fe88b91f9062f3927165798c810fed5cb953c2045de301daf95"
+        "0xf687ceb2d3a3ac5806864ef0c440ed6639eb8570b227e7bdb1748d7d24be0d18"
      values.$implementation:
-        "eth:0x28841965B26d41304905A836Da5C0921DA7dBB84"
+        "eth:0xfA707F45A23370d9154AF4457401274E38FA2d8A"
      values.superchainConfig:
-        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0x25035d2233d099f0BA710ca1e5a3834842870C66"
      values.version:
-        "2.3.0"
+        "2.8.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.proxyAdminOwner:
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      implementationNames.eth:0x28841965B26d41304905A836Da5C0921DA7dBB84:
-        "L1StandardBridge"
      implementationNames.eth:0xfA707F45A23370d9154AF4457401274E38FA2d8A:
+        "L1StandardBridge"
    }
```

```diff
    contract Celo cLabs Multisig (eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","role":".owner"}]
    }
```

```diff
-   Status: DELETED
    contract AnchorStateRegistry (eth:0x9F18D91949731E766f294A14027bBFE8F28328CC)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
-   Status: DELETED
    contract DelayedWETH (eth:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
-   Status: DELETED
    contract SuperchainConfigLocal (eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33)
    +++ description: A local contract acting as source of truth for the paused status and the guardian role for the local chain.
```

```diff
-   Status: DELETED
    contract MIPS (eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
-   Status: DELETED
    contract OPSuccinctFaultDisputeGame (eth:0xc5bd131ceAEb72F15C66418bc2668332AB99DE37)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
    contract OptimismPortal2 (eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42.
      sourceHashes.1:
-        "0x61779e0cf81852e74f9420c1500237e5c588b39f95b03369daca20d2e624b741"
+        "0x2747309564448749b20795c515708ee56536208ae4dadd4096a4819135b2b71f"
      values.$implementation:
-        "eth:0x215A5fF85308A72A772F09B520dA71D3520e9aC7"
+        "eth:0x2c431080Fc733E259654f3b91E39468d9A85Ac9b"
      values.$pastUpgrades.4:
+        ["2026-03-31T07:05:23.000Z","0x66a97a8a6934d37b3ed077e788fb02fbce53e02ad7d95d3159ba6347ede395c8",["eth:0x661DfA933f77148Dc8d84b06646a2868D7ae5DeB"]]
      values.$pastUpgrades.5:
+        ["2026-03-31T07:08:11.000Z","0xce8f5d953104dbe1a793fdcf76a16290f1c8765f87fcef729c2ad7e2e95a07dc",["eth:0x2c431080Fc733E259654f3b91E39468d9A85Ac9b"]]
      values.$upgradeCount:
-        4
+        6
      values.guardian:
-        "eth:0x6E226fa22e5F19363d231D3FA048aaBa73CC1f47"
+        "eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d"
      values.respectedGameTypeUpdatedAt:
-        1741879583
+        1774940723
      values.superchainConfig:
-        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0x25035d2233d099f0BA710ca1e5a3834842870C66"
      values.version:
-        "3.14.0"
+        "5.1.1"
      values.anchorStateRegistry:
+        "eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d"
      values.ethLockbox:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.proxyAdminOwner:
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      implementationNames.eth:0x215A5fF85308A72A772F09B520dA71D3520e9aC7:
-        "OptimismPortal2"
      implementationNames.eth:0x2c431080Fc733E259654f3b91E39468d9A85Ac9b:
+        "OptimismPortal2"
    }
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (eth:0xcc744008aD3306a716fED303b0A6eA5b5d0690a5)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x85ca17941ef36ac6b28a4f8f89803d0d41ef419c47586dcd3acdb47ee9617285"
+        "0x19f3f7c7ee3977705261bfb86f826d5f97b885796f2246be7cc3e815c3e95dca"
      values.$implementation:
-        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
+        "eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"
      values.$pastUpgrades.2:
+        ["2026-03-31T07:05:23.000Z","0x66a97a8a6934d37b3ed077e788fb02fbce53e02ad7d95d3159ba6347ede395c8",["eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"]]
      values.$pastUpgrades.3:
+        ["2026-03-31T07:08:11.000Z","0xce8f5d953104dbe1a793fdcf76a16290f1c8765f87fcef729c2ad7e2e95a07dc",["eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"]]
      values.$upgradeCount:
-        2
+        4
+++ severity: HIGH
      values.game42:
-        "eth:0xc5bd131ceAEb72F15C66418bc2668332AB99DE37"
+        "eth:0xE7bd695d6A17970A2D9dB55cfeF7F2024d630aE1"
+++ severity: HIGH
      values.gameImpls.0:
-        "eth:0xcc744008aD3306a716fED303b0A6eA5b5d0690a5"
+        "eth:0x25Bd434Aa96EE31D6661c89CF4290281f1ed856F"
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02"
+        "eth:0xa83a2E8595b602aD98C928E9cD123c0E05C84FD9"
      values.permissionedGameArgs:
-        "EXPECT_REVERT"
+        "0x"
      values.version:
-        "1.0.1"
+        "1.3.0"
      values.initVersion:
+        1
      values.proxyAdmin:
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.proxyAdminOwner:
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      implementationNames.eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
-        "DisputeGameFactory"
      implementationNames.eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50:
+        "DisputeGameFactory"
    }
```

```diff
+   Status: CREATED
    contract CeloSuperchainConfig (eth:0x25035d2233d099f0BA710ca1e5a3834842870C66)
    +++ description: None
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (eth:0x25Bd434Aa96EE31D6661c89CF4290281f1ed856F)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0x8fE58d2168b5412Cf1Bd212cE6137f8b7300222d)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the 42.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x91FA5B653aFe81A79890A93ad83768A04cc011b4)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xa83a2E8595b602aD98C928E9cD123c0E05C84FD9)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0xC700d16428cF5Bfa71D91E66fA54Fc11A73f2552)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract OPSuccinctFaultDisputeGame (eth:0xE7bd695d6A17970A2D9dB55cfeF7F2024d630aE1)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  418 +++-
 .../CeloSuperchainConfig}/CeloSuperchainConfig.sol |   24 +-
 .../CeloSuperchainConfig}/Proxy.p.sol              |    0
 .../DelayedWETH.sol                                |  406 +++-
 .../Proxy.p.sol                                    |    0
 .../DelayedWETH.sol                                |  406 +++-
 .../Proxy.p.sol                                    |    0
 .../DisputeGameFactory/DisputeGameFactory.sol      |  297 ++-
 .../FaultDisputeGame.sol                           |  182 +-
 .../L1CrossDomainMessenger.sol                     |  392 +++-
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  313 ++-
 .../L1StandardBridge/L1StandardBridge.sol          |  264 ++-
 .../celo/{.flat@1774433146 => .flat}/MIPS.sol      | 2249 ++++++++++++++------
 .../OPSuccinctFaultDisputeGame.sol                 |   37 +-
 .../OptimismMintableERC20Factory.sol               |    4 +-
 .../OptimismPortal2/OptimismPortal2.sol            | 1030 ++++++---
 .../PermissionedDisputeGame.sol                    |  142 +-
 .../SystemConfig/SystemConfig.sol                  |  549 +++--
 18 files changed, 5106 insertions(+), 1607 deletions(-)
```

Generated with discovered.json: 0x8c77158aa3d763a9d8a1d7ec8d70a0b7be072009

# Diff at Wed, 25 Mar 2026 10:06:58 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5f335de80b3c24849b3bcc1271bae84dc6e931f7 block: 1772723699
- current timestamp: 1774433146

## Description

Three signers of the shared OpFoundation multisigs (OpFoundationUpgradeSafe) were rotated. The old signer at position 0 was a GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64) which was replaced by a new EOA. Additionally, two signers of the Celo cLabs Multisig (members 3 and 4) were rotated.

## Watched changes

```diff
-   Status: DELETED
    contract GnosisSafe (eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      values.$members.0:
-        "eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
+        "eth:0x6419F81580343DF023E68715C6e269aFb00a2cc7"
      values.$members.2:
-        "eth:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "eth:0xC2Db495f5a1F91172A361AAFA6FdE47c41de6dF5"
      values.$members.6:
-        "eth:0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
+        "eth:0xc222ab08333109243B1f4E2a80e3D0A190714AB5"
    }
```

```diff
    contract Celo cLabs Multisig (eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d) {
    +++ description: None
      values.$members.3:
-        "eth:0x326b764CEb4FE11e70af538D3CB997Bb2e16659d"
+        "eth:0x812f7C111476D45998e6D0C615B41c180C362263"
      values.$members.4:
-        "eth:0x48139512241D32047760E7481eBf0b6BF3390f8F"
+        "eth:0x74bc9E59B52117Ccf5Ee457cFb0CBE83b339A065"
    }
```

## Source code changes

```diff
.../GnosisSafe/GnosisSafe.sol => /dev/null         | 953 ---------------------
 .../GnosisSafe/GnosisSafeProxy.p.sol => /dev/null  |  35 -
 2 files changed, 988 deletions(-)
```

Generated with discovered.json: 0xd7a03912de5954186256dff9ff5a58569453f253

# Diff at Thu, 05 Mar 2026 15:16:57 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@4100d91208092499341e9181894e315cc8ef1f26 block: 1772198382
- current timestamp: 1772723699

## Description

Celo Security Council member rotation: signer at index 7 changed from `0xc3E9...` to `0xC912...`. Threshold remains 6 of 8.

## Watched changes

```diff
    contract Celo Security Council (eth:0xC03172263409584f7860C25B6eB4985f0f6F4636) {
    +++ description: None
      values.$members.7:
-        "eth:0xc3E966E79eF1aA4751221F55fB8A36589C24C0cA"
+        "eth:0xC91252606ff547d8B0345491CfABcCf0f6F0a29a"
    }
```

Generated with discovered.json: 0x8060d3967c6e27d2c5369c984c8e871489bc255c

# Diff at Fri, 27 Feb 2026 13:21:00 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@17ff9ba367ef55b34e16f082bde7902f4760911e block: 1771936675
- current timestamp: 1772198382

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

Generated with discovered.json: 0xd0ca5c02d378cf54d0fe5f3de4ca2c63e22c800c

# Diff at Tue, 24 Feb 2026 12:39:02 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@6b636e64e387bed6b106ab3fb3c740f41fdb72fe block: 1771496067
- current timestamp: 1771936675

## Description

Rename Celo Multisig 1 to Celo Security Council (6/8, community members from L2Beat, Hyperlane, Valora, Mento and others) and Celo Multisig 2 to Celo cLabs Multisig. Add reference to Celo Security Council docs.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771496067 (main branch discovery), not current.

```diff
    contract Celo cLabs Multisig (eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d) {
    +++ description: None
      name:
-        "Celo Multisig 2"
+        "Celo cLabs Multisig"
    }
```

```diff
    contract Celo Security Council (eth:0xC03172263409584f7860C25B6eB4985f0f6F4636) {
    +++ description: None
      name:
-        "Celo Multisig 1"
+        "Celo Security Council"
      references:
+        [{"text":"Security Council members - Celo Docs","href":"https://docs.celo.org/home/protocol/security-council"}]
    }
```

Generated with discovered.json: 0x689b6a7fcf56e61f67e987e4f558aaf57133e4a5

# Diff at Thu, 19 Feb 2026 10:15:36 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@2b96f087639b90912cc82e06e34e7b0beefda5ab block: 1770736055
- current timestamp: 1771496067

## Description

New SP1Verifier (v6.0.0) registered on the SP1VerifierGateway with selector `0xbb1a6f29`.

## Watched changes

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
      values.activeVerifiers.1:
+        {"selector":"0xbb1a6f29","verifier":"eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"}
+++ description: All verifiers that were ever routed to by this gateway.
      values.allVerifiers.10:
+        {"selector":"0xbb1a6f29","verifier":"eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"}
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C)
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

## Source code changes

```diff
...0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459.sol} |    0
 ...:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C.sol | 1423 ++++++++++++++++++++
 2 files changed, 1423 insertions(+)
```

Generated with discovered.json: 0x59b7998363c40179e885e8cb8b5b69c4e053abc1

# Diff at Fri, 13 Feb 2026 11:33:09 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@55ab80636f1e0c000e757a7a146f11035a19e9c0 block: 1770736055
- current timestamp: 1770736055

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1770736055 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.challengerFromDGF:
+        "UNRESOLVED"
      values.permissionedGameArgs:
+        "EXPECT_REVERT"
      values.proposerFromDGF:
+        "UNRESOLVED"
      values.wethFromDGF:
+        "UNRESOLVED"
      usedTypes:
+        [{"typeCaster":"SliceAddress","arg":{"offset":124}},{"typeCaster":"SliceAddress","arg":{"offset":144}},{"typeCaster":"SliceAddress","arg":{"offset":72}}]
    }
```

Generated with discovered.json: 0xcdc5ba2261c45831df3808f167a1360abbc201cc

# Diff at Tue, 10 Feb 2026 15:08:46 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@f50179f538296b663a83471c3dbf59e9be12a4a3 block: 1769272310
- current timestamp: 1770736055

## Description

OPSuccinctFaultDisputeGame instance replaced in DisputeGameFactory (game42). Same contract version (1.0.0) but with updated SP1 proving keys: new aggregationVkey and rangeVkeyCommitment. The rollupConfigHash remains unchanged.

## Watched changes

```diff
-   Status: DELETED
    contract OPSuccinctFaultDisputeGame (eth:0x113f434f82FF82678AE7f69Ea122791FE1F6b73e)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game42:
-        "eth:0x113f434f82FF82678AE7f69Ea122791FE1F6b73e"
+        "eth:0xc5bd131ceAEb72F15C66418bc2668332AB99DE37"
    }
```

```diff
+   Status: CREATED
    contract OPSuccinctFaultDisputeGame (eth:0xc5bd131ceAEb72F15C66418bc2668332AB99DE37)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

Generated with discovered.json: 0x6d020f48887f8ad9038fc0c7b36ae29bcbba5e16

# Diff at Mon, 26 Jan 2026 09:08:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@ac37c78dd7a10d019f852f76f0bb7435768a0edc block: 1766048053
- current timestamp: 1769272310

## Description

SaferSafes module (LivenessModule + TimelockGuard) added to OpFoundationUpgradeSafe. Timelock delays currently 0.

## Watched changes

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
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
.../src/projects/celo/.flat/SaferSafes.sol         | 3535 ++++++++++++++++++++
 1 file changed, 3535 insertions(+)
```

Generated with discovered.json: 0x9ba4e67fb76881a775c47316ca90294cede0c3d6

# Diff at Thu, 18 Dec 2025 08:55:55 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6cd29a835d734750c830e20a8c0a6b2f1cef086b block: 1765882362
- current timestamp: 1766048053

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

## Source code changes

```diff
.../OpFoundationUpgradeSafe/Safe.sol}              | 685 ++++++++++++---------
 1 file changed, 410 insertions(+), 275 deletions(-)
```

Generated with discovered.json: 0x0d3d8967e21f6aac0d92050950028b33cf64938d

# Diff at Tue, 16 Dec 2025 10:53:48 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c617e27cd7f65519be3bc9bb0e27c564ec208785 block: 1765794808
- current timestamp: 1765882362

## Description

Added game 2000 to template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765794808 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game2000:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.game2000:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xf8a362986aa7c09d0f15b57a1e47a4b07eba667b

# Diff at Fri, 12 Dec 2025 14:38:10 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d2235ef7f5c90cb4a3a617fea7d52a655dc22fa1 block: 1764322969
- current timestamp: 1765550224

## Description

Jello hardfork, introducing OP Succinct Lite and DA verification through Hokulea.

## Watched changes

```diff
    contract AnchorStateRegistry (eth:0x9F18D91949731E766f294A14027bBFE8F28328CC) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      values.respectedGameType:
-        1
+        42
    }
```

```diff
    contract OptimismPortal2 (eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42.
      description:
-        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame."
+        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the 42."
      values.RespectedGameString:
-        "PermissionedDisputeGame"
+        42
+++ severity: HIGH
      values.respectedGameType:
-        1
+        42
    }
```

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game42:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x113f434f82FF82678AE7f69Ea122791FE1F6b73e"
      values.initBondGame42:
-        0
+        "10000000000000000"
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract OPSuccinctFaultDisputeGame (eth:0x113f434f82FF82678AE7f69Ea122791FE1F6b73e)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    EOA  (eth:0x95FFAC468e37DdeEF407FfEf18f0cC9E86D8f13B)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AccessManager (eth:0xF59a19c5578291cB7fd22618D16281aDf76f2816)
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
```

## Source code changes

```diff
.../src/projects/celo/.flat/AccessManager.sol      |  214 +++
 .../celo/.flat/OPSuccinctFaultDisputeGame.sol      | 1083 +++++++++++++++
 .../src/projects/celo/.flat/SP1Verifier.sol        | 1396 ++++++++++++++++++++
 .../src/projects/celo/.flat/SP1VerifierGateway.sol |  231 ++++
 .../SP1VerifierGatewayMultisig/GnosisSafe.sol      |  953 +++++++++++++
 .../GnosisSafeProxy.p.sol                          |   35 +
 6 files changed, 3912 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1764322969 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game42:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initBondGame42:
+        0
      fieldMeta.game42:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xeffb6b20b30d108b8f266146cddfb61163e7b1f8

# Diff at Thu, 11 Dec 2025 14:14:36 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f33847f925c13483ce2ffd9595b070f8d1c55730 block: 1764322969
- current timestamp: 1764322969

## Description

Config: remove challenger from template and move to config.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1764322969 (main branch discovery), not current.

```diff
    EOA  (eth:0x1204884E697efD929729B9A717Ea14496298A689) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"propose","from":"eth:0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02","role":".proposer"}]
    }
```

```diff
    EOA  (eth:0x6b145Ebf66602Ec524b196426B46631259689583) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"challenge","from":"eth:0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02","role":".challenger"}]
    }
```

Generated with discovered.json: 0x792e2fb66517e119e7351b8a94478a49ab5b7e81

# Diff at Fri, 28 Nov 2025 09:44:50 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@10f814ec1e4e08d34183a00c458ece2b8605dede block: 1761222915
- current timestamp: 1764322969

## Description

Jovian upgrade SuperchainConfig, 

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

Generated with discovered.json: 0x3c8db135156df3228c45dc6952a1104a9bdff355

# Diff at Tue, 04 Nov 2025 11:32:29 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1761222915
- current timestamp: 1761222915

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1761222915 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (eth:0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x7129ee348039f13e017c18c90ffcb319f67a8fdd3b4a5a28c39aabc8bf0c57f6"
+        "0x0a442058af95748cc6199d889a46c775f9f6f4d29a61df5124ceb93ff631074d"
    }
```

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xde1dd3a62e9db0a611ef7256805eb375a1fa1a6c8fa0ba6afc44df5b3cd7d8be"
+        "0x91eb7a11bc6b22871adb21c12699c6d110b59393d358aa82559927584f1bf804"
    }
```

```diff
    contract MIPS (eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0x65fba25d8e4f3948f7d63aff835445e0f93ba92b8aa4e4f1bdfe6851a5d9476c"
+        "0xee3a1122871bc9fb46239036b055832fd091a7bb04a848208c582bf47b5d37a0"
    }
```

```diff
    contract FaultDisputeGame (eth:0xcc744008aD3306a716fED303b0A6eA5b5d0690a5) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      sourceHashes.0:
-        "0xf5a782e7a87f4bc9ee32a988e6e97e11e371861c87f91e4563897a8e73c92b2e"
+        "0x5998fb7556449af7ebb08bf75378bca0d91d65aba386c371d4c6773ed9eac54f"
    }
```

Generated with discovered.json: 0x78742ee2e68a9c645b61d004e9a2ed67751f532c

# Diff at Mon, 03 Nov 2025 17:45:42 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6b72018cd9706ce7cba8ec489b67d7193f34dc20 block: 1761222915
- current timestamp: 1761222915

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1761222915 (main branch discovery), not current.

```diff
    EOA  (eth:0x1204884E697efD929729B9A717Ea14496298A689) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"propose","from":"eth:0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02","role":".proposer"}]
    }
```

```diff
    EOA  (eth:0x6b145Ebf66602Ec524b196426B46631259689583) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"challenge","from":"eth:0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02","role":".challenger"}]
    }
```

Generated with discovered.json: 0xb1dfff37fb0b0ebfa565534f810ad3878b8444b5

# Diff at Mon, 20 Oct 2025 15:24:08 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@bfe80e92f67656ee716f7ab40cc8f3f9e92dc7d6 block: 1759250495
- current timestamp: 1760973770

## Description

OpFoundationUpgradeSafe multisig member change.

## Watched changes

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      values.$members.5:
-        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x69acfE2096Dfb8d5A041eF37693553c48d9BFd02"
    }
```

Generated with discovered.json: 0x4b977fdeb97c691951a4093a6e0b454f4a5ff3a8

# Diff at Thu, 02 Oct 2025 11:59:26 GMT:

- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@2339b21fd06a7b8f8e031bb84af10cd0096cf422 block: 1759250495
- current timestamp: 1759250495

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759250495 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
-        true
+        "v2"
    }
```

Generated with discovered.json: 0xdba6fcaaaf1337e1e65335e84cdaafd99867f6a6

# Diff at Tue, 30 Sep 2025 16:42:44 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@c66a02d28b2467edd595f8a8468988549dd6d3cf block: 1755507657
- current timestamp: 1759250495

## Description

Period formatting change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755507657 (main branch discovery), not current.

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

Generated with discovered.json: 0x1544f7471e20717d7264c82b183b08d999ca50ab

# Diff at Mon, 15 Sep 2025 09:50:23 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@37882e40cb6029f3a2ae2bb177048e3e846b833d block: 1755507657
- current timestamp: 1755507657

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755507657 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.2:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.gameImpls.3:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x2f8cbd5aaa83da2b2bea9cd0b4ed073b4d839733

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x61b6f03e96f4a833903aac60109ce4859c5b2097

# Diff at Mon, 18 Aug 2025 09:02:02 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@0dd593b7eab607ddac1ba1df05212f23f79157e3 block: 1753681823
- current timestamp: 1755507657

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

Generated with discovered.json: 0xeab42473816cf71ec98d94b334b33fda3fd02263

# Diff at Mon, 28 Jul 2025 05:51:10 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e540d8d4e2ea097e63a067c52194d1bf06f9b4a block: 22966853
- current block number: 23015667

## Description

Op stack gov upgrade: SuperchainConfig with pause expiry and DeputyPausModule. See optimism diffHistory for details.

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
-   Status: DELETED
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A)
    +++ description: None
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
.../DeputyGuardianModule.sol => /dev/null          | 156 ----
 .../DeputyPauseModule.sol                          |  87 +-
 .../GnosisSafe.sol => /dev/null                    | 959 ---------------------
 .../Proxy.p.sol => /dev/null                       |  39 -
 .../SuperchainConfig/SuperchainConfig.sol          | 487 ++++++++---
 5 files changed, 395 insertions(+), 1333 deletions(-)
```

Generated with discovered.json: 0x9a56fbb77590a95c9a3a3a750bab8bfd7999c04f

# Diff at Fri, 25 Jul 2025 13:51:49 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@85b717d6efe0c0a7691beb49532a0ce49bb7634a block: 22966853
- current block number: 22966853

## Description

templatize op upgrade 16 contracts

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22966853 (main branch discovery), not current.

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

Generated with discovered.json: 0x6a522334f6ffdd363db5a61e9b16a3614251dd7f

# Diff at Thu, 24 Jul 2025 16:48:22 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a3f740c0fd51a5745c45d8f349ab01f4f33f7770 block: 22966853
- current block number: 22966853

## Description

set dispute game impl changes to high severity.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22966853 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.respectedGameType:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta:
+        {"gameImpls":{"severity":"HIGH"},"game1337":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x04b6c36c7369886775f0b45c8bf1efc6a8f8ccad

# Diff at Tue, 22 Jul 2025 14:08:42 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d5d65d1883c757ae790bbd0a6f785c98310d2516 block: 22966853
- current block number: 22966853

## Description

Config: Kailua added to OptimismPortal2 and DisputeGameFactory.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22966853 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.1337:
+        "KailuaGame"
    }
```

```diff
    contract DisputeGameFactory (0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.game1337:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x68bad3a659fd59a82ca967d8bbe5e1b7e565cb96

# Diff at Mon, 21 Jul 2025 10:06:37 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c89d5207a278197d1d4bfd60ac8e37852accba7c block: 22882513
- current block number: 22966853

## Description

MS single member change.

## Watched changes

```diff
    contract Safe (0xD1C635987B6Aa287361d08C6461491Fa9df087f2) {
    +++ description: None
      values.$members.0:
-        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
+        "eth:0x4F0b8e0f51dE4dE1bA0bb59876e1A9bC157a4751"
    }
```

Generated with discovered.json: 0x8374107fa9069d09f51b810f4501ffd4d43ffb72

# Diff at Mon, 14 Jul 2025 12:44:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22882513
- current block number: 22882513

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22882513 (main branch discovery), not current.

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
    contract Celo native asset Token (0x057898f3C43F129a17517B9056D23851F124b19f) {
    +++ description: None
      address:
-        "0x057898f3C43F129a17517B9056D23851F124b19f"
+        "eth:0x057898f3C43F129a17517B9056D23851F124b19f"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x64fE3f9201E6534D2d744c7C57D134E709131a6e"
+        "eth:0x64fE3f9201E6534D2d744c7C57D134E709131a6e"
      values.$pastUpgrades.0.2.0:
-        "0x64fE3f9201E6534D2d744c7C57D134E709131a6e"
+        "eth:0x64fE3f9201E6534D2d744c7C57D134E709131a6e"
      implementationNames.0x057898f3C43F129a17517B9056D23851F124b19f:
-        "Proxy"
      implementationNames.0x64fE3f9201E6534D2d744c7C57D134E709131a6e:
-        "CeloTokenL1"
      implementationNames.eth:0x057898f3C43F129a17517B9056D23851F124b19f:
+        "Proxy"
      implementationNames.eth:0x64fE3f9201E6534D2d744c7C57D134E709131a6e:
+        "CeloTokenL1"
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
    EOA  (0x09c0B069100F5d880a596605b94Cc9493D96e797) {
    +++ description: None
      address:
-        "0x09c0B069100F5d880a596605b94Cc9493D96e797"
+        "eth:0x09c0B069100F5d880a596605b94Cc9493D96e797"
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
    EOA  (0x0Bd06B2b192BD9eC316f2880A0c296D9Bc3225e0) {
    +++ description: None
      address:
-        "0x0Bd06B2b192BD9eC316f2880A0c296D9Bc3225e0"
+        "eth:0x0Bd06B2b192BD9eC316f2880A0c296D9Bc3225e0"
    }
```

```diff
    EOA  (0x0cd08c7f7A96AA9635f761b49216B9eA74C5cA60) {
    +++ description: None
      address:
-        "0x0cd08c7f7A96AA9635f761b49216B9eA74C5cA60"
+        "eth:0x0cd08c7f7A96AA9635f761b49216B9eA74C5cA60"
    }
```

```diff
    EOA  (0x1204884E697efD929729B9A717Ea14496298A689) {
    +++ description: None
      address:
-        "0x1204884E697efD929729B9A717Ea14496298A689"
+        "eth:0x1204884E697efD929729B9A717Ea14496298A689"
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
    EOA  (0x148dfaC5dF51Ab1D7b02a3B53f1e2Da1F0A6B5Ca) {
    +++ description: None
      address:
-        "0x148dfaC5dF51Ab1D7b02a3B53f1e2Da1F0A6B5Ca"
+        "eth:0x148dfaC5dF51Ab1D7b02a3B53f1e2Da1F0A6B5Ca"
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
    contract L1CrossDomainMessenger (0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212"
+        "eth:0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212"
      values.$pastUpgrades.0.2.0:
-        "0xDE47b113E4157ed15fA46c5572562aC11146c5eA"
+        "eth:0xDE47b113E4157ed15fA46c5572562aC11146c5eA"
      values.$pastUpgrades.1.2.0:
-        "0x3d5a67747dE7E09b0d71F5d782c8b45f6307B9Fd"
+        "eth:0x3d5a67747dE7E09b0d71F5d782c8b45f6307B9Fd"
      values.$pastUpgrades.2.2.0:
-        "0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212"
+        "eth:0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
+        "eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
      values.PORTAL:
-        "0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
+        "eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
      values.ResolvedDelegateProxy_addressManager:
-        "0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
+        "eth:0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
      values.superchainConfig:
-        "0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      values.systemConfig:
-        "0x89E31965D844a309231B1f17759Ccaf1b7c09861"
+        "eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
      implementationNames.0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95:
-        "ResolvedDelegateProxy"
      implementationNames.0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212:
+        "L1CrossDomainMessenger"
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
    EOA  (0x21e595451bDD69a85cf946f37f5A6A356C3F875D) {
    +++ description: None
      address:
-        "0x21e595451bDD69a85cf946f37f5A6A356C3F875D"
+        "eth:0x21e595451bDD69a85cf946f37f5A6A356C3F875D"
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
    contract PermissionedDisputeGame (0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      address:
-        "0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02"
+        "eth:0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02"
      values.anchorStateRegistry:
-        "0x9F18D91949731E766f294A14027bBFE8F28328CC"
+        "eth:0x9F18D91949731E766f294A14027bBFE8F28328CC"
      values.challenger:
-        "0x6b145Ebf66602Ec524b196426B46631259689583"
+        "eth:0x6b145Ebf66602Ec524b196426B46631259689583"
      values.gameCreator:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.l2BlockNumberChallenger:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.proposer:
-        "0x1204884E697efD929729B9A717Ea14496298A689"
+        "eth:0x1204884E697efD929729B9A717Ea14496298A689"
      values.vm:
-        "0xaA59A0777648BC75cd10364083e878c1cCd6112a"
+        "eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a"
      values.weth:
-        "0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
+        "eth:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
      implementationNames.0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02:
-        "PermissionedDisputeGame"
      implementationNames.eth:0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02:
+        "PermissionedDisputeGame"
    }
```

```diff
    EOA  (0x2BE5E223E368E8c0f404a1f3Eb4eB09f99C8FaD8) {
    +++ description: None
      address:
-        "0x2BE5E223E368E8c0f404a1f3Eb4eB09f99C8FaD8"
+        "eth:0x2BE5E223E368E8c0f404a1f3Eb4eB09f99C8FaD8"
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
    EOA  (0x326b764CEb4FE11e70af538D3CB997Bb2e16659d) {
    +++ description: None
      address:
-        "0x326b764CEb4FE11e70af538D3CB997Bb2e16659d"
+        "eth:0x326b764CEb4FE11e70af538D3CB997Bb2e16659d"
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
    contract L1ERC721Bridge (0x3C519816C5BdC0a0199147594F83feD4F5847f13) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x3C519816C5BdC0a0199147594F83feD4F5847f13"
+        "eth:0x3C519816C5BdC0a0199147594F83feD4F5847f13"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
+        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
      values.$pastUpgrades.0.2.0:
-        "0xad5D111e961A5E451C8172034115bcc0551b6551"
+        "eth:0xad5D111e961A5E451C8172034115bcc0551b6551"
      values.$pastUpgrades.1.2.0:
-        "0x276d3730f219f7ec22274f7263180b8452B46d47"
+        "eth:0x276d3730f219f7ec22274f7263180b8452B46d47"
      values.$pastUpgrades.2.2.0:
-        "0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
+        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
      values.messenger:
-        "0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
      values.MESSENGER:
-        "0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      implementationNames.0x3C519816C5BdC0a0199147594F83feD4F5847f13:
-        "Proxy"
      implementationNames.0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
-        "L1ERC721Bridge"
      implementationNames.eth:0x3C519816C5BdC0a0199147594F83feD4F5847f13:
+        "Proxy"
      implementationNames.eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
+        "L1ERC721Bridge"
    }
```

```diff
    contract CeloProxyAdminOwner (0x4092A77bAF58fef0309452cEaCb09221e556E112) {
    +++ description: None
      address:
-        "0x4092A77bAF58fef0309452cEaCb09221e556E112"
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xC03172263409584f7860C25B6eB4985f0f6F4636"
+        "eth:0xC03172263409584f7860C25B6eB4985f0f6F4636"
      values.$members.1:
-        "0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d"
+        "eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d"
      implementationNames.0x4092A77bAF58fef0309452cEaCb09221e556E112:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x4092A77bAF58fef0309452cEaCb09221e556E112:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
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
    EOA  (0x4665374939642965EfD8357D4568D2A77f677429) {
    +++ description: None
      address:
-        "0x4665374939642965EfD8357D4568D2A77f677429"
+        "eth:0x4665374939642965EfD8357D4568D2A77f677429"
    }
```

```diff
    EOA  (0x48139512241D32047760E7481eBf0b6BF3390f8F) {
    +++ description: None
      address:
-        "0x48139512241D32047760E7481eBf0b6BF3390f8F"
+        "eth:0x48139512241D32047760E7481eBf0b6BF3390f8F"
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
    EOA  (0x4D89adf3a4a71b25FB1a6D702Cf059CF5BebD02d) {
    +++ description: None
      address:
-        "0x4D89adf3a4a71b25FB1a6D702Cf059CF5BebD02d"
+        "eth:0x4D89adf3a4a71b25FB1a6D702Cf059CF5BebD02d"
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
    contract AddressManager (0x55093104b76FAA602F9d6c35A5FFF576bE78d753) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
+        "eth:0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
      values.owner:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      implementationNames.0x55093104b76FAA602F9d6c35A5FFF576bE78d753:
-        "AddressManager"
      implementationNames.eth:0x55093104b76FAA602F9d6c35A5FFF576bE78d753:
+        "AddressManager"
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
    EOA  (0x5f70938aA8d2fd91EE3959998E5DdaACFb6Ffb85) {
    +++ description: None
      address:
-        "0x5f70938aA8d2fd91EE3959998E5DdaACFb6Ffb85"
+        "eth:0x5f70938aA8d2fd91EE3959998E5DdaACFb6Ffb85"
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
    EOA  (0x652BC529E171847E2fFddCeA13567643C84ccB5f) {
    +++ description: None
      address:
-        "0x652BC529E171847E2fFddCeA13567643C84ccB5f"
+        "eth:0x652BC529E171847E2fFddCeA13567643C84ccB5f"
    }
```

```diff
    EOA  (0x6b145Ebf66602Ec524b196426B46631259689583) {
    +++ description: None
      address:
-        "0x6b145Ebf66602Ec524b196426B46631259689583"
+        "eth:0x6b145Ebf66602Ec524b196426B46631259689583"
    }
```

```diff
    EOA  (0x6E226fa22e5F19363d231D3FA048aaBa73CC1f47) {
    +++ description: None
      address:
-        "0x6E226fa22e5F19363d231D3FA048aaBa73CC1f47"
+        "eth:0x6E226fa22e5F19363d231D3FA048aaBa73CC1f47"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
+        "eth:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x5493f4677A186f64805fe7317D6993ba4863988F"
+        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
      values.$pastUpgrades.0.2.0:
-        "0x0B3004b843dA84FE5D4C46AeB5E80F826e5CD69A"
+        "eth:0x0B3004b843dA84FE5D4C46AeB5E80F826e5CD69A"
      values.$pastUpgrades.1.2.0:
-        "0x5493f4677A186f64805fe7317D6993ba4863988F"
+        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
      values.bridge:
-        "0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
+        "eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
      values.BRIDGE:
-        "0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
+        "eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
      implementationNames.0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906:
-        "Proxy"
      implementationNames.0x5493f4677A186f64805fe7317D6993ba4863988F:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906:
+        "Proxy"
      implementationNames.eth:0x5493f4677A186f64805fe7317D6993ba4863988F:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    EOA  (0x6FDb3eA186981aA32DD8e7B782d95733Ca3c13A1) {
    +++ description: None
      address:
-        "0x6FDb3eA186981aA32DD8e7B782d95733Ca3c13A1"
+        "eth:0x6FDb3eA186981aA32DD8e7B782d95733Ca3c13A1"
    }
```

```diff
    contract ProxyAdmin (0x783A434532Ee94667979213af1711505E8bFE374) {
    +++ description: None
      address:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.addressManager:
-        "0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
+        "eth:0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
      values.owner:
-        "0x4092A77bAF58fef0309452cEaCb09221e556E112"
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      implementationNames.0x783A434532Ee94667979213af1711505E8bFE374:
-        "ProxyAdmin"
      implementationNames.eth:0x783A434532Ee94667979213af1711505E8bFE374:
+        "ProxyAdmin"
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
    contract SystemConfig (0x89E31965D844a309231B1f17759Ccaf1b7c09861) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x89E31965D844a309231B1f17759Ccaf1b7c09861"
+        "eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x9c61C5a8FF9408B83ac92571278550097A9d2BB5"
+        "eth:0x9c61C5a8FF9408B83ac92571278550097A9d2BB5"
      values.$pastUpgrades.0.2.0:
-        "0x7b5a84F818B6fC3F079EE87c214F369062188D2A"
+        "eth:0x7b5a84F818B6fC3F079EE87c214F369062188D2A"
      values.$pastUpgrades.1.2.0:
-        "0x911EA44d22EB903515378625dA3a0E09D2E1B074"
+        "eth:0x911EA44d22EB903515378625dA3a0E09D2E1B074"
      values.$pastUpgrades.2.2.0:
-        "0x9c61C5a8FF9408B83ac92571278550097A9d2BB5"
+        "eth:0x9c61C5a8FF9408B83ac92571278550097A9d2BB5"
      values.batcherHash:
-        "0x0cd08c7f7A96AA9635f761b49216B9eA74C5cA60"
+        "eth:0x0cd08c7f7A96AA9635f761b49216B9eA74C5cA60"
      values.batchInbox:
-        "0xff00000000000000000000000000000000042220"
+        "eth:0xff00000000000000000000000000000000042220"
      values.disputeGameFactory:
-        "0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
+        "eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
      values.gasPayingToken.addr_:
-        "0x057898f3C43F129a17517B9056D23851F124b19f"
+        "eth:0x057898f3C43F129a17517B9056D23851F124b19f"
      values.getAddresses.l1CrossDomainMessenger:
-        "0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
      values.getAddresses.l1ERC721Bridge:
-        "0x3C519816C5BdC0a0199147594F83feD4F5847f13"
+        "eth:0x3C519816C5BdC0a0199147594F83feD4F5847f13"
      values.getAddresses.l1StandardBridge:
-        "0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
+        "eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
      values.getAddresses.disputeGameFactory:
-        "0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
+        "eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
      values.getAddresses.optimismPortal:
-        "0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
+        "eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
      values.getAddresses.optimismMintableERC20Factory:
-        "0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
+        "eth:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
      values.getAddresses.gasPayingToken:
-        "0x057898f3C43F129a17517B9056D23851F124b19f"
+        "eth:0x057898f3C43F129a17517B9056D23851F124b19f"
      values.l1CrossDomainMessenger:
-        "0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
      values.l1ERC721Bridge:
-        "0x3C519816C5BdC0a0199147594F83feD4F5847f13"
+        "eth:0x3C519816C5BdC0a0199147594F83feD4F5847f13"
      values.l1StandardBridge:
-        "0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
+        "eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
      values.optimismMintableERC20Factory:
-        "0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
+        "eth:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
      values.optimismPortal:
-        "0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
+        "eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
      values.owner:
-        "0x4092A77bAF58fef0309452cEaCb09221e556E112"
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      values.sequencerInbox:
-        "0xff00000000000000000000000000000000042220"
+        "eth:0xff00000000000000000000000000000000042220"
      values.unsafeBlockSigner:
-        "0xA6F1c6c24De8b112dd3867dB907d187d490e6ddF"
+        "eth:0xA6F1c6c24De8b112dd3867dB907d187d490e6ddF"
      implementationNames.0x89E31965D844a309231B1f17759Ccaf1b7c09861:
-        "Proxy"
      implementationNames.0x9c61C5a8FF9408B83ac92571278550097A9d2BB5:
-        "SystemConfig"
      implementationNames.eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861:
+        "Proxy"
      implementationNames.eth:0x9c61C5a8FF9408B83ac92571278550097A9d2BB5:
+        "SystemConfig"
    }
```

```diff
    EOA  (0x8b4b85f78F799F8364198FFEd2266d3cb3EA0daE) {
    +++ description: None
      address:
-        "0x8b4b85f78F799F8364198FFEd2266d3cb3EA0daE"
+        "eth:0x8b4b85f78F799F8364198FFEd2266d3cb3EA0daE"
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
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      receivedPermissions.0.condition:
-        "if the (global) 0x95703e0982140D16f8ebA6d158FccEde42f04a4C is paused."
+        "if the (global) eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C is paused."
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
    contract DelayedWETH (0x9c314E8057025F2982aa4B3923Abd741A8e8DE91) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      address:
-        "0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
+        "eth:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"
+        "eth:0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"
      values.$pastUpgrades.0.2.0:
-        "0xDFBB69681F217aB3221E94AFCA4fEa51f5c6a779"
+        "eth:0xDFBB69681F217aB3221E94AFCA4fEa51f5c6a779"
      values.$pastUpgrades.1.2.0:
-        "0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"
+        "eth:0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"
      values.config:
-        "0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      values.owner:
-        "0xbcA67eE5188efc419c42C91156EcC888b20664f3"
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
      implementationNames.0x9c314E8057025F2982aa4B3923Abd741A8e8DE91:
-        "Proxy"
      implementationNames.0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796:
-        "DelayedWETH"
      implementationNames.eth:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91:
+        "Proxy"
      implementationNames.eth:0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796:
+        "DelayedWETH"
    }
```

```diff
    contract L1StandardBridge (0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
+        "eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x28841965B26d41304905A836Da5C0921DA7dBB84"
+        "eth:0x28841965B26d41304905A836Da5C0921DA7dBB84"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
      values.MESSENGER:
-        "0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      values.systemConfig:
-        "0x89E31965D844a309231B1f17759Ccaf1b7c09861"
+        "eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
      implementationNames.0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe:
-        "L1ChugSplashProxy"
      implementationNames.0x28841965B26d41304905A836Da5C0921DA7dBB84:
-        "L1StandardBridge"
      implementationNames.eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x28841965B26d41304905A836Da5C0921DA7dBB84:
+        "L1StandardBridge"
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
    contract Celo Multisig 2 (0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d) {
    +++ description: None
      address:
-        "0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d"
+        "eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0x0Bd06B2b192BD9eC316f2880A0c296D9Bc3225e0"
+        "eth:0x0Bd06B2b192BD9eC316f2880A0c296D9Bc3225e0"
      values.$members.1:
-        "0x21e595451bDD69a85cf946f37f5A6A356C3F875D"
+        "eth:0x21e595451bDD69a85cf946f37f5A6A356C3F875D"
      values.$members.2:
-        "0x09c0B069100F5d880a596605b94Cc9493D96e797"
+        "eth:0x09c0B069100F5d880a596605b94Cc9493D96e797"
      values.$members.3:
-        "0x326b764CEb4FE11e70af538D3CB997Bb2e16659d"
+        "eth:0x326b764CEb4FE11e70af538D3CB997Bb2e16659d"
      values.$members.4:
-        "0x48139512241D32047760E7481eBf0b6BF3390f8F"
+        "eth:0x48139512241D32047760E7481eBf0b6BF3390f8F"
      values.$members.5:
-        "0x4D89adf3a4a71b25FB1a6D702Cf059CF5BebD02d"
+        "eth:0x4D89adf3a4a71b25FB1a6D702Cf059CF5BebD02d"
      values.$members.6:
-        "0x8b4b85f78F799F8364198FFEd2266d3cb3EA0daE"
+        "eth:0x8b4b85f78F799F8364198FFEd2266d3cb3EA0daE"
      values.$members.7:
-        "0xE0024dCadff414fCb0AAfBB475e92Ccc367E1A84"
+        "eth:0xE0024dCadff414fCb0AAfBB475e92Ccc367E1A84"
      implementationNames.0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    contract AnchorStateRegistry (0x9F18D91949731E766f294A14027bBFE8F28328CC) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      address:
-        "0x9F18D91949731E766f294A14027bBFE8F28328CC"
+        "eth:0x9F18D91949731E766f294A14027bBFE8F28328CC"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2"
+        "eth:0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2"
      values.$pastUpgrades.0.2.0:
-        "0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2"
+        "eth:0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2"
      values.disputeGameFactory:
-        "0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
+        "eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
      values.portal:
-        "0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
+        "eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0x9F18D91949731E766f294A14027bBFE8F28328CC:
-        "Proxy"
      implementationNames.0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2:
-        "AnchorStateRegistry"
      implementationNames.eth:0x9F18D91949731E766f294A14027bBFE8F28328CC:
+        "Proxy"
      implementationNames.eth:0x7b465370BB7A333f99edd19599EB7Fb1c2D3F8D2:
+        "AnchorStateRegistry"
    }
```

```diff
    contract DelayedWETH (0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      address:
-        "0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
+        "eth:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"
+        "eth:0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"
      values.$pastUpgrades.0.2.0:
-        "0xDFBB69681F217aB3221E94AFCA4fEa51f5c6a779"
+        "eth:0xDFBB69681F217aB3221E94AFCA4fEa51f5c6a779"
      values.$pastUpgrades.1.2.0:
-        "0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"
+        "eth:0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"
      values.config:
-        "0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      values.owner:
-        "0x4092A77bAF58fef0309452cEaCb09221e556E112"
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      implementationNames.0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a:
-        "Proxy"
      implementationNames.0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796:
-        "DelayedWETH"
      implementationNames.eth:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a:
+        "Proxy"
      implementationNames.eth:0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796:
+        "DelayedWETH"
    }
```

```diff
    contract SuperchainConfigLocal (0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33) {
    +++ description: A local contract acting as source of truth for the paused status and the guardian role for the local chain.
      address:
-        "0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x693cFD911523ccaE1a14AdE2501ae4a0A463b446"
+        "eth:0x693cFD911523ccaE1a14AdE2501ae4a0A463b446"
      values.$pastUpgrades.0.2.0:
-        "0x693cFD911523ccaE1a14AdE2501ae4a0A463b446"
+        "eth:0x693cFD911523ccaE1a14AdE2501ae4a0A463b446"
      values.guardian:
-        "0x6E226fa22e5F19363d231D3FA048aaBa73CC1f47"
+        "eth:0x6E226fa22e5F19363d231D3FA048aaBa73CC1f47"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33:
-        "Proxy"
      implementationNames.0x693cFD911523ccaE1a14AdE2501ae4a0A463b446:
-        "CeloSuperchainConfig"
      implementationNames.eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33:
+        "Proxy"
      implementationNames.eth:0x693cFD911523ccaE1a14AdE2501ae4a0A463b446:
+        "CeloSuperchainConfig"
    }
```

```diff
    EOA  (0xA6F1c6c24De8b112dd3867dB907d187d490e6ddF) {
    +++ description: None
      address:
-        "0xA6F1c6c24De8b112dd3867dB907d187d490e6ddF"
+        "eth:0xA6F1c6c24De8b112dd3867dB907d187d490e6ddF"
    }
```

```diff
    contract MIPS (0xaA59A0777648BC75cd10364083e878c1cCd6112a) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      address:
-        "0xaA59A0777648BC75cd10364083e878c1cCd6112a"
+        "eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a"
      values.oracle:
-        "0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
+        "eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
      implementationNames.0xaA59A0777648BC75cd10364083e878c1cCd6112a:
-        "MIPS"
      implementationNames.eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a:
+        "MIPS"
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
    EOA  (0xB963047c5D875b7FE777339B1E6B61ac4df1f3e2) {
    +++ description: None
      address:
-        "0xB963047c5D875b7FE777339B1E6B61ac4df1f3e2"
+        "eth:0xB963047c5D875b7FE777339B1E6B61ac4df1f3e2"
    }
```

```diff
    EOA  (0xbcA67eE5188efc419c42C91156EcC888b20664f3) {
    +++ description: None
      address:
-        "0xbcA67eE5188efc419c42C91156EcC888b20664f3"
+        "eth:0xbcA67eE5188efc419c42C91156EcC888b20664f3"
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
    contract Celo Multisig 1 (0xC03172263409584f7860C25B6eB4985f0f6F4636) {
    +++ description: None
      address:
-        "0xC03172263409584f7860C25B6eB4985f0f6F4636"
+        "eth:0xC03172263409584f7860C25B6eB4985f0f6F4636"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0xB963047c5D875b7FE777339B1E6B61ac4df1f3e2"
+        "eth:0xB963047c5D875b7FE777339B1E6B61ac4df1f3e2"
      values.$members.1:
-        "0x6FDb3eA186981aA32DD8e7B782d95733Ca3c13A1"
+        "eth:0x6FDb3eA186981aA32DD8e7B782d95733Ca3c13A1"
      values.$members.2:
-        "0xd0cE4D055d04bDA69b20815A3F796019bB68c6Db"
+        "eth:0xd0cE4D055d04bDA69b20815A3F796019bB68c6Db"
      values.$members.3:
-        "0x148dfaC5dF51Ab1D7b02a3B53f1e2Da1F0A6B5Ca"
+        "eth:0x148dfaC5dF51Ab1D7b02a3B53f1e2Da1F0A6B5Ca"
      values.$members.4:
-        "0x5f70938aA8d2fd91EE3959998E5DdaACFb6Ffb85"
+        "eth:0x5f70938aA8d2fd91EE3959998E5DdaACFb6Ffb85"
      values.$members.5:
-        "0xD1C635987B6Aa287361d08C6461491Fa9df087f2"
+        "eth:0xD1C635987B6Aa287361d08C6461491Fa9df087f2"
      values.$members.6:
-        "0x2BE5E223E368E8c0f404a1f3Eb4eB09f99C8FaD8"
+        "eth:0x2BE5E223E368E8c0f404a1f3Eb4eB09f99C8FaD8"
      values.$members.7:
-        "0xc3E966E79eF1aA4751221F55fB8A36589C24C0cA"
+        "eth:0xc3E966E79eF1aA4751221F55fB8A36589C24C0cA"
      implementationNames.0xC03172263409584f7860C25B6eB4985f0f6F4636:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0xC03172263409584f7860C25B6eB4985f0f6F4636:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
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
    EOA  (0xc3E966E79eF1aA4751221F55fB8A36589C24C0cA) {
    +++ description: None
      address:
-        "0xc3E966E79eF1aA4751221F55fB8A36589C24C0cA"
+        "eth:0xc3E966E79eF1aA4751221F55fB8A36589C24C0cA"
    }
```

```diff
    contract OptimismPortal2 (0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      address:
-        "0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
+        "eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x215A5fF85308A72A772F09B520dA71D3520e9aC7"
+        "eth:0x215A5fF85308A72A772F09B520dA71D3520e9aC7"
      values.$pastUpgrades.0.2.0:
-        "0x6322C2f2D6a4305Fc033754d486A5A067Ee5F9b1"
+        "eth:0x6322C2f2D6a4305Fc033754d486A5A067Ee5F9b1"
      values.$pastUpgrades.1.2.0:
-        "0x3Da872782f9fB696fD72Af2ec9313a56bDA6f06d"
+        "eth:0x3Da872782f9fB696fD72Af2ec9313a56bDA6f06d"
      values.$pastUpgrades.2.2.0:
-        "0xBeD463769920dAc19a7E2aDf47B6C6Bb6480bD97"
+        "eth:0xBeD463769920dAc19a7E2aDf47B6C6Bb6480bD97"
      values.$pastUpgrades.3.2.0:
-        "0x215A5fF85308A72A772F09B520dA71D3520e9aC7"
+        "eth:0x215A5fF85308A72A772F09B520dA71D3520e9aC7"
      values.disputeGameFactory:
-        "0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
+        "eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
      values.guardian:
-        "0x6E226fa22e5F19363d231D3FA048aaBa73CC1f47"
+        "eth:0x6E226fa22e5F19363d231D3FA048aaBa73CC1f47"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      values.systemConfig:
-        "0x89E31965D844a309231B1f17759Ccaf1b7c09861"
+        "eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
      implementationNames.0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC:
-        "Proxy"
      implementationNames.0x215A5fF85308A72A772F09B520dA71D3520e9aC7:
-        "OptimismPortal2"
      implementationNames.eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC:
+        "Proxy"
      implementationNames.eth:0x215A5fF85308A72A772F09B520dA71D3520e9aC7:
+        "OptimismPortal2"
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
    EOA  (0xc963AE163C7d1DD4d452EA8d9684c4C24655E1E8) {
    +++ description: None
      address:
-        "0xc963AE163C7d1DD4d452EA8d9684c4C24655E1E8"
+        "eth:0xc963AE163C7d1DD4d452EA8d9684c4C24655E1E8"
    }
```

```diff
    contract FaultDisputeGame (0xcc744008aD3306a716fED303b0A6eA5b5d0690a5) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      address:
-        "0xcc744008aD3306a716fED303b0A6eA5b5d0690a5"
+        "eth:0xcc744008aD3306a716fED303b0A6eA5b5d0690a5"
      values.anchorStateRegistry:
-        "0x9F18D91949731E766f294A14027bBFE8F28328CC"
+        "eth:0x9F18D91949731E766f294A14027bBFE8F28328CC"
      values.gameCreator:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.l2BlockNumberChallenger:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.vm:
-        "0xaA59A0777648BC75cd10364083e878c1cCd6112a"
+        "eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a"
      values.weth:
-        "0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
+        "eth:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
      implementationNames.0xcc744008aD3306a716fED303b0A6eA5b5d0690a5:
-        "FaultDisputeGame"
      implementationNames.eth:0xcc744008aD3306a716fED303b0A6eA5b5d0690a5:
+        "FaultDisputeGame"
    }
```

```diff
    EOA  (0xd0cE4D055d04bDA69b20815A3F796019bB68c6Db) {
    +++ description: None
      address:
-        "0xd0cE4D055d04bDA69b20815A3F796019bB68c6Db"
+        "eth:0xd0cE4D055d04bDA69b20815A3F796019bB68c6Db"
    }
```

```diff
    contract Safe (0xD1C635987B6Aa287361d08C6461491Fa9df087f2) {
    +++ description: None
      address:
-        "0xD1C635987B6Aa287361d08C6461491Fa9df087f2"
+        "eth:0xD1C635987B6Aa287361d08C6461491Fa9df087f2"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0x4092A77bAF58fef0309452cEaCb09221e556E112"
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      values.$members.1:
-        "0xD8091Ded796FE12A4D202Ca7Ab4DA6212BadC564"
+        "eth:0xD8091Ded796FE12A4D202Ca7Ab4DA6212BadC564"
      values.$members.2:
-        "0xc963AE163C7d1DD4d452EA8d9684c4C24655E1E8"
+        "eth:0xc963AE163C7d1DD4d452EA8d9684c4C24655E1E8"
      implementationNames.0xD1C635987B6Aa287361d08C6461491Fa9df087f2:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0xD1C635987B6Aa287361d08C6461491Fa9df087f2:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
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
    EOA  (0xD8091Ded796FE12A4D202Ca7Ab4DA6212BadC564) {
    +++ description: None
      address:
-        "0xD8091Ded796FE12A4D202Ca7Ab4DA6212BadC564"
+        "eth:0xD8091Ded796FE12A4D202Ca7Ab4DA6212BadC564"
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
    EOA  (0xE0024dCadff414fCb0AAfBB475e92Ccc367E1A84) {
    +++ description: None
      address:
-        "0xE0024dCadff414fCb0AAfBB475e92Ccc367E1A84"
+        "eth:0xE0024dCadff414fCb0AAfBB475e92Ccc367E1A84"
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
    EOA  (0xEF9A98511939eEe6Ec69af62082E3F2ff606877c) {
    +++ description: None
      address:
-        "0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
+        "eth:0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
    }
```

```diff
    contract DisputeGameFactory (0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      address:
-        "0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
+        "eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
      values.$admin:
-        "0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      values.$implementation:
-        "0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
+        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
      values.$pastUpgrades.0.2.0:
-        "0xe8b013bEE7Bd603e2f0B4825638559d645A4C4CB"
+        "eth:0xe8b013bEE7Bd603e2f0B4825638559d645A4C4CB"
      values.$pastUpgrades.1.2.0:
-        "0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
+        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
      values.gameImpls.0:
-        "0xcc744008aD3306a716fED303b0A6eA5b5d0690a5"
+        "eth:0xcc744008aD3306a716fED303b0A6eA5b5d0690a5"
      values.gameImpls.1:
-        "0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02"
+        "eth:0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02"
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
-        "0x4092A77bAF58fef0309452cEaCb09221e556E112"
+        "eth:0x4092A77bAF58fef0309452cEaCb09221e556E112"
      implementationNames.0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683:
-        "Proxy"
      implementationNames.0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
-        "DisputeGameFactory"
      implementationNames.eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683:
+        "Proxy"
      implementationNames.eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
+        "DisputeGameFactory"
    }
```

```diff
    EOA  (0xff00000000000000000000000000000000042220) {
    +++ description: None
      address:
-        "0xff00000000000000000000000000000000042220"
+        "eth:0xff00000000000000000000000000000000042220"
    }
```

```diff
+   Status: CREATED
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748)
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
```

```diff
+   Status: CREATED
    contract Celo native asset Token (0x057898f3C43F129a17517B9056D23851F124b19f)
    +++ description: None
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
    contract L1CrossDomainMessenger (0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x3C519816C5BdC0a0199147594F83feD4F5847f13)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract CeloProxyAdminOwner (0x4092A77bAF58fef0309452cEaCb09221e556E112)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0x55093104b76FAA602F9d6c35A5FFF576bE78d753)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x783A434532Ee94667979213af1711505E8bFE374)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x89E31965D844a309231B1f17759Ccaf1b7c09861)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DelayedWETH (0x9c314E8057025F2982aa4B3923Abd741A8e8DE91)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract Celo Multisig 2 (0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0x9F18D91949731E766f294A14027bBFE8F28328CC)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract DelayedWETH (0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract SuperchainConfigLocal (0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33)
    +++ description: A local contract acting as source of truth for the paused status and the guardian role for the local chain.
```

```diff
+   Status: CREATED
    contract MIPS (0xaA59A0777648BC75cd10364083e878c1cCd6112a)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract Celo Multisig 1 (0xC03172263409584f7860C25B6eB4985f0f6F4636)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal2 (0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC)
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B)
    +++ description: allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0xcc744008aD3306a716fED303b0A6eA5b5d0690a5)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract Safe (0xD1C635987B6Aa287361d08C6461491Fa9df087f2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

Generated with discovered.json: 0xe92f4474cf95584be345bd8eda4e2fc6aa1196d7

# Diff at Mon, 14 Jul 2025 08:02:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22882513
- current block number: 22882513

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22882513 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x5a26972d20a0d99b09f72545140c151dad15eca8

# Diff at Wed, 09 Jul 2025 15:55:00 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d05d4ec9af28b2df4e687d7b7676cddffcae6887 block: 22437734
- current block number: 22882513

## Description

Isthmus upgrade - Celo edition (non-standard contracts), added all templates.

no significant changes apart from the standard isthmus ones!

- OptimismPortal2: 
  - diff with prev: https://disco.l2beat.com/diff/eth:0x3Da872782f9fB696fD72Af2ec9313a56bDA6f06d/eth:0x215A5fF85308A72A772F09B520dA71D3520e9aC7
  - diff with op stack standard @ same version (adds custom gastoken): https://disco.l2beat.com/diff/eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4/eth:0x215A5fF85308A72A772F09B520dA71D3520e9aC7
- SystemConfig: https://disco.l2beat.com/diff/eth:0x911EA44d22EB903515378625dA3a0E09D2E1B074/eth:0x9c61C5a8FF9408B83ac92571278550097A9d2BB5
- L1StandardBridge: https://disco.l2beat.com/diff/eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A/eth:0x28841965B26d41304905A836Da5C0921DA7dBB84
- L1CDM: https://disco.l2beat.com/diff/eth:0x3d5a67747dE7E09b0d71F5d782c8b45f6307B9Fd/eth:0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212

## Watched changes

```diff
    EOA  (0x1204884E697efD929729B9A717Ea14496298A689) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"propose","from":"eth:0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755","role":".proposer"}]
    }
```

```diff
    contract L1CrossDomainMessenger (0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x63e8f4931670a580e9e4b27d106235189507cc22a57c6c7aecd8f8a79d8d08ee"
+        "0x6831ab5545aca99fd05c64f6718bff61dc5cbdb7d5b248257ea6e95a132024c3"
      values.$implementation:
-        "0xDE47b113E4157ed15fA46c5572562aC11146c5eA"
+        "0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212"
      values.$pastUpgrades.1:
+        ["2025-07-07T10:24:11.000Z","0x14663947fe932e8ad6d57fe9aa61910d8d2e5fc37ac5e16e4345c3f8e2f7b2d2",["0x3d5a67747dE7E09b0d71F5d782c8b45f6307B9Fd"]]
      values.$pastUpgrades.2:
+        ["2025-07-07T10:27:11.000Z","0xa9816c6dcbbe126e3b5c56f26ecfeebcb2dc03ab78535a7d5ed2bcdeea7ccf39",["0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212"]]
      values.$upgradeCount:
-        1
+        3
      values.version:
-        "2.4.1-beta.2"
+        "2.6.0"
      values.ENCODING_OVERHEAD:
+        260
      values.FLOOR_CALLDATA_OVERHEAD:
+        40
      values.TX_BASE_GAS:
+        21000
      implementationNames.0xDE47b113E4157ed15fA46c5572562aC11146c5eA:
-        "L1CrossDomainMessenger"
      implementationNames.0x807124F75FF2120b2f26D7e6f9e39C03ee9DE212:
+        "L1CrossDomainMessenger"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract L1ERC721Bridge (0x3C519816C5BdC0a0199147594F83feD4F5847f13) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x8d03a6303efd76759aaa7d52a65a151d851750f2f816678bf97961d413d4b9c0"
+        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
      values.$implementation:
-        "0xad5D111e961A5E451C8172034115bcc0551b6551"
+        "0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
      values.$pastUpgrades.1:
+        ["2025-07-07T10:24:11.000Z","0x14663947fe932e8ad6d57fe9aa61910d8d2e5fc37ac5e16e4345c3f8e2f7b2d2",["0x276d3730f219f7ec22274f7263180b8452B46d47"]]
      values.$pastUpgrades.2:
+        ["2025-07-07T10:27:11.000Z","0xa9816c6dcbbe126e3b5c56f26ecfeebcb2dc03ab78535a7d5ed2bcdeea7ccf39",["0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"]]
      values.$upgradeCount:
-        1
+        3
      values.version:
-        "2.2.0-beta.1"
+        "2.4.0"
      implementationNames.0xad5D111e961A5E451C8172034115bcc0551b6551:
-        "L1ERC721Bridge"
      implementationNames.0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
+        "L1ERC721Bridge"
    }
```

```diff
    contract CeloProxyAdminOwner (0x4092A77bAF58fef0309452cEaCb09221e556E112) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"upgrade","from":"eth:0x057898f3C43F129a17517B9056D23851F124b19f","role":"admin","via":[{"address":"eth:0x783A434532Ee94667979213af1711505E8bFE374"}]}
      receivedPermissions.9.from:
-        "eth:0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
+        "eth:0x9F18D91949731E766f294A14027bBFE8F28328CC"
    }
```

```diff
    EOA  (0x6b145Ebf66602Ec524b196426B46631259689583) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"challenge","from":"eth:0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755","role":".challenger"}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0xa4526e33eb750144164c05badf980525f867cae82e7db6e108b17aeb61b99924"
+        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
      values.$implementation:
-        "0x0B3004b843dA84FE5D4C46AeB5E80F826e5CD69A"
+        "0x5493f4677A186f64805fe7317D6993ba4863988F"
      values.$pastUpgrades.1:
+        ["2025-07-07T10:24:11.000Z","0x14663947fe932e8ad6d57fe9aa61910d8d2e5fc37ac5e16e4345c3f8e2f7b2d2",["0x5493f4677A186f64805fe7317D6993ba4863988F"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "1.10.1-beta.4"
+        "1.10.1"
      implementationNames.0x0B3004b843dA84FE5D4C46AeB5E80F826e5CD69A:
-        "OptimismMintableERC20Factory"
      implementationNames.0x5493f4677A186f64805fe7317D6993ba4863988F:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract ProxyAdmin (0x783A434532Ee94667979213af1711505E8bFE374) {
    +++ description: None
      directlyReceivedPermissions.1:
+        {"permission":"upgrade","from":"eth:0x057898f3C43F129a17517B9056D23851F124b19f","role":"admin"}
      directlyReceivedPermissions.7.from:
-        "eth:0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
+        "eth:0x9F18D91949731E766f294A14027bBFE8F28328CC"
    }
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (0x876e8eeE292F23F163C9bCA406eDD65bEAEFBEBC)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
    contract SystemConfig (0x89E31965D844a309231B1f17759Ccaf1b7c09861) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
+        "0xde1dd3a62e9db0a611ef7256805eb375a1fa1a6c8fa0ba6afc44df5b3cd7d8be"
      values.$implementation:
-        "0x7b5a84F818B6fC3F079EE87c214F369062188D2A"
+        "0x9c61C5a8FF9408B83ac92571278550097A9d2BB5"
      values.$pastUpgrades.1:
+        ["2025-07-07T10:24:11.000Z","0x14663947fe932e8ad6d57fe9aa61910d8d2e5fc37ac5e16e4345c3f8e2f7b2d2",["0x911EA44d22EB903515378625dA3a0E09D2E1B074"]]
      values.$pastUpgrades.2:
+        ["2025-07-07T10:27:11.000Z","0xa9816c6dcbbe126e3b5c56f26ecfeebcb2dc03ab78535a7d5ed2bcdeea7ccf39",["0x9c61C5a8FF9408B83ac92571278550097A9d2BB5"]]
      values.$upgradeCount:
-        1
+        3
      values.version:
-        "2.3.0"
+        "2.5.0"
      values.getAddresses:
+        {"l1CrossDomainMessenger":"0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95","l1ERC721Bridge":"0x3C519816C5BdC0a0199147594F83feD4F5847f13","l1StandardBridge":"0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe","disputeGameFactory":"0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683","optimismPortal":"0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC","optimismMintableERC20Factory":"0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906","gasPayingToken":"0x057898f3C43F129a17517B9056D23851F124b19f"}
      values.operatorFeeConstant:
+        0
      values.operatorFeeScalar:
+        0
      implementationNames.0x7b5a84F818B6fC3F079EE87c214F369062188D2A:
-        "SystemConfig"
      implementationNames.0x9c61C5a8FF9408B83ac92571278550097A9d2BB5:
+        "SystemConfig"
    }
```

```diff
-   Status: DELETED
    contract MIPS (0x8A12E1754f729C0856E2E32D4821577f0B245bfA)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract DelayedWETH (0x9c314E8057025F2982aa4B3923Abd741A8e8DE91) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x2301d347829ef824a15e141e20cb7f1567a2425ebc534de28ee1f56ca3d48189"
+        "0x1c7d0fda5ed6d8fc7f5b5f7df5e307f0fcfd173fa5833ea9fce8875d5d44d86a"
      values.$implementation:
-        "0xDFBB69681F217aB3221E94AFCA4fEa51f5c6a779"
+        "0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"
      values.$pastUpgrades.1:
+        ["2025-07-07T10:24:11.000Z","0x14663947fe932e8ad6d57fe9aa61910d8d2e5fc37ac5e16e4345c3f8e2f7b2d2",["0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "1.2.0-beta.3"
+        "1.3.0"
      implementationNames.0xDFBB69681F217aB3221E94AFCA4fEa51f5c6a779:
-        "DelayedWETH"
      implementationNames.0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796:
+        "DelayedWETH"
    }
```

```diff
    contract L1StandardBridge (0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x660d3bcc53c06135b0810d3b5ca347ffde4e6a49e66f0bb081771b45d0baa1e5"
+        "0xcc038053dba84fe88b91f9062f3927165798c810fed5cb953c2045de301daf95"
      values.$implementation:
-        "0x5e21245e97A7BB4733f72c412DcdDCED1f408587"
+        "0x28841965B26d41304905A836Da5C0921DA7dBB84"
      values.version:
-        "2.2.1-beta.2"
+        "2.3.0"
      implementationNames.0x5e21245e97A7BB4733f72c412DcdDCED1f408587:
-        "L1StandardBridge"
      implementationNames.0x28841965B26d41304905A836Da5C0921DA7dBB84:
+        "L1StandardBridge"
    }
```

```diff
-   Status: DELETED
    contract AnchorStateRegistry (0xa24Bf5Bc02997f63da4e2C7F802067e05a102504)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
    contract DelayedWETH (0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x2301d347829ef824a15e141e20cb7f1567a2425ebc534de28ee1f56ca3d48189"
+        "0x1c7d0fda5ed6d8fc7f5b5f7df5e307f0fcfd173fa5833ea9fce8875d5d44d86a"
      values.$implementation:
-        "0xDFBB69681F217aB3221E94AFCA4fEa51f5c6a779"
+        "0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"
      values.$pastUpgrades.1:
+        ["2025-07-07T10:24:11.000Z","0x14663947fe932e8ad6d57fe9aa61910d8d2e5fc37ac5e16e4345c3f8e2f7b2d2",["0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "1.2.0-beta.3"
+        "1.3.0"
      implementationNames.0xDFBB69681F217aB3221E94AFCA4fEa51f5c6a779:
-        "DelayedWETH"
      implementationNames.0x1e121E21E1A11Ae47C0EFE8A7E13ae3eb4923796:
+        "DelayedWETH"
    }
```

```diff
    contract OptimismPortal2 (0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x3428a8cdf5cc8628eb5234317ac9c44a21c8171ebfea260dfae5ad3c629b9e3b"
+        "0x61779e0cf81852e74f9420c1500237e5c588b39f95b03369daca20d2e624b741"
      values.$implementation:
-        "0x3Da872782f9fB696fD72Af2ec9313a56bDA6f06d"
+        "0x215A5fF85308A72A772F09B520dA71D3520e9aC7"
      values.$pastUpgrades.2:
+        ["2025-07-07T10:24:11.000Z","0x14663947fe932e8ad6d57fe9aa61910d8d2e5fc37ac5e16e4345c3f8e2f7b2d2",["0xBeD463769920dAc19a7E2aDf47B6C6Bb6480bD97"]]
      values.$pastUpgrades.3:
+        ["2025-07-07T10:27:11.000Z","0xa9816c6dcbbe126e3b5c56f26ecfeebcb2dc03ab78535a7d5ed2bcdeea7ccf39",["0x215A5fF85308A72A772F09B520dA71D3520e9aC7"]]
      values.$upgradeCount:
-        2
+        4
      values.version:
-        "3.11.0-beta.6"
+        "3.14.0"
      implementationNames.0x3Da872782f9fB696fD72Af2ec9313a56bDA6f06d:
-        "OptimismPortal2"
      implementationNames.0x215A5fF85308A72A772F09B520dA71D3520e9aC7:
+        "OptimismPortal2"
    }
```

```diff
-   Status: DELETED
    contract PreimageOracle (0xfaB0F466955D87e596Ca87E20c505bB6470D0DC4)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
    contract DisputeGameFactory (0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0xe74de8a6ebfd4ec156cf8699ce372d14df81ea1ce6e0a4b4460f1b3575aa658a"
+        "0x85ca17941ef36ac6b28a4f8f89803d0d41ef419c47586dcd3acdb47ee9617285"
      values.$implementation:
-        "0xe8b013bEE7Bd603e2f0B4825638559d645A4C4CB"
+        "0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
      values.$pastUpgrades.1:
+        ["2025-07-07T10:24:11.000Z","0x14663947fe932e8ad6d57fe9aa61910d8d2e5fc37ac5e16e4345c3f8e2f7b2d2",["0x4bbA758F006Ef09402eF31724203F316ab74e4a0"]]
      values.$upgradeCount:
-        1
+        2
      values.gameImpls.0:
-        "0x876e8eeE292F23F163C9bCA406eDD65bEAEFBEBC"
+        "0xcc744008aD3306a716fED303b0A6eA5b5d0690a5"
      values.gameImpls.1:
-        "0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755"
+        "0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02"
      values.version:
-        "1.0.1-beta.3"
+        "1.0.1"
      implementationNames.0xe8b013bEE7Bd603e2f0B4825638559d645A4C4CB:
-        "DisputeGameFactory"
      implementationNames.0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
+        "DisputeGameFactory"
    }
```

```diff
+   Status: CREATED
    contract Celo native asset Token (0x057898f3C43F129a17517B9056D23851F124b19f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x25c2e07A24a74F9FA54f7CA5ddAfedB2264a5d02)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0x9F18D91949731E766f294A14027bBFE8F28328CC)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract MIPS (0xaA59A0777648BC75cd10364083e878c1cCd6112a)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0xcc744008aD3306a716fED303b0A6eA5b5d0690a5)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    | 270 ++++++--
 .../.flat/Celo native asset Token/CeloTokenL1.sol  | 763 +++++++++++++++++++++
 .../.flat/Celo native asset Token/Proxy.p.sol      | 200 ++++++
 .../DelayedWETH.sol                                |  30 +-
 .../DelayedWETH.sol                                |  30 +-
 .../DisputeGameFactory/DisputeGameFactory.sol      |   8 +-
 .../{.flat@22437734 => .flat}/FaultDisputeGame.sol | 230 +++++--
 .../L1CrossDomainMessenger.sol                     | 366 +++++++++-
 .../L1ERC721Bridge/L1ERC721Bridge.sol              | 216 +++---
 .../L1StandardBridge/L1StandardBridge.sol          | 255 +++----
 .../ethereum/{.flat@22437734 => .flat}/MIPS.sol    |  75 +-
 .../OptimismMintableERC20Factory.sol               |   8 +-
 .../OptimismPortal2/OptimismPortal2.sol            | 191 +++++-
 .../PermissionedDisputeGame.sol                    | 267 ++++---
 .../{.flat@22437734 => .flat}/PreimageOracle.sol   |  71 +-
 .../SystemConfig/SystemConfig.sol                  |  89 +--
 16 files changed, 2422 insertions(+), 647 deletions(-)
```

Generated with discovered.json: 0x907e9adfe3e8034d50e4b10ebeac62b3bc839075

# Diff at Fri, 04 Jul 2025 12:18:56 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22437734
- current block number: 22437734

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437734 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      directlyReceivedPermissions.0.from:
-        "ethereum:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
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
    EOA  (0x0cd08c7f7A96AA9635f761b49216B9eA74C5cA60) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
+        "eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
    }
```

```diff
    EOA  (0x1204884E697efD929729B9A717Ea14496298A689) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755"
+        "eth:0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755"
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
    contract CeloProxyAdminOwner (0x4092A77bAF58fef0309452cEaCb09221e556E112) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.0.from:
-        "ethereum:0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
+        "eth:0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
      receivedPermissions.1.from:
-        "ethereum:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
+        "eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
      receivedPermissions.2.from:
-        "ethereum:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
+        "eth:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.3.from:
-        "ethereum:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.4.from:
-        "ethereum:0x3C519816C5BdC0a0199147594F83feD4F5847f13"
+        "eth:0x3C519816C5BdC0a0199147594F83feD4F5847f13"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.5.from:
-        "ethereum:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
+        "eth:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.6.from:
-        "ethereum:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
+        "eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.7.from:
-        "ethereum:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
+        "eth:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.8.from:
-        "ethereum:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
+        "eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.9.from:
-        "ethereum:0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
+        "eth:0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.10.from:
-        "ethereum:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
+        "eth:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
      receivedPermissions.11.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.11.from:
-        "ethereum:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      receivedPermissions.12.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.12.from:
-        "ethereum:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
+        "eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
      receivedPermissions.13.via.0.address:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
      receivedPermissions.13.from:
-        "ethereum:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
+        "eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x783A434532Ee94667979213af1711505E8bFE374"
+        "eth:0x783A434532Ee94667979213af1711505E8bFE374"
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
    EOA  (0x6b145Ebf66602Ec524b196426B46631259689583) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755"
+        "eth:0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755"
    }
```

```diff
    EOA  (0x6E226fa22e5F19363d231D3FA048aaBa73CC1f47) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
    }
```

```diff
    contract ProxyAdmin (0x783A434532Ee94667979213af1711505E8bFE374) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
+        "eth:0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
+        "eth:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x3C519816C5BdC0a0199147594F83feD4F5847f13"
+        "eth:0x3C519816C5BdC0a0199147594F83feD4F5847f13"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
+        "eth:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
+        "eth:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
+        "eth:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
+        "eth:0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
+        "eth:0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
+        "eth:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
      directlyReceivedPermissions.9.from:
-        "ethereum:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      directlyReceivedPermissions.10.from:
-        "ethereum:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
+        "eth:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
      directlyReceivedPermissions.11.from:
-        "ethereum:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
+        "eth:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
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
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      receivedPermissions.0.from:
-        "ethereum:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "eth:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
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
    EOA  (0xbcA67eE5188efc419c42C91156EcC888b20664f3) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
+        "eth:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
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

Generated with discovered.json: 0xc4e27a0026464f69139c0224f2aad719377d9844

# Diff at Mon, 16 Jun 2025 10:14:37 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22437734
- current block number: 22437734

## Description

Config: add permissioned opfp role tags.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437734 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x783A434532Ee94667979213af1711505E8bFE374"
    }
```

```diff
    contract CeloProxyAdminOwner (0x4092A77bAF58fef0309452cEaCb09221e556E112) {
    +++ description: None
      receivedPermissions.13:
+        {"permission":"upgrade","from":"ethereum:0x89E31965D844a309231B1f17759Ccaf1b7c09861","role":"admin","via":[{"address":"ethereum:0x783A434532Ee94667979213af1711505E8bFE374"}]}
      receivedPermissions.12.from:
-        "ethereum:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
+        "ethereum:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      receivedPermissions.11.from:
-        "ethereum:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "ethereum:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
      receivedPermissions.10.from:
-        "ethereum:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
+        "ethereum:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
      receivedPermissions.9.from:
-        "ethereum:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
+        "ethereum:0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
      receivedPermissions.8.from:
-        "ethereum:0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
+        "ethereum:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
      receivedPermissions.7.from:
-        "ethereum:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
+        "ethereum:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
      receivedPermissions.6.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.6.from:
-        "ethereum:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
+        "ethereum:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
      receivedPermissions.6.role:
-        "admin"
+        ".owner"
      receivedPermissions.6.via:
-        [{"address":"ethereum:0x783A434532Ee94667979213af1711505E8bFE374"}]
      receivedPermissions.6.description:
+        "can pull funds from the contract in case of emergency."
      receivedPermissions.5.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.5.from:
-        "ethereum:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
+        "ethereum:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
      receivedPermissions.5.description:
-        "can pull funds from the contract in case of emergency."
      receivedPermissions.5.role:
-        ".owner"
+        "admin"
      receivedPermissions.5.via:
+        [{"address":"ethereum:0x783A434532Ee94667979213af1711505E8bFE374"}]
      receivedPermissions.4.from:
-        "ethereum:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
+        "ethereum:0x3C519816C5BdC0a0199147594F83feD4F5847f13"
      receivedPermissions.3.from:
-        "ethereum:0x3C519816C5BdC0a0199147594F83feD4F5847f13"
+        "ethereum:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
    }
```

```diff
    contract ProxyAdmin (0x783A434532Ee94667979213af1711505E8bFE374) {
    +++ description: None
      directlyReceivedPermissions.11:
+        {"permission":"upgrade","from":"ethereum:0x89E31965D844a309231B1f17759Ccaf1b7c09861","role":"admin"}
      directlyReceivedPermissions.10.from:
-        "ethereum:0x89E31965D844a309231B1f17759Ccaf1b7c09861"
+        "ethereum:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      directlyReceivedPermissions.9.from:
-        "ethereum:0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "ethereum:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
+        "ethereum:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
+        "ethereum:0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
+        "ethereum:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
+        "ethereum:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
+        "ethereum:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
+        "ethereum:0x3C519816C5BdC0a0199147594F83feD4F5847f13"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x3C519816C5BdC0a0199147594F83feD4F5847f13"
+        "ethereum:0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95"
    }
```

Generated with discovered.json: 0x5a298bf0e3708a9384044d5d3cee90b51e616711

# Diff at Fri, 30 May 2025 06:57:02 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22437734
- current block number: 22437734

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437734 (main branch discovery), not current.

```diff
    contract SystemConfig (0x89E31965D844a309231B1f17759Ccaf1b7c09861) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0x79073058ea88e5a3873948aa423fda7be77118a9

# Diff at Fri, 23 May 2025 09:40:54 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22437734
- current block number: 22437734

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437734 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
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
    EOA  (0x0cd08c7f7A96AA9635f761b49216B9eA74C5cA60) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    EOA  (0x1204884E697efD929729B9A717Ea14496298A689) {
    +++ description: None
      receivedPermissions.0.role:
+        ".proposer"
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
    contract CeloProxyAdminOwner (0x4092A77bAF58fef0309452cEaCb09221e556E112) {
    +++ description: None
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
      receivedPermissions.4.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.4.from:
-        "0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
+        "0x89E31965D844a309231B1f17759Ccaf1b7c09861"
      receivedPermissions.4.description:
-        "can pull funds from the contract in case of emergency."
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.4.via:
+        [{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]
      receivedPermissions.3.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.3.from:
-        "0x89E31965D844a309231B1f17759Ccaf1b7c09861"
+        "0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
      receivedPermissions.3.via:
-        [{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]
      receivedPermissions.3.description:
+        "can pull funds from the contract in case of emergency."
      receivedPermissions.3.role:
+        ".owner"
      receivedPermissions.2.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.2.from:
-        "0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
+        "0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
      receivedPermissions.2.description:
-        "set and change address mappings."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.2.role:
+        ".$admin"
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.1.from:
-        "0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
+        "0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
      receivedPermissions.1.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
+        "set and change address mappings."
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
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
    EOA  (0x6b145Ebf66602Ec524b196426B46631259689583) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challenger"
    }
```

```diff
    EOA  (0x6E226fa22e5F19363d231D3FA048aaBa73CC1f47) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    contract ProxyAdmin (0x783A434532Ee94667979213af1711505E8bFE374) {
    +++ description: None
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
      directlyReceivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.1.from:
-        "0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
+        "0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
      directlyReceivedPermissions.1.description:
-        "set and change address mappings."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.0.from:
-        "0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe"
+        "0x55093104b76FAA602F9d6c35A5FFF576bE78d753"
      directlyReceivedPermissions.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
+        "set and change address mappings."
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
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      receivedPermissions.0.role:
+        ".superchainConfig"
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
    EOA  (0xbcA67eE5188efc419c42C91156EcC888b20664f3) {
    +++ description: None
      receivedPermissions.0.role:
+        ".owner"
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

Generated with discovered.json: 0x437d55dad42be3abef90bce989c04757766721e1

# Diff at Fri, 09 May 2025 10:09:07 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c3a1d49c07f4092914d62c65181e5fec18a88318 block: 22437734
- current block number: 22437734

## Description

Config related: Move IFs to the editable string for condition configs (yeet IFs from the automatic resolver).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437734 (main branch discovery), not current.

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
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      receivedPermissions.0.condition:
-        "the (global) 0x95703e0982140D16f8ebA6d158FccEde42f04a4C is paused."
+        "if the (global) 0x95703e0982140D16f8ebA6d158FccEde42f04a4C is paused."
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

Generated with discovered.json: 0x4666937aa7dcf66bd825aedfe7523cf6dc1c2b36

# Diff at Thu, 08 May 2025 08:48:52 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e1926142ab0c57cc131de4d8da307e13d9af54d block: 22208467
- current block number: 22437734

## Description

OP stack DeputyPauser upgrade (see op mainnet for more info).

## Watched changes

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
+   Status: CREATED
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C)
    +++ description: Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
```

## Source code changes

```diff
.../celo/ethereum/.flat/DeputyPauseModule.sol      | 1338 ++++++++++++++++++++
 1 file changed, 1338 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208467 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      usedTypes.0.arg.0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6:
+        "v1.6.0 (cannon64)"
    }
```

```diff
    contract FaultDisputeGame (0x876e8eeE292F23F163C9bCA406eDD65bEAEFBEBC) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      usedTypes.0.arg.0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6:
+        "v1.6.0 (cannon64)"
    }
```

Generated with discovered.json: 0xb3f378b1a0837f1bbfe0384a72ffe5c57850e31e

# Diff at Tue, 29 Apr 2025 08:19:01 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22208467
- current block number: 22208467

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208467 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      issuedPermissions:
-        [{"permission":"interact","to":"0x24424336F04440b1c28685a38303aC33C9D14a25","description":"can remove members of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d.","via":[]}]
    }
```

```diff
    contract PermissionedDisputeGame (0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x6b145Ebf66602Ec524b196426B46631259689583","via":[]},{"permission":"propose","to":"0x1204884E697efD929729B9A717Ea14496298A689","via":[]}]
    }
```

```diff
    contract L1ERC721Bridge (0x3C519816C5BdC0a0199147594F83feD4F5847f13) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}]
    }
```

```diff
    contract AddressManager (0x55093104b76FAA602F9d6c35A5FFF576bE78d753) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","description":"set and change address mappings.","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}]
    }
```

```diff
    contract SystemConfig (0x89E31965D844a309231B1f17759Ccaf1b7c09861) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x0cd08c7f7A96AA9635f761b49216B9eA74C5cA60","via":[]},{"permission":"upgrade","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}]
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
    contract DelayedWETH (0x9c314E8057025F2982aa4B3923Abd741A8e8DE91) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions:
-        [{"permission":"interact","to":"0xbcA67eE5188efc419c42C91156EcC888b20664f3","description":"can pull funds from the contract in case of emergency.","via":[]},{"permission":"upgrade","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}]
    }
```

```diff
    contract L1StandardBridge (0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}]
    }
```

```diff
    contract AnchorStateRegistry (0xa24Bf5Bc02997f63da4e2C7F802067e05a102504) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}]
    }
```

```diff
    contract DelayedWETH (0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","description":"can pull funds from the contract in case of emergency.","via":[]},{"permission":"upgrade","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}]
    }
```

```diff
    contract SuperchainConfigLocal (0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33) {
    +++ description: A local contract acting as source of truth for the paused status and the guardian role for the local chain.
      issuedPermissions:
-        [{"permission":"guard","to":"0x6E226fa22e5F19363d231D3FA048aaBa73CC1f47","via":[]},{"permission":"interact","to":"0x95703e0982140D16f8ebA6d158FccEde42f04a4C","description":"act as an override that pauses the SuperchainConfigLocal.","condition":"the (global) 0x95703e0982140D16f8ebA6d158FccEde42f04a4C is paused.","via":[]},{"permission":"upgrade","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}]
    }
```

```diff
    contract OptimismPortal2 (0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}]
    }
```

```diff
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A","description":"set and change address mappings.","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]}]
    }
```

```diff
    contract DisputeGameFactory (0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}]
    }
```

Generated with discovered.json: 0xe220ed9292d8e707b6ef35912a92edaa6cfdf969

# Diff at Fri, 11 Apr 2025 13:15:37 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b607477490db79d49274f7585039ac7263456118 block: 22208467
- current block number: 22208467

## Description

Config: global mapping updated for op stack prestates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208467 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755) {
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

```diff
    contract FaultDisputeGame (0x876e8eeE292F23F163C9bCA406eDD65bEAEFBEBC) {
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

Generated with discovered.json: 0xc6bfbf9782002f1d1668cd99a53a81f4b7fc89d1

# Diff at Thu, 10 Apr 2025 14:42:18 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 22208467
- current block number: 22208467

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208467 (main branch discovery), not current.

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0xe4f4e4148ea7d08d17ba43eaf24f1693d6cc9a25

# Diff at Fri, 04 Apr 2025 09:43:57 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@b3154c4385e52c9ffc0dab984c207390e5ccc13d block: 22166253
- current block number: 22194735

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

```diff
    contract DisputeGameFactory (0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.permissionedGamesTotal:
-        42
+        74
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
discovery. Values are for block 22166253 (main branch discovery), not current.

```diff
    contract CeloProxyAdminOwner (0x4092A77bAF58fef0309452cEaCb09221e556E112) {
    +++ description: None
      receivedPermissions.12:
+        {"permission":"upgrade","from":"0x9c314E8057025F2982aa4B3923Abd741A8e8DE91","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}
      receivedPermissions.11.from:
-        "0x9c314E8057025F2982aa4B3923Abd741A8e8DE91"
+        "0x3C519816C5BdC0a0199147594F83feD4F5847f13"
      receivedPermissions.10.from:
-        "0x3C519816C5BdC0a0199147594F83feD4F5847f13"
+        "0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
      receivedPermissions.9.from:
-        "0xa24Bf5Bc02997f63da4e2C7F802067e05a102504"
+        "0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
      receivedPermissions.8.from:
-        "0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906"
+        "0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
      receivedPermissions.7.from:
-        "0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683"
+        "0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
      receivedPermissions.6.from:
-        "0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC"
+        "0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
      receivedPermissions.5.from:
-        "0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33"
+        "0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a"
      receivedPermissions.4.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.4.via:
-        [{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]
      receivedPermissions.4.description:
+        "can pull funds from the contract in case of emergency."
    }
```

```diff
    contract DelayedWETH (0x9c314E8057025F2982aa4B3923Abd741A8e8DE91) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions.1:
+        {"permission":"interact","to":"0xbcA67eE5188efc419c42C91156EcC888b20664f3","description":"can pull funds from the contract in case of emergency.","via":[]}
    }
```

```diff
    contract DelayedWETH (0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0x4092A77bAF58fef0309452cEaCb09221e556E112","via":[{"address":"0x783A434532Ee94667979213af1711505E8bFE374"}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.0.via.0:
-        {"address":"0x783A434532Ee94667979213af1711505E8bFE374"}
      issuedPermissions.0.description:
+        "can pull funds from the contract in case of emergency."
    }
```

```diff
    contract undefined (0xbcA67eE5188efc419c42C91156EcC888b20664f3) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"0x9c314E8057025F2982aa4B3923Abd741A8e8DE91","description":"can pull funds from the contract in case of emergency."}]
    }
```

Generated with discovered.json: 0xb772550f6323acde094961a91b201b34afcfc19d

# Diff at Mon, 31 Mar 2025 10:19:03 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@71ffebe835be10b6d5d09ef65aa19b910de8a2ec block: 22131469
- current block number: 22166253

## Description

sub safe signer change.

## Watched changes

```diff
    contract Safe (0xD1C635987B6Aa287361d08C6461491Fa9df087f2) {
    +++ description: None
      values.$members.2:
+        "0xD8091Ded796FE12A4D202Ca7Ab4DA6212BadC564"
      values.$members.1:
-        "0xD8091Ded796FE12A4D202Ca7Ab4DA6212BadC564"
+        "0xc963AE163C7d1DD4d452EA8d9684c4C24655E1E8"
      values.$members.0:
-        "0xc963AE163C7d1DD4d452EA8d9684c4C24655E1E8"
+        "0x4092A77bAF58fef0309452cEaCb09221e556E112"
      values.multisigThreshold:
-        "2 of 2 (100%)"
+        "2 of 3 (67%)"
    }
```

```diff
    contract DisputeGameFactory (0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.permissionedGamesTotal:
-        4
+        42
    }
```

Generated with discovered.json: 0x6a48b27ed7f493a8bcfa78e134c2a69f80ad426b

# Diff at Thu, 27 Mar 2025 11:14:08 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 22131469
- current block number: 22131469

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22131469 (main branch discovery), not current.

```diff
    contract AddressManager (0x55093104b76FAA602F9d6c35A5FFF576bE78d753) {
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

Generated with discovered.json: 0xae68a60ee89a55da5e8077e39e70b0cc59ac096c

# Diff at Wed, 26 Mar 2025 13:47:13 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 22131469

## Description

Initial discovery: Standard OptiPortal2 opstack chain with new SuperchainConfig setup (local with global override).

## Initial discovery

```diff
+   Status: CREATED
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748)
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
```

```diff
+   Status: CREATED
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x1AC1181fc4e4F877963680587AEAa2C90D7EbB95)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x2bCeB78Fda0d5e3bfA7F4B8c499aa74bDf8D7755)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x3C519816C5BdC0a0199147594F83feD4F5847f13)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract CeloProxyAdminOwner (0x4092A77bAF58fef0309452cEaCb09221e556E112)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0x55093104b76FAA602F9d6c35A5FFF576bE78d753)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x6f0E4f1EB98A52EfaCF7BE11d48B9d9d6510A906)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x783A434532Ee94667979213af1711505E8bFE374)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0x876e8eeE292F23F163C9bCA406eDD65bEAEFBEBC)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x89E31965D844a309231B1f17759Ccaf1b7c09861)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract MIPS (0x8A12E1754f729C0856E2E32D4821577f0B245bfA)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DelayedWETH (0x9c314E8057025F2982aa4B3923Abd741A8e8DE91)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x9C4955b92F34148dbcfDCD82e9c9eCe5CF2badfe)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract Celo Multisig 2 (0x9Eb44Da23433b5cAA1c87e35594D15FcEb08D34d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0xa24Bf5Bc02997f63da4e2C7F802067e05a102504)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract DelayedWETH (0xa316D42E8Fd98D2Ec364b8bF853d2623E768f95a)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract SuperchainConfigLocal (0xa440975E5A6BB19Bc3Bee901d909BB24b0f43D33)
    +++ description: A local contract acting as source of truth for the paused status and the guardian role for the local chain.
```

```diff
+   Status: CREATED
    contract Celo Multisig 1 (0xC03172263409584f7860C25B6eB4985f0f6F4636)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal2 (0xc5c5D157928BDBD2ACf6d0777626b6C75a9EAEDC)
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B)
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract Safe (0xD1C635987B6Aa287361d08C6461491Fa9df087f2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0xfaB0F466955D87e596Ca87E20c505bB6470D0DC4)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0xFbAC162162f4009Bb007C6DeBC36B1dAC10aF683)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```


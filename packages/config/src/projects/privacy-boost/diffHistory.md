Generated with discovered.json: 0x76ce146dc28502d68c9918ae872227ec3f1dec27

# Diff at Wed, 16 Dec 2026 09:51:53 GMT:

- id: adcbc260
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@31604b7973b7c4917eda64df96e5bc9d29e7e20a block: 1796886478
- current timestamp: 1797414617

## Description

PrivacyBoost runs a new implementation of the same source with a forced withdrawal delay of 3,024,000 blocks, 7 days at 200 ms blocks. The new gift claim verifier holds only the three-slot key (`g3`) of the round-three set, reusing its SSTORE2 contracts. Relay-settled gift epochs verify with it. `publicGiftExit` verifies with the single-gift key (`g1`), so public gift exits revert with `VerifyingKeyNotFound`.

## Watched changes

```diff
    contract PrivacyBoost (base:0x71A0fD3C76E3E937d8275A3cb6a467b70123bD40) [privacy-boost/PrivacyBoost_v2] {
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
      values.$implementation:
-        "base:0xde12DDBAC342Aaa4494aB65304B3D7717C411935"
+        "base:0x42337cb784D444AA16755a7b4b82b5480Fb77572"
      values.$pastUpgrades.3:
+        ["2026-12-15T05:07:25.000Z","0xe617a7ab098927cf279992761e8272390991b8bde07a8a867761b1266732cd21",["base:0x42337cb784D444AA16755a7b4b82b5480Fb77572"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Number of blocks between requesting and executing a forced withdrawal.
+++ severity: HIGH
      values.forcedWithdrawalDelay:
-        1296000
+        3024000
+++ description: Groth16 verifier for private gift settlement and public gift exit proofs.
+++ severity: HIGH
      values.giftClaimVerifier:
-        "base:0x8f394a08A7544daf39aF38FEA5B2E348180bDC05"
+        "base:0x1c53E76572Fa273EB8d13AC51960a7Fb63913FB3"
      implementationNames.base:0xde12DDBAC342Aaa4494aB65304B3D7717C411935:
-        "PrivacyBoost"
      implementationNames.base:0x42337cb784D444AA16755a7b4b82b5480Fb77572:
+        "PrivacyBoost"
    }
```

```diff
    contract AdminMultisig (base:0x78DFf7F33E3d5edD68D13D6d1fE23078062866f7) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"base:0x1c53E76572Fa273EB8d13AC51960a7Fb63913FB3","description":"register and replace the Groth16 verification keys used to validate gift settlement and public gift exit proofs.","role":".owner"}
      receivedPermissions.7:
-        {"permission":"interact","from":"base:0x8f394a08A7544daf39aF38FEA5B2E348180bDC05","description":"register and replace the Groth16 verification keys used to validate gift settlement and public gift exit proofs.","role":".owner"}
    }
```

```diff
-   Status: DELETED
    contract Groth16GiftClaimVerifier (base:0x8f394a08A7544daf39aF38FEA5B2E348180bDC05) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16GiftClaimVerifier (base:0x1c53E76572Fa273EB8d13AC51960a7Fb63913FB3) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

Generated with discovered.json: 0x85ccaf946f581b85927c9721d7e9a2e6c24f1732

# Diff at Mon, 14 Dec 2026 17:53:12 GMT:

- id: 3df00679
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796886478
- current timestamp: 1796886478

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886478 (main branch discovery), not current.

```diff
    contract TreasuryMultisig (base:0x04484B6065A43fa286e05E9C28a6c4Db77d917f8) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract TokenRegistry (base:0x3A0bea3a715881793cFD698dDEBcF03784f0bE03) [privacy-boost/TokenRegistry] {
    +++ description: Registry mapping compact token IDs to the ERC-20 tokens accepted by the PrivacyBoost pool.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract OperatorMultisig (base:0x420A8a682892bae85cba7fb0e5Cd806807C5Bf95) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract AuthRegistry (base:0x4daC7dA2c8cA097B3e0FF42aBFCebd2833196eB3) [privacy-boost/AuthRegistry_v2] {
    +++ description: Registry of PrivacyBoost account authorization keys and onchain spend approvals. Supports BabyJubJub keys authorized by account-owner signatures, approval-only accounts and revocable batches of spend approvals. Tracks current and recently superseded auth roots; forced withdrawals validate live auth records directly.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract PrivacyBoost (base:0x71A0fD3C76E3E937d8275A3cb6a467b70123bD40) [privacy-boost/PrivacyBoost_v2] {
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract AdminMultisig (base:0x78DFf7F33E3d5edD68D13D6d1fE23078062866f7) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract AuditGateway (base:0x7Bb891f7D7c78A8d6770cb273aBC603A148824b6) [privacy-boost/AuditGateway] {
    +++ description: Manages the list of auditors authorized to query private user data through the Audit API of the TEE, and stores an onchain log of every audit access so that users can publicly verify whether and when their private data was disclosed.
      values.$adminProvenance:
+        "slot"
    }
```

Generated with discovered.json: 0xc759ec8995cd0b68b2a6cbc8d6f8e62406263af9

# Diff at Fri, 11 Dec 2026 12:33:25 GMT:

- id: 2981ca24
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0a0c502df43843a1e0e6f05c089543fe70de1f41
- current timestamp: 1796992404

## Description

Start monitoring the protocol repository

## Offchain changes

```diff
    protocol {
+     sunnyside-io/privacy-boost-protocol:.gitignore: {"sha":"907d094184d6aecad72b32ef5b8c50644f0a3e6f","size":502}
+     sunnyside-io/privacy-boost-protocol:.gitmodules: {"sha":"f416845a43833f50ceac8619b5ae201c35704d03","size":469}
+     sunnyside-io/privacy-boost-protocol:LICENSE: {"sha":"35d2973b0b7e76caad4168358e69ab39811890b5","size":10770}
+     sunnyside-io/privacy-boost-protocol:README.md: {"sha":"dae567fc729d91c5dc3306b100ed8f04430e49cd","size":2360}
+     sunnyside-io/privacy-boost-protocol:assets/PB_logo_primary_symbol.png: {"sha":"d99780ce9f9596ee92844ff9be167e36b91dd4b4","size":146399}
+     sunnyside-io/privacy-boost-protocol:audits/2026-03-openzeppelin.pdf: {"sha":"b6dd2634d6901cf1074c185d6ec776190a33f1e6","size":451403}
+     sunnyside-io/privacy-boost-protocol:audits/2026-05-openzeppelin.pdf: {"sha":"3a778dbd282b8d1f07ecf7be4d6b215c254f78ea","size":201784}
+     sunnyside-io/privacy-boost-protocol:audits/2026-09-openzeppelin.pdf: {"sha":"43316ae8d5c003bdb4ae51a520afea8a374f039c","size":424169}
+     sunnyside-io/privacy-boost-protocol:contracts/foundry.toml: {"sha":"1dfe57c2c4fb9b85f86ea4ac6cdde225aeb18c71","size":685}
+     sunnyside-io/privacy-boost-protocol:contracts/src/AuthRegistry.sol: {"sha":"bbd00c9238253251ab30c7247b211fb1f854a6f9","size":39532}
+     sunnyside-io/privacy-boost-protocol:contracts/src/PortalDelegate.sol: {"sha":"30671c5df2debdb511bcdb0652b0fd954e821391","size":18150}
+     sunnyside-io/privacy-boost-protocol:contracts/src/PrivacyBoost.sol: {"sha":"8b7caf2039f459913a5ac97aa83404f52bd1241d","size":54791}
+     sunnyside-io/privacy-boost-protocol:contracts/src/TokenRegistry.sol: {"sha":"8b24ade6ef4605a087702eb400895d77fc476b40","size":2613}
+     sunnyside-io/privacy-boost-protocol:contracts/src/gateway/ExternalCallGateway.sol: {"sha":"79d529d34b124608c229765330a489697aa10b68","size":18716}
+     sunnyside-io/privacy-boost-protocol:contracts/src/hash/AuthPoseidon.sol: {"sha":"7832c37593033b276a472a46cd613019e8fb449b","size":5114}
+     sunnyside-io/privacy-boost-protocol:contracts/src/hash/Poseidon2T4.sol: {"sha":"3390c9e580b404b38cce67ad43126b1abfc162a5","size":21288}
+     sunnyside-io/privacy-boost-protocol:contracts/src/interfaces/Constants.sol: {"sha":"fcfe2ebc39daeb7ca866c270c9d1bab784356ed2","size":9314}
+     sunnyside-io/privacy-boost-protocol:contracts/src/interfaces/IAuthRegistry.sol: {"sha":"5243ef714fc9e23825fde89dc0f4975e54ee969a","size":31146}
+     sunnyside-io/privacy-boost-protocol:contracts/src/interfaces/IGateway.sol: {"sha":"e86a13364da862b5fd5074231231faef74c443be","size":1992}
+     sunnyside-io/privacy-boost-protocol:contracts/src/interfaces/IMulticall3.sol: {"sha":"84da9df20676bd90e5eeab00cbd612ddd672690a","size":823}
+     sunnyside-io/privacy-boost-protocol:contracts/src/interfaces/IPrivacyBoost.sol: {"sha":"dacd0d0a92bc929be6c27146c3a1f1734c01331e","size":73740}
+     sunnyside-io/privacy-boost-protocol:contracts/src/interfaces/IStructs.sol: {"sha":"1911934048d8d3d6d6a7ed2ec7c45c1ec94a67f3","size":10888}
+     sunnyside-io/privacy-boost-protocol:contracts/src/interfaces/ITokenRegistry.sol: {"sha":"e7b5a067740cc66b575dbfe0b6cd191e96bb27f4","size":3603}
+     sunnyside-io/privacy-boost-protocol:contracts/src/interfaces/ITypes.sol: {"sha":"e21665c3cc55555d3901e3d8e89c84f557ce3cb2","size":712}
+     sunnyside-io/privacy-boost-protocol:contracts/src/interfaces/IWETH.sol: {"sha":"593ec1282411dcf812442041bfb56c1304f2107a","size":893}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibAuthZeroHashes.sol: {"sha":"94b402affeef4928196d4f6751e1992048641e10","size":3258}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibBabyJubJub.sol: {"sha":"efea00e04dcb9f9376a01eb2cc52625e2eeb8450","size":4297}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibDeposit.sol: {"sha":"339d14931dde9bccd2d1effcf2223192dd8b14c9","size":12838}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibDigest.sol: {"sha":"c1a096548e14557cfc193ec637a0386008139eb4","size":24173}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibEpoch.sol: {"sha":"51f4ef46bc2e1382dfc69c874f25181dd999a316","size":25129}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibForced.sol: {"sha":"15e58a4848a0739cc76be5cafe17072419c070ca","size":22147}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibGateway.sol: {"sha":"0992bcf3669c042bfe6f75d633e17e9779c1fcfd","size":32763}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibGift.sol: {"sha":"4b3c1aad36e09ac750fdb474efe4ae4a18d30713","size":20289}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibPoolShared.sol: {"sha":"e05c86a7f0f55ae829c8a8ab66aea18288a99921","size":3350}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibPortal.sol: {"sha":"884cd83fb9cebcae09ac44b997cc1f6d6f8bbafd","size":28288}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibPublicInputs.sol: {"sha":"6a7db26da56cdd5d390f01d9080c224e1a0cd8f7","size":38644}
+     sunnyside-io/privacy-boost-protocol:contracts/src/lib/LibZeroHashes.sol: {"sha":"7c61506aa381657e0255499e9370d11d34487668","size":3562}
+     sunnyside-io/privacy-boost-protocol:contracts/src/testnet/MockOneInchRouterV6.sol: {"sha":"e942c79a3cb52f769b13826cf29087764bdd046d","size":5268}
+     sunnyside-io/privacy-boost-protocol:contracts/src/testnet/MockWETH.sol: {"sha":"f229a2626b5b9d7859189e77e5554026b7d7ef79","size":3330}
+     sunnyside-io/privacy-boost-protocol:contracts/src/verifier/Groth16DepositVerifier.sol: {"sha":"665d1a5f3cead08661a43e2e1b0b8cf6d3847619","size":1931}
+     sunnyside-io/privacy-boost-protocol:contracts/src/verifier/Groth16EpochVerifier.sol: {"sha":"5c17449764076c077fdbcbcd3359b1447f75947a","size":5577}
+     sunnyside-io/privacy-boost-protocol:contracts/src/verifier/Groth16ForcedVerifier.sol: {"sha":"e369b7c889e1bcb64241d7311ec210af226d85d2","size":1978}
+     sunnyside-io/privacy-boost-protocol:contracts/src/verifier/Groth16GiftClaimVerifier.sol: {"sha":"204e5497321663da8fb91137951065178b51b56b","size":3627}
+     sunnyside-io/privacy-boost-protocol:contracts/src/verifier/Groth16PortalDepositVerifier.sol: {"sha":"4c09c4b6f83d348da124dca3ed31fe8bb8d19ab8","size":2685}
+     sunnyside-io/privacy-boost-protocol:contracts/src/verifier/Groth16Verifier.sol: {"sha":"44884cc6b86d1bf046dca2ee8bcb10a09f4eb86f","size":11633}
+     sunnyside-io/privacy-boost-protocol:contracts/test/AuthRegistry.t.sol: {"sha":"90458b726478ba6a58d6768f23e506b850945d8d","size":145374}
+     sunnyside-io/privacy-boost-protocol:contracts/test/AuthRegistrySpendApproval.t.sol: {"sha":"1d43637b6893362e81add9df7caa7c84897d05aa","size":22837}
+     sunnyside-io/privacy-boost-protocol:contracts/test/AuthRegistrySpendApprovalGas.t.sol: {"sha":"705cd90be02e48ee501ab1f33fc581778f5733a3","size":3679}
+     sunnyside-io/privacy-boost-protocol:contracts/test/Groth16EpochVerifier.t.sol: {"sha":"e4669547f378de0bb2b9d46941f63f5278c90302","size":4633}
+     sunnyside-io/privacy-boost-protocol:contracts/test/Groth16VerifierInvariant.t.sol: {"sha":"2b1f25e089c9f73816d9c5ccfa0960c7137f24f6","size":2009}
+     sunnyside-io/privacy-boost-protocol:contracts/test/Groth16VerifierMSMErrors.t.sol: {"sha":"2d178d0dbbaa89af105eccdb23290ea4ab635636","size":3583}
+     sunnyside-io/privacy-boost-protocol:contracts/test/PrivacyBoostGift.t.sol: {"sha":"4c1587a24ffcff69a2c9d31c96ca594c5bd1be03","size":51871}
+     sunnyside-io/privacy-boost-protocol:contracts/test/TokenRegistry.t.sol: {"sha":"3e4cb289eb2e2d5be410dc6f502e501b83dcb7cb","size":6045}
+     sunnyside-io/privacy-boost-protocol:contracts/test/Upgradeable.t.sol: {"sha":"9c545f1bec398a01b8bd02e42159b2c588e99c8c","size":23102}
+     sunnyside-io/privacy-boost-protocol:contracts/test/gateway/GatewayBase.t.sol: {"sha":"c7fd973f7d911a56062807ecc858d4f576d52c05","size":17258}
+     sunnyside-io/privacy-boost-protocol:contracts/test/gateway/GatewayDigestParity.t.sol: {"sha":"6d380b418658424c8bf9fa2635376c306e15c456","size":5374}
+     sunnyside-io/privacy-boost-protocol:contracts/test/gateway/GatewayExternalCallGateway.t.sol: {"sha":"f35271f684cfb057d0a2bc6d73cf0a8bdd059746","size":25376}
+     sunnyside-io/privacy-boost-protocol:contracts/test/gateway/GatewayExternalFlow.t.sol: {"sha":"65e6d4fa12823e897ee5b8aee7b63f9e9fb415a5","size":17074}
+     sunnyside-io/privacy-boost-protocol:contracts/test/gateway/GatewayOriginAndDigestBinding.t.sol: {"sha":"687258dc8c4dc556eb2f6ed3a0e3b376ccffec4e","size":12624}
+     sunnyside-io/privacy-boost-protocol:contracts/test/gateway/GatewayRescue.t.sol: {"sha":"bed83c8ca54190c98b2a0891ecb6dd85b64b83ad","size":10900}
+     sunnyside-io/privacy-boost-protocol:contracts/test/gateway/GatewaySimulation.t.sol: {"sha":"d510769469d1ba7a1911d68eac6482999caa5541","size":13526}
+     sunnyside-io/privacy-boost-protocol:contracts/test/gateway/GatewaySlotPairing.t.sol: {"sha":"2675c308ba8fc96917b36fd6ce13d5dc6605f7d4","size":4831}
+     sunnyside-io/privacy-boost-protocol:contracts/test/gateway/MockOneInchRouterV6.t.sol: {"sha":"376e1d6873659a67f1e20d615a78727060f44088","size":10685}
+     sunnyside-io/privacy-boost-protocol:contracts/test/hash/AuthPoseidon.t.sol: {"sha":"1dd36b9c6de6704101cdb4c2ef43f728704a2ba5","size":6692}
+     sunnyside-io/privacy-boost-protocol:contracts/test/hash/Poseidon2T4Vectors.t.sol: {"sha":"be50726d10399d2c71223d4a3a7f2b7ece2bde2c","size":6208}
+     sunnyside-io/privacy-boost-protocol:contracts/test/helpers/EpochHelpers.sol: {"sha":"2bf9835834bd8c4ecba7ee33c6f24ec78406a9e1","size":5206}
+     sunnyside-io/privacy-boost-protocol:contracts/test/helpers/GatewayMocks.sol: {"sha":"855820738452e3a11f7e178df1d05176e79f204c","size":6298}
+     sunnyside-io/privacy-boost-protocol:contracts/test/helpers/Mocks.sol: {"sha":"ec8d913a7f108daca21142e7bbb4c29687000adf","size":8646}
+     sunnyside-io/privacy-boost-protocol:contracts/test/helpers/PoolDeployer.sol: {"sha":"d15b6b3d21b5f6293d8ee45a061e732fc150435a","size":4932}
+     sunnyside-io/privacy-boost-protocol:contracts/test/interfaces/Constants.t.sol: {"sha":"13302c8578e687f0d8488834de2e8dc96f00e8e1","size":3148}
+     sunnyside-io/privacy-boost-protocol:contracts/test/lib/LibDigest.t.sol: {"sha":"d3224094abef5fcf0b039b0150154e99c8463218","size":24978}
+     sunnyside-io/privacy-boost-protocol:contracts/test/lib/LibPublicInputs.t.sol: {"sha":"7f788f1007b509571adff2529a2d4e8e66c1b0ed","size":27123}
+     sunnyside-io/privacy-boost-protocol:contracts/test/mocks/MockERC7739Account.sol: {"sha":"fc9d17d5e3457e8e293372276bcd382686b2c8f1","size":8183}
+     sunnyside-io/privacy-boost-protocol:contracts/test/mocks/MockSCSAccount.sol: {"sha":"1ae95d5a147208d2c2cc114909746f248b9dfb51","size":3821}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/AdminGovernance.t.sol: {"sha":"cef1eea89cbdd876fbc83e70811457b85a6caf0a","size":11933}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/CancelPortalDeposit.t.sol: {"sha":"b6771281418ec91e37a6869a24290b071a2d2eb1","size":14566}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/Fee.t.sol: {"sha":"43bf7826a6b90c97c0c25877f70b4283b548703e","size":6940}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/ForcedWithdrawal2Step.t.sol: {"sha":"375f9a65165f264e60957e9031c1630ef66d70ab","size":22148}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/MultiTreeRoots.t.sol: {"sha":"97d7a3d96848a6f035fd644d832e228b51cb3017","size":14015}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/Portal.t.sol: {"sha":"b25a5582f01732dab9075ac586f90dedecd07542","size":33037}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/PortalAdmin.t.sol: {"sha":"5a1d9af6a927395f55f639e614919fc1c9cc08b0","size":7204}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/PortalDelegate.t.sol: {"sha":"85b70484b76ca08705253ccc0eea783cec797026","size":15547}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/PortalDepositConservation.t.sol: {"sha":"5272ab5301291098412f91550284200767d4f80f","size":12050}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/PortalStorage.t.sol: {"sha":"437368df3fd1e61a1d1437d83661765027984eec","size":13381}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/Relay.t.sol: {"sha":"6bfaa4a5e5214e4aa29e2d052ad4f71cc628490d","size":9703}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/RequestDeposit.t.sol: {"sha":"12ef5830a44a46d7d1feac9531c48d957065ebac","size":18441}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/RequestPortalDeposit.t.sol: {"sha":"c314e23d33a4346b4e9645c56906378a677a3c80","size":30064}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/SparseRootsEdgeCases.t.sol: {"sha":"525b7116eebaf2f67e8b58e1f388320b60330a30","size":28142}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/SubmitDepositEpoch.t.sol: {"sha":"98ecb0b9f830ef54ab7e159aafbda7c98811007f","size":26327}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/SubmitEpochWithdrawal.t.sol: {"sha":"41976e9d46b8bf3ca00d3c3844adc60bb285b1fd","size":46479}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/SubmitEpochWithdrawalMarker.t.sol: {"sha":"0c803c3d0a6824a6adccf447d9f1b1951cebcef8","size":12237}
+     sunnyside-io/privacy-boost-protocol:contracts/test/pool/SubmitPortalDepositEpoch.t.sol: {"sha":"f4244b16434c763107d82f5264bb1ccd397b5319","size":61988}
+     sunnyside-io/privacy-boost-protocol:contracts/testdata/poseidon2t4/vectors.json: {"sha":"96797ebec454b64518eb4dd90032e2bf9562d42a","size":2559921}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/00-introduction.md: {"sha":"78a3389e93b44172a9f0e42bcb38ece37dd33307","size":9947}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/01-cryptographic-primitives.md: {"sha":"ac5f5db8a541599f8a9d6c17514cf2c03d1abe1d","size":13258}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/02-zero-knowledge-proof-system.md: {"sha":"cf3fd1e1e00c663511f0b4c8538fb9f562bfbbf0","size":15325}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/03-core-data-structures.md: {"sha":"ad73dade4037836563b8290b1494d0bba619b95a","size":15962}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/04-on-chain-contracts.md: {"sha":"9c46bb4f374727840fa41e65124f7d4844e6fb82","size":27988}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/05-authorization-system.md: {"sha":"b20b9814e18c24d710d39c27ac8853e65e4cc108","size":25864}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/06-public-inputs-and-digests.md: {"sha":"babbfcc5cbaadb39fdff5f819f1415263d06b848","size":19200}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/07-deposit-flow.md: {"sha":"8b5d8dd5577539498c91dfef82033fa696102644","size":20485}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/08-transfer-withdraw-flow.md: {"sha":"1531b380ea9fc635d547f09969b425a3fe508bb5","size":20348}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/09-forced-withdrawal.md: {"sha":"84ed1f756a6fd13af9506a2218512d8a738114c2","size":16229}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/10-encryption-message-formats.md: {"sha":"3a9b9aa80fd07c8fda839d54434451100d65c889","size":11666}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/11-key-management-ceremony.md: {"sha":"cea79f4f4848e53cb698b7bb02722387e94e2bb5","size":12837}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/12-security-model-invariants.md: {"sha":"bf2867053794bedd6985e88bdb5b602afb4f8392","size":24540}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/13-parameters-constants.md: {"sha":"4ed306078dad8c72b7dae1ecbfbf3af5fa5dc02c","size":14076}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/README.md: {"sha":"065d022ac0a2d7219ec4420aed262a26df1431b0","size":1318}
+     sunnyside-io/privacy-boost-protocol:docs/specs/privacy-boost-protocol/appendix-a-glossary.md: {"sha":"552428fe0815ea30e619df824124c005908a13d1","size":5412}
+     sunnyside-io/privacy-boost-protocol:frontend/auth_merkle.go: {"sha":"484f1cf16083973751dfb2f644378c98face58fa","size":1374}
+     sunnyside-io/privacy-boost-protocol:frontend/bool.go: {"sha":"4a52b85b6938501e343c645174ea8b491137d5d0","size":3175}
+     sunnyside-io/privacy-boost-protocol:frontend/constants.go: {"sha":"4aca21cef4c8741a3c8c0d8af0c38c3728cc3f17","size":13982}
+     sunnyside-io/privacy-boost-protocol:frontend/deposit_epoch_circuit.go: {"sha":"640270e8c9aed4ff8aee5a47a712277b00bc4ae2","size":21318}
+     sunnyside-io/privacy-boost-protocol:frontend/deposit_portal_circuit.go: {"sha":"c46be0c55f751dc4d15f6ea4b7271c1077ca249b","size":28793}
+     sunnyside-io/privacy-boost-protocol:frontend/eddsa_poseidon_verifier.go: {"sha":"f4e6d2b3e41f43c04662c1b59f4c4a6d7ab822c5","size":9183}
+     sunnyside-io/privacy-boost-protocol:frontend/epoch_circuit.go: {"sha":"86f41200db5f31e67b02d685cada3705d816915d","size":49529}
+     sunnyside-io/privacy-boost-protocol:frontend/forced_withdraw_circuit.go: {"sha":"3ab2bbcfba2fded333a8a3820dde2eae1b830a1b","size":15738}
+     sunnyside-io/privacy-boost-protocol:frontend/frontier_batch.go: {"sha":"db03b637790ce23f94a8adebefc8440c0920e6c8","size":15073}
+     sunnyside-io/privacy-boost-protocol:frontend/gift_claim_circuit.go: {"sha":"576ac48a8e955b19a886e9cc120b76addd731cc4","size":42035}
+     sunnyside-io/privacy-boost-protocol:frontend/helpers.go: {"sha":"92f1bcf5b3917498492cf521d3c8b4ebbbd27a1b","size":23269}
+     sunnyside-io/privacy-boost-protocol:frontend/merkle_fixed.go: {"sha":"9d74adb2293e4c5c89adc00dde48a1167f0c0d96","size":1341}
+     sunnyside-io/privacy-boost-protocol:frontend/poseidon2t4.go: {"sha":"902e146050e039a3958ec6e53f0f468fdf7d9344","size":15669}
+     sunnyside-io/privacy-boost-protocol:frontend/spendable_npk.go: {"sha":"122124df14d4a88f5deefabe2343b777d5bc9add","size":6154}
+     sunnyside-io/privacy-boost-protocol:frontend/test/circuits/eddsa_scalar_decomposition_test.go: {"sha":"f915007e5ba1cbb768fca49fe8edabb42d33e14c","size":7637}
+     sunnyside-io/privacy-boost-protocol:frontend/test/circuits/eddsa_verifier_soundness_test.go: {"sha":"2c84cdee6ccb323049ab7c227ddabb2e8a2b97be","size":4215}
+     sunnyside-io/privacy-boost-protocol:frontend/test/circuits/proof_commitment_format_test.go: {"sha":"da446c738f4203044c7abb37531e0a332ec130f3","size":3379}
+     sunnyside-io/privacy-boost-protocol:go.mod: {"sha":"08f259847564c6c66b86bfa3511322a202043300","size":1008}
+     sunnyside-io/privacy-boost-protocol:go.sum: {"sha":"b3db10f84c5d075bb383d97c9d051792adb3b31e","size":4344}
+     sunnyside-io/privacy-boost-protocol:prover/hash/poseidon2t4.go: {"sha":"94017ae344689c9d464cbb25a72b9beefa76c1ba","size":13120}
+     sunnyside-io/privacy-boost-protocol:testdata/crypto_vectors.json: {"sha":"8cbebbe555a5facb7db14e6d11d432fa611c0bb8","size":55917}
    }
```

# Diff at Wed, 11 Nov 2026 08:53:11 GMT:

- id: 47651579
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3e7f80c2eb530702e907f902d428416a31e27855 block: 1790852159
- current timestamp: 1794387097

## Description

Upgrade to an implementation with the same source. The four block-count delays grow tenfold, which restores their duration after Base moved to 200 ms blocks at block 53556130 (2026-11-05). Between the two dates each delay lasted a tenth as long.

## Watched changes

```diff
    contract PrivacyBoost (base:0x71A0fD3C76E3E937d8275A3cb6a467b70123bD40) [privacy-boost/PrivacyBoost_v2] {
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
      values.$implementation:
-        "base:0x508798455053B0b8BF892454a2A73d88891d9fFd"
+        "base:0xde12DDBAC342Aaa4494aB65304B3D7717C411935"
      values.$pastUpgrades.2:
+        ["2026-11-10T14:54:57.000Z","0x195f2ab9263ef05aa8e5a8bdf22e7f7d6ef8b9ccebd0d87ece220a0dc2bdf01c",["base:0xde12DDBAC342Aaa4494aB65304B3D7717C411935"]]
      values.$upgradeCount:
-        2
+        3
+++ description: Number of blocks after which an unprocessed deposit request can be cancelled and refunded by the depositor.
+++ severity: HIGH
      values.cancelDelay:
-        10800
+        108000
+++ description: Number of blocks between requesting and executing a forced withdrawal.
+++ severity: HIGH
      values.forcedWithdrawalDelay:
-        129600
+        1296000
+++ description: Maximum age in blocks of a superseded auth root accepted for epoch and private gift settlement proofs.
+++ severity: HIGH
      values.maxEpochAuthStalenessBlocks:
-        300
+        3000
+++ description: Maximum age in blocks of a superseded auth root accepted for public gift exits. Despite its legacy name, this does not govern forced withdrawals, which check the live auth record at request time.
+++ severity: HIGH
      values.maxForcedWithdrawalAuthStalenessBlocks:
-        500
+        5000
      implementationNames.base:0x508798455053B0b8BF892454a2A73d88891d9fFd:
-        "PrivacyBoost"
      implementationNames.base:0xde12DDBAC342Aaa4494aB65304B3D7717C411935:
+        "PrivacyBoost"
    }
```

Generated with discovered.json: 0x362a7dc44795b95f722fd65f5082ea11197bb2bc

# Diff at Fri, 16 Oct 2026 05:36:52 GMT:

- id: e8e053be
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1790852159
- current timestamp: 1790852159

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790852159 (main branch discovery), not current.

```diff
    contract AuthRegistryProxyAdmin (base:0x321e0edAb1b628aEF03DBe19CC9C7dAB844f84bc) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuthRegistry proxy.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract TokenRegistryProxyAdmin (base:0x32b0998c86d33b1b6898F486dC78D80FaA27095f) [global/ProxyAdmin] {
    +++ description: Admin contract of the TokenRegistry proxy.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AuditGatewayProxyAdmin (base:0xB32ef2884794999e1E260a3f68368A24CEF25b35) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuditGateway proxy.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract PrivacyBoostProxyAdmin (base:0xd4C0599a5d9A2CcA46Ee05a03405B3ad3407b15e) [global/ProxyAdmin] {
    +++ description: Admin contract of the PrivacyBoost proxy.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xeda648711b466d011ecfd57ef7c1fd19ac9cc51c

# Diff at Thu, 01 Oct 2026 10:59:52 GMT:

- id: 4a45e933
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@439e959a60aefc09652830fedc7c4ed7dadc847a block: 1790604001
- current timestamp: 1790852159

## Description

Switched privacy boost discovery to base from op mainnet.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790604001 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract AuthPoseidon (oeth:0x09257a2B24C27586c2Db2C18c4b53bE459c7e870) [privacy-boost/AuthPoseidon]
    +++ description: Poseidon2 hashing helper used by AuthRegistry to compute account IDs, authorization leaves, spend approval commitments and Merkle tree nodes.
```

```diff
-   Status: DELETED
    contract TokenRegistryProxyAdmin (oeth:0x11B75DE42f6107AE4D5C50e4e34af6E34F63C0dd) [global/ProxyAdmin]
    +++ description: Admin contract of the TokenRegistry proxy.
```

```diff
-   Status: DELETED
    contract Groth16DepositVerifier (oeth:0x16e1dE876dEB1C3251A1E923A206605D084F25C5) [privacy-boost/Groth16DepositVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
-   Status: DELETED
    contract Groth16GiftClaimVerifier (oeth:0x3C0028300aA32e5B0069fc4731D367E40BCF4670) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
-   Status: DELETED
    contract ExternalCallGateway (oeth:0x54B576782d3CE325CAc9861E17bB5d7926e41955) [privacy-boost/ExternalCallGateway]
    +++ description: Gateway executing pool-authorized external calls against an allowlist of target addresses and function selectors, with optional input/output token constraints. Enforces proof-bound settlement receipts and redeposits returned funds into the pool.
```

```diff
-   Status: DELETED
    contract AuthRegistry (oeth:0x54e87D7D0E420B24B9FdFE9cFcAe88162093A48f) [privacy-boost/AuthRegistry_v2]
    +++ description: Registry of PrivacyBoost account authorization keys and onchain spend approvals. Supports BabyJubJub keys authorized by account-owner signatures, approval-only accounts and revocable batches of spend approvals. Tracks current and recently superseded auth roots; forced withdrawals validate live auth records directly.
```

```diff
-   Status: DELETED
    contract AdminMultisig (oeth:0x6476cBeBbce2673aeDAa464a4b9f31FD284aA0dC) [GnosisSafe]
    +++ description: None
```

```diff
-   Status: DELETED
    contract Groth16PortalDepositVerifier (oeth:0x6806eA551C3c8350Ab156eC5001D28705dCda2B6) [privacy-boost/Groth16PortalDepositVerifier]
    +++ description: Groth16 verifier for PrivacyBoost portal deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
-   Status: DELETED
    contract OperatorMultisig (oeth:0x78a927114A20Fb34b9d8d9c6a9A75E65f918D52B) [GnosisSafe]
    +++ description: None
```

```diff
-   Status: DELETED
    contract TokenRegistry (oeth:0x867872f80b1e22D30C4b06FcB474aC10B9DAA2f6) [privacy-boost/TokenRegistry]
    +++ description: Registry mapping compact token IDs to the ERC-20 tokens accepted by the PrivacyBoost pool.
```

```diff
-   Status: DELETED
    contract AuditGatewayProxyAdmin (oeth:0x96f3E5551E1330f31974597217019812667544c8) [global/ProxyAdmin]
    +++ description: Admin contract of the AuditGateway proxy.
```

```diff
-   Status: DELETED
    contract PrivacyBoostProxyAdmin (oeth:0x9d3F3CcD3c7a084eE73C4584CE33e77CEdaEc7E2) [global/ProxyAdmin]
    +++ description: Admin contract of the PrivacyBoost proxy.
```

```diff
-   Status: DELETED
    contract Groth16ForcedVerifier (oeth:0xA307E5d45Dee6F1EF1F7ef67619a0aFE8DcdacFE) [privacy-boost/Groth16ForcedVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
-   Status: DELETED
    contract Groth16EpochVerifier (oeth:0xac23C35cBA4a6C60EccBef31bC59Eacc2868663B) [privacy-boost/Groth16EpochVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost private transfer and withdrawal epochs. Keys are indexed by (max transfers, inputs per transfer, outputs per transfer). The nested key registry is not enumerable and emits no registration events; discovery monitors the reviewed production circuit configurations.
```

```diff
-   Status: DELETED
    contract AuditGateway (oeth:0xb328535aB3bCe578996AE9af5A7f44f175721118) [privacy-boost/AuditGateway]
    +++ description: Manages the list of auditors authorized to query private user data through the Audit API of the TEE, and stores an onchain log of every audit access so that users can publicly verify whether and when their private data was disclosed.
```

```diff
-   Status: DELETED
    contract TreasuryMultisig (oeth:0xc82018cbC82A50064e3DdEF79EAdC319710Ffc5e) [GnosisSafe]
    +++ description: None
```

```diff
-   Status: DELETED
    contract PrivacyBoost (oeth:0xca689828854a422CF1f778be03CA80549408F620) [privacy-boost/PrivacyBoost_v2]
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
```

```diff
-   Status: DELETED
    contract AuthRegistryProxyAdmin (oeth:0xfB66dfD80B9a96c2BF2bcfDC5E6715C48916eD6C) [global/ProxyAdmin]
    +++ description: Admin contract of the AuthRegistry proxy.
```

```diff
+   Status: CREATED
    contract ExternalCallGateway (base:0x02Eb6E5779f5780A5ABB354341962d9312b7ABe6) [privacy-boost/ExternalCallGateway]
    +++ description: Gateway executing pool-authorized external calls against an allowlist of target addresses and function selectors, with optional input/output token constraints. Enforces proof-bound settlement receipts and redeposits returned funds into the pool.
```

```diff
+   Status: CREATED
    contract TreasuryMultisig (base:0x04484B6065A43fa286e05E9C28a6c4Db77d917f8) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Groth16PortalDepositVerifier (base:0x0c8bb018a3d8DF4c5fC86518ca57F8E1445BCF63) [privacy-boost/Groth16PortalDepositVerifier]
    +++ description: Groth16 verifier for PrivacyBoost portal deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract AuthRegistryProxyAdmin (base:0x321e0edAb1b628aEF03DBe19CC9C7dAB844f84bc) [global/ProxyAdmin]
    +++ description: Admin contract of the AuthRegistry proxy.
```

```diff
+   Status: CREATED
    contract TokenRegistryProxyAdmin (base:0x32b0998c86d33b1b6898F486dC78D80FaA27095f) [global/ProxyAdmin]
    +++ description: Admin contract of the TokenRegistry proxy.
```

```diff
+   Status: CREATED
    contract TokenRegistry (base:0x3A0bea3a715881793cFD698dDEBcF03784f0bE03) [privacy-boost/TokenRegistry]
    +++ description: Registry mapping compact token IDs to the ERC-20 tokens accepted by the PrivacyBoost pool.
```

```diff
+   Status: CREATED
    contract Groth16ForcedVerifier (base:0x40e93d3357A5A3d249437717Da936f6141ba85cE) [privacy-boost/Groth16ForcedVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract OperatorMultisig (base:0x420A8a682892bae85cba7fb0e5Cd806807C5Bf95) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AuthRegistry (base:0x4daC7dA2c8cA097B3e0FF42aBFCebd2833196eB3) [privacy-boost/AuthRegistry_v2]
    +++ description: Registry of PrivacyBoost account authorization keys and onchain spend approvals. Supports BabyJubJub keys authorized by account-owner signatures, approval-only accounts and revocable batches of spend approvals. Tracks current and recently superseded auth roots; forced withdrawals validate live auth records directly.
```

```diff
+   Status: CREATED
    contract PrivacyBoost (base:0x71A0fD3C76E3E937d8275A3cb6a467b70123bD40) [privacy-boost/PrivacyBoost_v2]
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
```

```diff
+   Status: CREATED
    contract AdminMultisig (base:0x78DFf7F33E3d5edD68D13D6d1fE23078062866f7) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AuditGateway (base:0x7Bb891f7D7c78A8d6770cb273aBC603A148824b6) [privacy-boost/AuditGateway]
    +++ description: Manages the list of auditors authorized to query private user data through the Audit API of the TEE, and stores an onchain log of every audit access so that users can publicly verify whether and when their private data was disclosed.
```

```diff
+   Status: CREATED
    contract AuthPoseidon (base:0x8b72188D4A15661E0a3D232ACecCA7A26757C42D) [privacy-boost/AuthPoseidon]
    +++ description: Poseidon2 hashing helper used by AuthRegistry to compute account IDs, authorization leaves, spend approval commitments and Merkle tree nodes.
```

```diff
+   Status: CREATED
    contract Groth16GiftClaimVerifier (base:0x8f394a08A7544daf39aF38FEA5B2E348180bDC05) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16DepositVerifier (base:0xac60252EF8dbC139e0da63cE7F2a13D25a5B627d) [privacy-boost/Groth16DepositVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16EpochVerifier (base:0xB144eb785E2CCe17681395Cd475093C01AEeb11e) [privacy-boost/Groth16EpochVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost private transfer and withdrawal epochs. Keys are indexed by (max transfers, inputs per transfer, outputs per transfer). The nested key registry is not enumerable and emits no registration events; discovery monitors the reviewed production circuit configurations.
```

```diff
+   Status: CREATED
    contract AuditGatewayProxyAdmin (base:0xB32ef2884794999e1E260a3f68368A24CEF25b35) [global/ProxyAdmin]
    +++ description: Admin contract of the AuditGateway proxy.
```

```diff
+   Status: CREATED
    contract PrivacyBoostProxyAdmin (base:0xd4C0599a5d9A2CcA46Ee05a03405B3ad3407b15e) [global/ProxyAdmin]
    +++ description: Admin contract of the PrivacyBoost proxy.
```

Generated with discovered.json: 0x463024279042887100045264ef97bfab9d92af87

# Diff at Mon, 28 Sep 2026 14:01:06 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@fbb62178514657dac087ecb2d9e8937daa7f4e31 block: 1789464689
- current timestamp: 1790604001

## Description

Redeployed identical PrivacyBoost implementation (https://disco.l2beat.com/diff/oeth:0x9CB144D35748932EC44950d0837248fcF8747828/oeth:0x319785d27Bd9889248804FA803FAC3e58D9ca002) together with redeploying three verifiers (Groth16EpochVerifier, Groth16ForcedVerifier and Groth16GiftClaimVerifier).

These three verifiers have different verification keys because forced withdrawal and gift claim circuits were recompiled with gnark v0.16.3 after the EdDSA signature check was rewritten to a double-base scalar multiplication ([PR #10](https://github.com/sunnyside-io/privacy-boost-protocol/pull/10)) and some circuit shapes are no longer supported. New circuits also introduce a new trusted setup.

Trusted setup artifacts are not yet published so the verification keys could not be regenerated.

## Watched changes

```diff
-   Status: DELETED
    contract Groth16GiftClaimVerifier (oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
    contract AdminMultisig (oeth:0x6476cBeBbce2673aeDAa464a4b9f31FD284aA0dC) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1.from:
-        "oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4"
+        "oeth:0x3C0028300aA32e5B0069fc4731D367E40BCF4670"
      receivedPermissions.5:
-        {"permission":"interact","from":"oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641","description":"register and replace the Groth16 verification keys used to validate forced withdrawal proofs.","role":".owner"}
      receivedPermissions.6:
+        {"permission":"interact","from":"oeth:0xA307E5d45Dee6F1EF1F7ef67619a0aFE8DcdacFE","description":"register and replace the Groth16 verification keys used to validate forced withdrawal proofs.","role":".owner"}
      receivedPermissions.7.from:
-        "oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6"
+        "oeth:0xac23C35cBA4a6C60EccBef31bC59Eacc2868663B"
    }
```

```diff
-   Status: DELETED
    contract Groth16ForcedVerifier (oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641) [privacy-boost/Groth16ForcedVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
-   Status: DELETED
    contract Groth16EpochVerifier (oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6) [privacy-boost/Groth16EpochVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost private transfer and withdrawal epochs. Keys are indexed by (max transfers, inputs per transfer, outputs per transfer). The nested key registry is not enumerable and emits no registration events; discovery monitors the reviewed production circuit configurations.
```

```diff
    contract PrivacyBoost (oeth:0xca689828854a422CF1f778be03CA80549408F620) [privacy-boost/PrivacyBoost_v2] {
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
      values.$implementation:
-        "oeth:0x9CB144D35748932EC44950d0837248fcF8747828"
+        "oeth:0x319785d27Bd9889248804FA803FAC3e58D9ca002"
      values.$pastUpgrades.2:
+        ["2026-09-23T22:24:33.000Z","0x5bca65b825c2f2679d0fbe2d3e0285218e9c988e3f0d6484a6baaa879b52ac0f",["oeth:0x319785d27Bd9889248804FA803FAC3e58D9ca002"]]
      values.$upgradeCount:
-        2
+        3
+++ description: Groth16 verifier used for private transfer / withdrawal epoch proofs.
+++ severity: HIGH
      values.epochVerifier:
-        "oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6"
+        "oeth:0xac23C35cBA4a6C60EccBef31bC59Eacc2868663B"
+++ description: Groth16 verifier used for forced withdrawal proofs.
+++ severity: HIGH
      values.forcedVerifier:
-        "oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641"
+        "oeth:0xA307E5d45Dee6F1EF1F7ef67619a0aFE8DcdacFE"
+++ description: Groth16 verifier for private gift settlement and public gift exit proofs.
+++ severity: HIGH
      values.giftClaimVerifier:
-        "oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4"
+        "oeth:0x3C0028300aA32e5B0069fc4731D367E40BCF4670"
      implementationNames.oeth:0x9CB144D35748932EC44950d0837248fcF8747828:
-        "PrivacyBoost"
      implementationNames.oeth:0x319785d27Bd9889248804FA803FAC3e58D9ca002:
+        "PrivacyBoost"
    }
```

```diff
+   Status: CREATED
    contract Groth16GiftClaimVerifier (oeth:0x3C0028300aA32e5B0069fc4731D367E40BCF4670) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16ForcedVerifier (oeth:0xA307E5d45Dee6F1EF1F7ef67619a0aFE8DcdacFE) [privacy-boost/Groth16ForcedVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16EpochVerifier (oeth:0xac23C35cBA4a6C60EccBef31bC59Eacc2868663B) [privacy-boost/Groth16EpochVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost private transfer and withdrawal epochs. Keys are indexed by (max transfers, inputs per transfer, outputs per transfer). The nested key registry is not enumerable and emits no registration events; discovery monitors the reviewed production circuit configurations.
```

Generated with discovered.json: 0xc6ebfe38b90e9e1a93a8c18723d631f47cbc7c66

# Diff at Wed, 23 Sep 2026 05:48:35 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1789464689
- current timestamp: 1789464689

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789464689 (main branch discovery), not current.

```diff
    contract TokenRegistryProxyAdmin (oeth:0x11B75DE42f6107AE4D5C50e4e34af6E34F63C0dd) [global/ProxyAdmin] {
    +++ description: Admin contract of the TokenRegistry proxy.
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AuditGatewayProxyAdmin (oeth:0x96f3E5551E1330f31974597217019812667544c8) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuditGateway proxy.
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract PrivacyBoostProxyAdmin (oeth:0x9d3F3CcD3c7a084eE73C4584CE33e77CEdaEc7E2) [global/ProxyAdmin] {
    +++ description: Admin contract of the PrivacyBoost proxy.
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AuthRegistryProxyAdmin (oeth:0xfB66dfD80B9a96c2BF2bcfDC5E6715C48916eD6C) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuthRegistry proxy.
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xe5042ac536bd15f08966b8dde38ce2896df12977

# Diff at Mon, 21 Sep 2026 11:24:05 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1789464689
- current timestamp: 1789464689

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789464689 (main branch discovery), not current.

```diff
    contract TokenRegistryProxyAdmin (oeth:0x11B75DE42f6107AE4D5C50e4e34af6E34F63C0dd) [global/ProxyAdmin] {
    +++ description: Admin contract of the TokenRegistry proxy.
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AuditGatewayProxyAdmin (oeth:0x96f3E5551E1330f31974597217019812667544c8) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuditGateway proxy.
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyBoostProxyAdmin (oeth:0x9d3F3CcD3c7a084eE73C4584CE33e77CEdaEc7E2) [global/ProxyAdmin] {
    +++ description: Admin contract of the PrivacyBoost proxy.
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AuthRegistryProxyAdmin (oeth:0xfB66dfD80B9a96c2BF2bcfDC5E6715C48916eD6C) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuthRegistry proxy.
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x9ac603c57ad91863c85292df4556b25601017d1b

# Diff at Fri, 18 Sep 2026 10:24:53 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1789464689
- current timestamp: 1789464689

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789464689 (main branch discovery), not current.

```diff
    contract TokenRegistryProxyAdmin (oeth:0x11B75DE42f6107AE4D5C50e4e34af6E34F63C0dd) [global/ProxyAdmin] {
    +++ description: Admin contract of the TokenRegistry proxy.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AuditGatewayProxyAdmin (oeth:0x96f3E5551E1330f31974597217019812667544c8) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuditGateway proxy.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract PrivacyBoostProxyAdmin (oeth:0x9d3F3CcD3c7a084eE73C4584CE33e77CEdaEc7E2) [global/ProxyAdmin] {
    +++ description: Admin contract of the PrivacyBoost proxy.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AuthRegistryProxyAdmin (oeth:0xfB66dfD80B9a96c2BF2bcfDC5E6715C48916eD6C) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuthRegistry proxy.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xb9af5c546d75b043689729ae7f53fcddf1770aee

# Diff at Tue, 15 Sep 2026 09:32:35 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@24f869586e8e8385e009b6c9ee143df521270ecb block: 1788787273
- current timestamp: 1789464689

## Description

Added a new member to the admin ms: 2/3 -> 3/4.

## Watched changes

```diff
    contract AdminMultisig (oeth:0x6476cBeBbce2673aeDAa464a4b9f31FD284aA0dC) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "oeth:0xcf01AB4fa0C5796811Ad939daB8dEd833cf90683"
      values.$members.1:
-        "oeth:0x90d3EbF1bbE3075F41772bB6f0A54e6038C84244"
+        "oeth:0xB30347E816B525453468cC95C17231Ab04a0C0A9"
      values.$threshold:
-        2
+        3
      values.multisigThreshold:
-        "2 of 3 (67%)"
+        "3 of 4 (75%)"
    }
```

Generated with discovered.json: 0xc76ccb0fee3a5b19ee4d7ec47ec000263a8103bb

# Diff at Mon, 07 Sep 2026 13:24:41 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@67fdb90ab08ace2a9b29f762ed2ddc4056f5d916 block: 1787302421
- current timestamp: 1788787273

## Description

Feature upgrade: replaces PrivacyBoost/AuthRegistry logic and all three verifiers, adds portal and gift features + verifiers, an external-call gateway, and expands the token registry to 11 assets. Auth snapshots are **removed**. New keys remain unverified because the trusted setup records are not yet published.

external call gateway: whitelisted defi interactions

portal: reusable recipient addresses

gift: claim to a custom address (private or public) using a 'gift note'

AuthRegistry: https://disco.l2beat.com/diff/oeth:0xcCdF755866c708A4a8D0002DC3f1a574226DF38b/oeth:0xA2072F7B4b261F997035f9522648c7c5bAF9370a

TokenRegistry: https://disco.l2beat.com/diff/oeth:0x238e6ec4968c9b00b16293139951c23815Ca1134/oeth:0x86A891632594Ae26834275925Eb4Fde37F1eBb19

AuditGateway: https://disco.l2beat.com/diff/oeth:0xfEfb6bD314680BDbc1B00FE2eA5A038655Bb4478/oeth:0x384D1460107D88b1a21CA202825583c19cb6A808

PrivacyBoost: https://disco.l2beat.com/diff/oeth:0x0b9B98d3B95D74487C481e7830ab440896aE62E5/oeth:0x9CB144D35748932EC44950d0837248fcF8747828

## Watched changes

```diff
    contract AuthRegistry (oeth:0x54e87D7D0E420B24B9FdFE9cFcAe88162093A48f) [privacy-boost/AuthRegistry_v2] {
    +++ description: Registry of PrivacyBoost account authorization keys and onchain spend approvals. Supports BabyJubJub keys authorized by account-owner signatures, approval-only accounts and revocable batches of spend approvals. Tracks current and recently superseded auth roots; forced withdrawals validate live auth records directly.
      template:
-        "privacy-boost/AuthRegistry"
+        "privacy-boost/AuthRegistry_v2"
      sourceHashes.1:
-        "0x6428f3cd5084b5378b6215a3d5732d338b7579e92f92b364ee6f1db1cd9c9f16"
+        "0x53a840fbb8f7f80637b9be2a5f960b7901c110d9a8e08d65befb06d6532b110a"
      description:
-        "Registry of account authorization keys for the PrivacyBoost pool. Accounts register BabyJubJub approval public keys into Merkle trees with EIP-712 owner signatures (submitted directly or through allowed relays), and can rotate or revoke them. PrivacyBoost snapshots the tree roots and epoch proofs validate spend authorization against them."
+        "Registry of PrivacyBoost account authorization keys and onchain spend approvals. Supports BabyJubJub keys authorized by account-owner signatures, approval-only accounts and revocable batches of spend approvals. Tracks current and recently superseded auth roots; forced withdrawals validate live auth records directly."
      values.$implementation:
-        "oeth:0xcCdF755866c708A4a8D0002DC3f1a574226DF38b"
+        "oeth:0xA2072F7B4b261F997035f9522648c7c5bAF9370a"
      values.$pastUpgrades.2:
+        ["2026-09-03T02:33:25.000Z","0xdb489f72d2b3e0cdab34535d416d81f14c6ca3d74d30c68e7f02cb2017fc035c",["oeth:0xA2072F7B4b261F997035f9522648c7c5bAF9370a"]]
      values.$upgradeCount:
-        2
+        3
      values.AUTH_ROOT_HISTORY_SIZE:
-        64
+++ description: External Poseidon2 helper for account IDs, authorization leaves and auth Merkle tree hashing.
+++ severity: HIGH
      values.authPoseidon:
+        "oeth:0x09257a2B24C27586c2Db2C18c4b53bE459c7e870"
+++ description: Maximum lifetime of an onchain spend approval, in seconds.
+++ severity: HIGH
      values.MAX_APPROVAL_LIFETIME:
+        2592000
      fieldMeta.authPoseidon:
+        {"severity":"HIGH","description":"External Poseidon2 helper for account IDs, authorization leaves and auth Merkle tree hashing."}
      fieldMeta.MAX_APPROVAL_LIFETIME:
+        {"severity":"HIGH","description":"Maximum lifetime of an onchain spend approval, in seconds."}
      implementationNames.oeth:0xcCdF755866c708A4a8D0002DC3f1a574226DF38b:
-        "AuthRegistry"
      implementationNames.oeth:0xA2072F7B4b261F997035f9522648c7c5bAF9370a:
+        "AuthRegistry"
    }
```

```diff
    contract AdminMultisig (oeth:0x6476cBeBbce2673aeDAa464a4b9f31FD284aA0dC) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"oeth:0x16e1dE876dEB1C3251A1E923A206605D084F25C5","description":"register and replace the Groth16 verification keys used to validate deposit epoch proofs.","role":".owner"}
      receivedPermissions.1:
+        {"permission":"interact","from":"oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4","description":"register and replace the Groth16 verification keys used to validate gift settlement and public gift exit proofs.","role":".owner"}
      receivedPermissions.2:
+        {"permission":"interact","from":"oeth:0x54B576782d3CE325CAc9861E17bB5d7926e41955","description":"set the guardian, install or remove external call policies, pause or unpause the gateway, and sweep stranded tokens back to the pool while paused.","role":".owner"}
      receivedPermissions.4:
+        {"permission":"interact","from":"oeth:0x6806eA551C3c8350Ab156eC5001D28705dCda2B6","description":"register and replace the Groth16 verification keys used to validate portal deposit epoch proofs.","role":".owner"}
      receivedPermissions.1.description:
-        "register and replace the Groth16 verification keys used to validate epoch proofs."
+        "register and replace the Groth16 verification keys used to validate forced withdrawal proofs."
      receivedPermissions.1.from:
-        "oeth:0x67b1bD839203223870fBF51e4CDf2104E3Ca966b"
+        "oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641"
      receivedPermissions.7:
+        {"permission":"interact","from":"oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6","description":"register and replace the Groth16 verification keys used to validate epoch proofs.","role":".owner"}
      receivedPermissions.4:
-        {"permission":"interact","from":"oeth:0xC829061276e95D11aF92E678DE2B767AcFB4e924","description":"register and replace the Groth16 verification keys used to validate deposit proofs.","role":".owner"}
      receivedPermissions.5:
-        {"permission":"interact","from":"oeth:0xca689828854a422CF1f778be03CA80549408F620","description":"replace the epoch, deposit and forced withdrawal proof verifiers, set the withdrawal fee (up to 10%), and set the treasury and operator addresses.","role":".owner"}
      receivedPermissions.6.description:
-        "register and replace the Groth16 verification keys used to validate forced withdrawal proofs."
+        "replace all five proof verifiers, set withdrawal and portal sweep fees (each up to 10%), set token-specific portal minimum sweeps, and change the treasury, operator and gateway route manager."
      receivedPermissions.6.from:
-        "oeth:0xF023c61C5c745Be40fd30B0d48C0929839Ec3C67"
+        "oeth:0xca689828854a422CF1f778be03CA80549408F620"
    }
```

```diff
-   Status: DELETED
    contract Groth16EpochVerifier (oeth:0x67b1bD839203223870fBF51e4CDf2104E3Ca966b) [privacy-boost/Groth16EpochVerifier]
    +++ description: Groth16 verifier for PrivacyBoost private transfer / withdrawal epoch proofs. Verification keys are stored in SSTORE2 data contracts, keyed by circuit configuration (max transfers, inputs and outputs per transfer). Registered epoch keys are not enumerable on-chain.
```

```diff
    EOA (oeth:0x6Bd37032571F47e50f312542ae05D548B69DC9B0) {
    +++ description: None
      receivedPermissions.1.description:
-        "submit epochs of private transfers, withdrawals and deposits with validity proofs, and snapshot auth tree roots."
+        "submit private transfer, withdrawal, deposit, portal deposit and gift settlement epochs with validity proofs, and simulate gateway withdrawals."
    }
```

```diff
    contract OperatorMultisig (oeth:0x78a927114A20Fb34b9d8d9c6a9A75E65f918D52B) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"oeth:0x54B576782d3CE325CAc9861E17bB5d7926e41955","description":"pause the gateway and remove external call policies.","role":".guardian"}
      receivedPermissions.2:
+        {"permission":"interact","from":"oeth:0xca689828854a422CF1f778be03CA80549408F620","description":"approve or revoke external gateway routes used by proof-authorized withdrawals.","role":".gatewayRouteManager"}
      receivedPermissions.1.description:
-        "manage the relay allowlist and schedule changes of the auth snapshot interval."
+        "manage the allowlist of relays that submit epochs to the pool."
    }
```

```diff
    contract TokenRegistry (oeth:0x867872f80b1e22D30C4b06FcB474aC10B9DAA2f6) [privacy-boost/TokenRegistry] {
    +++ description: Registry mapping compact token IDs to the ERC-20 tokens accepted by the PrivacyBoost pool.
      values.$implementation:
-        "oeth:0x238e6ec4968c9b00b16293139951c23815Ca1134"
+        "oeth:0x86A891632594Ae26834275925Eb4Fde37F1eBb19"
      values.$pastUpgrades.1:
+        ["2026-09-03T02:33:25.000Z","0xdb489f72d2b3e0cdab34535d416d81f14c6ca3d74d30c68e7f02cb2017fc035c",["oeth:0x86A891632594Ae26834275925Eb4Fde37F1eBb19"]]
      values.$upgradeCount:
-        1
+        2
+++ description: Latest token ID assigned; tokens are registered with IDs 1..nextId.
      values.nextId:
-        4
+        11
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.4:
+        {"tokenType":0,"tokenAddress":"oeth:0x68f180fcCe6836688e9084f035309E29Bf0A2095","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.5:
+        {"tokenType":0,"tokenAddress":"oeth:0x1F32b1c2345538c0c6f582fCB022739c4A194Ebb","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.6:
+        {"tokenType":0,"tokenAddress":"oeth:0x9560e827aF36c94D2Ac33a39bCE1Fe78631088Db","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.7:
+        {"tokenType":0,"tokenAddress":"oeth:0xDCB612005417Dc906fF72c87DF732e5a90D49e11","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.8:
+        {"tokenType":0,"tokenAddress":"oeth:0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.9:
+        {"tokenType":0,"tokenAddress":"oeth:0xC30ce6A5758786e0F640cC5f881Dd96e9a1C5C59","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.10:
+        {"tokenType":0,"tokenAddress":"oeth:0x3d63934715b6D4c4DFbBC1a00Fe2A2145079DD76","tokenSubId":0}
      implementationNames.oeth:0x238e6ec4968c9b00b16293139951c23815Ca1134:
-        "TokenRegistry"
      implementationNames.oeth:0x86A891632594Ae26834275925Eb4Fde37F1eBb19:
+        "TokenRegistry"
    }
```

```diff
    contract AuditGateway (oeth:0xb328535aB3bCe578996AE9af5A7f44f175721118) [privacy-boost/AuditGateway] {
    +++ description: Manages the list of auditors authorized to query private user data through the Audit API of the TEE, and stores an onchain log of every audit access so that users can publicly verify whether and when their private data was disclosed.
      values.$implementation:
-        "oeth:0xfEfb6bD314680BDbc1B00FE2eA5A038655Bb4478"
+        "oeth:0x384D1460107D88b1a21CA202825583c19cb6A808"
      values.$pastUpgrades.1:
+        ["2026-09-03T02:33:25.000Z","0xdb489f72d2b3e0cdab34535d416d81f14c6ca3d74d30c68e7f02cb2017fc035c",["oeth:0x384D1460107D88b1a21CA202825583c19cb6A808"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.oeth:0xfEfb6bD314680BDbc1B00FE2eA5A038655Bb4478:
-        "AuditGateway"
      implementationNames.oeth:0x384D1460107D88b1a21CA202825583c19cb6A808:
+        "AuditGateway"
    }
```

```diff
-   Status: DELETED
    contract Groth16DepositVerifier (oeth:0xC829061276e95D11aF92E678DE2B767AcFB4e924) [privacy-boost/Groth16DepositVerifier]
    +++ description: Groth16 verifier for PrivacyBoost deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts, registered per supported batch size.
```

```diff
    contract PrivacyBoost (oeth:0xca689828854a422CF1f778be03CA80549408F620) [privacy-boost/PrivacyBoost_v2] {
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
      template:
-        "privacy-boost/PrivacyBoost"
+        "privacy-boost/PrivacyBoost_v2"
      sourceHashes.1:
-        "0x0969b8ba50a27e47a32264c554c7bb5f41f38b4371347f61b08d4d8ac55ce613"
+        "0xa93601acbe9c964bab9c061132f2a8b35338b4dfbacee9bf924163d745e04405"
      description:
-        "Main contract of the PrivacyBoost private transfer pool. It escrows registered ERC-20 tokens deposited against note commitments, and lets allowed relays batch private transfers and withdrawals into epochs that are verified with Groth16 proofs against a note Merkle tree. Users can exit without relay cooperation via a delayed forced withdrawal with their own proof."
+        "Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits."
      values.$implementation:
-        "oeth:0x0b9B98d3B95D74487C481e7830ab440896aE62E5"
+        "oeth:0x9CB144D35748932EC44950d0837248fcF8747828"
      values.$pastUpgrades.1:
+        ["2026-09-03T02:33:25.000Z","0xdb489f72d2b3e0cdab34535d416d81f14c6ca3d74d30c68e7f02cb2017fc035c",["oeth:0x9CB144D35748932EC44950d0837248fcF8747828"]]
      values.$upgradeCount:
-        1
+        2
      values.authSnapshotInterval:
-        30
      values.authSnapshotScheduleVersion:
-        0
      values.authSnapshotStartBlock:
-        0
      values.authSnapshotStartRound:
-        0
      values.currentAuthSnapshotInterval:
-        30
+++ description: Groth16 verifier used for deposit epoch proofs.
+++ severity: HIGH
      values.depositVerifier:
-        "oeth:0xC829061276e95D11aF92E678DE2B767AcFB4e924"
+        "oeth:0x16e1dE876dEB1C3251A1E923A206605D084F25C5"
+++ description: Groth16 verifier used for private transfer / withdrawal epoch proofs.
+++ severity: HIGH
      values.epochVerifier:
-        "oeth:0x67b1bD839203223870fBF51e4CDf2104E3Ca966b"
+        "oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6"
+++ description: Groth16 verifier used for forced withdrawal proofs.
+++ severity: HIGH
      values.forcedVerifier:
-        "oeth:0xF023c61C5c745Be40fd30B0d48C0929839Ec3C67"
+        "oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641"
      values.latestSnapshotRound:
-        5195055
      values.maxForcedInputs:
-        8
+        13
      values.maxOutputsPerTransfer:
-        11
+        201
      values.pendingAuthSnapshotEffectiveBlock:
-        0
      values.pendingAuthSnapshotInterval:
-        0
      values.pendingAuthSnapshotStartRound:
-        0
      values.gatewayRouteManager:
+        "oeth:0x78a927114A20Fb34b9d8d9c6a9A75E65f918D52B"
+++ description: Approved synchronous gateway routes for proof-authorized external calls.
+++ severity: HIGH
      values.gateways:
+        ["oeth:0x54B576782d3CE325CAc9861E17bB5d7926e41955"]
+++ description: Groth16 verifier for private gift settlement and public gift exit proofs.
+++ severity: HIGH
      values.giftClaimVerifier:
+        "oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4"
+++ description: Maximum age in blocks of a superseded auth root accepted for epoch and private gift settlement proofs.
+++ severity: HIGH
      values.maxEpochAuthStalenessBlocks:
+        300
+++ description: Maximum age in blocks of a superseded auth root accepted for public gift exits. Despite its legacy name, this does not govern forced withdrawals, which check the live auth record at request time.
+++ severity: HIGH
      values.maxForcedWithdrawalAuthStalenessBlocks:
+        500
+++ description: Groth16 verifier for portal deposit proofs.
+++ severity: HIGH
      values.portalDepositVerifier:
+        "oeth:0x6806eA551C3c8350Ab156eC5001D28705dCda2B6"
+++ description: Minimum gross amount per token ID required for a portal sweep, in token base units; defaults to zero.
      values.portalMinimumSweeps:
+        {"1":200000000000000,"2":"5000000000000000000","3":500000,"4":500000,"5":650,"6":170000000000000,"7":"25000000000000000000","8":400000,"9":"500000000000000000"}
+++ description: Portal sweep fee in basis points, paid to the sweeper and snapshotted when the deposit is requested.
      values.portalSweepFeeBps:
+        0
      fieldMeta.operator:
-        {"severity":"HIGH"}
      fieldMeta.allowedRelays.severity:
-        "HIGH"
      fieldMeta.authRegistry.description:
-        "Registry of account authorization keys whose tree roots are snapshotted and used to validate spend authorization in epoch proofs."
+        "Registry of account authorization keys and spend approvals used to validate spend authorization."
      fieldMeta.treasury.severity:
-        "HIGH"
      fieldMeta.cancelDelay.severity:
+        "HIGH"
      fieldMeta.forcedWithdrawalDelay.severity:
+        "HIGH"
      fieldMeta.authSnapshotInterval:
-        {"description":"Block interval between snapshots of auth tree roots."}
      fieldMeta.gateways:
+        {"severity":"HIGH","description":"Approved synchronous gateway routes for proof-authorized external calls."}
      fieldMeta.portalMinimumSweeps:
+        {"description":"Minimum gross amount per token ID required for a portal sweep, in token base units; defaults to zero."}
      fieldMeta.portalDepositVerifier:
+        {"severity":"HIGH","description":"Groth16 verifier for portal deposit proofs."}
      fieldMeta.giftClaimVerifier:
+        {"severity":"HIGH","description":"Groth16 verifier for private gift settlement and public gift exit proofs."}
      fieldMeta.maxEpochAuthStalenessBlocks:
+        {"severity":"HIGH","description":"Maximum age in blocks of a superseded auth root accepted for epoch and private gift settlement proofs."}
      fieldMeta.maxForcedWithdrawalAuthStalenessBlocks:
+        {"severity":"HIGH","description":"Maximum age in blocks of a superseded auth root accepted for public gift exits. Despite its legacy name, this does not govern forced withdrawals, which check the live auth record at request time."}
      fieldMeta.portalSweepFeeBps:
+        {"description":"Portal sweep fee in basis points, paid to the sweeper and snapshotted when the deposit is requested."}
      implementationNames.oeth:0x0b9B98d3B95D74487C481e7830ab440896aE62E5:
-        "PrivacyBoost"
      implementationNames.oeth:0x9CB144D35748932EC44950d0837248fcF8747828:
+        "PrivacyBoost"
    }
```

```diff
-   Status: DELETED
    contract Groth16ForcedVerifier (oeth:0xF023c61C5c745Be40fd30B0d48C0929839Ec3C67) [privacy-boost/Groth16ForcedVerifier]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs, used by the permissionless exit path. Verification keys are stored in SSTORE2 data contracts, registered per supported input count.
```

```diff
+   Status: CREATED
    contract AuthPoseidon (oeth:0x09257a2B24C27586c2Db2C18c4b53bE459c7e870) [privacy-boost/AuthPoseidon]
    +++ description: Poseidon2 hashing helper used by AuthRegistry to compute account IDs, authorization leaves, spend approval commitments and Merkle tree nodes.
```

```diff
+   Status: CREATED
    contract Groth16DepositVerifier (oeth:0x16e1dE876dEB1C3251A1E923A206605D084F25C5) [privacy-boost/Groth16DepositVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16GiftClaimVerifier (oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract ExternalCallGateway (oeth:0x54B576782d3CE325CAc9861E17bB5d7926e41955) [privacy-boost/ExternalCallGateway]
    +++ description: Gateway executing pool-authorized external calls against an allowlist of target addresses and function selectors, with optional input/output token constraints. Enforces proof-bound settlement receipts and redeposits returned funds into the pool.
```

```diff
+   Status: CREATED
    contract Groth16PortalDepositVerifier (oeth:0x6806eA551C3c8350Ab156eC5001D28705dCda2B6) [privacy-boost/Groth16PortalDepositVerifier]
    +++ description: Groth16 verifier for PrivacyBoost portal deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16ForcedVerifier (oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641) [privacy-boost/Groth16ForcedVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16EpochVerifier (oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6) [privacy-boost/Groth16EpochVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost private transfer and withdrawal epochs. Keys are indexed by (max transfers, inputs per transfer, outputs per transfer). The nested key registry is not enumerable and emits no registration events; discovery monitors the reviewed production circuit configurations.
```

## Source code changes

```diff
.../AuditGateway/AuditGateway.sol                  |    37 +
 .../projects/privacy-boost/.flat/AuthPoseidon.sol  |   482 +
 .../AuthRegistry/AuthRegistry.sol                  |  1260 ++-
 .../privacy-boost/.flat/ExternalCallGateway.sol    |  4803 ++++++++
 .../Groth16DepositVerifier.sol                     |     1 +
 .../Groth16EpochVerifier.sol                       |    34 +
 .../Groth16ForcedVerifier.sol                      |     1 +
 .../.flat/Groth16GiftClaimVerifier.sol             |   465 +
 .../.flat/Groth16PortalDepositVerifier.sol         |   451 +
 .../PrivacyBoost/PrivacyBoost.sol                  | 11332 +++++++++++++++----
 10 files changed, 16616 insertions(+), 2250 deletions(-)
```

Generated with discovered.json: 0x7214da74ad7f19593258c48f8c4590657cef22ea

# Diff at Fri, 21 Aug 2026 08:54:45 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- current timestamp: 1787302421

## Description

Initial discovery of privacy boost.

## Initial discovery

```diff
+   Status: CREATED
    contract TokenRegistryProxyAdmin (oeth:0x11B75DE42f6107AE4D5C50e4e34af6E34F63C0dd) [global/ProxyAdmin]
    +++ description: Admin contract of the TokenRegistry proxy.
```

```diff
+   Status: CREATED
    contract AuthRegistry (oeth:0x54e87D7D0E420B24B9FdFE9cFcAe88162093A48f) [privacy-boost/AuthRegistry]
    +++ description: Registry of account authorization keys for the PrivacyBoost pool. Accounts register BabyJubJub approval public keys into Merkle trees with EIP-712 owner signatures (submitted directly or through allowed relays), and can rotate or revoke them. PrivacyBoost snapshots the tree roots and epoch proofs validate spend authorization against them.
```

```diff
+   Status: CREATED
    contract AdminMultisig (oeth:0x6476cBeBbce2673aeDAa464a4b9f31FD284aA0dC) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Groth16EpochVerifier (oeth:0x67b1bD839203223870fBF51e4CDf2104E3Ca966b) [privacy-boost/Groth16EpochVerifier]
    +++ description: Groth16 verifier for PrivacyBoost private transfer / withdrawal epoch proofs. Verification keys are stored in SSTORE2 data contracts, keyed by circuit configuration (max transfers, inputs and outputs per transfer). Registered epoch keys are not enumerable on-chain.
```

```diff
+   Status: CREATED
    contract OperatorMultisig (oeth:0x78a927114A20Fb34b9d8d9c6a9A75E65f918D52B) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract TokenRegistry (oeth:0x867872f80b1e22D30C4b06FcB474aC10B9DAA2f6) [privacy-boost/TokenRegistry]
    +++ description: Registry mapping compact token IDs to the ERC-20 tokens accepted by the PrivacyBoost pool.
```

```diff
+   Status: CREATED
    contract AuditGatewayProxyAdmin (oeth:0x96f3E5551E1330f31974597217019812667544c8) [global/ProxyAdmin]
    +++ description: Admin contract of the AuditGateway proxy.
```

```diff
+   Status: CREATED
    contract PrivacyBoostProxyAdmin (oeth:0x9d3F3CcD3c7a084eE73C4584CE33e77CEdaEc7E2) [global/ProxyAdmin]
    +++ description: Admin contract of the PrivacyBoost proxy.
```

```diff
+   Status: CREATED
    contract AuditGateway (oeth:0xb328535aB3bCe578996AE9af5A7f44f175721118) [privacy-boost/AuditGateway]
    +++ description: Manages the list of auditors authorized to query private user data through the Audit API of the TEE, and stores an onchain log of every audit access so that users can publicly verify whether and when their private data was disclosed.
```

```diff
+   Status: CREATED
    contract TreasuryMultisig (oeth:0xc82018cbC82A50064e3DdEF79EAdC319710Ffc5e) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Groth16DepositVerifier (oeth:0xC829061276e95D11aF92E678DE2B767AcFB4e924) [privacy-boost/Groth16DepositVerifier]
    +++ description: Groth16 verifier for PrivacyBoost deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts, registered per supported batch size.
```

```diff
+   Status: CREATED
    contract PrivacyBoost (oeth:0xca689828854a422CF1f778be03CA80549408F620) [privacy-boost/PrivacyBoost]
    +++ description: Main contract of the PrivacyBoost private transfer pool. It escrows registered ERC-20 tokens deposited against note commitments, and lets allowed relays batch private transfers and withdrawals into epochs that are verified with Groth16 proofs against a note Merkle tree. Users can exit without relay cooperation via a delayed forced withdrawal with their own proof.
```

```diff
+   Status: CREATED
    contract Groth16ForcedVerifier (oeth:0xF023c61C5c745Be40fd30B0d48C0929839Ec3C67) [privacy-boost/Groth16ForcedVerifier]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs, used by the permissionless exit path. Verification keys are stored in SSTORE2 data contracts, registered per supported input count.
```

```diff
+   Status: CREATED
    contract AuthRegistryProxyAdmin (oeth:0xfB66dfD80B9a96c2BF2bcfDC5E6715C48916eD6C) [global/ProxyAdmin]
    +++ description: Admin contract of the AuthRegistry proxy.
```

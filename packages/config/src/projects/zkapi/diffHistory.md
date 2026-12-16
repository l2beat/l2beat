Generated with discovered.json: 0x4d49c33ad5dabd42733d27d6ef4762802b9ead32

# Diff at Mon, 14 Dec 2026 17:53:28 GMT:

- id: 50310f64
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796886549
- current timestamp: 1796886549

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886549 (main branch discovery), not current.

```diff
    contract ZkApiVault (eth:0x4386FDbdA35D995beB3BF8625118Ec5982ec81fe) [zkapi/ZkApiVault] {
    +++ description: Escrows ETH for anonymous API authorizations as publicly numbered notes. A Groth16 proof closes a note with operator clearance, or starts a delayed escape that any request proof with the same nullifier cancels. Closing reveals the note id, payout address and remaining balance and sends the used part to the treasury. Anyone can sweep an expired note entirely to the treasury, also while paused.
      values.$bytecodeAddresses:
+        ["eth:0x8e92013Dd7cc86f75b539DBD3814B2e603e0F9C1","eth:0xc6B55e86668d8c446B3D81273AAb9CBb20F28c7f"]
    }
```

```diff
    contract Groth16ProofAdapter (eth:0x8e92013Dd7cc86f75b539DBD3814B2e603e0F9C1) [zkapi/Groth16ProofAdapter] {
    +++ description: BN254 Groth16 verifier containing the request and withdrawal verification keys for zkapi-v2-note-bound-v1. Request proofs hide the note identity, exact balance and state signature. Withdrawal proofs expose the note id, destination, final balance and nullifier. The published circuit-specific keys were generated in a single-party setup. Retained setup secrets can allow forged proofs.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Bn254Poseidon (eth:0xc6B55e86668d8c446B3D81273AAb9CBb20F28c7f) [zkapi/Bn254Poseidon] {
    +++ description: Linked Poseidon hash library used by the vault for active-note leaves and Merkle updates. Its BN254 parameters must agree with the request and withdrawal circuits.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0xc91ed21a9be4f69e7a0eef5858e5291307feca81

# Diff at Fri, 11 Dec 2026 12:33:22 GMT:

- id: 48c3fc13
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0a0c502df43843a1e0e6f05c089543fe70de1f41
- current timestamp: 1796992401

## Description

Start monitoring the chat client services and zkapi source

## Offchain changes

```diff
    chatServices {
+     OpenAnonymity/oa-chat:chat/services/accountDataLock.js: {"sha":"cca6dd9fc38675b4a928b9c1b46f86ddce31af3c","size":1209}
+     OpenAnonymity/oa-chat:chat/services/accountService.js: {"sha":"49e71413ca5a3d29658b4f13c0b6f228659b87c4","size":173995}
+     OpenAnonymity/oa-chat:chat/services/activityTimeline.js: {"sha":"921eb44cf49d0593128c13d3cc0746a59bd11ff2","size":4315}
+     OpenAnonymity/oa-chat:chat/services/androidNativeInferenceTransport.js: {"sha":"bcd087f2a3eb6f0de7c5a9c1957f1dca54f5a7b3","size":2379}
+     OpenAnonymity/oa-chat:chat/services/apiKeyStore.js: {"sha":"22b905605204a65e7d2be6c5935b9b5531c2bedd","size":5263}
+     OpenAnonymity/oa-chat:chat/services/appRoutes.js: {"sha":"cef6bfa5f12ea7cbcdae3f28ab4641d4257dc608","size":1457}
+     OpenAnonymity/oa-chat:chat/services/chatHistoryImportRegistry.js: {"sha":"d99274194daf7756cffcc2e0274f0c9adfe791f8","size":4285}
+     OpenAnonymity/oa-chat:chat/services/chatHistoryImporters.js: {"sha":"46b405426b885bfe7502fedd0eefd6ea0febc0fb","size":348}
+     OpenAnonymity/oa-chat:chat/services/chatMarkdownExport.js: {"sha":"8628274a4b03061752681cf4b8b2dd20f382c13b","size":5132}
+     OpenAnonymity/oa-chat:chat/services/citationIcons.js: {"sha":"a29ed0c3e01dfcd2dc1f44844d89948ba796b361","size":2761}
+     OpenAnonymity/oa-chat:chat/services/composerImageUrls.js: {"sha":"72b91c4b0f8d7ef9c318d4de67eb8fae496bcd45","size":1516}
+     OpenAnonymity/oa-chat:chat/services/confidentialModelConfig.js: {"sha":"07b86c9ad7ebdc2310d7e9a8f7b01c0a25668448","size":633}
+     OpenAnonymity/oa-chat:chat/services/conversationLink.js: {"sha":"7c979d1f0e3a94b8d74f4a409ff028dd34fa4682","size":3033}
+     OpenAnonymity/oa-chat:chat/services/diagnostics.js: {"sha":"10b9fce437638f0a9b0c2a17626418aabcd75181","size":14214}
+     OpenAnonymity/oa-chat:chat/services/editableDiffRenderer.js: {"sha":"6682451b97bc4551a0bf7af92909d4d85e27cb0a","size":19947}
+     OpenAnonymity/oa-chat:chat/services/encryptedSyncService.js: {"sha":"628544e68005ec10452840eb7b87362670f5a9dd","size":57794}
+     OpenAnonymity/oa-chat:chat/services/encryptionPasskey.js: {"sha":"86db2648c5685223eec9c67eae18566060c22a4e","size":11474}
+     OpenAnonymity/oa-chat:chat/services/entitlementClaimRecoveryStore.js: {"sha":"21c9f5c46b4907ef070e33b61803672b179c643e","size":3113}
+     OpenAnonymity/oa-chat:chat/services/featureUsage.js: {"sha":"2a620d3958b6d28cf6102798ef161f91a31e70ef","size":3961}
+     OpenAnonymity/oa-chat:chat/services/fetchRetry.js: {"sha":"0d19bce44a15fb0d1a05dbffb2c56607d5312dfb","size":14676}
+     OpenAnonymity/oa-chat:chat/services/fileUtils.js: {"sha":"b5c4df94bf27ce2b2d587e011c05e3631bf8b99d","size":19038}
+     OpenAnonymity/oa-chat:chat/services/globalExport.js: {"sha":"621893e47f48c0d13fb584cd0819cd93d4d1c697","size":10050}
+     OpenAnonymity/oa-chat:chat/services/globalImport.js: {"sha":"06915835b37776c2988994c8139ad33bfc378ede","size":13182}
+     OpenAnonymity/oa-chat:chat/services/importers/chatgptImporter.js: {"sha":"a5efcf022da48920f0880901e4c0a8788e13b686","size":21515}
+     OpenAnonymity/oa-chat:chat/services/importers/claudeImporter.js: {"sha":"4e9c672acbf8e8f1ebca5ebdab31cab4201f5398","size":408}
+     OpenAnonymity/oa-chat:chat/services/importers/geminiImporter.js: {"sha":"44aa626f5c1f3a2e316c635d79f821e576af3b9f","size":408}
+     OpenAnonymity/oa-chat:chat/services/importers/oaImporter.js: {"sha":"9844cd999c7409cde9dce97f25eddb87f63c52b4","size":5306}
+     OpenAnonymity/oa-chat:chat/services/inference/accessDiscardLog.js: {"sha":"438d33ba557da1f7509f4a955ad7b9112aab616c","size":8394}
+     OpenAnonymity/oa-chat:chat/services/inference/appAttribution.js: {"sha":"8969758aa6be0fe3df38646e37c19d9d22667503","size":666}
+     OpenAnonymity/oa-chat:chat/services/inference/backends/enclaveStationBackend.js: {"sha":"db14040843eff9f291cb6a0a13d065b736cb4282","size":3139}
+     OpenAnonymity/oa-chat:chat/services/inference/backends/openRouterBackend.js: {"sha":"01b0094372f1c1828060c0de8e26e0506e1b8de2","size":13079}
+     OpenAnonymity/oa-chat:chat/services/inference/backends/providerDirectBackend.js: {"sha":"4bce9088ce200a2ef1fde71d6cfe1ce21ede6a19","size":3095}
+     OpenAnonymity/oa-chat:chat/services/inference/inferenceService.js: {"sha":"8ee2a67a17778a65de555da5778bf1d8df0085ab","size":15936}
+     OpenAnonymity/oa-chat:chat/services/inference/inputLimits.js: {"sha":"2a7efe93938664c77682da1f2ef368bc70c87b0a","size":3875}
+     OpenAnonymity/oa-chat:chat/services/inference/keyReadiness.js: {"sha":"f782829eb3ec935fbf509612de44179169c9e180","size":3894}
+     OpenAnonymity/oa-chat:chat/services/inference/localVerifierPolicy.js: {"sha":"8c37b91feccc0d6e6d4cf6f8ba8ad16227e8814c","size":2241}
+     OpenAnonymity/oa-chat:chat/services/inference/openRouterCreditRecovery.js: {"sha":"c4687e7b7e3b0e8e88cd13bb2b444e39fc862954","size":10787}
+     OpenAnonymity/oa-chat:chat/services/inference/outputTokenLimit.js: {"sha":"8676468ed2de35972cdb079471e3efdcba59cfb9","size":885}
+     OpenAnonymity/oa-chat:chat/services/inference/reliability.js: {"sha":"14459fcca43316a4e5151b976f8d5c50a9dbc183","size":6674}
+     OpenAnonymity/oa-chat:chat/services/inference/sseStream.js: {"sha":"ad0d191857752cdc6da3e68f07fcc22dfced5527","size":2737}
+     OpenAnonymity/oa-chat:chat/services/inference/systemPrompt.js: {"sha":"244d3e12b9984b6d73d5bac7b82f0b9ddd90214c","size":1276}
+     OpenAnonymity/oa-chat:chat/services/inference/ticketTierAccess.js: {"sha":"1dd9872e3994ef848675f0f9557a7c2b52679fab","size":4577}
+     OpenAnonymity/oa-chat:chat/services/inference/tierPurchaseLock.js: {"sha":"7d985304234edb9f52e8a7a165835b1a4c8833f4","size":2059}
+     OpenAnonymity/oa-chat:chat/services/inference/transportHints.js: {"sha":"d231241239471e717471b6bca0170ff4795c3c2b","size":2066}
+     OpenAnonymity/oa-chat:chat/services/inference/verifiedAccess.js: {"sha":"6c4d318243efa21c1dae9ed742784082ae1437cc","size":7377}
+     OpenAnonymity/oa-chat:chat/services/legacyTransferStateStore.js: {"sha":"3e95818430aa48813ec070bffddfdcdceb2822ff","size":982}
+     OpenAnonymity/oa-chat:chat/services/mathRendering.js: {"sha":"b6d616432dfce8af6d8095fe1acb406c827dadb9","size":14789}
+     OpenAnonymity/oa-chat:chat/services/memoryBridge.js: {"sha":"17d118c1f3b88bab887cb97801be80fab01011da","size":5423}
+     OpenAnonymity/oa-chat:chat/services/memoryConfidence.js: {"sha":"92914582c63ec31ab6ade026e8d790e187c512f5","size":1104}
+     OpenAnonymity/oa-chat:chat/services/memoryInstances.js: {"sha":"b1658a901208f0242adbcfc0b8672b8280f556dd","size":5221}
+     OpenAnonymity/oa-chat:chat/services/memoryMessageNormalization.js: {"sha":"3341f7cf50f3ca6f6c41eca6eb45d11528a374b4","size":1593}
+     OpenAnonymity/oa-chat:chat/services/memoryRetrievalAssessment.js: {"sha":"1769da6ffb0189d5b2ae844f88047763f5f42092","size":2632}
+     OpenAnonymity/oa-chat:chat/services/memoryRetrievalError.js: {"sha":"2f847227f2450485d07122982cbd8c869f2c76da","size":4480}
+     OpenAnonymity/oa-chat:chat/services/messageReplacement.js: {"sha":"ec2ad5d419e32758b1c6b740d2bae751038e8396","size":1656}
+     OpenAnonymity/oa-chat:chat/services/modelCatalogCache.js: {"sha":"2aaa24b23f5652f840893463ec0fbc436f22667b","size":3597}
+     OpenAnonymity/oa-chat:chat/services/modelConfig.js: {"sha":"b8580ea9ca0a60751bf893c8e1f5d50a09f9881f","size":7857}
+     OpenAnonymity/oa-chat:chat/services/modelNames.js: {"sha":"6ccc12dc1b348958b559fc21ee8d4c454ce51399","size":6741}
+     OpenAnonymity/oa-chat:chat/services/modelTiers.js: {"sha":"9cc2a07e28f2e41e95dccc92282b7bc2bc7485d2","size":11026}
+     OpenAnonymity/oa-chat:chat/services/navigationState.js: {"sha":"8f730e8cc3ae15b10b6965433c767c14c0a00efb","size":2421}
+     OpenAnonymity/oa-chat:chat/services/networkLogRenderer.js: {"sha":"4e5ef4c0fc1bc90d78d205803195b9a999e551b1","size":38227}
+     OpenAnonymity/oa-chat:chat/services/networkLogger.js: {"sha":"f06b74c6f340268bf9703859c0f3872beed1420c","size":18304}
+     OpenAnonymity/oa-chat:chat/services/networkProxy.js: {"sha":"0cf45bb06991cedefca99319fb372c60bc480921","size":32148}
+     OpenAnonymity/oa-chat:chat/services/omfExporter.js: {"sha":"8e3c69c336f3ef1d15f90ec75385beebc6d889af","size":1219}
+     OpenAnonymity/oa-chat:chat/services/omfImporter.js: {"sha":"9e0c62a4bf8786e2c1aaa603e9e4e5b123af0d88","size":3640}
+     OpenAnonymity/oa-chat:chat/services/orgEndpoints.js: {"sha":"ccd13d2c16b877176f231cd202544054b0b54120","size":1894}
+     OpenAnonymity/oa-chat:chat/services/pdfExport.js: {"sha":"04c75c2a697ae437835f17a0ed572e7a9ab2dd3b","size":8511}
+     OpenAnonymity/oa-chat:chat/services/pendingFiles.js: {"sha":"b84b03d8ab133408f8a361c2bba123951268fd78","size":2896}
+     OpenAnonymity/oa-chat:chat/services/phonePairing.js: {"sha":"40c6a6187ba8e8da7d0d59347670e3aaefaeaf84","size":9903}
+     OpenAnonymity/oa-chat:chat/services/phonePairingQr.js: {"sha":"2ef22a121b47315c5811831a2335d0a05d8cba02","size":1433}
+     OpenAnonymity/oa-chat:chat/services/phonePairingSession.js: {"sha":"b9bba439a0ea8471d0ce1a226f2be4cba7d265f5","size":8548}
+     OpenAnonymity/oa-chat:chat/services/preferencesStore.js: {"sha":"fb6f4540193a0471b4e2d00206e3fe28ad06b42e","size":22610}
+     OpenAnonymity/oa-chat:chat/services/privacyPass.js: {"sha":"ffedd08a1bb07add9cc957676fab433fce8b6b18","size":6810}
+     OpenAnonymity/oa-chat:chat/services/providerIcons.js: {"sha":"581597bfa4a6e2235c1a73d4a024003489e4c0cb","size":2793}
+     OpenAnonymity/oa-chat:chat/services/providerRegistry.js: {"sha":"1e4fc996317ea4f1b2c5a254d9f3567a3f993cc5","size":5824}
+     OpenAnonymity/oa-chat:chat/services/proxyFetchGuard.js: {"sha":"3f4b4a6be24bf4a1cdd3f33b1ea2719bc0ed0ee1","size":1835}
+     OpenAnonymity/oa-chat:chat/services/reasoningConfig.js: {"sha":"c233d8f87b0b03ff51857d1a15d15fd1182d004b","size":466}
+     OpenAnonymity/oa-chat:chat/services/reasoningParser.js: {"sha":"69722df0ca4e9d0234d262580b9d6c5bc3d442aa","size":11011}
+     OpenAnonymity/oa-chat:chat/services/recoveryCode.js: {"sha":"7bb465076e0a1542f0f2d676df8fab4b111b5127","size":2211}
+     OpenAnonymity/oa-chat:chat/services/requestDiagnostics.js: {"sha":"9436b0be14369e8de55db3a5df11e540c3f6c711","size":3054}
+     OpenAnonymity/oa-chat:chat/services/scrubberService.js: {"sha":"45be24d2495e90cb5bf6ca76080653a359ff838f","size":18392}
+     OpenAnonymity/oa-chat:chat/services/sessionService.js: {"sha":"15fd0c361b39bf61f0789ad23b0684741a516f18","size":7628}
+     OpenAnonymity/oa-chat:chat/services/shareEncryption.js: {"sha":"1fba1fd3b03d9f42917ba5f26ee7fd87347b49c1","size":3974}
+     OpenAnonymity/oa-chat:chat/services/sharePayload.js: {"sha":"39efb6fcc93d99276dbfe6b62748abb0969a8d4a","size":2769}
+     OpenAnonymity/oa-chat:chat/services/shareService.js: {"sha":"10e8a469a0992189f66f8fcc18be2672ad6a1d63","size":19213}
+     OpenAnonymity/oa-chat:chat/services/smoothProgress.js: {"sha":"e8a53bef8ec3f6678ac443f60654fe7c6c29ef4c","size":5272}
+     OpenAnonymity/oa-chat:chat/services/storageEvents.js: {"sha":"ba5815da72bf53edf14c944c413dd7e7d07cd888","size":2930}
+     OpenAnonymity/oa-chat:chat/services/storageManager.js: {"sha":"365a3677e760aa09e7faa9c50683419ad8c953d1","size":2783}
+     OpenAnonymity/oa-chat:chat/services/streamSegments.js: {"sha":"84b1867e4d68ea503783ffd8d0eac4aff9f13d3f","size":1000}
+     OpenAnonymity/oa-chat:chat/services/themeManager.js: {"sha":"47fefce8a6285f8051fd231c6950240c30f77c45","size":6213}
+     OpenAnonymity/oa-chat:chat/services/ticketClient.js: {"sha":"75489089f4de376dab4a59d098bf256feb84b27b","size":61947}
+     OpenAnonymity/oa-chat:chat/services/ticketCodeRecoveryStore.js: {"sha":"60d8d84af27b4612996661922d54940955a4c06f","size":2395}
+     OpenAnonymity/oa-chat:chat/services/ticketStore.js: {"sha":"2bbfc1b27479dc945e295fecf50f0de0ca52b8fd","size":49191}
+     OpenAnonymity/oa-chat:chat/services/ticketTombstones.js: {"sha":"4c1552f668525dc34120aa69619a0db9e80d4e3c","size":2219}
+     OpenAnonymity/oa-chat:chat/services/ticketUsageLog.js: {"sha":"09a9ed0bd7e0c4f322618941abaa96d3a95245a8","size":3868}
+     OpenAnonymity/oa-chat:chat/services/trustedStations.js: {"sha":"b7fe96cb4947067c38286104871177f25d49d688","size":3723}
+     OpenAnonymity/oa-chat:chat/services/turnOwnership.js: {"sha":"e0248b6482d6de7edfacc042e8381366e146b3e9","size":3109}
+     OpenAnonymity/oa-chat:chat/services/ulid.js: {"sha":"82ce25fb7e761cfddc81cde5bc5cbb328b8ec649","size":1193}
+     OpenAnonymity/oa-chat:chat/services/urlMetadata.js: {"sha":"c19cbb3b767de944264a72df9367279469ef6793","size":2925}
+     OpenAnonymity/oa-chat:chat/services/verifier.js: {"sha":"05d878bc473f2beeb9cb26db43238a04119e947c","size":58797}
+     OpenAnonymity/oa-chat:chat/services/zeroDataRetention.js: {"sha":"f408069de6909e393bdbe994e9c9a2e5cb198a28","size":12515}
    }
    chatZkapi {
+     OpenAnonymity/oa-chat:chat/zkapi/api.js: {"sha":"83e93f52babb20e12b95efb68c5e754ff920f109","size":7920}
+     OpenAnonymity/oa-chat:chat/zkapi/boot.js: {"sha":"b86c301f9d997ee1b7b2690938e1f272a1733428","size":22107}
+     OpenAnonymity/oa-chat:chat/zkapi/components/AbandonDialog.js: {"sha":"a7437ad2f945fcb565658da782a493316565d10c","size":21276}
+     OpenAnonymity/oa-chat:chat/zkapi/components/AccountModal.js: {"sha":"7c061da8d8fc5ff44e2af8f9b4e4249846378f34","size":234908}
+     OpenAnonymity/oa-chat:chat/zkapi/components/BalanceExtras.js: {"sha":"9a29c5045f47eec46367d10f18a680db8fd2d85d","size":5708}
+     OpenAnonymity/oa-chat:chat/zkapi/components/ExitChoice.js: {"sha":"f74b7db38dbfe93111d2ca3327fc88e3578e61ff","size":16724}
+     OpenAnonymity/oa-chat:chat/zkapi/components/ExitKitDialog.js: {"sha":"486305e9d3d89b7983254b2036c02972b6d8dcb8","size":23313}
+     OpenAnonymity/oa-chat:chat/zkapi/components/FundingDisclosures.js: {"sha":"4daf6eae939709e6a0dfa6502401c7112607bea2","size":6949}
+     OpenAnonymity/oa-chat:chat/zkapi/components/FundingPaymentQr.js: {"sha":"24ea1e7fbea28b1e8fe97e4b1ef4a4e26e0a24cc","size":2875}
+     OpenAnonymity/oa-chat:chat/zkapi/components/FundingProgress.js: {"sha":"1cb8ebe08fc095c670e5ce7a4e7a9e40fd4f5894","size":5168}
+     OpenAnonymity/oa-chat:chat/zkapi/components/FundingSetupGuide.js: {"sha":"0a64d8351a0d4af3a9cd048b6026f6cacfb298c4","size":3130}
+     OpenAnonymity/oa-chat:chat/zkapi/components/OtherVersionHistory.js: {"sha":"0de5df7496527dfcc158efcd1118b12aefaaa8f9","size":23089}
+     OpenAnonymity/oa-chat:chat/zkapi/components/PaymentModeRightPanel.js: {"sha":"612caac642ac4ba2f0adc1577b4d77bc90306a2f","size":7647}
+     OpenAnonymity/oa-chat:chat/zkapi/components/PrivateBalanceHelp.js: {"sha":"b56462146ef0d5a81291a3b1c6713bbbcc8a2240","size":8677}
+     OpenAnonymity/oa-chat:chat/zkapi/components/RecordExtras.js: {"sha":"cd955be26a01a23593264e71ff9cbd41a4964b50","size":24523}
+     OpenAnonymity/oa-chat:chat/zkapi/components/RightPanel.js: {"sha":"9ab9673d7e7620b8ea76022e48a6efb1ec46db07","size":30167}
+     OpenAnonymity/oa-chat:chat/zkapi/components/SponsoredFee.js: {"sha":"2784dcc5454fd93c75ec8ed64cc1566af92262ba","size":7440}
+     OpenAnonymity/oa-chat:chat/zkapi/components/StatusIcon.js: {"sha":"e5939b1fe2841a0a2368e54d19c5d118a5e7e373","size":583}
+     OpenAnonymity/oa-chat:chat/zkapi/components/TestnetPasswordDialog.mjs: {"sha":"6bdce43aa822495f4f14249577dcfd548cc534ed","size":3883}
+     OpenAnonymity/oa-chat:chat/zkapi/components/UpgradeView.js: {"sha":"c803cdd35643408c15fed6fb752930bd85650011","size":33125}
+     OpenAnonymity/oa-chat:chat/zkapi/components/VersionNotices.js: {"sha":"1cc7919d660328155a69436c5bd68b512e8bc3d1","size":65862}
+     OpenAnonymity/oa-chat:chat/zkapi/components/WalletMethodControls.js: {"sha":"3102d02d876e25920722e10027cdaa2f0011acf2","size":89460}
+     OpenAnonymity/oa-chat:chat/zkapi/components/WalletModalMotion.js: {"sha":"df7561741651494e683f4a615e21dae3f82675c2","size":3227}
+     OpenAnonymity/oa-chat:chat/zkapi/components/WalletModalView.js: {"sha":"129053ffa6fd0e0a19d208be08403c419b44c2df","size":1999}
+     OpenAnonymity/oa-chat:chat/zkapi/components/WelcomePanel.js: {"sha":"edcebd942c5173b059547ebb717b088b3ce43a78","size":29250}
+     OpenAnonymity/oa-chat:chat/zkapi/components/WithdrawalFees.js: {"sha":"71610ff5ed0fe9884003703e517fc9f40d77180d","size":14947}
+     OpenAnonymity/oa-chat:chat/zkapi/components/ZkapiShell.js: {"sha":"b13c9a24596d6a790d287758000fb5f3a99b231b","size":2787}
+     OpenAnonymity/oa-chat:chat/zkapi/components/ZkapiStateExperience.js: {"sha":"25098f752328fddb12f5575e6f50733f2a40a346","size":20570}
+     OpenAnonymity/oa-chat:chat/zkapi/domain/streamingState.js: {"sha":"5585a1ed74cfbb81a5a13d82644b91a7268f88c9","size":10940}
+     OpenAnonymity/oa-chat:chat/zkapi/domain/walletJourney.js: {"sha":"43d748217e74190242e2f4d9237969f880fe1d09","size":8030}
+     OpenAnonymity/oa-chat:chat/zkapi/index.js: {"sha":"427c98159e1a7380973fb6849dcea03cb967b770","size":2135}
+     OpenAnonymity/oa-chat:chat/zkapi/services/abandonedNote.mjs: {"sha":"7ea7241f65a50d001ac3ccf13019c87a921c76f7","size":13179}
+     OpenAnonymity/oa-chat:chat/zkapi/services/addressDepositFlow.mjs: {"sha":"cc3dcf042a96cfa9ac3acc1e24d53393a8a51e4b","size":22010}
+     OpenAnonymity/oa-chat:chat/zkapi/services/addressFunding.js: {"sha":"6b2415443a4b5a101c418796b0bea7fcfcb974d7","size":13170}
+     OpenAnonymity/oa-chat:chat/zkapi/services/addressFundingProvider.mjs: {"sha":"4a8b4d8a09c04ab37c7f53a3d64ebeb217cea2cc","size":95964}
+     OpenAnonymity/oa-chat:chat/zkapi/services/addressFundingStore.mjs: {"sha":"f1e5741879bb07fc63c265212a8d8f7927e7f0be","size":4440}
+     OpenAnonymity/oa-chat:chat/zkapi/services/canceledDeposit.mjs: {"sha":"0dcd0efeb07a52417a85dfb8b976732d1955a5e5","size":3937}
+     OpenAnonymity/oa-chat:chat/zkapi/services/depositAmount.mjs: {"sha":"0a981c53358bea4a28781a6292e1d06a7e4f3edc","size":10902}
+     OpenAnonymity/oa-chat:chat/zkapi/services/inference/backends/zkapiBackend.js: {"sha":"8368a4dce400257dd82613e5b25d21606a435003","size":5832}
+     OpenAnonymity/oa-chat:chat/zkapi/services/modelPricing.mjs: {"sha":"fd87e8f6ef8c4b39b19561d99458d16f6acc8121","size":15754}
+     OpenAnonymity/oa-chat:chat/zkapi/services/paymentModeRuntime.js: {"sha":"6de40e2ea69317d861e01b111e600e384e1776b8","size":1869}
+     OpenAnonymity/oa-chat:chat/zkapi/services/paymentModeRuntimeCore.mjs: {"sha":"5656f9b96bf12a48cc48470a9738b0cb1ac115fa","size":6620}
+     OpenAnonymity/oa-chat:chat/zkapi/services/privateAccessSettlement.js: {"sha":"8e666e1a0ac349178a4ce893a42c717a83c06482","size":4335}
+     OpenAnonymity/oa-chat:chat/zkapi/services/privateLeaseRecovery.mjs: {"sha":"870323e1f5436f3dc92ed4907b08e2e2bd4eab8c","size":6229}
+     OpenAnonymity/oa-chat:chat/zkapi/services/providerVerification.mjs: {"sha":"c05896a8e7d2bd24e645ec9e396affa0b552c33c","size":3742}
+     OpenAnonymity/oa-chat:chat/zkapi/services/scopedFundingProviders.mjs: {"sha":"982dbc0dc672323dd4964d168a459b0b127b7b76","size":14511}
+     OpenAnonymity/oa-chat:chat/zkapi/services/sponsoredOperation.mjs: {"sha":"5a5e5471471e92327f4fe700aab0945385c7a057","size":21082}
+     OpenAnonymity/oa-chat:chat/zkapi/services/tokenAmount.mjs: {"sha":"1161738cf84b02e2f6619554cd9cfd092ba96145","size":898}
+     OpenAnonymity/oa-chat:chat/zkapi/services/walletMethod.mjs: {"sha":"4d812aa9cd31d17c7a6c74fd902463c89cc923a5","size":6670}
+     OpenAnonymity/oa-chat:chat/zkapi/services/walletProviderAccess.mjs: {"sha":"2b96c3fcee522a6ed264103b10a9133e06f52d7f","size":992}
+     OpenAnonymity/oa-chat:chat/zkapi/services/welcomeModalIntent.mjs: {"sha":"1ec1b194598d47eced05d8ade42ab5f4523db77f","size":566}
+     OpenAnonymity/oa-chat:chat/zkapi/services/withdrawalRecovery.mjs: {"sha":"bdc1924366526de0159b5847fe5661e9e3b84f24","size":6316}
+     OpenAnonymity/oa-chat:chat/zkapi/services/zkapiChatRuntime.js: {"sha":"a187f6a86a9986054507ebb150e7bfe527da807e","size":1619}
+     OpenAnonymity/oa-chat:chat/zkapi/services/zkapiChatRuntimeCore.mjs: {"sha":"ee79f340dd7cfac31233a5f7560f4e23688ab99c","size":24485}
+     OpenAnonymity/oa-chat:chat/zkapi/services/zkapiErrorCopy.mjs: {"sha":"d9fa85810238d8c2c4d07da13aa078bb0bf51073","size":18815}
+     OpenAnonymity/oa-chat:chat/zkapi/services/zkapiModeClass.js: {"sha":"b9fc97df924a7e2f38f06c74cdf0aa856e7a7e07","size":1148}
+     OpenAnonymity/oa-chat:chat/zkapi/services/zkapiModelBudget.mjs: {"sha":"e93be8a0e862a28e31b50be7cec158b0adeb8b3e","size":1475}
+     OpenAnonymity/oa-chat:chat/zkapi/services/zkapiUxState.mjs: {"sha":"7ce9b2da97deb80c51a054cf13fdd15b826612e9","size":27065}
+     OpenAnonymity/oa-chat:chat/zkapi/ui/createPaymentModeUi.js: {"sha":"6e43d17d313a752346ab73a592626214166de695","size":7241}
+     OpenAnonymity/oa-chat:chat/zkapi/ui/createZkapiUi.js: {"sha":"c6f9a08430ee8ab03e7505dbba566949d3d58956","size":4206}
+     OpenAnonymity/oa-chat:chat/zkapi/ui/paymentModeMarks.js: {"sha":"d9ba5263cfe4e18e4a5bddbfb710760f795c0076","size":1153}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/abandonNote.mjs: {"sha":"cb3eefbb9a6d8b39c197cfa7129842ee07d8e273","size":25191}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/activeVersion.mjs: {"sha":"b97be84dab5d1dcae1cbd0f9a1f86d1afb6ecb16","size":3014}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/adapters/concessionV1.mjs: {"sha":"9acb3b842e0900dbe8c4cf1fb52a0e038513869f","size":29295}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/adapters/index.mjs: {"sha":"cc2597b958221c1853f989fb064e57ddc0caab9b","size":883}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/adapters/noteBoundV1.mjs: {"sha":"012b6c27ec401b293f6bc9805fb241d9dba8d7e2","size":28479}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/configIntegrity.mjs: {"sha":"2a71b3aff84d99da84338a168620698422ea3d8d","size":7422}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/copy.mjs: {"sha":"b91dae5730b2001fa8142f4dc7817d1338140ef2","size":44819}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/depositGuard.mjs: {"sha":"3a5594e15227dbe9ea1c22df6b80a0b4ede50dbd","size":15229}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/exitKit.mjs: {"sha":"5660e2514d592355fcb04b1fb0eb951fb100a91b","size":6788}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/exitRefusal.mjs: {"sha":"97312d1251eba5f4868a1eacd797b68be46d2972","size":11355}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/index.js: {"sha":"a77102e201e109fefd13b209240ae4716036ccf2","size":99685}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/otherVersionHistory.mjs: {"sha":"75d79841792f4b6566dd062d3071dd6239d73758","size":40643}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/registryModel.mjs: {"sha":"0dc658aadf9146cdbdfa6b52d29890bafbde2a88","size":52844}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/serviceBase.mjs: {"sha":"aa102cdc6513d545585d60016146fbdc5ccbd6d8","size":5438}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/sponsored.mjs: {"sha":"a8da38b662d86c3a141b866275991da6eca4d22d","size":8324}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/sponsoredFees.mjs: {"sha":"8d75dd91641e4eabfe200f2fc9cf8af832ce85ad","size":15105}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/switchProtocol.mjs: {"sha":"2919bfbd4dab791f6a475aaa034f28eff16a744c","size":15011}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/ui.js: {"sha":"b15a7efa7ba54b87df7c56975ea71e29287075f3","size":21650}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/unsentDeposit.mjs: {"sha":"cad626fabbe622a92a03c0492f73e85b7061a9c0","size":3067}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/upgradeFlow.mjs: {"sha":"560f95dd8315a0998fc47f028b6e137ac8a93dbf","size":9336}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/variants.js: {"sha":"31b0876132dde5ab33288b23694401b5b3d303f1","size":913}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/versionLoader.mjs: {"sha":"f771a9a6dcbbdc1ce8d65231b2e01cea5bfaa2ba","size":17829}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/versionState.mjs: {"sha":"de26f0b84ae4c95e23455c7bc00fb79f6df339d5","size":61241}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/versionWatcher.mjs: {"sha":"eece214ee99998b8233b05918b218fe837e91779","size":16505}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/walletHoldings.mjs: {"sha":"9807b6f64e02f73e1becf2eae7ead52073b6bf45","size":28112}
+     OpenAnonymity/oa-chat:chat/zkapi/versioning/wiring.mjs: {"sha":"2c4fb6c3342d9bcb99589abf433c82093f2acc96","size":3080}
+     OpenAnonymity/oa-chat:chat/zkapi/zkapi.css: {"sha":"148705991cff0c0926214260b8558763be0e6210","size":117976}
    }
```

# Diff at Mon, 07 Dec 2026 10:12:28 GMT:

- id: 9c4066ba
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1791373302
- current timestamp: 1791373302

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791373302 (main branch discovery), not current.

```diff
    contract Groth16ProofAdapter (eth:0x8e92013Dd7cc86f75b539DBD3814B2e603e0F9C1) [zkapi/Groth16ProofAdapter] {
    +++ description: BN254 Groth16 verifier containing the request and withdrawal verification keys for zkapi-v2-note-bound-v1. Request proofs hide the note identity, exact balance and state signature. Withdrawal proofs expose the note id, destination, final balance and nullifier. The published circuit-specific keys were generated in a single-party setup. Retained setup secrets can allow forged proofs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

Generated with discovered.json: 0x09cb59747104b260475678ee50eef780b7eaa7bc

# Diff at Fri, 16 Oct 2026 05:36:55 GMT:

- id: 000dc49a
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1791373302
- current timestamp: 1791373302

## Description

Ossification review: Bn254Poseidon critical, no severity on immutable fields.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791373302 (main branch discovery), not current.

```diff
    contract ZkApiVault (eth:0x4386FDbdA35D995beB3BF8625118Ec5982ec81fe) [zkapi/ZkApiVault] {
    +++ description: Escrows ETH for anonymous API authorizations as publicly numbered notes. A Groth16 proof closes a note with operator clearance, or starts a delayed escape that any request proof with the same nullifier cancels. Closing reveals the note id, payout address and remaining balance and sends the used part to the treasury. Anyone can sweep an expired note entirely to the treasury, also while paused.
      fieldMeta.proofAdapter:
-        {"severity":"HIGH"}
      fieldMeta.stateSigningKeyX.severity:
-        "HIGH"
      fieldMeta.stateSigningKeyY:
-        {"severity":"HIGH"}
      fieldMeta.clearanceSigningKeyX.severity:
-        "HIGH"
      fieldMeta.clearanceSigningKeyY:
-        {"severity":"HIGH"}
      fieldMeta.noteTtl.severity:
-        "HIGH"
      fieldMeta.challengePeriod.severity:
-        "HIGH"
      fieldMeta.requestChargeCap.severity:
-        "HIGH"
    }
```

```diff
    contract Bn254Poseidon (eth:0xc6B55e86668d8c446B3D81273AAb9CBb20F28c7f) [zkapi/Bn254Poseidon] {
    +++ description: Linked Poseidon hash library used by the vault for active-note leaves and Merkle updates. Its BN254 parameters must agree with the request and withdrawal circuits.
      critical:
+        true
    }
```

Generated with discovered.json: 0x5824f3669b2887098bf63807d97bf138f6460e93

# Diff at Wed, 07 Oct 2026 11:42:45 GMT:

- id: 193c1624
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1791373302

## Description

Initial discovery of the active native ETH vault, its Groth16 proof adapter and linked Poseidon library. All three contracts were verified from public source. The owner can pause new exits and change the treasury.

## Initial discovery

```diff
+   Status: CREATED
    contract ZkApiVault (eth:0x4386FDbdA35D995beB3BF8625118Ec5982ec81fe) [zkapi/ZkApiVault]
    +++ description: Escrows ETH for anonymous API authorizations as publicly numbered notes. A Groth16 proof closes a note with operator clearance, or starts a delayed escape that any request proof with the same nullifier cancels. Closing reveals the note id, payout address and remaining balance and sends the used part to the treasury. Anyone can sweep an expired note entirely to the treasury, also while paused.
```

```diff
+   Status: CREATED
    contract Groth16ProofAdapter (eth:0x8e92013Dd7cc86f75b539DBD3814B2e603e0F9C1) [zkapi/Groth16ProofAdapter]
    +++ description: BN254 Groth16 verifier containing the request and withdrawal verification keys for zkapi-v2-note-bound-v1. Request proofs hide the note identity, exact balance and state signature. Withdrawal proofs expose the note id, destination, final balance and nullifier. The published circuit-specific keys were generated in a single-party setup. Retained setup secrets can allow forged proofs.
```

```diff
+   Status: CREATED
    contract Bn254Poseidon (eth:0xc6B55e86668d8c446B3D81273AAb9CBb20F28c7f) [zkapi/Bn254Poseidon]
    +++ description: Linked Poseidon hash library used by the vault for active-note leaves and Merkle updates. Its BN254 parameters must agree with the request and withdrawal circuits.
```

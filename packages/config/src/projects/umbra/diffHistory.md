Generated with discovered.json: 0x81c190ffa862050aaca08ef019331b8e29c28b1d

# Diff at Mon, 14 Dec 2026 17:53:23 GMT:

- id: b083b613
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796886505
- current timestamp: 1796886505

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886505 (main branch discovery), not current.

```diff
    contract StealthKeyRegistry (eth:0x31fe56609C65Cd0C510E7125f051D440424D38f3) [umbra/StealthKeyRegistry] {
    +++ description: Public registry that maps an Ethereum address to its two secp256k1 stealth public keys: a spending key used to derive a fresh stealth address, and a viewing key used to encrypt the transfer metadata for the recipient.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract UmbraBatchSend (eth:0xDbD0f5EBAdA6632Dde7d47713ea200a7C2ff91EB) [umbra/UmbraBatchSend] {
    +++ description: Helper the app uses to send several stealth payments in one transaction. It pulls the tokens from the sender and calls the Umbra contract once per payment, so each payment emits its own Announcement. It holds no funds between transactions.
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","eth:0xFb2dc580Eed955B528407b4d36FfaFe3da685401"]
    }
```

```diff
    contract Umbra (eth:0xFb2dc580Eed955B528407b4d36FfaFe3da685401) [umbra/Umbra] {
    +++ description: Main entry point of the Umbra protocol, routing all ETH and ERC-20 stealth payments. On send, it emits an Announcement event that the recipient scans to detect the payment. ETH is forwarded directly to a fresh stealth address, ERC-20s are escrowed in this smart contract.
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

Generated with discovered.json: 0x01687ec7d00c2db08a9d89546e0d4f5dc061904f

# Diff at Fri, 11 Dec 2026 12:33:21 GMT:

- id: 0718dcc8
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0a0c502df43843a1e0e6f05c089543fe70de1f41
- current timestamp: 1796992401

## Description

Start monitoring the app and umbra-js source

## Offchain changes

```diff
    app {
+     ScopeLift/umbra-protocol:frontend/src/App.vue: {"sha":"a14ca21ce660cc4b03c68388cf564c816f895433","size":163}
+     ScopeLift/umbra-protocol:frontend/src/assets/app-logo-128x128.png: {"sha":"5119eea83642e3b064169c35a20b0243a1dee711","size":3462}
+     ScopeLift/umbra-protocol:frontend/src/boot/components.ts: {"sha":"46673bbaf6acc5771df4c97047f37bf094565dff","size":859}
+     ScopeLift/umbra-protocol:frontend/src/boot/error-handler.ts: {"sha":"4db28e00ca8410767191bd642b127f58a5711067","size":2835}
+     ScopeLift/umbra-protocol:frontend/src/boot/i18n.ts: {"sha":"ed5a8c927213edf824be07be9802a0cae9472a3b","size":555}
+     ScopeLift/umbra-protocol:frontend/src/boot/logger.ts: {"sha":"8b8580fe7e7d0e4157eaf0b96efe8e5941c1a7a0","size":553}
+     ScopeLift/umbra-protocol:frontend/src/components/AccountReceiveTable.vue: {"sha":"a9ae0ae1eb6aa291b5e0bd341134910b3f42c6d2","size":42042}
+     ScopeLift/umbra-protocol:frontend/src/components/AccountReceiveTableLossWarning.vue: {"sha":"a776dc1cd9f54a419ea4d99b23ba73ab6f8b89cc","size":1204}
+     ScopeLift/umbra-protocol:frontend/src/components/AccountReceiveTableWarning.vue: {"sha":"c67b3c8959c7e5764dee9446fd0850a978025941","size":1822}
+     ScopeLift/umbra-protocol:frontend/src/components/AccountReceiveTableWithdrawConfirmation.vue: {"sha":"d93a9ef35760ee8fc29fa902a4f1eee2e0aa1af4","size":12392}
+     ScopeLift/umbra-protocol:frontend/src/components/AccountSentTable.vue: {"sha":"7803ac1e17495660b6dbeaa6b252a1210f98c29b","size":8433}
+     ScopeLift/umbra-protocol:frontend/src/components/ArgentWarningModal.vue: {"sha":"67064090972846c3ffab0dfdfe0ab87f0ea3e82a","size":958}
+     ScopeLift/umbra-protocol:frontend/src/components/Avatar.vue: {"sha":"dbd80626055009803d8efc14360f999cc0402976","size":1243}
+     ScopeLift/umbra-protocol:frontend/src/components/BaseButton.vue: {"sha":"a31c9562e4ed85e1a0510b74d3e68701eccb8559","size":1972}
+     ScopeLift/umbra-protocol:frontend/src/components/BaseInput.vue: {"sha":"73807c993138d774ee5bdf39621d89a99e648810","size":4063}
+     ScopeLift/umbra-protocol:frontend/src/components/BaseSelect.vue: {"sha":"4a44bcc8929d9b8da1f868061b52927fe5d7361e","size":4198}
+     ScopeLift/umbra-protocol:frontend/src/components/BaseTooltip.vue: {"sha":"bcde2da1ecc991d1439ca1bafea57c2fd1a59a74","size":1803}
+     ScopeLift/umbra-protocol:frontend/src/components/BlockIcon.vue: {"sha":"94f11014ee045f81da8954b1d68204c92b82e0bd","size":1491}
+     ScopeLift/umbra-protocol:frontend/src/components/ConnectWallet.vue: {"sha":"4025c816e70ee33ee56a24938d6574c15d1057dc","size":1512}
+     ScopeLift/umbra-protocol:frontend/src/components/ConnectWalletCard.vue: {"sha":"f673069d9aafafc4e76a688e2df152099e1e8a51","size":602}
+     ScopeLift/umbra-protocol:frontend/src/components/FAQItem.vue: {"sha":"39163cb0611c37015754200ae3015dbc572b0f43","size":561}
+     ScopeLift/umbra-protocol:frontend/src/components/HomeActionCard.vue: {"sha":"c5968a74376025344a70da1a7d6bc2dd7036ea7b","size":840}
+     ScopeLift/umbra-protocol:frontend/src/components/Jazzicon.vue: {"sha":"c3eb0b0b3e09a4ee3a2b795a6c91d31be1aa2937","size":539}
+     ScopeLift/umbra-protocol:frontend/src/components/LoadingSpinner.vue: {"sha":"d4ad3d241d2ebde77a95477470f3adca0b33ff81","size":397}
+     ScopeLift/umbra-protocol:frontend/src/components/ProgressIndicator.vue: {"sha":"dc669b39eff09e0a28169dda2edb7c5785e6bcbd","size":592}
+     ScopeLift/umbra-protocol:frontend/src/components/TurnstileWidget.vue: {"sha":"be4e50ff7880aa9e7e66bf7a73da136478c34537","size":3479}
+     ScopeLift/umbra-protocol:frontend/src/components/WalletRow.vue: {"sha":"52dfa04d705b01b491f4618b087e3c5c02eedb90","size":5767}
+     ScopeLift/umbra-protocol:frontend/src/components/WithdrawForm.vue: {"sha":"1044b891d88c12613a5ae8225a17bfc321e95e8d","size":5843}
+     ScopeLift/umbra-protocol:frontend/src/components/logger.ts: {"sha":"5355bd22b1e680a631d297b97907e29c5accd769","size":450}
+     ScopeLift/umbra-protocol:frontend/src/components/models.ts: {"sha":"6a3d19a0c5541946f6a7948e200c7b11e34a1e25","size":6551}
+     ScopeLift/umbra-protocol:frontend/src/css/app.sass: {"sha":"dce9da00509a2beb1f48efbf2c216b3748a0553b","size":5669}
+     ScopeLift/umbra-protocol:frontend/src/css/fonts/Montserrat/Montserrat-Black.ttf: {"sha":"f0d24ad27aed13cf9f3e238c3d89ee392eb49d64","size":275192}
+     ScopeLift/umbra-protocol:frontend/src/css/fonts/Montserrat/Montserrat-Bold.ttf: {"sha":"9a425b9a626ff7524a091e6a1f14ba200ffc4b16","size":261588}
+     ScopeLift/umbra-protocol:frontend/src/css/fonts/Montserrat/Montserrat-Italic.ttf: {"sha":"00fadbea8bb6b379743759ca8f8e1d728e240f09","size":266628}
+     ScopeLift/umbra-protocol:frontend/src/css/fonts/Montserrat/Montserrat-Regular.ttf: {"sha":"2a2b2aaa67884c57c8e83921345ce852b7c7dbea","size":263192}
+     ScopeLift/umbra-protocol:frontend/src/css/fonts/Montserrat/OFL.txt: {"sha":"7881887b7df735c310de3b48039fa81d50049c50","size":4485}
+     ScopeLift/umbra-protocol:frontend/src/css/quasar.variables.sass: {"sha":"499810f3f3623aa620b4b4f19dee46b709712ac9","size":1136}
+     ScopeLift/umbra-protocol:frontend/src/env.d.ts: {"sha":"5d27b4dc6c5a9f3eb56303ed1d0796b9eac6261c","size":580}
+     ScopeLift/umbra-protocol:frontend/src/global.d.ts: {"sha":"54dcd0a392af66d5bfa902a6eeb3c51e2a032ac5","size":137}
+     ScopeLift/umbra-protocol:frontend/src/i18n/index.ts: {"sha":"9d87bc177d02df12df6f783d420cd130e0cc8be9","size":213}
+     ScopeLift/umbra-protocol:frontend/src/i18n/locales/en-US.json: {"sha":"0a778264120fb754c0ff9bf136642d1bb284e270","size":55831}
+     ScopeLift/umbra-protocol:frontend/src/i18n/locales/es-ES.json: {"sha":"4427ee1d8559d5fa8c402bfa6f38900405787683","size":60927}
+     ScopeLift/umbra-protocol:frontend/src/i18n/locales/zh-CN.json: {"sha":"6ba444ee35c10bf47f3d3b739c7d62a0cace5522","size":52072}
+     ScopeLift/umbra-protocol:frontend/src/index.template.html: {"sha":"3e9d352cfe3af3951b7ccda1cadae7da9f9f5e8b","size":6287}
+     ScopeLift/umbra-protocol:frontend/src/layouts/AddressSettings.vue: {"sha":"37237d059cf082a2ec82b36e2287247885f2421c","size":1922}
+     ScopeLift/umbra-protocol:frontend/src/layouts/BaseLayout.vue: {"sha":"494574eb858565af571dcbda9eb186a3fc613140","size":15179}
+     ScopeLift/umbra-protocol:frontend/src/layouts/HeaderLinks.vue: {"sha":"418ce847b884252412686c50fc0973603a7761ef","size":1063}
+     ScopeLift/umbra-protocol:frontend/src/layouts/NetworkDropdown.vue: {"sha":"60c1e69ff2cde4c8e3e3fdc6f3116a093cc467de","size":1502}
+     ScopeLift/umbra-protocol:frontend/src/pages/AccountReceive.vue: {"sha":"6e7c55eb5a39a53c4efe4e8d345c951f8e28266d","size":32312}
+     ScopeLift/umbra-protocol:frontend/src/pages/AccountSend.vue: {"sha":"d644ef5a74d056af225669eeedb039a18f8b6497","size":57132}
+     ScopeLift/umbra-protocol:frontend/src/pages/AccountSent.vue: {"sha":"245545eba0938877653f41c894d0bc91a20b32df","size":4832}
+     ScopeLift/umbra-protocol:frontend/src/pages/AccountSetup.vue: {"sha":"cd56db7375db005f9a9991eed499ff36e6da5829","size":3762}
+     ScopeLift/umbra-protocol:frontend/src/pages/Contact.vue: {"sha":"20de1924dbbc9e4cfe56e58099de6fefb70c17e1","size":7118}
+     ScopeLift/umbra-protocol:frontend/src/pages/Error404.vue: {"sha":"17a1d5af703446db8719aba2fb85c261aeb495af","size":493}
+     ScopeLift/umbra-protocol:frontend/src/pages/FAQ.vue: {"sha":"fe5906f0562e1e10296aa9fe0a73f9c8bf9d44e6","size":24858}
+     ScopeLift/umbra-protocol:frontend/src/pages/Home.vue: {"sha":"aec955ac9fda4ed388c7a2150c014ea17c644cac","size":2525}
+     ScopeLift/umbra-protocol:frontend/src/pages/Maintenance.vue: {"sha":"8d20f4f70df279c5520046109c975e9b1c1c3440","size":373}
+     ScopeLift/umbra-protocol:frontend/src/pages/PrivacyPolicy.vue: {"sha":"d51e0ad5865be851b67d7950b823c89bb055c233","size":5519}
+     ScopeLift/umbra-protocol:frontend/src/pages/TermsOfService.vue: {"sha":"68424c1f31dafaccdf2eea80a31ab5478eb74cb3","size":33254}
+     ScopeLift/umbra-protocol:frontend/src/router/index.ts: {"sha":"517c5c7599bd227c07fbe78efd738016dd232724","size":743}
+     ScopeLift/umbra-protocol:frontend/src/router/routes.ts: {"sha":"7f26444453be5d829ce5d04a687adfddefb15bf4","size":1502}
+     ScopeLift/umbra-protocol:frontend/src/shims-vue.d.ts: {"sha":"84a9207597acf65ff20d0bbe23357ca41514e21b","size":469}
+     ScopeLift/umbra-protocol:frontend/src/store/settings.ts: {"sha":"3a0d7a0edeaddf7309444a19db8b041ff12b3ca3","size":7163}
+     ScopeLift/umbra-protocol:frontend/src/store/statuses.ts: {"sha":"95ed322eb70ae25e3ed69c02a9119f3d489c7481","size":616}
+     ScopeLift/umbra-protocol:frontend/src/store/wallet.ts: {"sha":"02f1d17f8be2d7aba7e3918c17ce858690d72a47","size":28176}
+     ScopeLift/umbra-protocol:frontend/src/utils/account-send.ts: {"sha":"18dfdabc73c9ad08236283737bfb37d3723e0405","size":10057}
+     ScopeLift/umbra-protocol:frontend/src/utils/address.ts: {"sha":"3dfcd31f8ea8c471a4d6868f5aa617051743eeba","size":10696}
+     ScopeLift/umbra-protocol:frontend/src/utils/alerts.ts: {"sha":"f22e447820cdd1f571aec41bbb8ef34482bbb8b6","size":4605}
+     ScopeLift/umbra-protocol:frontend/src/utils/constants.ts: {"sha":"49eb2ccf8c9bb8a94226d583a298407e50e7f2f3","size":11484}
+     ScopeLift/umbra-protocol:frontend/src/utils/error-reporting.ts: {"sha":"ee6cd19bf0ec44229155b282b6402e9c6e99abca","size":16496}
+     ScopeLift/umbra-protocol:frontend/src/utils/errors.ts: {"sha":"e050c6147a8e3f2c51a79a75ddd1151e1b4eb1e7","size":3752}
+     ScopeLift/umbra-protocol:frontend/src/utils/ethers.ts: {"sha":"3865e7901d6269ded5678171cee807691caea4a8","size":1304}
+     ScopeLift/umbra-protocol:frontend/src/utils/payment-links.ts: {"sha":"f11d110d1b8519b0b67ff5f57c0b4ab3fd58fdbd","size":4351}
+     ScopeLift/umbra-protocol:frontend/src/utils/umbra-api.ts: {"sha":"36e3aee8cf4d4093859ec4b6d5b8f438c19d57da","size":6371}
+     ScopeLift/umbra-protocol:frontend/src/utils/utils.ts: {"sha":"8d07348b697371eed84ff590ea05375cfe4a3bae","size":7874}
+     ScopeLift/umbra-protocol:frontend/src/utils/validation.ts: {"sha":"016564715be0cf29c0ffc22c6e5d5c009993469a","size":1772}
+     ScopeLift/umbra-protocol:frontend/src/utils/withdrawal-fees.ts: {"sha":"2239330b9fa8506bfd4af7e60ac7743d724800d3","size":2046}
+     ScopeLift/umbra-protocol:frontend/src/worker/controller-core.ts: {"sha":"764c1e5c61687b3deb6146e4568d96b63b936bae","size":1614}
+     ScopeLift/umbra-protocol:frontend/src/worker/filter-core.ts: {"sha":"da0e055396f55112259acede03607e741535541b","size":1443}
+     ScopeLift/umbra-protocol:frontend/src/worker/filter.worker.ts: {"sha":"8e82b552705d75d94f70da373e4d632282215fbe","size":1708}
+     ScopeLift/umbra-protocol:frontend/src/worker/progress.ts: {"sha":"7922412e573aee53a87476d105f739a9ccdd20b3","size":1110}
+     ScopeLift/umbra-protocol:frontend/src/worker/worker.ts: {"sha":"7db10ea9e20a80673affe13d0ecc5372a0e1288b","size":4888}
    }
    umbraJs {
+     ScopeLift/umbra-protocol:umbra-js/src/classes/KeyPair.ts: {"sha":"fe2acc075e063d8e899921afc38810b342d6fa42","size":11548}
+     ScopeLift/umbra-protocol:umbra-js/src/classes/RandomNumber.ts: {"sha":"ee9697cab73ec2330f37d2a4c9d42003a9cd717d","size":973}
+     ScopeLift/umbra-protocol:umbra-js/src/classes/StealthKeyRegistry.ts: {"sha":"b720c7b864ffa45ac97c508f0873e4a6e7579bf9","size":4127}
+     ScopeLift/umbra-protocol:umbra-js/src/classes/TxHistoryProvider.ts: {"sha":"d3615c9f325a207cc209a732694fe55756a60a52","size":1856}
+     ScopeLift/umbra-protocol:umbra-js/src/classes/Umbra.ts: {"sha":"3eaccfff9cd422aa0e450b47aa49af67c2e5d7a9","size":40891}
+     ScopeLift/umbra-protocol:umbra-js/src/ethers.ts: {"sha":"02abe7e63a704b953c78351ff34dabfd1e667785","size":1375}
+     ScopeLift/umbra-protocol:umbra-js/src/index.ts: {"sha":"0b855b37837153c308b7513a0cb53f34240b88f3","size":464}
+     ScopeLift/umbra-protocol:umbra-js/src/types.ts: {"sha":"ff0e4f82b1036b642c3f46d9dfc6675819bd1eac","size":4398}
+     ScopeLift/umbra-protocol:umbra-js/src/utils/constants.ts: {"sha":"650c10cd1c94d450e9a0e277770c9287c014abb4","size":3119}
+     ScopeLift/umbra-protocol:umbra-js/src/utils/sharedSecret.ts: {"sha":"63da4f3a7e334471730d32ff30bc6d5f6e536fe6","size":3557}
+     ScopeLift/umbra-protocol:umbra-js/src/utils/utils.ts: {"sha":"2f62a709e45ea43617de9d24a12b06f56accf401","size":49339}
    }
```

# Diff at Mon, 07 Dec 2026 10:12:15 GMT:

- id: a88cffbb
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1795702407
- current timestamp: 1795702407

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795702407 (main branch discovery), not current.

```diff
    contract StealthKeyRegistry (eth:0x31fe56609C65Cd0C510E7125f051D440424D38f3) [umbra/StealthKeyRegistry] {
    +++ description: Public registry that maps an Ethereum address to its two secp256k1 stealth public keys: a spending key used to derive a fresh stealth address, and a viewing key used to encrypt the transfer metadata for the recipient.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Umbra (eth:0xFb2dc580Eed955B528407b4d36FfaFe3da685401) [umbra/Umbra] {
    +++ description: Main entry point of the Umbra protocol, routing all ETH and ERC-20 stealth payments. On send, it emits an Announcement event that the recipient scans to detect the payment. ETH is forwarded directly to a fresh stealth address, ERC-20s are escrowed in this smart contract.
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x0919f11f5cd058c3fa75b812869cea2e1695855e

# Diff at Fri, 09 Oct 2026 07:24:21 GMT:

- id: f01747ad
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1b0927d8fed18f91181a53bd060342f3168684bf block: 1786959877
- current timestamp: 1791530581

## Description

Added UmbraBatchSend, which the app uses for batch payments. Moved Umbra and StealthKeyRegistry from config overrides into templates, with no value changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786959877 (main branch discovery), not current.

```diff
    contract StealthKeyRegistry (eth:0x31fe56609C65Cd0C510E7125f051D440424D38f3) [umbra/StealthKeyRegistry] {
    +++ description: Public registry that maps an Ethereum address to its two secp256k1 stealth public keys: a spending key used to derive a fresh stealth address, and a viewing key used to encrypt the transfer metadata for the recipient.
      template:
+        "umbra/StealthKeyRegistry"
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Umbra (eth:0xFb2dc580Eed955B528407b4d36FfaFe3da685401) [umbra/Umbra] {
    +++ description: Main entry point of the Umbra protocol, routing all ETH and ERC-20 stealth payments. On send, it emits an Announcement event that the recipient scans to detect the payment. ETH is forwarded directly to a fresh stealth address, ERC-20s are escrowed in this smart contract.
      template:
+        "umbra/Umbra"
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
+   Status: CREATED
    contract UmbraBatchSend (eth:0xDbD0f5EBAdA6632Dde7d47713ea200a7C2ff91EB) [umbra/UmbraBatchSend]
    +++ description: Helper the app uses to send several stealth payments in one transaction. It pulls the tokens from the sender and calls the Umbra contract once per payment, so each payment emits its own Announcement. It holds no funds between transactions.
```

Generated with discovered.json: 0xe4a93141a4bcb63a265facda582e5b55a918fdbb

# Diff at Fri, 18 Sep 2026 10:24:58 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1786959877
- current timestamp: 1786959877

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786959877 (main branch discovery), not current.

```diff
    contract StealthKeyRegistry (eth:0x31fe56609C65Cd0C510E7125f051D440424D38f3) [N/A] {
    +++ description: Public registry that maps an Ethereum address to its two secp256k1 stealth public keys: a spending key used to derive a fresh stealth address, and a viewing key used to encrypt the transfer metadata for the recipient.
      critical:
+        true
    }
```

```diff
    contract Umbra (eth:0xFb2dc580Eed955B528407b4d36FfaFe3da685401) [N/A] {
    +++ description: Main entry point of the Umbra protocol, routing all ETH and ERC-20 stealth payments. On send, it emits an Announcement event that the recipient scans to detect the payment. ETH is forwarded directly to a fresh stealth address, ERC-20s are escrowed in this smart contract.
      critical:
+        true
    }
```

Generated with discovered.json: 0xf77fdf569ab172a6d7c0bda1eb7d49051d03ef75

# Diff at Mon, 17 Aug 2026 09:46:02 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e15ee9ab50a72bce8c9055a32fc94661b3b947e2 block: 1785499067
- current timestamp: 1786959877

## Description

The account that receives collected tolls switched to a smart account. The toll is zero.

## Watched changes

```diff
    EOA  (eth:0xb4435399AB53D6136C9AEEBb77a0120620b117F9) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      sourceHashes:
+        ["0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"]
      values:
+        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0xb4435399AB53D6136C9AEEBb77a0120620b117F9","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0x9962d46a78b1e6906da83f5bd75621a608112e6b851709d6504888d73d532e1c","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

Generated with discovered.json: 0x2096d62532c4c010ca9456daec2771c365a72df0

# Diff at Mon, 03 Aug 2026 10:26:34 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- current timestamp: 1785499067

## Description

Initial discovery of Umbra contracts

## Initial discovery

```diff
+   Status: CREATED
    contract StealthKeyRegistry (eth:0x31fe56609C65Cd0C510E7125f051D440424D38f3) [N/A]
    +++ description: Public registry that maps an Ethereum address to its two secp256k1 stealth public keys: a spending key used to derive a fresh stealth address, and a viewing key used to encrypt the transfer metadata for the recipient.
```

```diff
+   Status: CREATED
    contract Umbra (eth:0xFb2dc580Eed955B528407b4d36FfaFe3da685401) [N/A]
    +++ description: Main entry point of the Umbra protocol, routing all ETH and ERC-20 stealth payments. On send, it emits an Announcement event that the recipient scans to detect the payment. ETH is forwarded directly to a fresh stealth address, ERC-20s are escrowed in this smart contract.
```

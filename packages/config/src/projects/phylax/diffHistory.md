Generated with discovered.json: 0xa34ebc374726e2ad31e22e9cabd97c3b6f3f6d6c

# Diff at Mon, 21 Dec 2026 22:01:49 GMT:

- id: 333fb795
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@190a858fda2900ca46e0b90e492e350256aa7da6 block: 1797419393
- current timestamp: 1797890445

## Description

16 new adopters in the StateOracle, among them Derive v3's SpotVault, WithdrawalOutbox, OnchainActionManager, VerifiableApp, ProxyAdmins and Safes. A 2/3 Safe manages the assertions of Derive v3's contracts.

## Watched changes

```diff
    contract StateOracle (eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D) [phylax/StateOracle] {
    +++ description: Registry of assertions, rules that enforcers run offchain, per protected contract (adopter). Each adopter has a manager, approved by a registered admin verifier, who adds and removes its assertions. Changes take effect 75 blocks later, and a new assertion needs a proof that a registered DA verifier accepts.
      values.adopterManagers.eth:0xdF8FcDA97b035a6781F8144a6B37083fE888727C:
+        "eth:0x34b687f2B3642e1Bf9C813728340664E3135fFF8"
      values.adopterManagers.eth:0x2e7dF4fAf35a1599979C7E764444e112d936ec42:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0x09Dc5E4F08F7e8073325e76B5a26b7C1EBA51038:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0x169a99B9958386a5D91E732Ed08B344946A92391:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0x3aAa2bB57a0eFeA8F6f89423A923f7107c33471B:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0x5661f1661f096F6fa4B5D753A4Cd417234fEa63a:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0x62c004a89EDBd7bECBdf54E14779B7e7F5b390F7:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0xEe900961552Df080712fBeFaEe7152d932b384BC:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0xd330145C17fB6EF2a21ACf1275Ce683A305F58BB:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0x7c743D79C9C595cE332314503d84cBBb4E85FA63:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0x4EcBfaBF336a757FE82898e0e1083a6Cbb042C3D:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0xE366CcA474968e33b777E13905829A3b800CFAD3:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0x2c53cbB96fb65e8711dAAe530c87473789a13781:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0xD773a38B81bBe7992209D6c4ef663c6A7F6cbfBd:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0xeB26aA88C73D3a03fE82be3C241B6ccd2D596811:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0xa176e99a7e7409eBE5D64591dA5b49Eb084EC679:
+        "eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374"
      values.assertions.eth:0x682CD085aC63739a9F44E069E91BB6AA09a312E8.0:
+        "0xacd54646c4ca5a33897834584d517f264cda5310a9b445543ad147d5c84926b5"
      values.assertions.eth:0xdF8FcDA97b035a6781F8144a6B37083fE888727C:
+        ["0x35df08cdcbd1dc38588f863091e86ad874b38328729168d9ef57995db76c3394","0x8c657605940c2f6bd4d4f3ffa09b1b0919ffa542263172499a23c222869e2bf0"]
      values.assertions.eth:0x2e7dF4fAf35a1599979C7E764444e112d936ec42:
+        ["0xe0aa4600efcfe8b8c5c3846f6f2c06f0de9610be2b5db79eef4fdcb1dc080cec"]
      values.assertions.eth:0x09Dc5E4F08F7e8073325e76B5a26b7C1EBA51038:
+        ["0x1c987036141f418e43cdab75041e01d5edb94cea72bafb4df9497c66d63a5266","0x05bd7622ee8404218f8ea3da9d9239fce28227696617244279884666747de4e9"]
      values.assertions.eth:0x169a99B9958386a5D91E732Ed08B344946A92391:
+        ["0x5a9d736ab377c85a4258c7af4633dc2590a80e48ecd284a964dc4696dde951c0"]
      values.assertions.eth:0x3aAa2bB57a0eFeA8F6f89423A923f7107c33471B:
+        ["0xf1b658f2dc0cce543531fdff17bbdb6e7818ac9b61f2d3e568687be8b20bc5f5"]
      values.assertions.eth:0x5661f1661f096F6fa4B5D753A4Cd417234fEa63a:
+        ["0xccd9d2fbd4151add56897d15abbec138d6b9a20367a83510ce13e13d6c63cdad"]
      values.assertions.eth:0x62c004a89EDBd7bECBdf54E14779B7e7F5b390F7:
+        ["0xa447c7064c26f038f81fa725a937680c369daea1abadaf97b7475024136c0b6a"]
      values.assertions.eth:0xEe900961552Df080712fBeFaEe7152d932b384BC:
+        ["0xa7da5c33dfe67b822517ed992d0036ba94e60fb76cd35ab9f181cfc2b14626d4"]
      values.assertions.eth:0xd330145C17fB6EF2a21ACf1275Ce683A305F58BB:
+        ["0xe0aa4600efcfe8b8c5c3846f6f2c06f0de9610be2b5db79eef4fdcb1dc080cec"]
      values.assertions.eth:0x7c743D79C9C595cE332314503d84cBBb4E85FA63:
+        ["0xe0aa4600efcfe8b8c5c3846f6f2c06f0de9610be2b5db79eef4fdcb1dc080cec"]
      values.assertions.eth:0x4EcBfaBF336a757FE82898e0e1083a6Cbb042C3D:
+        ["0x385cd2755707ef05554c94cbef6fb21b8de4d587d450a945991630bf59f72480"]
      values.assertions.eth:0xE366CcA474968e33b777E13905829A3b800CFAD3:
+        ["0xe0aa4600efcfe8b8c5c3846f6f2c06f0de9610be2b5db79eef4fdcb1dc080cec"]
      values.assertions.eth:0x2c53cbB96fb65e8711dAAe530c87473789a13781:
+        ["0x385cd2755707ef05554c94cbef6fb21b8de4d587d450a945991630bf59f72480"]
      values.assertions.eth:0xD773a38B81bBe7992209D6c4ef663c6A7F6cbfBd:
+        ["0x385cd2755707ef05554c94cbef6fb21b8de4d587d450a945991630bf59f72480"]
      values.assertions.eth:0xeB26aA88C73D3a03fE82be3C241B6ccd2D596811:
+        ["0x385cd2755707ef05554c94cbef6fb21b8de4d587d450a945991630bf59f72480"]
      values.assertions.eth:0xa176e99a7e7409eBE5D64591dA5b49Eb084EC679:
+        ["0xbbb8153cf2c46a214697e286da765c6e8476a921dfa8b51f74cd592759abf176","0x5049f4b081478fc39bc4b56d9010d6263765716a7d8919307e7bc3ae811d99dc","0x144209f1409646aa27b3691a18bd92c047cf832b5e192758ce9e00c36535acb2","0x6ae350584eda8b92b77f77051d4629669fc47e2b3b969fb67a48d9f66b726187"]
    }
```

```diff
    contract AdminVerifierWhitelist (eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130) [phylax/AdminVerifierWhitelist] {
    +++ description: Admin verifier that approves a manager registration only from the account a whitelist admin assigned to that adopter. Whitelist admins can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.22:
+        {"assertionAdopter":"eth:0x2e7dF4fAf35a1599979C7E764444e112d936ec42","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.23:
+        {"assertionAdopter":"eth:0x09Dc5E4F08F7e8073325e76B5a26b7C1EBA51038","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.24:
+        {"assertionAdopter":"eth:0x169a99B9958386a5D91E732Ed08B344946A92391","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.25:
+        {"assertionAdopter":"eth:0x3aAa2bB57a0eFeA8F6f89423A923f7107c33471B","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.26:
+        {"assertionAdopter":"eth:0x5661f1661f096F6fa4B5D753A4Cd417234fEa63a","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.27:
+        {"assertionAdopter":"eth:0x62c004a89EDBd7bECBdf54E14779B7e7F5b390F7","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.28:
+        {"assertionAdopter":"eth:0xEe900961552Df080712fBeFaEe7152d932b384BC","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.29:
+        {"assertionAdopter":"eth:0xd330145C17fB6EF2a21ACf1275Ce683A305F58BB","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.30:
+        {"assertionAdopter":"eth:0x7c743D79C9C595cE332314503d84cBBb4E85FA63","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.31:
+        {"assertionAdopter":"eth:0x4EcBfaBF336a757FE82898e0e1083a6Cbb042C3D","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.32:
+        {"assertionAdopter":"eth:0xE366CcA474968e33b777E13905829A3b800CFAD3","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.33:
+        {"assertionAdopter":"eth:0x2c53cbB96fb65e8711dAAe530c87473789a13781","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.34:
+        {"assertionAdopter":"eth:0xD773a38B81bBe7992209D6c4ef663c6A7F6cbfBd","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.35:
+        {"assertionAdopter":"eth:0xeB26aA88C73D3a03fE82be3C241B6ccd2D596811","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.36:
+        {"assertionAdopter":"eth:0xd33D5165d1bc6d0567edB0f0d77FbC939D8eCBb9","admin":"eth:0x34b687f2B3642e1Bf9C813728340664E3135fFF8"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.37:
+        {"assertionAdopter":"eth:0xa176e99a7e7409eBE5D64591dA5b49Eb084EC679","admin":"eth:0x34b687f2B3642e1Bf9C813728340664E3135fFF8"}
    }
```

Generated with discovered.json: 0x650246e3df7d30dc8003f8db786eb012253c5193

# Diff at Wed, 16 Dec 2026 11:49:51 GMT:

- id: 0758c4a0
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7152a933df17180783d6b6b2d4fbb3f2596c9870 block: 1796160599
- current timestamp: 1797419393

## Description

Five new adopters in the StateOracle, among them the Derive Guardian Multisig without assertions. Manager Safe 0x3A24 now 2/4.

## Watched changes

```diff
    contract StateOracle (eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D) [phylax/StateOracle] {
    +++ description: Registry of assertions, rules that enforcers run offchain, per protected contract (adopter). Each adopter has a manager, approved by a registered admin verifier, who adds and removes its assertions. Changes take effect 75 blocks later, and a new assertion needs a proof that a registered DA verifier accepts.
      values.adopterManagers.eth:0x682CD085aC63739a9F44E069E91BB6AA09a312E8:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
      values.adopterManagers.eth:0x59CA60eA092Be5848f25BB4b2aD4Ad60ade62864:
+        "eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374"
      values.adopterManagers.eth:0x648b1bFa353F40A6f1C22Fe8d3068F3FC2547C31:
+        "eth:0x3A24d388d214514800eDCD34571516848e088285"
      values.adopterManagers.eth:0x4219B41034b05767376Df5C7B23EC4a679969EEC:
+        "eth:0x2913e84C4a9065daB453C6746B61FD5f99ACe221"
      values.adopterManagers.eth:0x45cb75DF2EB2757dE2224C4cdCc5a274A4DE9e05:
+        "eth:0x34b687f2B3642e1Bf9C813728340664E3135fFF8"
      values.assertions.eth:0xde8F765EAf6b1b081Ed31bC3927a31F0ea2FD3e0.0:
+        "0x606221c36ea39f0852dea647e9eac9b3cfad13aa46a903cacb0f86a96806e99c"
      values.assertions.eth:0x682CD085aC63739a9F44E069E91BB6AA09a312E8:
+        []
      values.assertions.eth:0x59CA60eA092Be5848f25BB4b2aD4Ad60ade62864:
+        ["0x5bafc1e657a995c2a7b90d02ddfa071fda70232360c2780fd647500d67b6b608"]
      values.assertions.eth:0x648b1bFa353F40A6f1C22Fe8d3068F3FC2547C31:
+        ["0x9b32adec631af02fbc294af58f484ee91d70fe567040663f26a31691ba076853"]
      values.assertions.eth:0x4219B41034b05767376Df5C7B23EC4a679969EEC:
+        ["0x7661641d1c7a04f6b20830c4a570d69bc7161b23db86d212963c3ae49bcbb5fb","0x097968c19fd1cc3468767160313191f0ea71ff5851d26bf3977d809f6647bb20"]
      values.assertions.eth:0x45cb75DF2EB2757dE2224C4cdCc5a274A4DE9e05:
+        ["0xf039363f6822db6194316b29fce6f05df2d1abf6daf93c87635379f27fef7dfd","0xe0ef21875a24f8c1add7450ca27dc47fe601f2c1716715aa5ae6e30a5b718318"]
+++ severity: MEDIUM
      values.registrationAllowlist.3:
+        "eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"
+++ severity: MEDIUM
      values.registrationAllowlist.4:
+        "eth:0x3A24d388d214514800eDCD34571516848e088285"
+++ severity: MEDIUM
      values.registrationAllowlist.5:
+        "eth:0x2913e84C4a9065daB453C6746B61FD5f99ACe221"
+++ severity: MEDIUM
      values.registrationAllowlist.6:
+        "eth:0xdF8FcDA97b035a6781F8144a6B37083fE888727C"
    }
```

```diff
    contract AdminVerifierWhitelist (eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130) [phylax/AdminVerifierWhitelist] {
    +++ description: Admin verifier that approves a manager registration only from the account a whitelist admin assigned to that adopter. Whitelist admins can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.15:
+        {"assertionAdopter":"eth:0x682CD085aC63739a9F44E069E91BB6AA09a312E8","admin":"eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.16:
+        {"assertionAdopter":"eth:0x59CA60eA092Be5848f25BB4b2aD4Ad60ade62864","admin":"eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.17:
+        {"assertionAdopter":"eth:0x648b1bFa353F40A6f1C22Fe8d3068F3FC2547C31","admin":"eth:0x3A24d388d214514800eDCD34571516848e088285"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.18:
+        {"assertionAdopter":"eth:0x4219B41034b05767376Df5C7B23EC4a679969EEC","admin":"eth:0x2913e84C4a9065daB453C6746B61FD5f99ACe221"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.19:
+        {"assertionAdopter":"eth:0x45cb75DF2EB2757dE2224C4cdCc5a274A4DE9e05","admin":"eth:0x34b687f2B3642e1Bf9C813728340664E3135fFF8"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.20:
+        {"assertionAdopter":"eth:0xbbbbbBB520d69a9775E85b458C58c648259FAD5F","admin":"eth:0x34b687f2B3642e1Bf9C813728340664E3135fFF8"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.21:
+        {"assertionAdopter":"eth:0xdF8FcDA97b035a6781F8144a6B37083fE888727C","admin":"eth:0x34b687f2B3642e1Bf9C813728340664E3135fFF8"}
    }
```

```diff
    EOA (eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove the assertions of the adopters it manages and transfer that role.","role":".adopterManagers","via":[{"address":"eth:0x3A24d388d214514800eDCD34571516848e088285"}]}
    }
```

```diff
    EOA (eth:0x26587a64014361F4be5b8C307265ed1342583083) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove the assertions of the adopters it manages and transfer that role.","role":".adopterManagers","via":[{"address":"eth:0x3A24d388d214514800eDCD34571516848e088285"}]}]
    }
```

```diff
    EOA (eth:0x2913e84C4a9065daB453C6746B61FD5f99ACe221) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove the assertions of the adopters it manages and transfer that role.","role":".adopterManagers"}
    }
```

```diff
    contract Safe (eth:0x3A24d388d214514800eDCD34571516848e088285) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x3B7F2cA306882D240634e01a3Bf71BD04C194C23"
      values.$threshold:
-        1
+        2
      values.multisigThreshold:
-        "1 of 3 (33%)"
+        "2 of 4 (50%)"
      directlyReceivedPermissions:
-        [{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove the assertions of the adopters it manages and transfer that role.","role":".adopterManagers"}]
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove the assertions of the adopters it manages and transfer that role.","role":".adopterManagers"}]
    }
```

```diff
    EOA (eth:0x9EAAe186f9A0314b7Db856509277F030894C1Dcc) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove the assertions of the adopters it manages and transfer that role.","role":".adopterManagers","via":[{"address":"eth:0x3A24d388d214514800eDCD34571516848e088285"}]}
    }
```

```diff
+   Status: CREATED
    contract Safe (eth:0x5F8D40613d49179376a200cc808d322f4331453a) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Safe (eth:0xdae18A300feFbd6a1e5758fcF1dF9244b0a19Bd5) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
.../Safe.sol                                       |    0
 .../SafeProxy.p.sol                                |    0
 .../Safe.sol                                       | 1797 ++++++++++++++++++++
 .../SafeProxy.p.sol                                |   28 +
 .../Safe.sol                                       | 1797 ++++++++++++++++++++
 .../SafeProxy.p.sol                                |   28 +
 6 files changed, 3650 insertions(+)
```

Generated with discovered.json: 0xcaabb61815e882f8f2d53cab0b677893c3789667

# Diff at Mon, 14 Dec 2026 17:53:10 GMT:

- id: 723f97da
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796160599
- current timestamp: 1796160599

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796160599 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x003C71246D92fae09ae3F3CAeFF234c8B8242F2E) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DAVerifierECDSA (eth:0x12b2E5606688b0B111D7eb961b24A5BC032B4C0f) [phylax/DAVerifierECDSA] {
    +++ description: DA verifier that accepts an assertion only if its proof is DA_PROVER's signature of the assertion ID. The assertion's code is not required onchain.
      values.$bytecodeAddresses:
+        ["eth:0x15766b20DDe232EAEbf14f03DE0F46bFed8C2E6d"]
      values.$stateless:
+        true
    }
```

```diff
    contract StateOracle (eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D) [phylax/StateOracle] {
    +++ description: Registry of assertions, rules that enforcers run offchain, per protected contract (adopter). Each adopter has a manager, approved by a registered admin verifier, who adds and removes its assertions. Changes take effect 75 blocks later, and a new assertion needs a proof that a registered DA verifier accepts.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AdminVerifierWhitelist (eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130) [phylax/AdminVerifierWhitelist] {
    +++ description: Admin verifier that approves a manager registration only from the account a whitelist admin assigned to that adopter. Whitelist admins can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AdminVerifierWhitelist (eth:0x25642997751A2F1bbA234a3B1c2100bD0aB9a73E) [phylax/AdminVerifierWhitelist_ownable] {
    +++ description: Admin verifier that approves a manager registration only from the account the owner assigned to that adopter. The owner can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AdminVerifierWhitelist (eth:0x3107dbCe36e98FE30539DE78bd0899bDCd9Ca291) [phylax/AdminVerifierWhitelist_ownable] {
    +++ description: Admin verifier that approves a manager registration only from the account the owner assigned to that adopter. The owner can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Safe (eth:0x3A24d388d214514800eDCD34571516848e088285) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract DAVerifierOnChain (eth:0x5d8070789035f77624153CbF7d4cdCecfd520c5A) [phylax/DAVerifierOnChain] {
    +++ description: DA verifier that accepts an assertion only if its proof hashes (keccak256) to the assertion ID, so the assertion's bytes are published onchain.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x69Fb398BdF54C8313C4C0fd6087128d6E8527bbA) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AdminVerifierOwner (eth:0x6d67e393eFc3E48e522Fa5829438fe799C5DB7be) [phylax/AdminVerifierOwner] {
    +++ description: Admin verifier that approves only the account returned by the adopter's owner() as its manager.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AdminVerifierAlwaysApprove (eth:0x6e6EE23D01E5B1dA7054923286681AA432EB7892) [N/A] {
    +++ description: Admin verifier that approves every request, so any account allowed to register can claim any adopter without a manager.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract AdminVerifierAlwaysApprove (eth:0x90792771aeA614983f1AD851De764276D0D9D279) [N/A] {
    +++ description: Admin verifier that approves every request, so any account allowed to register can claim any adopter without a manager.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract TimelockController (eth:0x9F66A1A08a3f9f9De7a95DfBAD572970bF1D9757) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 3d.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PhylaxMultisig (eth:0xa4556B53286206A9B50e65700C4372c9Be62b934) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract StateOracle (eth:0xB5E1b58638E05a69c853dEf16837D651B7EEeAA2) [phylax/StateOracle_singleDAVerifier] {
    +++ description: Registry of assertions, rules that enforcers run offchain, per protected contract (adopter). Each adopter has a manager, approved by a registered admin verifier, who adds and removes its assertions. Changes take effect 10 blocks later, a new assertion needs a proof that DA_VERIFIER accepts, and a removed assertion cannot be added again.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x12b2E5606688b0B111D7eb961b24A5BC032B4C0f"]
    }
```

```diff
    contract CredibleRegistry (eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70) [phylax/CredibleRegistry] {
    +++ description: Records the last block a whitelisted builder marked as credible. isCredibleBlock() returns true from the marker to the end of that block and in calls with a zero gas price. Changes to the builder set and to the delay are timelocked for at least 3d.
      values.$bytecodeAddresses:
+        ["eth:0x9F66A1A08a3f9f9De7a95DfBAD572970bF1D9757"]
    }
```

```diff
    contract StateOracle (eth:0xbFBc833F12E973bd4A2cc46AAE959aD1B9531262) [phylax/StateOracle_singleDAVerifier] {
    +++ description: Registry of assertions, rules that enforcers run offchain, per protected contract (adopter). Each adopter has a manager, approved by a registered admin verifier, who adds and removes its assertions. Changes take effect 10 blocks later, a new assertion needs a proof that DA_VERIFIER accepts, and a removed assertion cannot be added again.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xeedd9c29D597B378108483Bd46eaDC65044713f1"]
    }
```

```diff
    contract AdminVerifierOwner (eth:0xCb2e47Abe9b093462aa0e7FA3221fc3Fc90C4dFb) [phylax/AdminVerifierOwner] {
    +++ description: Admin verifier that approves only the account returned by the adopter's owner() as its manager.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0xD808cF91d30A99DCB8f6D8c3563475628863bdEE) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AdminVerifierSuperAdmin (eth:0xd9eaa6063cE1D8b6A20648dF961cA89D5F19c517) [phylax/AdminVerifierSuperAdmin] {
    +++ description: Admin verifier that approves only SUPER_ADMIN_ROLE holders, each of whom can become the manager of any adopter without one.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DAVerifierECDSA (eth:0xeedd9c29D597B378108483Bd46eaDC65044713f1) [phylax/DAVerifierECDSA] {
    +++ description: DA verifier that accepts an assertion only if its proof is DA_PROVER's signature of the assertion ID. The assertion's code is not required onchain.
      values.$bytecodeAddresses:
+        ["eth:0x3C03f3B143fB9dA33856C0e2204cB4B4d40276C9"]
      values.$stateless:
+        true
    }
```

Generated with discovered.json: 0xffb4179c9902b0154ac27e6ae3e1c61c6c3885bd

# Diff at Mon, 07 Dec 2026 10:11:24 GMT:

- id: 1866e025
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796160599
- current timestamp: 1796160599

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796160599 (main branch discovery), not current.

```diff
    contract DAVerifierECDSA (eth:0x12b2E5606688b0B111D7eb961b24A5BC032B4C0f) [phylax/DAVerifierECDSA] {
    +++ description: DA verifier that accepts an assertion only if its proof is DA_PROVER's signature of the assertion ID. The assertion's code is not required onchain.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Safe (eth:0x3A24d388d214514800eDCD34571516848e088285) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract PhylaxMultisig (eth:0xa4556B53286206A9B50e65700C4372c9Be62b934) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract DAVerifierECDSA (eth:0xeedd9c29D597B378108483Bd46eaDC65044713f1) [phylax/DAVerifierECDSA] {
    +++ description: DA verifier that accepts an assertion only if its proof is DA_PROVER's signature of the assertion ID. The assertion's code is not required onchain.
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0xca95542b51f8851d7e01627332b7bef01c491905

# Diff at Tue, 01 Dec 2026 21:47:46 GMT:

- id: 0bcbae33
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6c708b9586d5375deff170e55b5f84951cadd4d block: 1795615246
- current timestamp: 1796160599

## Description

- CredibleRegistry: 2 builder EOAs added through the 3-day timelock. Both are unused so far.
- StateOracle: kpk Demo Fund (test token) registered as an adopter with one assertion. ScenarioProxy's test assertions were all removed. One test adopter and one allowlisted account removed.
- AdminVerifierWhitelist: kpkWETH, an unverified proxy and three ether.fi Liquid ETH contracts (vault, manager, RolesAuthority) assigned to Phylax-side EOAs. None is registered on the StateOracle. 3 assignments removed.

## Watched changes

```diff
    contract StateOracle (eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D) [phylax/StateOracle] {
    +++ description: Registry of assertions, rules that enforcers run offchain, per protected contract (adopter). Each adopter has a manager, approved by a registered admin verifier, who adds and removes its assertions. Changes take effect 75 blocks later, and a new assertion needs a proof that a registered DA verifier accepts.
      values.adopterManagers.eth:0x18554EEE2c4598905eDab1C6525d11EB085B34Dc:
-        "eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374"
+        "eth:0x0000000000000000000000000000000000000000"
      values.adopterManagers.eth:0x23B13ad4F0365f2c18F21a87f1b7B044A8694328:
+        "eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374"
      values.assertions.eth:0x18554EEE2c4598905eDab1C6525d11EB085B34Dc.0:
-        "0x5c052863a39f6926be64ad81a7004c1d7965e1b30886c1e76079818f061f14a6"
      values.assertions.eth:0x23B13ad4F0365f2c18F21a87f1b7B044A8694328:
+        ["0xc63eb80c9e89d88eed203d5de8497d02806fd17dbe4e2aa823aee6d4da2733c2"]
+++ severity: MEDIUM
      values.registrationAllowlist.2:
-        "eth:0xF31b02F47596AcC7328E9fb04aFc52Fe91Da6071"
    }
```

```diff
    contract AdminVerifierWhitelist (eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130) [phylax/AdminVerifierWhitelist] {
    +++ description: Admin verifier that approves a manager registration only from the account a whitelist admin assigned to that adopter. Whitelist admins can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.0:
-        {"assertionAdopter":"eth:0x4cbB3297eC90b2811d22Fe1A63B6F93CF03CcA52","admin":"eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.1:
-        {"assertionAdopter":"eth:0x18554EEE2c4598905eDab1C6525d11EB085B34Dc","admin":"eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.4:
-        {"assertionAdopter":"eth:0xdaA6eB4557F1AABBDEbBfb9A08BA0211C1316B2e","admin":"eth:0xF31b02F47596AcC7328E9fb04aFc52Fe91Da6071"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.9:
+        {"assertionAdopter":"eth:0x23B13ad4F0365f2c18F21a87f1b7B044A8694328","admin":"eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.10:
+        {"assertionAdopter":"eth:0x74f3a56fed0C4369C6f3242e355b5DB4D9552D7E","admin":"eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.11:
+        {"assertionAdopter":"eth:0x9396DCbf78fc526bb003665337C5E73b699571EF","admin":"eth:0x34b687f2B3642e1Bf9C813728340664E3135fFF8"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.12:
+        {"assertionAdopter":"eth:0xf0bb20865277aBd641a307eCe5Ee04E79073416C","admin":"eth:0x34b687f2B3642e1Bf9C813728340664E3135fFF8"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.13:
+        {"assertionAdopter":"eth:0xf9f7969C357ce6dfd7973098Ea0D57173592bCCa","admin":"eth:0x34b687f2B3642e1Bf9C813728340664E3135fFF8"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.14:
+        {"assertionAdopter":"eth:0x485Bde66Bb668a51f2372E34e45B1c6226798122","admin":"eth:0x34b687f2B3642e1Bf9C813728340664E3135fFF8"}
    }
```

```diff
    contract CredibleRegistry (eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70) [phylax/CredibleRegistry] {
    +++ description: Records the last block a whitelisted builder marked as credible. isCredibleBlock() returns true from the marker to the end of that block and in calls with a zero gas price. Changes to the builder set and to the delay are timelocked for at least 3d.
+++ severity: HIGH
      values.builders.1:
+        "eth:0x275065450ecB7F1b5f6919C4508029fb3Acd6aF4"
+++ severity: HIGH
      values.builders.2:
+        "eth:0x1A169Cd7f2a7B49FaE36B474Fc53A5AbB14C7E8d"
    }
```

Generated with discovered.json: 0xed976f8b989b440df229f0c7ffd4bfb371ad666e

# Diff at Wed, 25 Nov 2026 14:02:31 GMT:

- id: 76671451
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fcf64173a13adf4dcd3666a3f552a149525334aa block: 1795512257
- current timestamp: 1795615246

## Description

AdminVerifierWhitelist: a demo token (Aave Demo Cash Receipt) added as an adopter, under the same manager EOA as the Compound Demo Cash Receipt demo.

## Watched changes

```diff
    contract AdminVerifierWhitelist (eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130) [phylax/AdminVerifierWhitelist] {
    +++ description: Admin verifier that approves a manager registration only from the account a whitelist admin assigned to that adopter. Whitelist admins can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.11:
+        {"assertionAdopter":"eth:0x92777F92ee21BB4ca7901D96d6e942BfA1E5F511","admin":"eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374"}
    }
```

Generated with discovered.json: 0xc0bde1a1e6adb74764de71a025e77621b54c5d6c

# Diff at Tue, 24 Nov 2026 09:25:45 GMT:

- id: 0a92d111
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@4543e3b4810d193ef5a247036295c604271b20a8 block: 1795100733
- current timestamp: 1795512257

## Description

AdminVerifierWhitelist: Lighter's insurance fund operator Safe added as an adopter, under the same manager account as Lighter's other adopters.
Adopter manager EOA: now an EIP-7702 account delegated to MetaMask's EIP7702StatelessDeleGator v1.3.0.

## Watched changes

```diff
    contract AdminVerifierWhitelist (eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130) [phylax/AdminVerifierWhitelist] {
    +++ description: Admin verifier that approves a manager registration only from the account a whitelist admin assigned to that adopter. Whitelist admins can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.10:
+        {"assertionAdopter":"eth:0x9ccE444F8c60BD570986cd7D0ED7aEc29f127310","admin":"eth:0x71092efD4909Fb34e023ec10984F6cB64824E926"}
    }
```

```diff
    EOA (eth:0x3B7F2cA306882D240634e01a3Bf71BD04C194C23) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      sourceHashes:
+        ["0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"]
      values:
+        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0x3B7F2cA306882D240634e01a3Bf71BD04C194C23","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0x30cb07e685b38c7fe2269ef438311403e7178f0b5bda254087903879ed8fca00","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

Generated with discovered.json: 0xecfa6704afe8b88bb9acdd817fe09ff6bc20fedb

# Diff at Thu, 19 Nov 2026 15:06:40 GMT:

- id: 331e51da
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@effc7b76c6801cd4c9ec2c53189bf505acfd41b2 block: 1794851290
- current timestamp: 1795100733

## Description

PhylaxMultisig: one member added and the threshold raised from 1 to 2 (now 2 of 3).
StateOracle (production): one account added to the registration allowlist, assertions replaced or added on two adopters, and one adopter's manager moved to a new 1-of-3 Safe.
AdminVerifierWhitelist (production): four Lighter contracts (Lighter, ZkLighterVerifier, Governance, UpgradeGatekeeper) assigned to that account for manager registration.

## Watched changes

```diff
    contract StateOracle (eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D) [phylax/StateOracle] {
    +++ description: Registry of assertions, rules that enforcers run offchain, per protected contract (adopter). Each adopter has a manager, approved by a registered admin verifier, who adds and removes its assertions. Changes take effect 75 blocks later, and a new assertion needs a proof that a registered DA verifier accepts.
      values.adopterManagers.eth:0x20053Eca14839d40FaE113034501e9FE1477dc66:
-        "eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374"
+        "eth:0x3A24d388d214514800eDCD34571516848e088285"
      values.assertions.eth:0x18554EEE2c4598905eDab1C6525d11EB085B34Dc.0:
-        "0x5cff8c00339ab7ea0d8eddee1b288d26673bf0c2dcecd268abd4db1594c5116b"
+        "0x5c052863a39f6926be64ad81a7004c1d7965e1b30886c1e76079818f061f14a6"
      values.assertions.eth:0x20053Eca14839d40FaE113034501e9FE1477dc66.0:
+        "0x309beab5d93b3a9e1c3b13638cc2bf0e707bc49217c04b47c8018e83b43fb860"
      values.assertions.eth:0x20053Eca14839d40FaE113034501e9FE1477dc66.1:
+        "0xf0817bbf150cc02426bef365387c67ba35c8146407db2b42bf7f8c4e233ece01"
      values.assertions.eth:0x20053Eca14839d40FaE113034501e9FE1477dc66.0:
-        "0x34da9f95dcd5079c3c8a3a29c00068fdd47b9087d7533396d3f571eaa655d0ed"
+        "0xfab44d5e3cf33773708f0da795a6ab75c367da8c766a633f2176681acebf22b2"
+++ severity: MEDIUM
      values.registrationAllowlist.3:
+        "eth:0x71092efD4909Fb34e023ec10984F6cB64824E926"
    }
```

```diff
    contract AdminVerifierWhitelist (eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130) [phylax/AdminVerifierWhitelist] {
    +++ description: Admin verifier that approves a manager registration only from the account a whitelist admin assigned to that adopter. Whitelist admins can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.6:
+        {"assertionAdopter":"eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7","admin":"eth:0x71092efD4909Fb34e023ec10984F6cB64824E926"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.7:
+        {"assertionAdopter":"eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA","admin":"eth:0x71092efD4909Fb34e023ec10984F6cB64824E926"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.8:
+        {"assertionAdopter":"eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1","admin":"eth:0x71092efD4909Fb34e023ec10984F6cB64824E926"}
+++ description: Account assigned to each adopter.
+++ severity: MEDIUM
      values.assignedManagers.9:
+        {"assertionAdopter":"eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67","admin":"eth:0x71092efD4909Fb34e023ec10984F6cB64824E926"}
    }
```

```diff
    EOA (eth:0x1C668430ecAe8Bd24a239684c3b5372B4e65b374) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove the assertions of the adopters it manages and transfer that role.","role":".adopterManagers","via":[{"address":"eth:0x3A24d388d214514800eDCD34571516848e088285"}]}
    }
```

```diff
    EOA (eth:0x2913e84C4a9065daB453C6746B61FD5f99ACe221) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove accounts on the registration allowlist.","role":".operators","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove admin and DA verifiers, toggle the registration allowlist and set the maximum number of assertions per adopter.","role":".governance","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the governance, guardian admin and operator admin roles, and transfer ownership.","role":".owner","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
      receivedPermissions.3:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the guardian role.","role":".guardianAdmins","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
      receivedPermissions.4:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the operator role.","role":".operatorAdmins","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
      receivedPermissions.5:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"remove any adopter's assertions and revoke any adopter's manager.","role":".guardians","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
      receivedPermissions.6:
-        {"permission":"interact","from":"eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130","description":"assign the account that may register as each adopter's manager, and exclude adopters.","role":".whitelistAdmins","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
      receivedPermissions.7:
-        {"permission":"interact","from":"eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130","description":"grant or revoke the admin and whitelist admin roles.","role":".defaultAdmin","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
      receivedPermissions.17:
-        {"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","delay":259200,"description":"add or remove builders and change the timelock delay.","role":".defaultAdmin","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
      receivedPermissions.18:
-        {"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","description":"cancel scheduled builder and delay changes.","role":".guardians","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
      receivedPermissions.19:
-        {"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","description":"grant or revoke the admin and guardian roles.","role":".defaultAdmin","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
      receivedPermissions.28:
-        {"permission":"upgrade","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","role":"admin","via":[{"address":"eth:0x003C71246D92fae09ae3F3CAeFF234c8B8242F2E"},{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}
    }
```

```diff
    EOA (eth:0x9EAAe186f9A0314b7Db856509277F030894C1Dcc) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove the assertions of the adopters it manages and transfer that role.","role":".adopterManagers","via":[{"address":"eth:0x3A24d388d214514800eDCD34571516848e088285"}]}
    }
```

```diff
    contract PhylaxMultisig (eth:0xa4556B53286206A9B50e65700C4372c9Be62b934) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x78471170bE963A8e503AB2ee00826C9385034064"
      values.$threshold:
-        1
+        2
      values.multisigThreshold:
-        "1 of 2 (50%)"
+        "2 of 3 (67%)"
      directlyReceivedPermissions.1:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove accounts on the registration allowlist.","role":".operators"}
      directlyReceivedPermissions.2:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove admin and DA verifiers, toggle the registration allowlist and set the maximum number of assertions per adopter.","role":".governance"}
      directlyReceivedPermissions.3:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the governance, guardian admin and operator admin roles, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.4:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the guardian role.","role":".guardianAdmins"}
      directlyReceivedPermissions.5:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the operator role.","role":".operatorAdmins"}
      directlyReceivedPermissions.6:
-        {"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"remove any adopter's assertions and revoke any adopter's manager.","role":".guardians"}
      directlyReceivedPermissions.7:
-        {"permission":"interact","from":"eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130","description":"assign the account that may register as each adopter's manager, and exclude adopters.","role":".whitelistAdmins"}
      directlyReceivedPermissions.8:
-        {"permission":"interact","from":"eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130","description":"grant or revoke the admin and whitelist admin roles.","role":".defaultAdmin"}
      directlyReceivedPermissions.9:
-        {"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","delay":259200,"description":"add or remove builders and change the timelock delay.","role":".defaultAdmin"}
      directlyReceivedPermissions.10:
-        {"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","description":"cancel scheduled builder and delay changes.","role":".guardians"}
      directlyReceivedPermissions.11:
-        {"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","description":"grant or revoke the admin and guardian roles.","role":".defaultAdmin"}
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove accounts on the registration allowlist.","role":".operators"},{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove admin and DA verifiers, toggle the registration allowlist and set the maximum number of assertions per adopter.","role":".governance"},{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the governance, guardian admin and operator admin roles, and transfer ownership.","role":".owner"},{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the guardian role.","role":".guardianAdmins"},{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the operator role.","role":".operatorAdmins"},{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"remove any adopter's assertions and revoke any adopter's manager.","role":".guardians"},{"permission":"interact","from":"eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130","description":"assign the account that may register as each adopter's manager, and exclude adopters.","role":".whitelistAdmins"},{"permission":"interact","from":"eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130","description":"grant or revoke the admin and whitelist admin roles.","role":".defaultAdmin"},{"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","delay":259200,"description":"add or remove builders and change the timelock delay.","role":".defaultAdmin"},{"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","description":"cancel scheduled builder and delay changes.","role":".guardians"},{"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","description":"grant or revoke the admin and guardian roles.","role":".defaultAdmin"},{"permission":"upgrade","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","role":"admin","via":[{"address":"eth:0x003C71246D92fae09ae3F3CAeFF234c8B8242F2E"}]}]
    }
```

```diff
    EOA (eth:0xD4f639806483B68BddF1a338C9d4Fa188e01241c) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove accounts on the registration allowlist.","role":".operators","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]},{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"add or remove admin and DA verifiers, toggle the registration allowlist and set the maximum number of assertions per adopter.","role":".governance","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]},{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the governance, guardian admin and operator admin roles, and transfer ownership.","role":".owner","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]},{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the guardian role.","role":".guardianAdmins","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]},{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"grant or revoke the operator role.","role":".operatorAdmins","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]},{"permission":"interact","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","description":"remove any adopter's assertions and revoke any adopter's manager.","role":".guardians","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]},{"permission":"interact","from":"eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130","description":"assign the account that may register as each adopter's manager, and exclude adopters.","role":".whitelistAdmins","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]},{"permission":"interact","from":"eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130","description":"grant or revoke the admin and whitelist admin roles.","role":".defaultAdmin","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]},{"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","delay":259200,"description":"add or remove builders and change the timelock delay.","role":".defaultAdmin","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]},{"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","description":"cancel scheduled builder and delay changes.","role":".guardians","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]},{"permission":"interact","from":"eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70","description":"grant or revoke the admin and guardian roles.","role":".defaultAdmin","via":[{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]},{"permission":"upgrade","from":"eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D","role":"admin","via":[{"address":"eth:0x003C71246D92fae09ae3F3CAeFF234c8B8242F2E"},{"address":"eth:0xa4556B53286206A9B50e65700C4372c9Be62b934"}]}]
      eoaWithUpgradePermissions:
-        true
    }
```

```diff
+   Status: CREATED
    contract Safe (eth:0x3A24d388d214514800eDCD34571516848e088285) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
.../src/projects/phylax/.flat/Safe/Safe.sol        | 1797 ++++++++++++++++++++
 .../src/projects/phylax/.flat/Safe/SafeProxy.p.sol |   28 +
 2 files changed, 1825 insertions(+)
```

Generated with discovered.json: 0xe3dc1ed9e5cb67029fe7fc0bf827357c2663a347

# Diff at Mon, 16 Nov 2026 22:13:11 GMT:

- id: 3bb72159
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- current timestamp: 1794851290

## Description

Initial discovery of the Phylax Credible Layer: the CredibleRegistry and three StateOracles with their admins and verifiers.

## Initial discovery

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x003C71246D92fae09ae3F3CAeFF234c8B8242F2E) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract DAVerifierECDSA (eth:0x12b2E5606688b0B111D7eb961b24A5BC032B4C0f) [phylax/DAVerifierECDSA]
    +++ description: DA verifier that accepts an assertion only if its proof is DA_PROVER's signature of the assertion ID. The assertion's code is not required onchain.
```

```diff
+   Status: CREATED
    contract StateOracle (eth:0x14386aF70E91dFE12aC6243D4B5e087870d7f14D) [phylax/StateOracle]
    +++ description: Registry of assertions, rules that enforcers run offchain, per protected contract (adopter). Each adopter has a manager, approved by a registered admin verifier, who adds and removes its assertions. Changes take effect 75 blocks later, and a new assertion needs a proof that a registered DA verifier accepts.
```

```diff
+   Status: CREATED
    contract AdminVerifierWhitelist (eth:0x1Ab8D3CDb7eE245abD53859F8D967a4F9a91a130) [phylax/AdminVerifierWhitelist]
    +++ description: Admin verifier that approves a manager registration only from the account a whitelist admin assigned to that adopter. Whitelist admins can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
```

```diff
+   Status: CREATED
    contract AdminVerifierWhitelist (eth:0x25642997751A2F1bbA234a3B1c2100bD0aB9a73E) [phylax/AdminVerifierWhitelist_ownable]
    +++ description: Admin verifier that approves a manager registration only from the account the owner assigned to that adopter. The owner can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
```

```diff
+   Status: CREATED
    contract AdminVerifierWhitelist (eth:0x3107dbCe36e98FE30539DE78bd0899bDCd9Ca291) [phylax/AdminVerifierWhitelist_ownable]
    +++ description: Admin verifier that approves a manager registration only from the account the owner assigned to that adopter. The owner can also exclude an adopter, which blocks assignments until the exclusion's releaser lifts it. Assignments are checked only at registration.
```

```diff
+   Status: CREATED
    contract DAVerifierOnChain (eth:0x5d8070789035f77624153CbF7d4cdCecfd520c5A) [phylax/DAVerifierOnChain]
    +++ description: DA verifier that accepts an assertion only if its proof hashes (keccak256) to the assertion ID, so the assertion's bytes are published onchain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x69Fb398BdF54C8313C4C0fd6087128d6E8527bbA) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AdminVerifierOwner (eth:0x6d67e393eFc3E48e522Fa5829438fe799C5DB7be) [phylax/AdminVerifierOwner]
    +++ description: Admin verifier that approves only the account returned by the adopter's owner() as its manager.
```

```diff
+   Status: CREATED
    contract AdminVerifierAlwaysApprove (eth:0x6e6EE23D01E5B1dA7054923286681AA432EB7892) [N/A]
    +++ description: Admin verifier that approves every request, so any account allowed to register can claim any adopter without a manager.
```

```diff
+   Status: CREATED
    EOA (eth:0x711f5a08857ae2a1eb6bF1BFDDe962188a65EE50)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AdminVerifierAlwaysApprove (eth:0x90792771aeA614983f1AD851De764276D0D9D279) [N/A]
    +++ description: Admin verifier that approves every request, so any account allowed to register can claim any adopter without a manager.
```

```diff
+   Status: CREATED
    contract TimelockController (eth:0x9F66A1A08a3f9f9De7a95DfBAD572970bF1D9757) [global/TimelockController]
    +++ description: A timelock with access control. The current minimum delay is 3d.
```

```diff
+   Status: CREATED
    contract PhylaxMultisig (eth:0xa4556B53286206A9B50e65700C4372c9Be62b934) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract StateOracle (eth:0xB5E1b58638E05a69c853dEf16837D651B7EEeAA2) [phylax/StateOracle_singleDAVerifier]
    +++ description: Registry of assertions, rules that enforcers run offchain, per protected contract (adopter). Each adopter has a manager, approved by a registered admin verifier, who adds and removes its assertions. Changes take effect 10 blocks later, a new assertion needs a proof that DA_VERIFIER accepts, and a removed assertion cannot be added again.
```

```diff
+   Status: CREATED
    contract CredibleRegistry (eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70) [phylax/CredibleRegistry]
    +++ description: Records the last block a whitelisted builder marked as credible. isCredibleBlock() returns true from the marker to the end of that block and in calls with a zero gas price. Changes to the builder set and to the delay are timelocked for at least 3d.
```

```diff
+   Status: CREATED
    contract StateOracle (eth:0xbFBc833F12E973bd4A2cc46AAE959aD1B9531262) [phylax/StateOracle_singleDAVerifier]
    +++ description: Registry of assertions, rules that enforcers run offchain, per protected contract (adopter). Each adopter has a manager, approved by a registered admin verifier, who adds and removes its assertions. Changes take effect 10 blocks later, a new assertion needs a proof that DA_VERIFIER accepts, and a removed assertion cannot be added again.
```

```diff
+   Status: CREATED
    contract AdminVerifierOwner (eth:0xCb2e47Abe9b093462aa0e7FA3221fc3Fc90C4dFb) [phylax/AdminVerifierOwner]
    +++ description: Admin verifier that approves only the account returned by the adopter's owner() as its manager.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0xD808cF91d30A99DCB8f6D8c3563475628863bdEE) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AdminVerifierSuperAdmin (eth:0xd9eaa6063cE1D8b6A20648dF961cA89D5F19c517) [phylax/AdminVerifierSuperAdmin]
    +++ description: Admin verifier that approves only SUPER_ADMIN_ROLE holders, each of whom can become the manager of any adopter without one.
```

```diff
+   Status: CREATED
    contract DAVerifierECDSA (eth:0xeedd9c29D597B378108483Bd46eaDC65044713f1) [phylax/DAVerifierECDSA]
    +++ description: DA verifier that accepts an assertion only if its proof is DA_PROVER's signature of the assertion ID. The assertion's code is not required onchain.
```

```diff
+   Status: CREATED
    EOA (eth:0xF31b02F47596AcC7328E9fb04aFc52Fe91Da6071)
    +++ description: None
```

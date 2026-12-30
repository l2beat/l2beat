Generated with discovered.json: 0x47cc84b2d7eb1cfa740ebe6ee10cd5cfc7899bab

# Diff at Tue, 29 Dec 2026 15:07:29 GMT:

- id: 01ea8f38
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@84296e4193bb74a64bcb2314ce43dcff3e395767 block: 1797886681
- current timestamp: 1798555849

## Description

One KMS node's transaction sender runs MetaMask's smart account code through EIP-7702. Its role is the same.

## Watched changes

```diff
    EOA (eth:0xD87298Dde09403C68fF5c1FFa2aE02704CF930fe) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      sourceHashes:
+        ["0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"]
      values:
+        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0xD87298Dde09403C68fF5c1FFa2aE02704CF930fe","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0x453a77b4f2a960fc023491780a7e261b19f544175efb54278e7c77c888c70542","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

Generated with discovered.json: 0x1b7e11596b705e8abbda7bbb65698d6947d2d213

# Diff at Wed, 16 Dec 2026 10:02:15 GMT:

- id: 7a12d7c3
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@31604b7973b7c4917eda64df96e5bc9d29e7e20a block: 1796886520
- current timestamp: 1797415233

## Description

The ConfidentialSwap market maker 0xD872…30fe is a plain EOA without an EIP-7702 delegation.

## Watched changes

```diff
    EOA (eth:0xD87298Dde09403C68fF5c1FFa2aE02704CF930fe) {
    +++ description: None
      sourceHashes:
-        ["0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"]
      proxyType:
-        "EIP7702 EOA"
+        "EOA"
      values:
-        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0xD87298Dde09403C68fF5c1FFa2aE02704CF930fe","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0x453a77b4f2a960fc023491780a7e261b19f544175efb54278e7c77c888c70542","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

Generated with discovered.json: 0x76cae9517d981964391a9e565e968d56341f2dba

# Diff at Mon, 14 Dec 2026 23:01:33 GMT:

- id: d02230a0
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@934f50394679a1b29bc972d1e45171ed2ab96d54 block: 1796886520
- current timestamp: 1796886520

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886520 (main branch discovery), not current.

```diff
    contract RoxcUSDCDepositBatcher (eth:0x084fd3a517D6DaE1f8E3E5481b65107fd7e5eEc1) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30","eth:0xc207d3f66537D7F66456808379A0E560cF20Da36","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract VaultBatcherConfidentialRouter (eth:0x11c6Acfd368DDFAB97d15649eB8043C0197fac4C) [zama/VaultBatcherConfidentialRouter] {
    +++ description: Ownerless router that splits one confidential deposit or redemption across several vault batchers. It accepts only wrappers listed in the ConfidentialTokenWrappersRegistry.
      values.$bytecodeAddresses:
+        ["eth:0xeb5015fF021DB115aCe010f23F55C2591059bBA0"]
    }
```

```diff
    contract PendleUSDCDepositBatcher (eth:0x1B731EC615165094Ec4d695b0a1c8eE31366Cf84) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x55C1B6e461a6334B567bAF0FEb5D728715446f05","eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract ConfidentialSteakUSDTWrapper (eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ArmUSDCpRedeemBatcher (eth:0x2B5eB25dA24dcd00A825487c60401F9736091006) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c","eth:0x5dc53a23AdC9f2Bed98de6F59F7F309a7c71FF2B","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract RoxUSDCyDepositBatcher (eth:0x2dEAFB36F3B118d434CDE4708e8350eae918724d) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f","eth:0xE0181090c22579B6A217f1522cbf8c9f1F0C1965","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract ConfidentialArmUSDCpWrapper (eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract BbqTGBPRedeemBatcher (eth:0x2FB51a8fe20D9cc830b9CA5251f8d845eb5BAAa7) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0xBA4cFF6ED6F7Cb2A58776dECa4E984b498446762","eth:0xa873750ccBafD5ec7Dd13bfD5237d7129832eDD9","eth:0xbeeffABcd0dB09589Dd21854aa760C52aB4bf04F"]
    }
```

```diff
    contract ZamaDeFiGovCore (eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C) [zama/GovCore] {
    +++ description: Aragon governance contract that stores permissions and executes action batches for whoever holds its execute permission.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x58C1F7Bc62Bb63fb137bc8F6d8ea6321a0501d29"]
    }
```

```diff
    contract BbqUSDCDepositBatcher (eth:0x321C9AaB1390100f6e7fE1735a928ec0F16252f0) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B","eth:0xbeeff2C5bF38f90e3482a8b19F12E5a6D2FCa757","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract SteakcUSDCDepositBatcherV1 (eth:0x324EA89FD3784036673BfE6Ffee2334A088F40Cc) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x66Bf74E96900D1a19c7070D939D124f2F565C458","eth:0xbEEF00A59B577423653A1526c7009bdE103F542B","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract ZamaDeFiMultisig (eth:0x37c8bfa303f173350eefCB6D4a995E68FFbdF3FD) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x517BD0E1fbE9dDf828fD139b19CF9F434Da94371"]
    }
```

```diff
    contract ConfidentialBridge (eth:0x38Ee554f5D9018e802814fD3A1EAF0BE904537C7) [zama/ConfidentialBridge] {
    +++ description: LayerZero application that moves ciphertext handles between FHEVM host chains. A sender needs ACL rights on every handle it sends, and the receiving bridge derives new handles on its chain. The bridge holds no tokens and exchanges messages only with the peers its owner sets. Its owner is always the ACL owner.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x1a44076050125825900e736c501f859c50fE728c","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe1ABa6e9a34832B65E30662800a9b4C3D8A91591"]
    }
```

```diff
    contract SteakcUSDCRedeemBatcher (eth:0x3a906d6509EB4171Ee9fC71D083fb1638BaF083D) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x66Bf74E96900D1a19c7070D939D124f2F565C458","eth:0xbEEF00A59B577423653A1526c7009bdE103F542B","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract HCULimit (eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2) [zama/ZamaHCULimit_v0_5_0] {
    +++ description: Tracks and enforces per-transaction and per-block homomorphic computation unit limits for FHEVM operation requests. v0.3.0 adds pricing for the fheSum and fheIsIn operations. v0.5.0 adds a computation allowlist: while it is activated, FHE operations revert for callers that are not listed.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0xE1d75FC9dA3a7d11a32a4FE2Ac94fBFD8335d8B9","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6"]
    }
```

```diff
    contract RoxcUSDCRedeemBatcher (eth:0x43e8f7B280B19637d2A7e3008657282AaF2C0E4b) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30","eth:0xc207d3f66537D7F66456808379A0E560cF20Da36","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SteakcUSDCRedeemBatcherV2 (eth:0x4Ad6368aD783644F1BB780F0A0F00cD77ca06400) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x66Bf74E96900D1a19c7070D939D124f2F565C458","eth:0xbEEF00A59B577423653A1526c7009bdE103F542B","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract ConfidentialYzPRVTWrapper (eth:0x4Ee9f7127989cACE1929217190C098b7499e8d4E) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x901F8942346f7AB3a01F6D7613119Bca447Bb030","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xc5FE47D6C6fED00b8407a97C3B76E6758586ECEA","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ArmUSDCsRedeemBatcher (eth:0x4f555b54842E609bA62843E0Ab4Ff184A436772e) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x77F8207ee451441336538bA07a2F425780dED8DB","eth:0xA2EAaD0D586cF9FD73bb2c09cF6A7E3e187D68cd","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract ConfidentialRoxUSDCyWrapper (eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ConfidentialBbqUSDCWrapper (eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract PAPYRedeemBatcher (eth:0x52FfC3Aa2372D42d1cB413C0E36659ffF1e58EC1) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c","eth:0xB344e331A3cDa61D329fb3Cca2Be5942da87c418","eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2"]
    }
```

```diff
    contract ConfidentialArmUSDTpWrapper (eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ConfidentialSteakcUSDCWrapper (eth:0x66Bf74E96900D1a19c7070D939D124f2F565C458) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract Safe (eth:0x69E55790880d0ABa56E48Ee1f7fc3834b0F5c223) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SteakcUSDCDepositBatcherV2 (eth:0x6e05F3bE50c7890Ba10B30e9492b20683d5cC707) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x66Bf74E96900D1a19c7070D939D124f2F565C458","eth:0xbEEF00A59B577423653A1526c7009bdE103F542B","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract Staking (Coprocessor) (eth:0x7147485b892158f2B875f7aC5Ea48A9937C66AE8) [zama/ProtocolStaking] {
    +++ description: Staking contract that escrows ZAMA, issues non-transferable staked voting tokens, and mints protocol rewards to eligible stakers at a configurable reward rate.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0xABb3D8698401d955B2342c0487C5e5b5F50f5620","eth:0xeaBD906bE5E72F1a7949c8DC5E7Fb047Db7E7EAE"]
    }
```

```diff
    contract ConfidentialSatcUSDCWrapper (eth:0x724E28b71C689B005fC245E047487a892c68bDB2) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x901F8942346f7AB3a01F6D7613119Bca447Bb030","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xc5FE47D6C6fED00b8407a97C3B76E6758586ECEA","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ArmUSDTsDepositBatcher (eth:0x7320830992a924e6D2f3D3E9A74fbd103E9A20AE) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x500aE64100D7DbDb640531085C2F5d40cDC8930D","eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50","eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B"]
    }
```

```diff
    contract SteakUSDTDepositBatcher (eth:0x737F4558c0cC7C29b56dd13c34B68e967C91E399) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73","eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50","eth:0xbeef003C68896c7D2c3c60d363e8d71a49Ab2bf9"]
    }
```

```diff
    contract ConfidentialXAUTWrapper (eth:0x73cc9aF9d6BEFdb3c3fAf8a5E8c05Cb95FdaEEf1) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ConfidentialFAUSDeWrapper (eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract KMSVerifier (eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03) [zama/ZamaKMSVerifier_v0_4_0] {
    +++ description: Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Since v0.3.0 it is a stateless proof checker: KMS signer sets and thresholds are read from the ProtocolConfig contract, and confidential token wrappers accept a decrypted value when it is signed by the threshold of the current or any explicitly selected non-destroyed KMS context. v0.4.0 also accepts proofs whose extra data names a key epoch beside the KMS context.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x920E494Dda62C2e07fdc23434c6B5084C218da43","eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6"]
    }
```

```diff
    contract ConfidentialArmUSDCsWrapper (eth:0x77F8207ee451441336538bA07a2F425780dED8DB) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ArmUSDTsRedeemBatcher (eth:0x79e621c35B93329bbB6F06D9635981B9a5f4a255) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x500aE64100D7DbDb640531085C2F5d40cDC8930D","eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50","eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B"]
    }
```

```diff
    contract SteakUSDTRedeemBatcher (eth:0x7Afb2CD6D41C379e3d8B46f206346b63A67F4d43) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73","eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50","eth:0xbeef003C68896c7D2c3c60d363e8d71a49Ab2bf9"]
    }
```

```diff
    contract BbqUSDCRedeemBatcher (eth:0x807C367dA7B9228643b06390e199E33ccA7Cc533) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B","eth:0xbeeff2C5bF38f90e3482a8b19F12E5a6D2FCa757","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract ConfidentialBbqUSDTWrapper (eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ConfidentialZAMAWrapper (eth:0x80CB147Fd86dC6dEe3Eee7e4Cee33d1397d98071) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ArmcWBTCRedeemBatcher (eth:0x83540Af3adFc4d3133139D57D4BAB17828902F05) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x3d5EcCb62974178236A768A7ef14D3ce468Fbe91","eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f","eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d"]
    }
```

```diff
    contract ConfidentialBRONWrapper (eth:0x85dE671c3bec1aDeD752c3Cea943521181C826bc) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ArmUSDCsDepositBatcher (eth:0x87356ade88315aed3aC61B42caCC3a263730B1BD) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x77F8207ee451441336538bA07a2F425780dED8DB","eth:0xA2EAaD0D586cF9FD73bb2c09cF6A7E3e187D68cd","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract ConfidentialPENDLEWrapper (eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract Safe (eth:0x8c0E2c46F96756C49DBd6723F4C57a03a254B4B0) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ConfidentialSwap (eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01) [zama/ConfidentialSwap] {
    +++ description: Request-for-quote protocol for swaps between confidential tokens. A maker escrows an encrypted intent that hides the real order among candidate orders, whitelisted market makers quote every candidate in a sealed-bid auction, and the revealed winner settles within the settlement window or the maker reclaims the escrow.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x02Bd05802bD1A47A50b385cBe63925D0E06bb192","eth:0x47C4312c32cF51FCdCF59043A10Fb5FDD943D948","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xC4C5B59C61f248aD7FfD06473CAF317EF2adabc3","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D","eth:0xf675538991Bc8Dacd4CEA94eff33e38A164DDF10"]
    }
```

```diff
    contract SteakcUSDCRedeemBatcherV1 (eth:0x96Cd3Faa7483783Ac2Eb715f6333361500F1eec9) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x66Bf74E96900D1a19c7070D939D124f2F565C458","eth:0xbEEF00A59B577423653A1526c7009bdE103F542B","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract Safe (eth:0x97E18544e156724E4076945F10c288ecBBC94e54) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ArmUSDTpRedeemBatcher (eth:0x99384d982399a9D890873E402EC04DEE7dad8737) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A","eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50","eth:0xBf29043164660C60A2a72Cd15FFe2304e87B6838"]
    }
```

```diff
    contract ConfidentialPAPYWrapper (eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract SteakcUSDCDepositBatcher (eth:0xA07c00A3b955B805B3Ea76b086f95a3e793715D5) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x66Bf74E96900D1a19c7070D939D124f2F565C458","eth:0xbEEF00A59B577423653A1526c7009bdE103F542B","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract ConfidentialFcUSDTWrapper (eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ConfidentialPPLUSWrapper (eth:0xa7B2F4C31e71E4cD95e457EcbBaF4F7710AE3D2C) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x901F8942346f7AB3a01F6D7613119Bca447Bb030","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xc5FE47D6C6fED00b8407a97C3B76E6758586ECEA","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ConfidentialTGBPWrapper (eth:0xa873750ccBafD5ec7Dd13bfD5237d7129832eDD9) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ArmcWBTCDepositBatcher (eth:0xAC82e75FBA31122c1FEb575ebc371aA2EF78604D) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x3d5EcCb62974178236A768A7ef14D3ce468Fbe91","eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f","eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d"]
    }
```

```diff
    contract ConfidentialUSDTWrapper (eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract FAUSDeDepositBatcher (eth:0xae09d50C6B6E91D9FBE50D168eA6567759e930f8) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x32401B9fb79065Bc15949DE0BD43927492f02F0C","eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6","eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2"]
    }
```

```diff
    contract ConfidentialRoxcUSDCWrapper (eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ZamaGovCore (eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3) [zama/GovCore] {
    +++ description: Aragon governance contract that stores permissions and executes action batches for whoever holds its execute permission.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x58C1F7Bc62Bb63fb137bc8F6d8ea6321a0501d29"]
    }
```

```diff
    contract ConfidentialPendleUSDCWrapper (eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ConfidentialBbqTGBPWrapper (eth:0xBA4cFF6ED6F7Cb2A58776dECa4E984b498446762) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ConfidentialArmUSDTsWrapper (eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract PauserSet (eth:0xbBfE1680b4a63ED05f7F80CE330BED7C992A586C) [zama/ZamaPauserSet] {
    +++ description: Maintains the pauser account set used in pause-control checks.
      values.$bytecodeAddresses:
+        ["eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6"]
    }
```

```diff
    contract ZamaGovMultisigB (eth:0xBc860b6a4C860C5424B84A056E53ACFb2C99a38F) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x517BD0E1fbE9dDf828fD139b19CF9F434Da94371"]
    }
```

```diff
    contract FcUSDTDepositBatcher (eth:0xbEbee65445dAD2F31628ADd14535fd0B3fC915b4) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F","eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50","eth:0xb48C056C5608bA2Ee4cD94AF2bF4b1F25295Bd7e"]
    }
```

```diff
    contract ConfidentialNOPALWrapper (eth:0xBf8E1DBD6564dccCCB81A23438a92794E129ECFf) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x84B425c6A3089c5f47B62c85F2EcdC48De1751B8","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x901F8942346f7AB3a01F6D7613119Bca447Bb030","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ACL (eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6) [zama/ZamaACL_v0_5_0] {
    +++ description: Ethereum host-chain access-control registry for encrypted handles, storing handle allowances and delegation state for ciphertext references. Its public-decryption and user-delegation events are mirrored into the Gateway MultichainACL by coprocessor consensus. Since v0.4.0 users can delegate user decryption of their handles across all app contracts at once via a wildcard delegation. Since v0.5.0 the ConfidentialBridge can grant transient access to handles like the FHEVMExecutor, and an account can record a cutoff that invalidates its earlier decryption signatures, which no contract here reads.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x2E198C41b17D421F02506193110Da50EC181776e","eth:0x38Ee554f5D9018e802814fD3A1EAF0BE904537C7","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xbBfE1680b4a63ED05f7F80CE330BED7C992A586C"]
    }
```

```diff
    contract ConfidentialEEARNWrapper (eth:0xCB3435eB17c3E78c79DF5896462fb85DFe640cd5) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x901F8942346f7AB3a01F6D7613119Bca447Bb030","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xc5FE47D6C6fED00b8407a97C3B76E6758586ECEA","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract InputVerifier (eth:0xCe0FC2e05CFff1B719EFF7169f7D80Af770c8EA2) [zama/ZamaInputVerifier] {
    +++ description: Ethereum host-chain verifier for encrypted input attestations produced by the Zama Gateway InputVerification contract. The FHEVMExecutor calls it before accepting user-provided ciphertext handles.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0xc4a1a1BaE73ca6aceb2FAa62ce08BfAbCd2323b6","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6"]
    }
```

```diff
    contract ArmUSDCpDepositBatcher (eth:0xd26F1546e7aFD5881F132967637957416802865A) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c","eth:0x5dc53a23AdC9f2Bed98de6F59F7F309a7c71FF2B","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract FcUSDTRedeemBatcher (eth:0xd2f3f554F995c12e2BfE5E155397cB6272643744) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F","eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50","eth:0xb48C056C5608bA2Ee4cD94AF2bF4b1F25295Bd7e"]
    }
```

```diff
    contract PendleUSDCRedeemBatcher (eth:0xD671b562fdecE574da12295D1680F6a7a0af2963) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x55C1B6e461a6334B567bAF0FEb5D728715446f05","eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract ProtocolConfig (eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4) [zama/ZamaProtocolConfig_v0_2_0] {
    +++ description: Ethereum host-chain registry of KMS node sets, per-context thresholds, and context lifecycle, introduced in the v0.3.0 KMSVerifier upgrade. A KMS context snapshots node transaction senders and signers; the four per-context thresholds (public decryption, user decryption, key generation, MPC) can be retuned by the ACL owner for any live context, including the current one. Since v0.2.0 a context the ACL owner defines starts pending: it activates only after all of its own node transaction senders and n - t transaction senders of the previous committee confirm it, and all of its signers attest the reshared keys of its first epoch. The same owner can instead store a context as active at once through mirrorKmsContextAndEpoch, a path written for replica chains that nothing disables on Ethereum. Older contexts remain selectable for public decryption proofs until destroyed. Expected enclave measurements (PCR values) are emitted with a new context and hashed into its anchor, and no contract checks them.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x4b66f6cA0Aeab874d0c1824A92A19384cB7A69B2","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6"]
    }
```

```diff
    contract FHEVMExecutor (eth:0xD82385dADa1ae3E969447f20A3164F6213100e75) [zama/ZamaFHEVMExecutor_v0_6_0] {
    +++ description: FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results. v0.5.0 rejects plaintext scalar operands and trivial-encryption inputs that do not fit their FHE type, checks division by zero in the shared binary-operation path, and adds a checkHandleType view that asserts the type of an initialized handle. v0.6.0 adds the fheMulDiv operation.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x43Bc564dFFcc50610ac78E3D5334328436b8fD8F","eth:0xCe0FC2e05CFff1B719EFF7169f7D80Af770c8EA2"]
    }
```

```diff
    contract ConfidentialWBTCWrapper (eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ConfidentialWETHWrapper (eth:0xda9396b82634Ea99243cE51258B6A5Ae512D4893) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract BbqUSDTDepositBatcher (eth:0xe1Bc291CF6fD71173dB73D58f1b25fC371B9Aa6D) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273","eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50","eth:0xbeeff07d991C04CD640DE9F15C08ba59c4FEDEb7"]
    }
```

```diff
    contract PAPYDepositBatcher (eth:0xe396FD82a7Aa2F89C16505c1AD46e91F3bc7d3b0) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c","eth:0xB344e331A3cDa61D329fb3Cca2Be5942da87c418","eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2"]
    }
```

```diff
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x517BD0E1fbE9dDf828fD139b19CF9F434Da94371"]
    }
```

```diff
    contract Safe (eth:0xE53e32a669357Ab0360103d8f294812B914AF9e4) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract FAUSDeRedeemBatcher (eth:0xE7761e3864b077728cafE4E18e9c8C23B6F896D0) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x32401B9fb79065Bc15949DE0BD43927492f02F0C","eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6","eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2"]
    }
```

```diff
    contract ConfidentialUSDCWrapper (eth:0xe978F22157048E5DB8E5d07971376e86671672B2) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract Staking (KMS) (eth:0xe9b176CCaA8840DC3b3567bb83e2cD2a6c36F4Ab) [zama/ProtocolStaking] {
    +++ description: Staking contract that escrows ZAMA, issues non-transferable staked voting tokens, and mints protocol rewards to eligible stakers at a configurable reward rate.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0xABb3D8698401d955B2342c0487C5e5b5F50f5620","eth:0xeaBD906bE5E72F1a7949c8DC5E7Fb047Db7E7EAE"]
    }
```

```diff
    contract ConfidentialAUSDWrapper (eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ConfidentialTokenWrappersRegistry (eth:0xeb5015fF021DB115aCe010f23F55C2591059bBA0) [zama/ConfidentialTokenWrappersRegistry] {
    +++ description: Registry for Zama confidential token wrappers.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0xA989D32d7348e0Da8145C6282E839dfC4DB8954f"]
    }
```

```diff
    contract ConfidentialRe7coUSDCWrapper (eth:0xeFA9c986810E848aB3284dE7D19884E3096CC0E0) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x901F8942346f7AB3a01F6D7613119Bca447Bb030","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xc5FE47D6C6fED00b8407a97C3B76E6758586ECEA","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract KMSGeneration (eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa) [zama/ZamaKMSGeneration_v0_2_0] {
    +++ description: Orchestrates FHE key and CRS generation on the Ethereum host chain, taking over the workflows removed from the Gateway KMSGeneration in v0.5.0. The ACL owner triggers and aborts generations; KMS node transaction senders registered in ProtocolConfig submit EIP-712-signed responses that activate a key or CRS once the ProtocolConfig key-generation threshold is reached. v0.2.0 binds each request to the current KMS context and epoch and lists the completed key and CRS ids.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x206372734469676573742c627974657320657874","eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4","eth:0xa31991Fb9123C0f836c45b03D2724D00641b95e6","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6"]
    }
```

```diff
    contract RoxUSDCyRedeemBatcher (eth:0xf18Ad9F94a7EA994FdCbC5fD5C5Da326a341d8a8) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f","eth:0xE0181090c22579B6A217f1522cbf8c9f1F0C1965","eth:0xe978F22157048E5DB8E5d07971376e86671672B2"]
    }
```

```diff
    contract ConfidentialArmcWBTCWrapper (eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract ArmUSDTpDepositBatcher (eth:0xFb21951F291E742f24aB4F5c0c11e7BC8864142A) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A","eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50","eth:0xBf29043164660C60A2a72Cd15FFe2304e87B6838"]
    }
```

```diff
    contract BbqUSDTRedeemBatcher (eth:0xFc659Fa98AC62970cAe2C594Be32fe4F8b844Ea3) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273","eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50","eth:0xbeeff07d991C04CD640DE9F15C08ba59c4FEDEb7"]
    }
```

```diff
    contract ConfidentialNvHOMEWrapper (eth:0xFcAbd11434e98cEDB57e4B3416189f600A509E2E) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14e609595474874Dd6b6128376E336EfADfdBE37","eth:0x50157CFfD6bBFA2DECe204a89ec419c23ef5755D","eth:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","eth:0x89420269f61e4db00545cd99da0aEcA7fF0912f9","eth:0x901F8942346f7AB3a01F6D7613119Bca447Bb030","eth:0x92C920834Ec8941d2C77D188936E1f7A6f49c127","eth:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","eth:0xCD1D89E311bce4C8DEa9a0857a0c9A4E153D4041","eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","eth:0xD99Cb9Fc3c42c87f2A4A12e8Fd60318d6bDdf985","eth:0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A","eth:0xc5FE47D6C6fED00b8407a97C3B76E6758586ECEA","eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","eth:0xe3a9105a3a932253A70F126eb1E3b589C643dD24","eth:0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D"]
    }
```

```diff
    contract BbqTGBPDepositBatcher (eth:0xfD899e481C7349d107005feFb1d19F33923b481A) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$bytecodeAddresses:
+        ["eth:0xBA4cFF6ED6F7Cb2A58776dECa4E984b498446762","eth:0xa873750ccBafD5ec7Dd13bfD5237d7129832eDD9","eth:0xbeeffABcd0dB09589Dd21854aa760C52aB4bf04F"]
    }
```

```diff
    contract MultichainACL (zama:0x055d9FD50a612A9027716ec8db663E7D68562468) [zama/MultichainACL] {
    +++ description: Gateway-side ACL mirror that records coprocessor consensus for host-chain public decryption permissions, account handle allowances, and delegated user-decryption access. For Ethereum, it mirrors ACL events emitted by the L1 ACL contract registered in GatewayConfig.
      values.$adminProvenance:
+        "zero"
    }
```

```diff
    contract Decryption (zama:0x0f6024a97684f7d90ddb0fAAD79cB15F2C888D24) [zama/Decryption_v0_6_0] {
    +++ description: Gateway contract that orchestrates public and user decryption requests and checks committed ciphertext material. Each request pins a KMS context at request time (explicitly through extraData or the then-current context) and rejects unknown or destroyed contexts; responses must reference the pinned context. Requests recorded before v0.5.0 fall back to the context declared by each response. KMS nodes enforce host-chain ACL state offchain, and Ethereum KMSVerifier verifies public results against this contract's EIP-712 domain. v0.6.0 adds a unified user decryption request that covers direct and delegated access: the contract checks its format and no signature, and leaves the signature and ACL checks to the KMS nodes.
      values.$adminProvenance:
+        "zero"
    }
```

```diff
    contract KMSGeneration (zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3) [zama/KMSGeneration_v0_5_0] {
    +++ description: View-only gateway contract retaining historical queries for previously generated FHE keys and CRS materials. All state-changing key-generation, CRS-generation, PRSS, and key-resharing workflows were removed in v0.5.0 after their move to Ethereum.
      values.$adminProvenance:
+        "zero"
    }
```

```diff
    contract SafeL2 (zama:0x5f0F86BcEad6976711C9B131bCa5D30E767fe2bE) [GnosisSafe] {
    +++ description: Gateway owner Safe. Its LayerZero governance module is outside the Zama Gateway protocol surface covered here.
      values.$safeGuard:
+        "zama:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ProtocolPayment (zama:0x7E179E45E5fe0a21015Be25185363B4F2F2F7e89) [zama/ProtocolPayment] {
    +++ description: Gateway fee contract that charges ZAMA fees for encrypted input verification, public decryption, and user decryption requests, then forwards the collected fees to the configured fee burner sender.
      values.$adminProvenance:
+        "zero"
    }
```

```diff
    contract InputVerification (zama:0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287) [zama/InputVerification_v0_5_0] {
    +++ description: Gateway contract that receives encrypted input verification requests from registered and enabled host chains, collects coprocessor responses, and emits a threshold-signed attestation once coprocessor consensus is reached. Since v0.5.0, if GatewayConfig designates a priority coprocessor, that coprocessor's single response finalizes verification or rejection and the attestation carries only its signature. Ethereum InputVerifier verifies attestations against this contract's EIP-712 domain.
      values.$adminProvenance:
+        "zero"
    }
```

```diff
    contract CiphertextCommits (zama:0xd82cF70FC102028cd01acB87D0E107780ae4F41F) [zama/CiphertextCommits_v0_5_0] {
    +++ description: Gateway contract that stores ciphertext and SNS ciphertext digests after coprocessor consensus, allowing decryption requests to reference committed ciphertext material. Digests referencing unregistered or disabled host chains are rejected. Since v0.5.0, if GatewayConfig designates a priority coprocessor, that coprocessor's single submission commits the material on its own.
      values.$adminProvenance:
+        "zero"
    }
```

```diff
    contract GatewayConfig (zama:0xDE537Be194777A56f8B19d14079E6a78249390ab) [zama/GatewayConfig_v0_7_0] {
    +++ description: Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; the owner can create new contexts, retune the thresholds of any live context, and destroy non-current contexts, which immediately invalidates them for decryption. Registered host chains can be disabled, re-enabled, or removed by the owner. Since v0.7.0 the owner can designate a priority coprocessor transaction sender whose single response finalizes coprocessor consensus in InputVerification and CiphertextCommits, making the coprocessor majority threshold inert, and coprocessor set and threshold updates are applied live without pausing InputVerification.
      values.$adminProvenance:
+        "ownerFallback"
    }
```

Generated with discovered.json: 0x1d0f3778bd5808335981f1284e453bb348c12526

# Diff at Thu, 10 Dec 2026 07:10:09 GMT:

- id: 8981c8c4
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4fc000e3d52eb449886a8e879adf49c23ee71455 block: 1796203565
- current timestamp: 1796886520

## Description

Two pausers leave both the ACL and the Gateway pauser sets, the EOA 0x0270…4fDD and a 1/2 Safe, so 15 remain in each. ZamaGovMultisigA replaces two of its members and stays 9/17.

## Watched changes

```diff
    EOA (eth:0x6681101780Fb503591535B36bB3F15781f01EAAF) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xbBfE1680b4a63ED05f7F80CE330BED7C992A586C","description":"pause the ACL.","role":".pausers","via":[{"address":"eth:0xE53e32a669357Ab0360103d8f294812B914AF9e4"}]}]
    }
```

```diff
    contract PauserSet (eth:0xbBfE1680b4a63ED05f7F80CE330BED7C992A586C) [zama/ZamaPauserSet] {
    +++ description: Maintains the pauser account set used in pause-control checks.
+++ description: Accounts that can pause the ACL, reconstructed from AddPauser and RemovePauser events.
+++ severity: HIGH
      values.pausers.8:
-        "eth:0x0270e7cE4DAaF4809652804D74d4f05133d74fDD"
+++ description: Accounts that can pause the ACL, reconstructed from AddPauser and RemovePauser events.
+++ severity: HIGH
      values.pausers.9:
-        "eth:0xE53e32a669357Ab0360103d8f294812B914AF9e4"
    }
```

```diff
    EOA (eth:0xBdBA7b00A4b2dd3d3382a4217e82C5930791E2aA) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xbBfE1680b4a63ED05f7F80CE330BED7C992A586C","description":"pause the ACL.","role":".pausers","via":[{"address":"eth:0xE53e32a669357Ab0360103d8f294812B914AF9e4"}]}]
    }
```

```diff
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.10:
-        "eth:0x8edFb885a32C72aF32943D4db13D319181d18CB8"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.11:
-        "eth:0x705380c013c13B4ce62338ab1F012036BAC802b3"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.15:
+        "eth:0x8eE4A30A4F75484549fBf84092986173b0202a0a"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.16:
+        "eth:0x7D4627Ed0479786c606200E79d68802022E4dFfe"
    }
```

```diff
    contract Safe (eth:0xE53e32a669357Ab0360103d8f294812B914AF9e4) [GnosisSafe] {
    +++ description: None
      directlyReceivedPermissions:
-        [{"permission":"interact","from":"eth:0xbBfE1680b4a63ED05f7F80CE330BED7C992A586C","description":"pause the ACL.","role":".pausers"}]
    }
```

```diff
    contract GatewayPauserSet (zama:0x571ecb596fCc5c840DA35CbeCA175580db50ac1b) [zama/GatewayPauserSet] {
    +++ description: Maintains the set of accounts allowed to pause gateway contracts. The set is managed by the GatewayConfig owner.
+++ description: Accounts that can pause the gateway workflow contracts, reconstructed from AddPauser and RemovePauser events.
+++ severity: HIGH
      values.pausers.8:
-        "zama:0x0270e7cE4DAaF4809652804D74d4f05133d74fDD"
+++ description: Accounts that can pause the gateway workflow contracts, reconstructed from AddPauser and RemovePauser events.
+++ severity: HIGH
      values.pausers.9:
-        "zama:0xE53e32a669357Ab0360103d8f294812B914AF9e4"
    }
```

Generated with discovered.json: 0x0924fb03568727f732e84566745c48a796a25322

# Diff at Mon, 07 Dec 2026 10:12:27 GMT:

- id: 54f1fa19
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796203565
- current timestamp: 1796203565

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796203565 (main branch discovery), not current.

```diff
    contract RoxcUSDCDepositBatcher (eth:0x084fd3a517D6DaE1f8E3E5481b65107fd7e5eEc1) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract PendleUSDCDepositBatcher (eth:0x1B731EC615165094Ec4d695b0a1c8eE31366Cf84) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialSteakUSDTWrapper (eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ArmUSDCpRedeemBatcher (eth:0x2B5eB25dA24dcd00A825487c60401F9736091006) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract RoxUSDCyDepositBatcher (eth:0x2dEAFB36F3B118d434CDE4708e8350eae918724d) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialArmUSDCpWrapper (eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract BbqTGBPRedeemBatcher (eth:0x2FB51a8fe20D9cc830b9CA5251f8d845eb5BAAa7) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ZamaDeFiGovCore (eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C) [zama/GovCore] {
    +++ description: Aragon governance contract that stores permissions and executes action batches for whoever holds its execute permission.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract BbqUSDCDepositBatcher (eth:0x321C9AaB1390100f6e7fE1735a928ec0F16252f0) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract SteakcUSDCDepositBatcherV1 (eth:0x324EA89FD3784036673BfE6Ffee2334A088F40Cc) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ZamaDeFiMultisig (eth:0x37c8bfa303f173350eefCB6D4a995E68FFbdF3FD) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialBridge (eth:0x38Ee554f5D9018e802814fD3A1EAF0BE904537C7) [zama/ConfidentialBridge] {
    +++ description: LayerZero application that moves ciphertext handles between FHEVM host chains. A sender needs ACL rights on every handle it sends, and the receiving bridge derives new handles on its chain. The bridge holds no tokens and exchanges messages only with the peers its owner sets. Its owner is always the ACL owner.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract SteakcUSDCRedeemBatcher (eth:0x3a906d6509EB4171Ee9fC71D083fb1638BaF083D) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract HCULimit (eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2) [zama/ZamaHCULimit_v0_5_0] {
    +++ description: Tracks and enforces per-transaction and per-block homomorphic computation unit limits for FHEVM operation requests. v0.3.0 adds pricing for the fheSum and fheIsIn operations. v0.5.0 adds a computation allowlist: while it is activated, FHE operations revert for callers that are not listed.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract RoxcUSDCRedeemBatcher (eth:0x43e8f7B280B19637d2A7e3008657282AaF2C0E4b) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SteakcUSDCRedeemBatcherV2 (eth:0x4Ad6368aD783644F1BB780F0A0F00cD77ca06400) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialYzPRVTWrapper (eth:0x4Ee9f7127989cACE1929217190C098b7499e8d4E) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ArmUSDCsRedeemBatcher (eth:0x4f555b54842E609bA62843E0Ab4Ff184A436772e) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialRoxUSDCyWrapper (eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialBbqUSDCWrapper (eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract PAPYRedeemBatcher (eth:0x52FfC3Aa2372D42d1cB413C0E36659ffF1e58EC1) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialArmUSDTpWrapper (eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialSteakcUSDCWrapper (eth:0x66Bf74E96900D1a19c7070D939D124f2F565C458) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Safe (eth:0x69E55790880d0ABa56E48Ee1f7fc3834b0F5c223) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SteakcUSDCDepositBatcherV2 (eth:0x6e05F3bE50c7890Ba10B30e9492b20683d5cC707) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Staking (Coprocessor) (eth:0x7147485b892158f2B875f7aC5Ea48A9937C66AE8) [zama/ProtocolStaking] {
    +++ description: Staking contract that escrows ZAMA, issues non-transferable staked voting tokens, and mints protocol rewards to eligible stakers at a configurable reward rate.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialSatcUSDCWrapper (eth:0x724E28b71C689B005fC245E047487a892c68bDB2) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ArmUSDTsDepositBatcher (eth:0x7320830992a924e6D2f3D3E9A74fbd103E9A20AE) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract SteakUSDTDepositBatcher (eth:0x737F4558c0cC7C29b56dd13c34B68e967C91E399) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialXAUTWrapper (eth:0x73cc9aF9d6BEFdb3c3fAf8a5E8c05Cb95FdaEEf1) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialFAUSDeWrapper (eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract KMSVerifier (eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03) [zama/ZamaKMSVerifier_v0_4_0] {
    +++ description: Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Since v0.3.0 it is a stateless proof checker: KMS signer sets and thresholds are read from the ProtocolConfig contract, and confidential token wrappers accept a decrypted value when it is signed by the threshold of the current or any explicitly selected non-destroyed KMS context. v0.4.0 also accepts proofs whose extra data names a key epoch beside the KMS context.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialArmUSDCsWrapper (eth:0x77F8207ee451441336538bA07a2F425780dED8DB) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ArmUSDTsRedeemBatcher (eth:0x79e621c35B93329bbB6F06D9635981B9a5f4a255) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract SteakUSDTRedeemBatcher (eth:0x7Afb2CD6D41C379e3d8B46f206346b63A67F4d43) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract BbqUSDCRedeemBatcher (eth:0x807C367dA7B9228643b06390e199E33ccA7Cc533) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialBbqUSDTWrapper (eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialZAMAWrapper (eth:0x80CB147Fd86dC6dEe3Eee7e4Cee33d1397d98071) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ArmcWBTCRedeemBatcher (eth:0x83540Af3adFc4d3133139D57D4BAB17828902F05) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialBRONWrapper (eth:0x85dE671c3bec1aDeD752c3Cea943521181C826bc) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ArmUSDCsDepositBatcher (eth:0x87356ade88315aed3aC61B42caCC3a263730B1BD) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialPENDLEWrapper (eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Safe (eth:0x8c0E2c46F96756C49DBd6723F4C57a03a254B4B0) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract ConfidentialSwap (eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01) [zama/ConfidentialSwap] {
    +++ description: Request-for-quote protocol for swaps between confidential tokens. A maker escrows an encrypted intent that hides the real order among candidate orders, whitelisted market makers quote every candidate in a sealed-bid auction, and the revealed winner settles within the settlement window or the maker reclaims the escrow.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract SteakcUSDCRedeemBatcherV1 (eth:0x96Cd3Faa7483783Ac2Eb715f6333361500F1eec9) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Safe (eth:0x97E18544e156724E4076945F10c288ecBBC94e54) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract ArmUSDTpRedeemBatcher (eth:0x99384d982399a9D890873E402EC04DEE7dad8737) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialPAPYWrapper (eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract SteakcUSDCDepositBatcher (eth:0xA07c00A3b955B805B3Ea76b086f95a3e793715D5) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialFcUSDTWrapper (eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialPPLUSWrapper (eth:0xa7B2F4C31e71E4cD95e457EcbBaF4F7710AE3D2C) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialTGBPWrapper (eth:0xa873750ccBafD5ec7Dd13bfD5237d7129832eDD9) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ArmcWBTCDepositBatcher (eth:0xAC82e75FBA31122c1FEb575ebc371aA2EF78604D) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialUSDTWrapper (eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract FAUSDeDepositBatcher (eth:0xae09d50C6B6E91D9FBE50D168eA6567759e930f8) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialRoxcUSDCWrapper (eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ZamaGovCore (eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3) [zama/GovCore] {
    +++ description: Aragon governance contract that stores permissions and executes action batches for whoever holds its execute permission.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialPendleUSDCWrapper (eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialBbqTGBPWrapper (eth:0xBA4cFF6ED6F7Cb2A58776dECa4E984b498446762) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialArmUSDTsWrapper (eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ZamaGovMultisigB (eth:0xBc860b6a4C860C5424B84A056E53ACFb2C99a38F) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract FcUSDTDepositBatcher (eth:0xbEbee65445dAD2F31628ADd14535fd0B3fC915b4) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialNOPALWrapper (eth:0xBf8E1DBD6564dccCCB81A23438a92794E129ECFf) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ACL (eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6) [zama/ZamaACL_v0_5_0] {
    +++ description: Ethereum host-chain access-control registry for encrypted handles, storing handle allowances and delegation state for ciphertext references. Its public-decryption and user-delegation events are mirrored into the Gateway MultichainACL by coprocessor consensus. Since v0.4.0 users can delegate user decryption of their handles across all app contracts at once via a wildcard delegation. Since v0.5.0 the ConfidentialBridge can grant transient access to handles like the FHEVMExecutor, and an account can record a cutoff that invalidates its earlier decryption signatures, which no contract here reads.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialEEARNWrapper (eth:0xCB3435eB17c3E78c79DF5896462fb85DFe640cd5) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract InputVerifier (eth:0xCe0FC2e05CFff1B719EFF7169f7D80Af770c8EA2) [zama/ZamaInputVerifier] {
    +++ description: Ethereum host-chain verifier for encrypted input attestations produced by the Zama Gateway InputVerification contract. The FHEVMExecutor calls it before accepting user-provided ciphertext handles.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ArmUSDCpDepositBatcher (eth:0xd26F1546e7aFD5881F132967637957416802865A) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract FcUSDTRedeemBatcher (eth:0xd2f3f554F995c12e2BfE5E155397cB6272643744) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract PendleUSDCRedeemBatcher (eth:0xD671b562fdecE574da12295D1680F6a7a0af2963) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ProtocolConfig (eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4) [zama/ZamaProtocolConfig_v0_2_0] {
    +++ description: Ethereum host-chain registry of KMS node sets, per-context thresholds, and context lifecycle, introduced in the v0.3.0 KMSVerifier upgrade. A KMS context snapshots node transaction senders and signers; the four per-context thresholds (public decryption, user decryption, key generation, MPC) can be retuned by the ACL owner for any live context, including the current one. Since v0.2.0 a context the ACL owner defines starts pending: it activates only after all of its own node transaction senders and n - t transaction senders of the previous committee confirm it, and all of its signers attest the reshared keys of its first epoch. The same owner can instead store a context as active at once through mirrorKmsContextAndEpoch, a path written for replica chains that nothing disables on Ethereum. Older contexts remain selectable for public decryption proofs until destroyed. Expected enclave measurements (PCR values) are emitted with a new context and hashed into its anchor, and no contract checks them.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract FHEVMExecutor (eth:0xD82385dADa1ae3E969447f20A3164F6213100e75) [zama/ZamaFHEVMExecutor_v0_6_0] {
    +++ description: FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results. v0.5.0 rejects plaintext scalar operands and trivial-encryption inputs that do not fit their FHE type, checks division by zero in the shared binary-operation path, and adds a checkHandleType view that asserts the type of an initialized handle. v0.6.0 adds the fheMulDiv operation.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialWBTCWrapper (eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialWETHWrapper (eth:0xda9396b82634Ea99243cE51258B6A5Ae512D4893) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract BbqUSDTDepositBatcher (eth:0xe1Bc291CF6fD71173dB73D58f1b25fC371B9Aa6D) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract PAPYDepositBatcher (eth:0xe396FD82a7Aa2F89C16505c1AD46e91F3bc7d3b0) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Safe (eth:0xE53e32a669357Ab0360103d8f294812B914AF9e4) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract FAUSDeRedeemBatcher (eth:0xE7761e3864b077728cafE4E18e9c8C23B6F896D0) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialUSDCWrapper (eth:0xe978F22157048E5DB8E5d07971376e86671672B2) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Staking (KMS) (eth:0xe9b176CCaA8840DC3b3567bb83e2cD2a6c36F4Ab) [zama/ProtocolStaking] {
    +++ description: Staking contract that escrows ZAMA, issues non-transferable staked voting tokens, and mints protocol rewards to eligible stakers at a configurable reward rate.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialAUSDWrapper (eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialTokenWrappersRegistry (eth:0xeb5015fF021DB115aCe010f23F55C2591059bBA0) [zama/ConfidentialTokenWrappersRegistry] {
    +++ description: Registry for Zama confidential token wrappers.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialRe7coUSDCWrapper (eth:0xeFA9c986810E848aB3284dE7D19884E3096CC0E0) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract KMSGeneration (eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa) [zama/ZamaKMSGeneration_v0_2_0] {
    +++ description: Orchestrates FHE key and CRS generation on the Ethereum host chain, taking over the workflows removed from the Gateway KMSGeneration in v0.5.0. The ACL owner triggers and aborts generations; KMS node transaction senders registered in ProtocolConfig submit EIP-712-signed responses that activate a key or CRS once the ProtocolConfig key-generation threshold is reached. v0.2.0 binds each request to the current KMS context and epoch and lists the completed key and CRS ids.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract RoxUSDCyRedeemBatcher (eth:0xf18Ad9F94a7EA994FdCbC5fD5C5Da326a341d8a8) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialArmcWBTCWrapper (eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ArmUSDTpDepositBatcher (eth:0xFb21951F291E742f24aB4F5c0c11e7BC8864142A) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract BbqUSDTRedeemBatcher (eth:0xFc659Fa98AC62970cAe2C594Be32fe4F8b844Ea3) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ConfidentialNvHOMEWrapper (eth:0xFcAbd11434e98cEDB57e4B3416189f600A509E2E) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract BbqTGBPDepositBatcher (eth:0xfD899e481C7349d107005feFb1d19F33923b481A) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.$precompilesIncomplete:
+        true
    }
```

Generated with discovered.json: 0xe07e3bb15b7aa2aa866292c65ca8ff1dffa96bd9

# Diff at Wed, 02 Dec 2026 09:34:40 GMT:

- id: c5b17dd1
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5a6cfda5ab8c010d6fe41223924a00b802db133b block: 1795689399
- current timestamp: 1796203565

## Description

The Gateway registers BNB Chain (chain id 56) as a third host chain, so the same KMS serves it. ConfidentialSwap's only market maker EOA delegates to MetaMask's EIP7702StatelessDeleGator 1.3.0. The two GnosisSafes with a new member are spam-tagged and unrelated.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x0653A0Cc6D1Bca2d33dC5278cFEfEE7Cb2d764e7"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
    }
```

```diff
    contract Safe (eth:0x8c0E2c46F96756C49DBd6723F4C57a03a254B4B0) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x3F4b64Ddd8B2f5B3B0c7ba0f688D47f8Fb13A605"
      values.multisigThreshold:
-        "2 of 4 (50%)"
+        "2 of 5 (40%)"
    }
```

```diff
    EOA (eth:0xD87298Dde09403C68fF5c1FFa2aE02704CF930fe) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      sourceHashes:
+        ["0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"]
      values:
+        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0xD87298Dde09403C68fF5c1FFa2aE02704CF930fe","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0x453a77b4f2a960fc023491780a7e261b19f544175efb54278e7c77c888c70542","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

```diff
    contract GatewayConfig (zama:0xDE537Be194777A56f8B19d14079E6a78249390ab) [zama/GatewayConfig_v0_7_0] {
    +++ description: Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; the owner can create new contexts, retune the thresholds of any live context, and destroy non-current contexts, which immediately invalidates them for decryption. Registered host chains can be disabled, re-enabled, or removed by the owner. Since v0.7.0 the owner can designate a priority coprocessor transaction sender whose single response finalizes coprocessor consensus in InputVerification and CiphertextCommits, making the coprocessor majority threshold inert, and coprocessor set and threshold updates are applied live without pausing InputVerification.
+++ description: Registered host chains and their host-chain FHEVMExecutor and ACL endpoints. Returned addresses belong to the listed host chain, not to the gateway chain; Ethereum entries are exposed as formatted cross-chain references in ethereumHostChains.
      values.getHostChains.2:
+        {"chainId":56,"fhevmExecutorAddress":"zama:0x2bD8708Aab9DE5D65f52E351893878e4D6a0db25","aclAddress":"zama:0xf54F39596A0CADd7b6f3611053e710CC334f5bc9","name":"bsc","website":"https://bscscan.com"}
    }
```

Generated with discovered.json: 0x9a1672987221c0dab8978ce198970bdda1e0070e

# Diff at Thu, 26 Nov 2026 12:05:46 GMT:

- id: cc1c9768
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@912cb81998ff20b8298548771e7587b7b99263a6 block: 1794986224
- current timestamp: 1795689399

## Description

Protocol upgrade of 2026-11-25, on Ethereum and the Gateway:

- ProtocolConfig v0.2.0: a KMS context the ACL owner defines now starts pending. It activates after all of its nodes and 9 of the 13 previous transaction senders confirm it and its signers attest the reshared keys. The ACL owner can still store a context as active at once through `mirrorKmsContextAndEpoch`. Expected PCR values are emitted per context and no contract checks them. Thresholds and the 13 signers are unchanged. [diff](https://disco.l2beat.com/diff/eth:0x25c76298Fb4d15bFADce4798519a7B37ac0076E7/eth:0x4b66f6cA0Aeab874d0c1824A92A19384cB7A69B2)
- KMSVerifier v0.4.0 and KMSGeneration v0.2.0: proofs and requests can name a key epoch beside the context. [KMSVerifier](https://disco.l2beat.com/diff/eth:0x390683dEa46a61786f4F0807bf3559038Cf43Fa4/eth:0x920E494Dda62C2e07fdc23434c6B5084C218da43), [KMSGeneration](https://disco.l2beat.com/diff/eth:0x5DD95e97287672b5d86dd3a427E855099E5AC940/eth:0xa31991Fb9123C0f836c45b03D2724D00641b95e6)
- ACL v0.5.0: the new ConfidentialBridge can grant transient access to handles, and accounts can record a cutoff for their earlier decryption signatures. [diff](https://disco.l2beat.com/diff/eth:0x9A017e0ba4c19A325D5a89f5dd2112e605E85418/eth:0x2E198C41b17D421F02506193110Da50EC181776e)
- HCULimit v0.5.0: a computation allowlist the ACL owner can switch on, currently off. [diff](https://disco.l2beat.com/diff/eth:0x69A91389006443448d8E90Fd84B6bDF5ae253837/eth:0xE1d75FC9dA3a7d11a32a4FE2Ac94fBFD8335d8B9)
- FHEVMExecutor v0.6.0: adds the fheMulDiv operation. [diff](https://disco.l2beat.com/diff/eth:0x0675c7BFA34aF170C49e6590A2cBf845c3029d7B/eth:0x43Bc564dFFcc50610ac78E3D5334328436b8fD8F)
- Decryption v0.6.0 on the Gateway: adds a unified user decryption request whose signature the contract does not check. [diff](https://disco.l2beat.com/diff/zama:0x86F8e9626cCff3f2eB3dA248F33DfF43531DBFD8/zama:0x00546fC6d6467704B749760D9bDc1b24881cbbF9)
- ConfidentialBridge v0.1.0 is new: a LayerZero application for ciphertext handles, owned by the ACL owner, with no peer set.

Governance: all vault batchers moved from ZamaDeFiGovCore to ZamaGovCore on 2026-11-23. ZamaGovMultisigB and ZamaDeFiMultisig replaced their six members with the same six new addresses.

## Watched changes

```diff
    contract RoxcUSDCDepositBatcher (eth:0x084fd3a517D6DaE1f8E3E5481b65107fd7e5eEc1) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract PendleUSDCDepositBatcher (eth:0x1B731EC615165094Ec4d695b0a1c8eE31366Cf84) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ArmUSDCpRedeemBatcher (eth:0x2B5eB25dA24dcd00A825487c60401F9736091006) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract RoxUSDCyDepositBatcher (eth:0x2dEAFB36F3B118d434CDE4708e8350eae918724d) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract BbqTGBPRedeemBatcher (eth:0x2FB51a8fe20D9cc830b9CA5251f8d845eb5BAAa7) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ZamaDeFiGovCore (eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C) [zama/GovCore] {
    +++ description: Aragon governance contract that stores permissions and executes action batches for whoever holds its execute permission.
      directlyReceivedPermissions.0:
-        {"permission":"interact","from":"eth:0x084fd3a517D6DaE1f8E3E5481b65107fd7e5eEc1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.1:
-        {"permission":"interact","from":"eth:0x1B731EC615165094Ec4d695b0a1c8eE31366Cf84","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.2:
-        {"permission":"interact","from":"eth:0x2B5eB25dA24dcd00A825487c60401F9736091006","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.3:
-        {"permission":"interact","from":"eth:0x2dEAFB36F3B118d434CDE4708e8350eae918724d","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.4:
-        {"permission":"interact","from":"eth:0x2FB51a8fe20D9cc830b9CA5251f8d845eb5BAAa7","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.8:
-        {"permission":"interact","from":"eth:0x321C9AaB1390100f6e7fE1735a928ec0F16252f0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.9:
-        {"permission":"interact","from":"eth:0x324EA89FD3784036673BfE6Ffee2334A088F40Cc","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.10:
-        {"permission":"interact","from":"eth:0x3a906d6509EB4171Ee9fC71D083fb1638BaF083D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.11:
-        {"permission":"interact","from":"eth:0x43e8f7B280B19637d2A7e3008657282AaF2C0E4b","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.12:
-        {"permission":"interact","from":"eth:0x4Ad6368aD783644F1BB780F0A0F00cD77ca06400","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.13:
-        {"permission":"interact","from":"eth:0x4f555b54842E609bA62843E0Ab4Ff184A436772e","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.14:
-        {"permission":"interact","from":"eth:0x52FfC3Aa2372D42d1cB413C0E36659ffF1e58EC1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.15:
-        {"permission":"interact","from":"eth:0x6e05F3bE50c7890Ba10B30e9492b20683d5cC707","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.16:
-        {"permission":"interact","from":"eth:0x7320830992a924e6D2f3D3E9A74fbd103E9A20AE","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.17:
-        {"permission":"interact","from":"eth:0x737F4558c0cC7C29b56dd13c34B68e967C91E399","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.18:
-        {"permission":"interact","from":"eth:0x79e621c35B93329bbB6F06D9635981B9a5f4a255","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.19:
-        {"permission":"interact","from":"eth:0x7Afb2CD6D41C379e3d8B46f206346b63A67F4d43","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.20:
-        {"permission":"interact","from":"eth:0x807C367dA7B9228643b06390e199E33ccA7Cc533","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.21:
-        {"permission":"interact","from":"eth:0x83540Af3adFc4d3133139D57D4BAB17828902F05","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.22:
-        {"permission":"interact","from":"eth:0x87356ade88315aed3aC61B42caCC3a263730B1BD","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.25:
-        {"permission":"interact","from":"eth:0x96Cd3Faa7483783Ac2Eb715f6333361500F1eec9","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.26:
-        {"permission":"interact","from":"eth:0x99384d982399a9D890873E402EC04DEE7dad8737","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.27:
-        {"permission":"interact","from":"eth:0xA07c00A3b955B805B3Ea76b086f95a3e793715D5","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.28:
-        {"permission":"interact","from":"eth:0xAC82e75FBA31122c1FEb575ebc371aA2EF78604D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.29:
-        {"permission":"interact","from":"eth:0xae09d50C6B6E91D9FBE50D168eA6567759e930f8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.30:
-        {"permission":"interact","from":"eth:0xbEbee65445dAD2F31628ADd14535fd0B3fC915b4","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.31:
-        {"permission":"interact","from":"eth:0xd26F1546e7aFD5881F132967637957416802865A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.32:
-        {"permission":"interact","from":"eth:0xd2f3f554F995c12e2BfE5E155397cB6272643744","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.33:
-        {"permission":"interact","from":"eth:0xD671b562fdecE574da12295D1680F6a7a0af2963","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.34:
-        {"permission":"interact","from":"eth:0xe1Bc291CF6fD71173dB73D58f1b25fC371B9Aa6D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.35:
-        {"permission":"interact","from":"eth:0xe396FD82a7Aa2F89C16505c1AD46e91F3bc7d3b0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.36:
-        {"permission":"interact","from":"eth:0xE7761e3864b077728cafE4E18e9c8C23B6F896D0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.37:
-        {"permission":"interact","from":"eth:0xf18Ad9F94a7EA994FdCbC5fD5C5Da326a341d8a8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.38:
-        {"permission":"interact","from":"eth:0xFb21951F291E742f24aB4F5c0c11e7BC8864142A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.39:
-        {"permission":"interact","from":"eth:0xFc659Fa98AC62970cAe2C594Be32fe4F8b844Ea3","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.40:
-        {"permission":"interact","from":"eth:0xfD899e481C7349d107005feFb1d19F33923b481A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
    }
```

```diff
    contract BbqUSDCDepositBatcher (eth:0x321C9AaB1390100f6e7fE1735a928ec0F16252f0) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract SteakcUSDCDepositBatcherV1 (eth:0x324EA89FD3784036673BfE6Ffee2334A088F40Cc) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ZamaDeFiMultisig (eth:0x37c8bfa303f173350eefCB6D4a995E68FFbdF3FD) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.0:
-        "eth:0x9b828219ad863491eb9b5225aE2d133eEDEa9B71"
+        "eth:0x9D8A92198b295eB9b19d299E81a784E94eF19C89"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.1:
-        "eth:0xf299Cd189498D7d0F0FfACd4DdC94166f614fBBE"
+        "eth:0x9223C23Be793Ac415af60c58E97a4A03f479112c"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.2:
-        "eth:0x6dd470B50BbC1Ec03bf2B13B30c7d864F2025874"
+        "eth:0x9ce6896A192CD969dd96FE548a24B156C078b5Cf"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.3:
-        "eth:0x8edFb885a32C72aF32943D4db13D319181d18CB8"
+        "eth:0xA689839d1F59aAE1c312eF3C68E5756562c34Ea2"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.4:
-        "eth:0x705380c013c13B4ce62338ab1F012036BAC802b3"
+        "eth:0x8eE4A30A4F75484549fBf84092986173b0202a0a"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.5:
-        "eth:0x8aA8D71520d88a1Ed2B4257348134b94e00A9978"
+        "eth:0x7D4627Ed0479786c606200E79d68802022E4dFfe"
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x084fd3a517D6DaE1f8E3E5481b65107fd7e5eEc1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0x1B731EC615165094Ec4d695b0a1c8eE31366Cf84","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0x2B5eB25dA24dcd00A825487c60401F9736091006","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.3:
-        {"permission":"interact","from":"eth:0x2dEAFB36F3B118d434CDE4708e8350eae918724d","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.4:
-        {"permission":"interact","from":"eth:0x2FB51a8fe20D9cc830b9CA5251f8d845eb5BAAa7","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.10:
-        {"permission":"interact","from":"eth:0x321C9AaB1390100f6e7fE1735a928ec0F16252f0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.11:
-        {"permission":"interact","from":"eth:0x324EA89FD3784036673BfE6Ffee2334A088F40Cc","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.12:
-        {"permission":"interact","from":"eth:0x3a906d6509EB4171Ee9fC71D083fb1638BaF083D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.13:
-        {"permission":"interact","from":"eth:0x43e8f7B280B19637d2A7e3008657282AaF2C0E4b","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.14:
-        {"permission":"interact","from":"eth:0x4Ad6368aD783644F1BB780F0A0F00cD77ca06400","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.15:
-        {"permission":"interact","from":"eth:0x4f555b54842E609bA62843E0Ab4Ff184A436772e","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.16:
-        {"permission":"interact","from":"eth:0x52FfC3Aa2372D42d1cB413C0E36659ffF1e58EC1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.17:
-        {"permission":"interact","from":"eth:0x6e05F3bE50c7890Ba10B30e9492b20683d5cC707","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.18:
-        {"permission":"interact","from":"eth:0x7320830992a924e6D2f3D3E9A74fbd103E9A20AE","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.19:
-        {"permission":"interact","from":"eth:0x737F4558c0cC7C29b56dd13c34B68e967C91E399","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.20:
-        {"permission":"interact","from":"eth:0x79e621c35B93329bbB6F06D9635981B9a5f4a255","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.21:
-        {"permission":"interact","from":"eth:0x7Afb2CD6D41C379e3d8B46f206346b63A67F4d43","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.22:
-        {"permission":"interact","from":"eth:0x807C367dA7B9228643b06390e199E33ccA7Cc533","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.23:
-        {"permission":"interact","from":"eth:0x83540Af3adFc4d3133139D57D4BAB17828902F05","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.24:
-        {"permission":"interact","from":"eth:0x87356ade88315aed3aC61B42caCC3a263730B1BD","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.27:
-        {"permission":"interact","from":"eth:0x96Cd3Faa7483783Ac2Eb715f6333361500F1eec9","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.28:
-        {"permission":"interact","from":"eth:0x99384d982399a9D890873E402EC04DEE7dad8737","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.29:
-        {"permission":"interact","from":"eth:0xA07c00A3b955B805B3Ea76b086f95a3e793715D5","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.30:
-        {"permission":"interact","from":"eth:0xAC82e75FBA31122c1FEb575ebc371aA2EF78604D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.31:
-        {"permission":"interact","from":"eth:0xae09d50C6B6E91D9FBE50D168eA6567759e930f8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.32:
-        {"permission":"interact","from":"eth:0xbEbee65445dAD2F31628ADd14535fd0B3fC915b4","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.33:
-        {"permission":"interact","from":"eth:0xd26F1546e7aFD5881F132967637957416802865A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.34:
-        {"permission":"interact","from":"eth:0xd2f3f554F995c12e2BfE5E155397cB6272643744","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.35:
-        {"permission":"interact","from":"eth:0xD671b562fdecE574da12295D1680F6a7a0af2963","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.36:
-        {"permission":"interact","from":"eth:0xe1Bc291CF6fD71173dB73D58f1b25fC371B9Aa6D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.37:
-        {"permission":"interact","from":"eth:0xe396FD82a7Aa2F89C16505c1AD46e91F3bc7d3b0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.38:
-        {"permission":"interact","from":"eth:0xE7761e3864b077728cafE4E18e9c8C23B6F896D0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.39:
-        {"permission":"interact","from":"eth:0xf18Ad9F94a7EA994FdCbC5fD5C5Da326a341d8a8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.40:
-        {"permission":"interact","from":"eth:0xFb21951F291E742f24aB4F5c0c11e7BC8864142A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.41:
-        {"permission":"interact","from":"eth:0xFc659Fa98AC62970cAe2C594Be32fe4F8b844Ea3","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
      receivedPermissions.42:
-        {"permission":"interact","from":"eth:0xfD899e481C7349d107005feFb1d19F33923b481A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"}]}
    }
```

```diff
    contract SteakcUSDCRedeemBatcher (eth:0x3a906d6509EB4171Ee9fC71D083fb1638BaF083D) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract HCULimit (eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2) [zama/ZamaHCULimit_v0_5_0] {
    +++ description: Tracks and enforces per-transaction and per-block homomorphic computation unit limits for FHEVM operation requests. v0.3.0 adds pricing for the fheSum and fheIsIn operations. v0.5.0 adds a computation allowlist: while it is activated, FHE operations revert for callers that are not listed.
      template:
-        "zama/ZamaHCULimit_v0_3_0"
+        "zama/ZamaHCULimit_v0_5_0"
      sourceHashes.1:
-        "0x7ca7880da7a551111a41d9a1673890e2a6c1dd27c3cdf51a82f893b410b2d038"
+        "0x697a097274b09ff2e554fc12f989e73903702c3ca3b1be81421e573e057173f8"
      description:
-        "Tracks and enforces per-transaction and per-block homomorphic computation unit limits for FHEVM operation requests. v0.3.0 adds pricing for the fheSum and fheIsIn operations."
+        "Tracks and enforces per-transaction and per-block homomorphic computation unit limits for FHEVM operation requests. v0.3.0 adds pricing for the fheSum and fheIsIn operations. v0.5.0 adds a computation allowlist: while it is activated, FHE operations revert for callers that are not listed."
      values.$implementation:
-        "eth:0x69A91389006443448d8E90Fd84B6bDF5ae253837"
+        "eth:0xE1d75FC9dA3a7d11a32a4FE2Ac94fBFD8335d8B9"
      values.$pastUpgrades.4:
+        ["2026-11-25T17:46:59.000Z","0xd89e2d7a3ac00675c42cc5cdcb2197470eac4865e55382eff1285f0c1fcf0c97",["eth:0xE1d75FC9dA3a7d11a32a4FE2Ac94fBFD8335d8B9"]]
      values.$upgradeCount:
-        4
+        5
      values.getVersion:
-        "HCULimit v0.3.0"
+        "HCULimit v0.5.0"
+++ description: Callers on the computation allowlist. While the allowlist is activated, only they can request FHE operations.
+++ severity: HIGH
      values.allowlist:
+        []
+++ description: Accounts the ACL owner appointed to add callers to the computation allowlist, each until its deadline (Unix seconds). An expired grant stays listed until it is removed.
+++ severity: HIGH
      values.allowlisters:
+        []
+++ description: Whether the computation allowlist is enforced. While true, FHE operations revert for callers the ACL owner or an allowlister has not listed.
+++ severity: HIGH
      values.isAllowlistActivated:
+        false
      fieldMeta.isAllowlistActivated:
+        {"severity":"HIGH","description":"Whether the computation allowlist is enforced. While true, FHE operations revert for callers the ACL owner or an allowlister has not listed.","type":"RISK_PARAMETER"}
      fieldMeta.allowlisters:
+        {"severity":"HIGH","description":"Accounts the ACL owner appointed to add callers to the computation allowlist, each until its deadline (Unix seconds). An expired grant stays listed until it is removed.","type":"PERMISSION"}
      fieldMeta.allowlist:
+        {"severity":"HIGH","description":"Callers on the computation allowlist. While the allowlist is activated, only they can request FHE operations.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x69A91389006443448d8E90Fd84B6bDF5ae253837:
-        "HCULimit"
      implementationNames.eth:0xE1d75FC9dA3a7d11a32a4FE2Ac94fBFD8335d8B9:
+        "HCULimit"
    }
```

```diff
    contract RoxcUSDCRedeemBatcher (eth:0x43e8f7B280B19637d2A7e3008657282AaF2C0E4b) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract SteakcUSDCRedeemBatcherV2 (eth:0x4Ad6368aD783644F1BB780F0A0F00cD77ca06400) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ArmUSDCsRedeemBatcher (eth:0x4f555b54842E609bA62843E0Ab4Ff184A436772e) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract PAPYRedeemBatcher (eth:0x52FfC3Aa2372D42d1cB413C0E36659ffF1e58EC1) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract Safe (eth:0x69E55790880d0ABa56E48Ee1f7fc3834b0F5c223) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x30B8A70bede994f141E704B198F57f73e5E06531"
      values.multisigThreshold:
-        "2 of 5 (40%)"
+        "2 of 6 (33%)"
    }
```

```diff
    contract SteakcUSDCDepositBatcherV2 (eth:0x6e05F3bE50c7890Ba10B30e9492b20683d5cC707) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ArmUSDTsDepositBatcher (eth:0x7320830992a924e6D2f3D3E9A74fbd103E9A20AE) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract SteakUSDTDepositBatcher (eth:0x737F4558c0cC7C29b56dd13c34B68e967C91E399) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract KMSVerifier (eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03) [zama/ZamaKMSVerifier_v0_4_0] {
    +++ description: Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Since v0.3.0 it is a stateless proof checker: KMS signer sets and thresholds are read from the ProtocolConfig contract, and confidential token wrappers accept a decrypted value when it is signed by the threshold of the current or any explicitly selected non-destroyed KMS context. v0.4.0 also accepts proofs whose extra data names a key epoch beside the KMS context.
      template:
-        "zama/ZamaKMSVerifier_v0_3_0"
+        "zama/ZamaKMSVerifier_v0_4_0"
      sourceHashes.1:
-        "0x83222b4971c6b79adbd52cb7d500d84b7d2d59886f828b6a1cdc128dcd2bb9d1"
+        "0xaee30d0900a704554229bb1b08b221f997c7a8f98e21b927a354a80b16454ac3"
      description:
-        "Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Since v0.3.0 it is a stateless proof checker: KMS signer sets and thresholds are read from the ProtocolConfig contract, and confidential token wrappers accept a decrypted value when it is signed by the threshold of the current or any explicitly selected non-destroyed KMS context."
+        "Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Since v0.3.0 it is a stateless proof checker: KMS signer sets and thresholds are read from the ProtocolConfig contract, and confidential token wrappers accept a decrypted value when it is signed by the threshold of the current or any explicitly selected non-destroyed KMS context. v0.4.0 also accepts proofs whose extra data names a key epoch beside the KMS context."
      values.$implementation:
-        "eth:0x390683dEa46a61786f4F0807bf3559038Cf43Fa4"
+        "eth:0x920E494Dda62C2e07fdc23434c6B5084C218da43"
      values.$pastUpgrades.4:
+        ["2026-11-25T17:46:59.000Z","0xd89e2d7a3ac00675c42cc5cdcb2197470eac4865e55382eff1285f0c1fcf0c97",["eth:0x920E494Dda62C2e07fdc23434c6B5084C218da43"]]
      values.$upgradeCount:
-        4
+        5
      values.getVersion:
-        "KMSVerifier v0.3.0"
+        "KMSVerifier v0.4.0"
      values.getProtocolConfigAddress:
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
      implementationNames.eth:0x390683dEa46a61786f4F0807bf3559038Cf43Fa4:
-        "KMSVerifier"
      implementationNames.eth:0x920E494Dda62C2e07fdc23434c6B5084C218da43:
+        "KMSVerifier"
    }
```

```diff
    contract ArmUSDTsRedeemBatcher (eth:0x79e621c35B93329bbB6F06D9635981B9a5f4a255) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract SteakUSDTRedeemBatcher (eth:0x7Afb2CD6D41C379e3d8B46f206346b63A67F4d43) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract BbqUSDCRedeemBatcher (eth:0x807C367dA7B9228643b06390e199E33ccA7Cc533) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ArmcWBTCRedeemBatcher (eth:0x83540Af3adFc4d3133139D57D4BAB17828902F05) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ArmUSDCsDepositBatcher (eth:0x87356ade88315aed3aC61B42caCC3a263730B1BD) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract SteakcUSDCRedeemBatcherV1 (eth:0x96Cd3Faa7483783Ac2Eb715f6333361500F1eec9) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ArmUSDTpRedeemBatcher (eth:0x99384d982399a9D890873E402EC04DEE7dad8737) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract SteakcUSDCDepositBatcher (eth:0xA07c00A3b955B805B3Ea76b086f95a3e793715D5) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ArmcWBTCDepositBatcher (eth:0xAC82e75FBA31122c1FEb575ebc371aA2EF78604D) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract FAUSDeDepositBatcher (eth:0xae09d50C6B6E91D9FBE50D168eA6567759e930f8) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ZamaGovCore (eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3) [zama/GovCore] {
    +++ description: Aragon governance contract that stores permissions and executes action batches for whoever holds its execute permission.
      directlyReceivedPermissions.0:
+        {"permission":"interact","from":"eth:0x084fd3a517D6DaE1f8E3E5481b65107fd7e5eEc1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x1B731EC615165094Ec4d695b0a1c8eE31366Cf84","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0x2B5eB25dA24dcd00A825487c60401F9736091006","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.4:
+        {"permission":"interact","from":"eth:0x2dEAFB36F3B118d434CDE4708e8350eae918724d","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.6:
+        {"permission":"interact","from":"eth:0x2FB51a8fe20D9cc830b9CA5251f8d845eb5BAAa7","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.7:
+        {"permission":"interact","from":"eth:0x321C9AaB1390100f6e7fE1735a928ec0F16252f0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.8:
+        {"permission":"interact","from":"eth:0x324EA89FD3784036673BfE6Ffee2334A088F40Cc","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.9:
+        {"permission":"interact","from":"eth:0x38Ee554f5D9018e802814fD3A1EAF0BE904537C7","description":"set the peer bridge and chain id of each destination, point the LayerZero delegate that configures message libraries and verifiers, and assign a cleartext value to a handle that arrived over the bridge.","role":".owner"}
      directlyReceivedPermissions.10:
+        {"permission":"interact","from":"eth:0x3a906d6509EB4171Ee9fC71D083fb1638BaF083D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.11:
+        {"permission":"interact","from":"eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2","description":"change the per-block and per-transaction HCU limits, manage callers that bypass the per-block limit, activate the computation allowlist, appoint time-limited allowlisters and remove allowlisted callers.","role":".aclOwner"}
      directlyReceivedPermissions.12:
+        {"permission":"interact","from":"eth:0x43e8f7B280B19637d2A7e3008657282AaF2C0E4b","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.2.role:
-        ".aclOwner"
+        ".owner"
      directlyReceivedPermissions.2.description:
-        "change the per-block and per-transaction HCU limits and manage callers that bypass the per-block limit."
+        "pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit."
      directlyReceivedPermissions.2.from:
-        "eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2"
+        "eth:0x4Ad6368aD783644F1BB780F0A0F00cD77ca06400"
      directlyReceivedPermissions.15:
+        {"permission":"interact","from":"eth:0x4f555b54842E609bA62843E0Ab4Ff184A436772e","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.18:
+        {"permission":"interact","from":"eth:0x52FfC3Aa2372D42d1cB413C0E36659ffF1e58EC1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.21:
+        {"permission":"interact","from":"eth:0x6e05F3bE50c7890Ba10B30e9492b20683d5cC707","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.25:
+        {"permission":"interact","from":"eth:0x7320830992a924e6D2f3D3E9A74fbd103E9A20AE","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.26:
+        {"permission":"interact","from":"eth:0x737F4558c0cC7C29b56dd13c34B68e967C91E399","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.30:
+        {"permission":"interact","from":"eth:0x79e621c35B93329bbB6F06D9635981B9a5f4a255","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.31:
+        {"permission":"interact","from":"eth:0x7Afb2CD6D41C379e3d8B46f206346b63A67F4d43","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.32:
+        {"permission":"interact","from":"eth:0x807C367dA7B9228643b06390e199E33ccA7Cc533","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.35:
+        {"permission":"interact","from":"eth:0x83540Af3adFc4d3133139D57D4BAB17828902F05","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.37:
+        {"permission":"interact","from":"eth:0x87356ade88315aed3aC61B42caCC3a263730B1BD","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.39:
+        {"permission":"interact","from":"eth:0x96Cd3Faa7483783Ac2Eb715f6333361500F1eec9","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.40:
+        {"permission":"interact","from":"eth:0x99384d982399a9D890873E402EC04DEE7dad8737","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.42:
+        {"permission":"interact","from":"eth:0xA07c00A3b955B805B3Ea76b086f95a3e793715D5","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.46:
+        {"permission":"interact","from":"eth:0xAC82e75FBA31122c1FEb575ebc371aA2EF78604D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.48:
+        {"permission":"interact","from":"eth:0xae09d50C6B6E91D9FBE50D168eA6567759e930f8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.57:
+        {"permission":"interact","from":"eth:0xbEbee65445dAD2F31628ADd14535fd0B3fC915b4","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.62:
+        {"permission":"interact","from":"eth:0xd26F1546e7aFD5881F132967637957416802865A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.63:
+        {"permission":"interact","from":"eth:0xd2f3f554F995c12e2BfE5E155397cB6272643744","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.64:
+        {"permission":"interact","from":"eth:0xD671b562fdecE574da12295D1680F6a7a0af2963","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.35.description:
-        "create KMS contexts with arbitrary node sets and thresholds that immediately become the default verifier authority, destroy non-current contexts, and retune the per-context thresholds (public decryption, user decryption, key generation, MPC) of any live context including the current one. A malicious context or lowered threshold can attest an inflated unwrap amount and drain pooled wrapper backing."
+        "define a KMS context with an arbitrary node set and thresholds, which activates once its nodes and a quorum of the previous committee confirm it, or store one as active at once through mirrorKmsContextAndEpoch. Start a resharing epoch, destroy non-current contexts and epochs, and retune the per-context thresholds (public decryption, user decryption, key generation, MPC) of any live context including the current one. A malicious context or lowered threshold can attest an inflated unwrap amount and drain pooled wrapper backing."
      directlyReceivedPermissions.68:
+        {"permission":"interact","from":"eth:0xe1Bc291CF6fD71173dB73D58f1b25fC371B9Aa6D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.69:
+        {"permission":"interact","from":"eth:0xe396FD82a7Aa2F89C16505c1AD46e91F3bc7d3b0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.70:
+        {"permission":"interact","from":"eth:0xE7761e3864b077728cafE4E18e9c8C23B6F896D0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.78:
+        {"permission":"interact","from":"eth:0xf18Ad9F94a7EA994FdCbC5fD5C5Da326a341d8a8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.80:
+        {"permission":"interact","from":"eth:0xFb21951F291E742f24aB4F5c0c11e7BC8864142A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.81:
+        {"permission":"interact","from":"eth:0xFc659Fa98AC62970cAe2C594Be32fe4F8b844Ea3","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.83:
+        {"permission":"interact","from":"eth:0xfD899e481C7349d107005feFb1d19F33923b481A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"}
      directlyReceivedPermissions.86:
+        {"permission":"upgrade","from":"eth:0x38Ee554f5D9018e802814fD3A1EAF0BE904537C7","role":"admin"}
    }
```

```diff
    contract ZamaGovMultisigB (eth:0xBc860b6a4C860C5424B84A056E53ACFb2C99a38F) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.0:
-        "eth:0x9b828219ad863491eb9b5225aE2d133eEDEa9B71"
+        "eth:0x9D8A92198b295eB9b19d299E81a784E94eF19C89"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.1:
-        "eth:0xf299Cd189498D7d0F0FfACd4DdC94166f614fBBE"
+        "eth:0x9223C23Be793Ac415af60c58E97a4A03f479112c"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.2:
-        "eth:0x6dd470B50BbC1Ec03bf2B13B30c7d864F2025874"
+        "eth:0x9ce6896A192CD969dd96FE548a24B156C078b5Cf"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.3:
-        "eth:0x8edFb885a32C72aF32943D4db13D319181d18CB8"
+        "eth:0xA689839d1F59aAE1c312eF3C68E5756562c34Ea2"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.4:
-        "eth:0x705380c013c13B4ce62338ab1F012036BAC802b3"
+        "eth:0x8eE4A30A4F75484549fBf84092986173b0202a0a"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.5:
-        "eth:0x8aA8D71520d88a1Ed2B4257348134b94e00A9978"
+        "eth:0x7D4627Ed0479786c606200E79d68802022E4dFfe"
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x084fd3a517D6DaE1f8E3E5481b65107fd7e5eEc1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x1B731EC615165094Ec4d695b0a1c8eE31366Cf84","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x2B5eB25dA24dcd00A825487c60401F9736091006","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x2dEAFB36F3B118d434CDE4708e8350eae918724d","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0x2FB51a8fe20D9cc830b9CA5251f8d845eb5BAAa7","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0x321C9AaB1390100f6e7fE1735a928ec0F16252f0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0x324EA89FD3784036673BfE6Ffee2334A088F40Cc","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.9:
+        {"permission":"interact","from":"eth:0x38Ee554f5D9018e802814fD3A1EAF0BE904537C7","description":"set the peer bridge and chain id of each destination, point the LayerZero delegate that configures message libraries and verifiers, and assign a cleartext value to a handle that arrived over the bridge.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.10:
+        {"permission":"interact","from":"eth:0x3a906d6509EB4171Ee9fC71D083fb1638BaF083D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.11:
+        {"permission":"interact","from":"eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2","description":"change the per-block and per-transaction HCU limits, manage callers that bypass the per-block limit, activate the computation allowlist, appoint time-limited allowlisters and remove allowlisted callers.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0x43e8f7B280B19637d2A7e3008657282AaF2C0E4b","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.2.role:
-        ".aclOwner"
+        ".owner"
      receivedPermissions.2.description:
-        "change the per-block and per-transaction HCU limits and manage callers that bypass the per-block limit."
+        "pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit."
      receivedPermissions.2.from:
-        "eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2"
+        "eth:0x4Ad6368aD783644F1BB780F0A0F00cD77ca06400"
      receivedPermissions.15:
+        {"permission":"interact","from":"eth:0x4f555b54842E609bA62843E0Ab4Ff184A436772e","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.18:
+        {"permission":"interact","from":"eth:0x52FfC3Aa2372D42d1cB413C0E36659ffF1e58EC1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.21:
+        {"permission":"interact","from":"eth:0x6e05F3bE50c7890Ba10B30e9492b20683d5cC707","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.25:
+        {"permission":"interact","from":"eth:0x7320830992a924e6D2f3D3E9A74fbd103E9A20AE","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.26:
+        {"permission":"interact","from":"eth:0x737F4558c0cC7C29b56dd13c34B68e967C91E399","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.30:
+        {"permission":"interact","from":"eth:0x79e621c35B93329bbB6F06D9635981B9a5f4a255","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.31:
+        {"permission":"interact","from":"eth:0x7Afb2CD6D41C379e3d8B46f206346b63A67F4d43","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.32:
+        {"permission":"interact","from":"eth:0x807C367dA7B9228643b06390e199E33ccA7Cc533","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.35:
+        {"permission":"interact","from":"eth:0x83540Af3adFc4d3133139D57D4BAB17828902F05","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.37:
+        {"permission":"interact","from":"eth:0x87356ade88315aed3aC61B42caCC3a263730B1BD","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.39:
+        {"permission":"interact","from":"eth:0x96Cd3Faa7483783Ac2Eb715f6333361500F1eec9","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.40:
+        {"permission":"interact","from":"eth:0x99384d982399a9D890873E402EC04DEE7dad8737","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.42:
+        {"permission":"interact","from":"eth:0xA07c00A3b955B805B3Ea76b086f95a3e793715D5","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.46:
+        {"permission":"interact","from":"eth:0xAC82e75FBA31122c1FEb575ebc371aA2EF78604D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.48:
+        {"permission":"interact","from":"eth:0xae09d50C6B6E91D9FBE50D168eA6567759e930f8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.59:
+        {"permission":"interact","from":"eth:0xbEbee65445dAD2F31628ADd14535fd0B3fC915b4","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.64:
+        {"permission":"interact","from":"eth:0xd26F1546e7aFD5881F132967637957416802865A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.65:
+        {"permission":"interact","from":"eth:0xd2f3f554F995c12e2BfE5E155397cB6272643744","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.66:
+        {"permission":"interact","from":"eth:0xD671b562fdecE574da12295D1680F6a7a0af2963","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.37.description:
-        "create KMS contexts with arbitrary node sets and thresholds that immediately become the default verifier authority, destroy non-current contexts, and retune the per-context thresholds (public decryption, user decryption, key generation, MPC) of any live context including the current one. A malicious context or lowered threshold can attest an inflated unwrap amount and drain pooled wrapper backing."
+        "define a KMS context with an arbitrary node set and thresholds, which activates once its nodes and a quorum of the previous committee confirm it, or store one as active at once through mirrorKmsContextAndEpoch. Start a resharing epoch, destroy non-current contexts and epochs, and retune the per-context thresholds (public decryption, user decryption, key generation, MPC) of any live context including the current one. A malicious context or lowered threshold can attest an inflated unwrap amount and drain pooled wrapper backing."
      receivedPermissions.70:
+        {"permission":"interact","from":"eth:0xe1Bc291CF6fD71173dB73D58f1b25fC371B9Aa6D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.71:
+        {"permission":"interact","from":"eth:0xe396FD82a7Aa2F89C16505c1AD46e91F3bc7d3b0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.72:
+        {"permission":"interact","from":"eth:0xE7761e3864b077728cafE4E18e9c8C23B6F896D0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.80:
+        {"permission":"interact","from":"eth:0xf18Ad9F94a7EA994FdCbC5fD5C5Da326a341d8a8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.82:
+        {"permission":"interact","from":"eth:0xFb21951F291E742f24aB4F5c0c11e7BC8864142A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.83:
+        {"permission":"interact","from":"eth:0xFc659Fa98AC62970cAe2C594Be32fe4F8b844Ea3","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.85:
+        {"permission":"interact","from":"eth:0xfD899e481C7349d107005feFb1d19F33923b481A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.88:
+        {"permission":"upgrade","from":"eth:0x38Ee554f5D9018e802814fD3A1EAF0BE904537C7","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
    }
```

```diff
    contract FcUSDTDepositBatcher (eth:0xbEbee65445dAD2F31628ADd14535fd0B3fC915b4) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ACL (eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6) [zama/ZamaACL_v0_5_0] {
    +++ description: Ethereum host-chain access-control registry for encrypted handles, storing handle allowances and delegation state for ciphertext references. Its public-decryption and user-delegation events are mirrored into the Gateway MultichainACL by coprocessor consensus. Since v0.4.0 users can delegate user decryption of their handles across all app contracts at once via a wildcard delegation. Since v0.5.0 the ConfidentialBridge can grant transient access to handles like the FHEVMExecutor, and an account can record a cutoff that invalidates its earlier decryption signatures, which no contract here reads.
      template:
-        "zama/ZamaACL_v0_4_0"
+        "zama/ZamaACL_v0_5_0"
      sourceHashes.1:
-        "0xa69c606dd333427d22d0b664b3c7b39118934dd95a2b7b37c737e37b39bba7e5"
+        "0x537fca985afdfbeae400050861d3fcc291d4b0293f0e29775a5c4acfee986e4d"
      description:
-        "Ethereum host-chain access-control registry for encrypted handles, storing handle allowances and delegation state for ciphertext references. Its public-decryption and user-delegation events are mirrored into the Gateway MultichainACL by coprocessor consensus. Since v0.4.0 users can delegate user decryption of their handles across all app contracts at once via a wildcard delegation."
+        "Ethereum host-chain access-control registry for encrypted handles, storing handle allowances and delegation state for ciphertext references. Its public-decryption and user-delegation events are mirrored into the Gateway MultichainACL by coprocessor consensus. Since v0.4.0 users can delegate user decryption of their handles across all app contracts at once via a wildcard delegation. Since v0.5.0 the ConfidentialBridge can grant transient access to handles like the FHEVMExecutor, and an account can record a cutoff that invalidates its earlier decryption signatures, which no contract here reads."
      values.$implementation:
-        "eth:0x9A017e0ba4c19A325D5a89f5dd2112e605E85418"
+        "eth:0x2E198C41b17D421F02506193110Da50EC181776e"
      values.$pastUpgrades.5:
+        ["2026-11-25T17:46:59.000Z","0xd89e2d7a3ac00675c42cc5cdcb2197470eac4865e55382eff1285f0c1fcf0c97",["eth:0x2E198C41b17D421F02506193110Da50EC181776e"]]
      values.$upgradeCount:
-        5
+        6
      values.getVersion:
-        "ACL v0.4.0"
+        "ACL v0.5.0"
      values.getConfidentialBridgeAddress:
+        "eth:0x38Ee554f5D9018e802814fD3A1EAF0BE904537C7"
      implementationNames.eth:0x9A017e0ba4c19A325D5a89f5dd2112e605E85418:
-        "ACL"
      implementationNames.eth:0x2E198C41b17D421F02506193110Da50EC181776e:
+        "ACL"
    }
```

```diff
    contract ArmUSDCpDepositBatcher (eth:0xd26F1546e7aFD5881F132967637957416802865A) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract FcUSDTRedeemBatcher (eth:0xd2f3f554F995c12e2BfE5E155397cB6272643744) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract PendleUSDCRedeemBatcher (eth:0xD671b562fdecE574da12295D1680F6a7a0af2963) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ProtocolConfig (eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4) [zama/ZamaProtocolConfig_v0_2_0] {
    +++ description: Ethereum host-chain registry of KMS node sets, per-context thresholds, and context lifecycle, introduced in the v0.3.0 KMSVerifier upgrade. A KMS context snapshots node transaction senders and signers; the four per-context thresholds (public decryption, user decryption, key generation, MPC) can be retuned by the ACL owner for any live context, including the current one. Since v0.2.0 a context the ACL owner defines starts pending: it activates only after all of its own node transaction senders and n - t transaction senders of the previous committee confirm it, and all of its signers attest the reshared keys of its first epoch. The same owner can instead store a context as active at once through mirrorKmsContextAndEpoch, a path written for replica chains that nothing disables on Ethereum. Older contexts remain selectable for public decryption proofs until destroyed. Expected enclave measurements (PCR values) are emitted with a new context and hashed into its anchor, and no contract checks them.
      template:
-        "zama/ZamaProtocolConfig"
+        "zama/ZamaProtocolConfig_v0_2_0"
      sourceHashes.1:
-        "0x3ded50e4089de288e1a23ff043bc49ad1ab743d9c4d68dff679355192bc0edbd"
+        "0x5e19a2838d34c5d875805f600102d2ce436e80cf6a64c3f6cda4d5914af0c7a0"
      description:
-        "Ethereum host-chain registry of KMS node sets, per-context thresholds, and context lifecycle, introduced in the v0.3.0 KMSVerifier upgrade. A KMS context snapshots node transaction senders and signers; the four per-context thresholds (public decryption, user decryption, key generation, MPC) can be retuned by the ACL owner for any live context, including the current one. A newly created context becomes current immediately; older contexts remain selectable for public decryption proofs until destroyed."
+        "Ethereum host-chain registry of KMS node sets, per-context thresholds, and context lifecycle, introduced in the v0.3.0 KMSVerifier upgrade. A KMS context snapshots node transaction senders and signers; the four per-context thresholds (public decryption, user decryption, key generation, MPC) can be retuned by the ACL owner for any live context, including the current one. Since v0.2.0 a context the ACL owner defines starts pending: it activates only after all of its own node transaction senders and n - t transaction senders of the previous committee confirm it, and all of its signers attest the reshared keys of its first epoch. The same owner can instead store a context as active at once through mirrorKmsContextAndEpoch, a path written for replica chains that nothing disables on Ethereum. Older contexts remain selectable for public decryption proofs until destroyed. Expected enclave measurements (PCR values) are emitted with a new context and hashed into its anchor, and no contract checks them."
      values.$implementation:
-        "eth:0x25c76298Fb4d15bFADce4798519a7B37ac0076E7"
+        "eth:0x4b66f6cA0Aeab874d0c1824A92A19384cB7A69B2"
      values.$pastUpgrades.2:
+        ["2026-11-25T17:46:59.000Z","0xd89e2d7a3ac00675c42cc5cdcb2197470eac4865e55382eff1285f0c1fcf0c97",["eth:0x4b66f6cA0Aeab874d0c1824A92A19384cB7A69B2"]]
      values.$upgradeCount:
-        2
+        3
      values.createdKmsContexts:
-        []
      values.createdKmsContextSigners:
-        []
      values.createdKmsContextTxSenders:
-        []
      values.getVersion:
-        "ProtocolConfig v0.1.0"
+        "ProtocolConfig v0.2.0"
+++ description: KMS contexts the ACL owner defined through defineNewKmsContextAndEpoch, with the context they replace, their thresholds and software version. A defined context is pending until its nodes and the previous committee's quorum confirm it.
+++ severity: HIGH
      values.definedKmsContexts:
+        [{"contextId":"3166189940082864718613269121331309980362851143201109172953918312716374638593","previousContextId":"3166189940082864718613269121331309980362851143201109172953918312716374638592","thresholds":[7,9,7,4],"softwareVersion":"v0.14.2"}]
+++ description: KMS signers of every context defined through defineNewKmsContextAndEpoch. They stay authorized for proofs that select their context until it is destroyed. The list also keeps the signers of pending and of destroyed contexts, which definedKmsContexts, kmsContextConfirmations and destroyedKmsContexts tell apart.
+++ severity: HIGH
      values.definedKmsContextSigners:
+        ["eth:0xe9f7ecfF21a2e0Ca58eA26ae869FEF38ab49ed6f","eth:0xdC472efa1642D5afB684aAaa546E22FB24AAB965","eth:0xbf05c17BEB0BF2F2c78Cd491A53a148e035279C3","eth:0x915055c5F05C0d88BCdf1e3DfBA18aBD2a18350f","eth:0x41b19EB4585450db79ac03ba9503106EC7895905","eth:0x6e5f02Cd4B33f0Cf4ED5326ac9eE25e5aA8c4921","eth:0x966188a1f697F6A1B5cfA51495DD8A8A7b5CdB8D","eth:0x5d0e7033774dD43eE546D49b72Bd0B561E52f7C8","eth:0xDFc9Dcb3D206AA164770874f36a4B5AD2EE5194f","eth:0x7C5Eeb4D8CED0101799B8Cc212eE874097364F58","eth:0x7C17BE232e5968BDa9516478B798b9E90D013fCC","eth:0x6016DCA5e91e62826e3FEA1Fb0a763602dc1E385","eth:0xB7978e602D2AF68258dA614AF949E014BF0DE0eb"]
+++ description: KMS transaction senders of every context defined through defineNewKmsContextAndEpoch, pending and destroyed contexts included.
      values.definedKmsContextTxSenders:
+        ["eth:0x711EBE8aA590f9C9904ff279239E89dB2eFbC890","eth:0xB4CE988D382425F64c99A352375F72A5f1cf6FFB","eth:0x4eC7200E392B97913cbD6d8160B011406EB019F1","eth:0xEd1D622bd59d657580aBAc65312b40B4B2dA6236","eth:0x74a1E2e87a4026b7B8b5252c747E514159515e9a","eth:0x0e25B8DB74c754C8275C0B219ba2A6CD7c59E31D","eth:0x577Fd21e4BC7D644A4177C4B89146e1Ab394De04","eth:0xbaac6F9DD84bFB303F05B4DE45A88Eec86855BD0","eth:0x43e4c21cf9d24Dc5b4e00031349EC213A2ba8340","eth:0xC105B5933446658D226582f7A112F49a70b54364","eth:0xbcF4943A856497FB2345409D35f4d1eae9A0363E","eth:0xD227C4B573800EdA3bAdA6DAC872E9134E012e6D","eth:0x487e41623b7FeB464ff79F7326DCa791c9a1c5EC"]
      values.getCurrentKmsContextAndEpoch:
+        {"contextId":"3166189940082864718613269121331309980362851143201109172953918312716374638593","epochId":"3618502788666131106986593281521497120414687020801267626233049500247285301249"}
      values.getCurrentKmsContextIdCounter:
+        "3166189940082864718613269121331309980362851143201109172953918312716374638593"
+++ description: Confirmations of a pending KMS context by transaction senders of the previous and of the new committee.
      values.kmsContextConfirmations:
+        []
+++ description: KMS contexts the ACL owner stored as active at once through mirrorKmsContextAndEpoch, without confirmations from any committee, with their node sets.
+++ severity: HIGH
      values.mirroredKmsContexts:
+        []
      fieldMeta.getMpcThreshold.description:
-        "MPC threshold recorded for the current context. The KMS SDK derives its effective MPC threshold from the nodes it knows about instead of reading this value."
+        "MPC fault threshold t recorded for the current context: the number of nodes assumed faulty. A new context needs n - t confirmations from this committee."
      fieldMeta.createdKmsContexts:
-        {"severity":"HIGH","description":"KMS contexts created after the ProtocolConfig migration, reconstructed from NewKmsContext and KmsContextDestroyed events with their node sets and creation thresholds. The context created by initializeFromMigration does not emit this event and is indexed through the live getters and project overrides. Thresholds can be retuned per context after creation.","type":"RISK_PARAMETER"}
      fieldMeta.createdKmsContextSigners:
-        {"severity":"HIGH","description":"KMS signers from contexts created after the ProtocolConfig migration. They remain authorized for public decryption proofs that select their context until the ACL owner destroys that context.","type":"PERMISSION"}
      fieldMeta.createdKmsContextTxSenders:
-        {"description":"KMS transaction senders from contexts created after the ProtocolConfig migration. They remain authorized to submit key- and CRS-generation responses for their context until the ACL owner destroys that context.","type":"PERMISSION"}
      fieldMeta.definedKmsContexts:
+        {"severity":"HIGH","description":"KMS contexts the ACL owner defined through defineNewKmsContextAndEpoch, with the context they replace, their thresholds and software version. A defined context is pending until its nodes and the previous committee's quorum confirm it.","type":"RISK_PARAMETER"}
      fieldMeta.mirroredKmsContexts:
+        {"severity":"HIGH","description":"KMS contexts the ACL owner stored as active at once through mirrorKmsContextAndEpoch, without confirmations from any committee, with their node sets.","type":"RISK_PARAMETER"}
      fieldMeta.definedKmsContextSigners:
+        {"severity":"HIGH","description":"KMS signers of every context defined through defineNewKmsContextAndEpoch. They stay authorized for proofs that select their context until it is destroyed. The list also keeps the signers of pending and of destroyed contexts, which definedKmsContexts, kmsContextConfirmations and destroyedKmsContexts tell apart.","type":"PERMISSION"}
      fieldMeta.definedKmsContextTxSenders:
+        {"description":"KMS transaction senders of every context defined through defineNewKmsContextAndEpoch, pending and destroyed contexts included.","type":"PERMISSION"}
      fieldMeta.kmsContextConfirmations:
+        {"description":"Confirmations of a pending KMS context by transaction senders of the previous and of the new committee.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x25c76298Fb4d15bFADce4798519a7B37ac0076E7:
-        "ProtocolConfig"
      implementationNames.eth:0x4b66f6cA0Aeab874d0c1824A92A19384cB7A69B2:
+        "ProtocolConfig"
    }
```

```diff
    contract FHEVMExecutor (eth:0xD82385dADa1ae3E969447f20A3164F6213100e75) [zama/ZamaFHEVMExecutor_v0_6_0] {
    +++ description: FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results. v0.5.0 rejects plaintext scalar operands and trivial-encryption inputs that do not fit their FHE type, checks division by zero in the shared binary-operation path, and adds a checkHandleType view that asserts the type of an initialized handle. v0.6.0 adds the fheMulDiv operation.
      template:
-        "zama/ZamaFHEVMExecutor_v0_5_0"
+        "zama/ZamaFHEVMExecutor_v0_6_0"
      sourceHashes.1:
-        "0x270ee2b9f564ae13a2f925f057cc5baca30e031fab0362ab7ce086bdd2cd1a01"
+        "0x74c6a6e081ebafb398538c73b3a6d33a34c56303e3af157a8fffd527ef59ece5"
      description:
-        "FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results. v0.5.0 rejects plaintext scalar operands and trivial-encryption inputs that do not fit their FHE type, checks division by zero in the shared binary-operation path, and adds a checkHandleType view that asserts the type of an initialized handle."
+        "FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results. v0.5.0 rejects plaintext scalar operands and trivial-encryption inputs that do not fit their FHE type, checks division by zero in the shared binary-operation path, and adds a checkHandleType view that asserts the type of an initialized handle. v0.6.0 adds the fheMulDiv operation."
      values.$implementation:
-        "eth:0x0675c7BFA34aF170C49e6590A2cBf845c3029d7B"
+        "eth:0x43Bc564dFFcc50610ac78E3D5334328436b8fD8F"
      values.$pastUpgrades.6:
+        ["2026-11-25T17:46:59.000Z","0xd89e2d7a3ac00675c42cc5cdcb2197470eac4865e55382eff1285f0c1fcf0c97",["eth:0x43Bc564dFFcc50610ac78E3D5334328436b8fD8F"]]
      values.$upgradeCount:
-        6
+        7
      values.getVersion:
-        "FHEVMExecutor v0.5.0"
+        "FHEVMExecutor v0.6.0"
      implementationNames.eth:0x0675c7BFA34aF170C49e6590A2cBf845c3029d7B:
-        "FHEVMExecutor"
      implementationNames.eth:0x43Bc564dFFcc50610ac78E3D5334328436b8fD8F:
+        "FHEVMExecutor"
    }
```

```diff
    contract BbqUSDTDepositBatcher (eth:0xe1Bc291CF6fD71173dB73D58f1b25fC371B9Aa6D) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract PAPYDepositBatcher (eth:0xe396FD82a7Aa2F89C16505c1AD46e91F3bc7d3b0) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x084fd3a517D6DaE1f8E3E5481b65107fd7e5eEc1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x1B731EC615165094Ec4d695b0a1c8eE31366Cf84","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x2B5eB25dA24dcd00A825487c60401F9736091006","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x2dEAFB36F3B118d434CDE4708e8350eae918724d","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0x2FB51a8fe20D9cc830b9CA5251f8d845eb5BAAa7","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0x321C9AaB1390100f6e7fE1735a928ec0F16252f0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0x324EA89FD3784036673BfE6Ffee2334A088F40Cc","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.9:
+        {"permission":"interact","from":"eth:0x38Ee554f5D9018e802814fD3A1EAF0BE904537C7","description":"set the peer bridge and chain id of each destination, point the LayerZero delegate that configures message libraries and verifiers, and assign a cleartext value to a handle that arrived over the bridge.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.10:
+        {"permission":"interact","from":"eth:0x3a906d6509EB4171Ee9fC71D083fb1638BaF083D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.11:
+        {"permission":"interact","from":"eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2","description":"change the per-block and per-transaction HCU limits, manage callers that bypass the per-block limit, activate the computation allowlist, appoint time-limited allowlisters and remove allowlisted callers.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0x43e8f7B280B19637d2A7e3008657282AaF2C0E4b","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.2.role:
-        ".aclOwner"
+        ".owner"
      receivedPermissions.2.description:
-        "change the per-block and per-transaction HCU limits and manage callers that bypass the per-block limit."
+        "pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit."
      receivedPermissions.2.from:
-        "eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2"
+        "eth:0x4Ad6368aD783644F1BB780F0A0F00cD77ca06400"
      receivedPermissions.15:
+        {"permission":"interact","from":"eth:0x4f555b54842E609bA62843E0Ab4Ff184A436772e","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.18:
+        {"permission":"interact","from":"eth:0x52FfC3Aa2372D42d1cB413C0E36659ffF1e58EC1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.21:
+        {"permission":"interact","from":"eth:0x6e05F3bE50c7890Ba10B30e9492b20683d5cC707","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.25:
+        {"permission":"interact","from":"eth:0x7320830992a924e6D2f3D3E9A74fbd103E9A20AE","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.26:
+        {"permission":"interact","from":"eth:0x737F4558c0cC7C29b56dd13c34B68e967C91E399","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.30:
+        {"permission":"interact","from":"eth:0x79e621c35B93329bbB6F06D9635981B9a5f4a255","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.31:
+        {"permission":"interact","from":"eth:0x7Afb2CD6D41C379e3d8B46f206346b63A67F4d43","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.32:
+        {"permission":"interact","from":"eth:0x807C367dA7B9228643b06390e199E33ccA7Cc533","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.35:
+        {"permission":"interact","from":"eth:0x83540Af3adFc4d3133139D57D4BAB17828902F05","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.37:
+        {"permission":"interact","from":"eth:0x87356ade88315aed3aC61B42caCC3a263730B1BD","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.39:
+        {"permission":"interact","from":"eth:0x96Cd3Faa7483783Ac2Eb715f6333361500F1eec9","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.40:
+        {"permission":"interact","from":"eth:0x99384d982399a9D890873E402EC04DEE7dad8737","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.42:
+        {"permission":"interact","from":"eth:0xA07c00A3b955B805B3Ea76b086f95a3e793715D5","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.46:
+        {"permission":"interact","from":"eth:0xAC82e75FBA31122c1FEb575ebc371aA2EF78604D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.48:
+        {"permission":"interact","from":"eth:0xae09d50C6B6E91D9FBE50D168eA6567759e930f8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.59:
+        {"permission":"interact","from":"eth:0xbEbee65445dAD2F31628ADd14535fd0B3fC915b4","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.64:
+        {"permission":"interact","from":"eth:0xd26F1546e7aFD5881F132967637957416802865A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.65:
+        {"permission":"interact","from":"eth:0xd2f3f554F995c12e2BfE5E155397cB6272643744","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.66:
+        {"permission":"interact","from":"eth:0xD671b562fdecE574da12295D1680F6a7a0af2963","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.37.description:
-        "create KMS contexts with arbitrary node sets and thresholds that immediately become the default verifier authority, destroy non-current contexts, and retune the per-context thresholds (public decryption, user decryption, key generation, MPC) of any live context including the current one. A malicious context or lowered threshold can attest an inflated unwrap amount and drain pooled wrapper backing."
+        "define a KMS context with an arbitrary node set and thresholds, which activates once its nodes and a quorum of the previous committee confirm it, or store one as active at once through mirrorKmsContextAndEpoch. Start a resharing epoch, destroy non-current contexts and epochs, and retune the per-context thresholds (public decryption, user decryption, key generation, MPC) of any live context including the current one. A malicious context or lowered threshold can attest an inflated unwrap amount and drain pooled wrapper backing."
      receivedPermissions.70:
+        {"permission":"interact","from":"eth:0xe1Bc291CF6fD71173dB73D58f1b25fC371B9Aa6D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.71:
+        {"permission":"interact","from":"eth:0xe396FD82a7Aa2F89C16505c1AD46e91F3bc7d3b0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.72:
+        {"permission":"interact","from":"eth:0xE7761e3864b077728cafE4E18e9c8C23B6F896D0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.80:
+        {"permission":"interact","from":"eth:0xf18Ad9F94a7EA994FdCbC5fD5C5Da326a341d8a8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.82:
+        {"permission":"interact","from":"eth:0xFb21951F291E742f24aB4F5c0c11e7BC8864142A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.83:
+        {"permission":"interact","from":"eth:0xFc659Fa98AC62970cAe2C594Be32fe4F8b844Ea3","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.85:
+        {"permission":"interact","from":"eth:0xfD899e481C7349d107005feFb1d19F33923b481A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.88:
+        {"permission":"upgrade","from":"eth:0x38Ee554f5D9018e802814fD3A1EAF0BE904537C7","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
    }
```

```diff
    contract FAUSDeRedeemBatcher (eth:0xE7761e3864b077728cafE4E18e9c8C23B6F896D0) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract KMSGeneration (eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa) [zama/ZamaKMSGeneration_v0_2_0] {
    +++ description: Orchestrates FHE key and CRS generation on the Ethereum host chain, taking over the workflows removed from the Gateway KMSGeneration in v0.5.0. The ACL owner triggers and aborts generations; KMS node transaction senders registered in ProtocolConfig submit EIP-712-signed responses that activate a key or CRS once the ProtocolConfig key-generation threshold is reached. v0.2.0 binds each request to the current KMS context and epoch and lists the completed key and CRS ids.
      template:
-        "zama/ZamaKMSGeneration"
+        "zama/ZamaKMSGeneration_v0_2_0"
      sourceHashes.1:
-        "0x265ec46d9bb4498caf973d6a60d3cbbe1f3ceff12597fcd3140bdff9e6322f76"
+        "0xa62c2946afeb8337bb47e1d3e949f4ae7938e5dc00bca54bf13a7151eaa48843"
      description:
-        "Orchestrates FHE key and CRS generation on the Ethereum host chain, taking over the workflows removed from the Gateway KMSGeneration in v0.5.0. The ACL owner triggers and aborts generations; KMS node transaction senders registered in ProtocolConfig submit EIP-712-signed responses that activate a key or CRS once the ProtocolConfig key-generation threshold is reached."
+        "Orchestrates FHE key and CRS generation on the Ethereum host chain, taking over the workflows removed from the Gateway KMSGeneration in v0.5.0. The ACL owner triggers and aborts generations; KMS node transaction senders registered in ProtocolConfig submit EIP-712-signed responses that activate a key or CRS once the ProtocolConfig key-generation threshold is reached. v0.2.0 binds each request to the current KMS context and epoch and lists the completed key and CRS ids."
      values.$implementation:
-        "eth:0x5DD95e97287672b5d86dd3a427E855099E5AC940"
+        "eth:0xa31991Fb9123C0f836c45b03D2724D00641b95e6"
      values.$pastUpgrades.2:
+        ["2026-11-25T17:46:59.000Z","0xd89e2d7a3ac00675c42cc5cdcb2197470eac4865e55382eff1285f0c1fcf0c97",["eth:0xa31991Fb9123C0f836c45b03D2724D00641b95e6"]]
      values.$upgradeCount:
-        2
+        3
      values.getVersion:
-        "KMSGeneration v0.1.0"
+        "KMSGeneration v0.2.0"
      values.getCompletedCrsIds:
+        ["2261564242916331941866620800950935700259179388000792266395655937654553313281"]
      values.getCompletedKeyIds:
+        ["1809251394333065553493296640760748560207343510400633813116524750123642650625"]
      values.getKeyInfo:
+        []
      implementationNames.eth:0x5DD95e97287672b5d86dd3a427E855099E5AC940:
-        "KMSGeneration"
      implementationNames.eth:0xa31991Fb9123C0f836c45b03D2724D00641b95e6:
+        "KMSGeneration"
    }
```

```diff
    contract RoxUSDCyRedeemBatcher (eth:0xf18Ad9F94a7EA994FdCbC5fD5C5Da326a341d8a8) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract ArmUSDTpDepositBatcher (eth:0xFb21951F291E742f24aB4F5c0c11e7BC8864142A) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract BbqUSDTRedeemBatcher (eth:0xFc659Fa98AC62970cAe2C594Be32fe4F8b844Ea3) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract BbqTGBPDepositBatcher (eth:0xfD899e481C7349d107005feFb1d19F33923b481A) [zama/VaultBatcherConfidential] {
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
      values.owner:
-        "eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
    }
```

```diff
    contract Decryption (zama:0x0f6024a97684f7d90ddb0fAAD79cB15F2C888D24) [zama/Decryption_v0_6_0] {
    +++ description: Gateway contract that orchestrates public and user decryption requests and checks committed ciphertext material. Each request pins a KMS context at request time (explicitly through extraData or the then-current context) and rejects unknown or destroyed contexts; responses must reference the pinned context. Requests recorded before v0.5.0 fall back to the context declared by each response. KMS nodes enforce host-chain ACL state offchain, and Ethereum KMSVerifier verifies public results against this contract's EIP-712 domain. v0.6.0 adds a unified user decryption request that covers direct and delegated access: the contract checks its format and no signature, and leaves the signature and ACL checks to the KMS nodes.
      template:
-        "zama/Decryption_v0_5_0"
+        "zama/Decryption_v0_6_0"
      sourceHashes.1:
-        "0x1dd2af26cc2be12ff30232e8df9c95ec66fcbc987f40372ad56a9d8f1073260c"
+        "0xac47a87464509a3437e769a57f2c99608d1a580b5c000584d5426ac7094aa435"
      description:
-        "Gateway contract that orchestrates public and user decryption requests and checks committed ciphertext material. Each request pins a KMS context at request time (explicitly through extraData or the then-current context) and rejects unknown or destroyed contexts; responses must reference the pinned context. Requests recorded before v0.5.0 fall back to the context declared by each response. KMS nodes enforce host-chain ACL state offchain, and Ethereum KMSVerifier verifies public results against this contract's EIP-712 domain."
+        "Gateway contract that orchestrates public and user decryption requests and checks committed ciphertext material. Each request pins a KMS context at request time (explicitly through extraData or the then-current context) and rejects unknown or destroyed contexts; responses must reference the pinned context. Requests recorded before v0.5.0 fall back to the context declared by each response. KMS nodes enforce host-chain ACL state offchain, and Ethereum KMSVerifier verifies public results against this contract's EIP-712 domain. v0.6.0 adds a unified user decryption request that covers direct and delegated access: the contract checks its format and no signature, and leaves the signature and ACL checks to the KMS nodes."
      values.$implementation:
-        "zama:0x86F8e9626cCff3f2eB3dA248F33DfF43531DBFD8"
+        "zama:0x00546fC6d6467704B749760D9bDc1b24881cbbF9"
      values.$pastUpgrades.5:
+        ["2026-11-25T13:00:52.000Z","0x8203915da2efde0da3a43518b109671c0d57075873e9edf2431f7a87f8eb8174",["zama:0x00546fC6d6467704B749760D9bDc1b24881cbbF9"]]
      values.$upgradeCount:
-        5
+        6
      values.getVersion:
-        "Decryption v0.5.0"
+        "Decryption v0.6.0"
      implementationNames.zama:0x86F8e9626cCff3f2eB3dA248F33DfF43531DBFD8:
-        "Decryption"
      implementationNames.zama:0x00546fC6d6467704B749760D9bDc1b24881cbbF9:
+        "Decryption"
    }
```

```diff
+   Status: CREATED
    contract ConfidentialBridge (eth:0x38Ee554f5D9018e802814fD3A1EAF0BE904537C7) [zama/ConfidentialBridge]
    +++ description: LayerZero application that moves ciphertext handles between FHEVM host chains. A sender needs ACL rights on every handle it sends, and the receiving bridge derives new handles on its chain. The bridge holds no tokens and exchanges messages only with the peers its owner sets. Its owner is always the ACL owner.
```

## Source code changes

```diff
.../{.flat@1794986224 => .flat}/ACL/ACL.sol        |   92 +-
 .../ConfidentialBridge/ConfidentialBridge.sol      | 7540 ++++++++++++++++++++
 .../.flat/ConfidentialBridge/ERC1967Proxy.p.sol    |  612 ++
 .../Decryption/Decryption.sol                      |  488 +-
 .../FHEVMExecutor/FHEVMExecutor.sol                |  449 +-
 .../HCULimit/HCULimit.sol                          |  266 +-
 .../KMSGeneration.sol                              |  869 ++-
 .../KMSVerifier/KMSVerifier.sol                    |  904 ++-
 .../ProtocolConfig/ProtocolConfig.sol              | 2005 +++++-
 9 files changed, 12735 insertions(+), 490 deletions(-)
```

Generated with discovered.json: 0xbdedd278430ddf132e6cfa83c86216f7c4ce2813

# Diff at Wed, 18 Nov 2026 08:06:43 GMT:

- id: 0f90cb70
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fa80c425ecedcb44587e1b61eab58150a95b0145 block: 1794568091
- current timestamp: 1794986224

## Description

Seven confidential wrappers were registered through ZamaGovMultisigB and ZamaGovCore: cyzPRVT (Yuzu vault share), csatcUSDC and cre7coUSDC (Morpho Vault V2 shares), ceEARN and cPPLUS (Ember vault shares), cnvHOME (Nuva token) and cnOPAL (Nest BoringVault share). ZamaGovCore owns and can upgrade all of them, as with the existing wrappers. None has a denylist selector, an observer or a pauser. Each underlying is controlled by its own issuer or curator, outside Zama governance.

Six run a new ConfidentialWrapper implementation. The wrapper logic is unchanged, it is compiled against newer FHE and OpenZeppelin libraries: https://disco.l2beat.com/diff/eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD/eth:0xc5FE47D6C6fED00b8407a97C3B76E6758586ECEA

cnOPAL runs ConfidentialHooklessWrapper, the same code with the ERC-1363 wrap hook closed. The BoringVault can be made to call any target, so a hook call from it proves no transfer and would mint unbacked cnOPAL: https://disco.l2beat.com/diff/eth:0xc5FE47D6C6fED00b8407a97C3B76E6758586ECEA/eth:0x84B425c6A3089c5f47B62c85F2EcdC48De1751B8

The EOA that deployed the wrappers (eth:0x8384b2C6D263ceB756A88FE342D9Fd9adCD43cC7) also deployed and owns 22 vault batchers for them, 16 of them unpaused. The Yuzu, Ember, Nuva and Nest variants are new code. The existing batchers are owned by ZamaDeFiGovCore.

## Watched changes

```diff
    contract ZamaGovCore (eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3) [zama/GovCore] {
    +++ description: Aragon governance contract that stores permissions and executes action batches for whoever holds its execute permission.
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0x4Ee9f7127989cACE1929217190C098b7499e8d4E","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.10:
+        {"permission":"interact","from":"eth:0x724E28b71C689B005fC245E047487a892c68bDB2","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.20:
+        {"permission":"interact","from":"eth:0xa7B2F4C31e71E4cD95e457EcbBaF4F7710AE3D2C","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.31:
+        {"permission":"interact","from":"eth:0xBf8E1DBD6564dccCCB81A23438a92794E129ECFf","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.33:
+        {"permission":"interact","from":"eth:0xCB3435eB17c3E78c79DF5896462fb85DFe640cd5","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.43:
+        {"permission":"interact","from":"eth:0xeFA9c986810E848aB3284dE7D19884E3096CC0E0","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.46:
+        {"permission":"interact","from":"eth:0xFcAbd11434e98cEDB57e4B3416189f600A509E2E","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.50:
+        {"permission":"upgrade","from":"eth:0x4Ee9f7127989cACE1929217190C098b7499e8d4E","role":"admin"}
      directlyReceivedPermissions.56:
+        {"permission":"upgrade","from":"eth:0x724E28b71C689B005fC245E047487a892c68bDB2","role":"admin"}
      directlyReceivedPermissions.67:
+        {"permission":"upgrade","from":"eth:0xa7B2F4C31e71E4cD95e457EcbBaF4F7710AE3D2C","role":"admin"}
      directlyReceivedPermissions.75:
+        {"permission":"upgrade","from":"eth:0xBf8E1DBD6564dccCCB81A23438a92794E129ECFf","role":"admin"}
      directlyReceivedPermissions.77:
+        {"permission":"upgrade","from":"eth:0xCB3435eB17c3E78c79DF5896462fb85DFe640cd5","role":"admin"}
      directlyReceivedPermissions.87:
+        {"permission":"upgrade","from":"eth:0xeFA9c986810E848aB3284dE7D19884E3096CC0E0","role":"admin"}
      directlyReceivedPermissions.90:
+        {"permission":"upgrade","from":"eth:0xFcAbd11434e98cEDB57e4B3416189f600A509E2E","role":"admin"}
    }
```

```diff
    contract ZamaGovMultisigB (eth:0xBc860b6a4C860C5424B84A056E53ACFb2C99a38F) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x4Ee9f7127989cACE1929217190C098b7499e8d4E","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.10:
+        {"permission":"interact","from":"eth:0x724E28b71C689B005fC245E047487a892c68bDB2","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.20:
+        {"permission":"interact","from":"eth:0xa7B2F4C31e71E4cD95e457EcbBaF4F7710AE3D2C","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.33:
+        {"permission":"interact","from":"eth:0xBf8E1DBD6564dccCCB81A23438a92794E129ECFf","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.35:
+        {"permission":"interact","from":"eth:0xCB3435eB17c3E78c79DF5896462fb85DFe640cd5","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.45:
+        {"permission":"interact","from":"eth:0xeFA9c986810E848aB3284dE7D19884E3096CC0E0","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.48:
+        {"permission":"interact","from":"eth:0xFcAbd11434e98cEDB57e4B3416189f600A509E2E","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.52:
+        {"permission":"upgrade","from":"eth:0x4Ee9f7127989cACE1929217190C098b7499e8d4E","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.58:
+        {"permission":"upgrade","from":"eth:0x724E28b71C689B005fC245E047487a892c68bDB2","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.69:
+        {"permission":"upgrade","from":"eth:0xa7B2F4C31e71E4cD95e457EcbBaF4F7710AE3D2C","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.77:
+        {"permission":"upgrade","from":"eth:0xBf8E1DBD6564dccCCB81A23438a92794E129ECFf","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.79:
+        {"permission":"upgrade","from":"eth:0xCB3435eB17c3E78c79DF5896462fb85DFe640cd5","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.89:
+        {"permission":"upgrade","from":"eth:0xeFA9c986810E848aB3284dE7D19884E3096CC0E0","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.92:
+        {"permission":"upgrade","from":"eth:0xFcAbd11434e98cEDB57e4B3416189f600A509E2E","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
    }
```

```diff
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x4Ee9f7127989cACE1929217190C098b7499e8d4E","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.10:
+        {"permission":"interact","from":"eth:0x724E28b71C689B005fC245E047487a892c68bDB2","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.20:
+        {"permission":"interact","from":"eth:0xa7B2F4C31e71E4cD95e457EcbBaF4F7710AE3D2C","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.33:
+        {"permission":"interact","from":"eth:0xBf8E1DBD6564dccCCB81A23438a92794E129ECFf","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.35:
+        {"permission":"interact","from":"eth:0xCB3435eB17c3E78c79DF5896462fb85DFe640cd5","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.45:
+        {"permission":"interact","from":"eth:0xeFA9c986810E848aB3284dE7D19884E3096CC0E0","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.48:
+        {"permission":"interact","from":"eth:0xFcAbd11434e98cEDB57e4B3416189f600A509E2E","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.52:
+        {"permission":"upgrade","from":"eth:0x4Ee9f7127989cACE1929217190C098b7499e8d4E","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.58:
+        {"permission":"upgrade","from":"eth:0x724E28b71C689B005fC245E047487a892c68bDB2","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.69:
+        {"permission":"upgrade","from":"eth:0xa7B2F4C31e71E4cD95e457EcbBaF4F7710AE3D2C","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.77:
+        {"permission":"upgrade","from":"eth:0xBf8E1DBD6564dccCCB81A23438a92794E129ECFf","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.79:
+        {"permission":"upgrade","from":"eth:0xCB3435eB17c3E78c79DF5896462fb85DFe640cd5","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.89:
+        {"permission":"upgrade","from":"eth:0xeFA9c986810E848aB3284dE7D19884E3096CC0E0","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.92:
+        {"permission":"upgrade","from":"eth:0xFcAbd11434e98cEDB57e4B3416189f600A509E2E","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
    }
```

```diff
    contract ConfidentialTokenWrappersRegistry (eth:0xeb5015fF021DB115aCe010f23F55C2591059bBA0) [zama/ConfidentialTokenWrappersRegistry] {
    +++ description: Registry for Zama confidential token wrappers.
+++ description: Confidential wrappers the registry lists as valid.
      values.confidentialTokens.26:
+        "eth:0x4Ee9f7127989cACE1929217190C098b7499e8d4E"
+++ description: Confidential wrappers the registry lists as valid.
      values.confidentialTokens.27:
+        "eth:0x724E28b71C689B005fC245E047487a892c68bDB2"
+++ description: Confidential wrappers the registry lists as valid.
      values.confidentialTokens.28:
+        "eth:0xCB3435eB17c3E78c79DF5896462fb85DFe640cd5"
+++ description: Confidential wrappers the registry lists as valid.
      values.confidentialTokens.29:
+        "eth:0xa7B2F4C31e71E4cD95e457EcbBaF4F7710AE3D2C"
+++ description: Confidential wrappers the registry lists as valid.
      values.confidentialTokens.30:
+        "eth:0xFcAbd11434e98cEDB57e4B3416189f600A509E2E"
+++ description: Confidential wrappers the registry lists as valid.
      values.confidentialTokens.31:
+        "eth:0xBf8E1DBD6564dccCCB81A23438a92794E129ECFf"
+++ description: Confidential wrappers the registry lists as valid.
      values.confidentialTokens.32:
+        "eth:0xeFA9c986810E848aB3284dE7D19884E3096CC0E0"
      values.getTokenConfidentialTokenPairs.26:
+        {"tokenAddress":"eth:0xC15bBF1Ad6129859628d06115a64581006EC62aC","confidentialTokenAddress":"eth:0x4Ee9f7127989cACE1929217190C098b7499e8d4E","isValid":true}
      values.getTokenConfidentialTokenPairs.27:
+        {"tokenAddress":"eth:0x7F876BF31089A8D13ccF8F1158Ef7bFecA2dDF94","confidentialTokenAddress":"eth:0x724E28b71C689B005fC245E047487a892c68bDB2","isValid":true}
      values.getTokenConfidentialTokenPairs.28:
+        {"tokenAddress":"eth:0x9be9294722f8AAd37b11a9792Be2C782182caFA2","confidentialTokenAddress":"eth:0xCB3435eB17c3E78c79DF5896462fb85DFe640cd5","isValid":true}
      values.getTokenConfidentialTokenPairs.29:
+        {"tokenAddress":"eth:0xbc5d3722376d44f3bC316C6EA61C9Bd553Be8CBe","confidentialTokenAddress":"eth:0xa7B2F4C31e71E4cD95e457EcbBaF4F7710AE3D2C","isValid":true}
      values.getTokenConfidentialTokenPairs.30:
+        {"tokenAddress":"eth:0xdC1C0534109e2dB74fE800c84096547541607859","confidentialTokenAddress":"eth:0xFcAbd11434e98cEDB57e4B3416189f600A509E2E","isValid":true}
      values.getTokenConfidentialTokenPairs.31:
+        {"tokenAddress":"eth:0x119Dd7dAFf816f29D7eE47596ae5E4bdC4299165","confidentialTokenAddress":"eth:0xBf8E1DBD6564dccCCB81A23438a92794E129ECFf","isValid":true}
      values.getTokenConfidentialTokenPairs.32:
+        {"tokenAddress":"eth:0x181E5738D593CE29CcDC91bC562D45da3c480796","confidentialTokenAddress":"eth:0xeFA9c986810E848aB3284dE7D19884E3096CC0E0","isValid":true}
      values.getTokenConfidentialTokenPairsLength:
-        26
+        33
    }
```

```diff
+   Status: CREATED
    contract ConfidentialYzPRVTWrapper (eth:0x4Ee9f7127989cACE1929217190C098b7499e8d4E) [zama/ConfidentialWrapper]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
```

```diff
+   Status: CREATED
    contract ConfidentialSatcUSDCWrapper (eth:0x724E28b71C689B005fC245E047487a892c68bDB2) [zama/ConfidentialWrapper]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
```

```diff
+   Status: CREATED
    contract ConfidentialPPLUSWrapper (eth:0xa7B2F4C31e71E4cD95e457EcbBaF4F7710AE3D2C) [zama/ConfidentialWrapper]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
```

```diff
+   Status: CREATED
    contract ConfidentialNOPALWrapper (eth:0xBf8E1DBD6564dccCCB81A23438a92794E129ECFf) [zama/ConfidentialWrapper]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
```

```diff
+   Status: CREATED
    contract ConfidentialEEARNWrapper (eth:0xCB3435eB17c3E78c79DF5896462fb85DFe640cd5) [zama/ConfidentialWrapper]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
```

```diff
+   Status: CREATED
    contract ConfidentialRe7coUSDCWrapper (eth:0xeFA9c986810E848aB3284dE7D19884E3096CC0E0) [zama/ConfidentialWrapper]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
```

```diff
+   Status: CREATED
    contract ConfidentialNvHOMEWrapper (eth:0xFcAbd11434e98cEDB57e4B3416189f600A509E2E) [zama/ConfidentialWrapper]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
```

## Source code changes

```diff
.../ConfidentialWrapper.sol                        | 16481 ++++++++++++++++++
 .../ConfidentialEEARNWrapper/ERC1967Proxy.p.sol    |   612 +
 .../ConfidentialHooklessWrapper.sol                | 16503 +++++++++++++++++++
 .../ConfidentialNOPALWrapper/ERC1967Proxy.p.sol    |   612 +
 .../ConfidentialWrapper.sol                        | 16481 ++++++++++++++++++
 .../ConfidentialNvHOMEWrapper/ERC1967Proxy.p.sol   |   612 +
 .../ConfidentialWrapper.sol                        | 16481 ++++++++++++++++++
 .../ConfidentialPPLUSWrapper/ERC1967Proxy.p.sol    |   612 +
 .../ConfidentialWrapper.sol                        | 16481 ++++++++++++++++++
 .../ERC1967Proxy.p.sol                             |   612 +
 .../ConfidentialWrapper.sol                        | 16481 ++++++++++++++++++
 .../ConfidentialSatcUSDCWrapper/ERC1967Proxy.p.sol |   612 +
 .../ConfidentialWrapper.sol                        | 16481 ++++++++++++++++++
 .../ConfidentialYzPRVTWrapper/ERC1967Proxy.p.sol   |   612 +
 14 files changed, 119673 insertions(+)
```

Generated with discovered.json: 0xa973615d964b963bd4ad7f8c4dfc26c0c2041bc6

# Diff at Fri, 13 Nov 2026 13:04:21 GMT:

- id: a71e72dd
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ced572b97485e6dc1fc02f958ee2a731593430e block: 1792687253
- current timestamp: 1794568091

## Description

Conduit Multisig 1 removed a member and is 4 of 10.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.8:
-        "eth:0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0x05dc3e97c24bb85006220864b1255c20bd66beee

# Diff at Fri, 23 Oct 2026 12:07:37 GMT:

- id: c10482a4
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@09eddc4e6fa1ed6ed27d777108a2aa65a2432bee block: 1792414872
- current timestamp: 1792687253

## Description

Encrypted inputs now need 3 of 5 coprocessor signatures on Ethereum (was 1 of 1), and the Gateway priority coprocessor is off, so its 3-of-5 majority applies. Discovery now covers ConfidentialSwap, the vault batcher router and 36 vault batchers. ZamaDeFiDAO, a second Aragon DAO contract, and its 3/6 multisig plugin own all of them. The protocol DAO is now named ZamaDAO and clarified as a contract in all refs (so that people do not assume it is decentralized).

## Watched changes

```diff
    contract InputVerifier (eth:0xCe0FC2e05CFff1B719EFF7169f7D80Af770c8EA2) [zama/ZamaInputVerifier] {
    +++ description: Ethereum host-chain verifier for encrypted input attestations produced by the Zama Gateway InputVerification contract. The FHEVMExecutor calls it before accepting user-provided ciphertext handles.
+++ description: Coprocessor signers accepted by InputVerifier. The threshold number of these signers must sign encrypted input bundles for the Gateway InputVerification EIP-712 domain before the FHEVMExecutor accepts the resulting ciphertext handles.
+++ severity: HIGH
      values.getCoprocessorSigners.1:
+        "eth:0x679953d556e71F62673F38EE4775d6E7CCb23E64"
+++ description: Coprocessor signers accepted by InputVerifier. The threshold number of these signers must sign encrypted input bundles for the Gateway InputVerification EIP-712 domain before the FHEVMExecutor accepts the resulting ciphertext handles.
+++ severity: HIGH
      values.getCoprocessorSigners.2:
+        "eth:0xF6ee37de6bDaB31597E90ED70448B92073cD9634"
+++ description: Coprocessor signers accepted by InputVerifier. The threshold number of these signers must sign encrypted input bundles for the Gateway InputVerification EIP-712 domain before the FHEVMExecutor accepts the resulting ciphertext handles.
+++ severity: HIGH
      values.getCoprocessorSigners.3:
+        "eth:0x2e809E897AA8046Ff6e936502b6275F0B8993456"
+++ description: Coprocessor signers accepted by InputVerifier. The threshold number of these signers must sign encrypted input bundles for the Gateway InputVerification EIP-712 domain before the FHEVMExecutor accepts the resulting ciphertext handles.
+++ severity: HIGH
      values.getCoprocessorSigners.4:
+        "eth:0x68EDabe2F16CcC37cB2Bb05F1D1EDad3e1Eecbd7"
+++ description: Minimum number of configured coprocessor signer signatures required to accept an encrypted input bundle.
+++ severity: HIGH
      values.getThreshold:
-        1
+        3
    }
```

```diff
    EOA (eth:0xD87298Dde09403C68fF5c1FFa2aE02704CF930fe) {
    +++ description: None
      sourceHashes:
-        ["0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"]
      proxyType:
-        "EIP7702 EOA"
+        "EOA"
      values:
-        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0xD87298Dde09403C68fF5c1FFa2aE02704CF930fe","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0x453a77b4f2a960fc023491780a7e261b19f544175efb54278e7c77c888c70542","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

```diff
    EOA (zama:0x0000000000000000000000000000000000000000) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"zama:0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287","description":"finalize encrypted input proof verification or rejection in InputVerification alone while priority mode is active.","role":".gatewayPriorityCoprocessorTxSender"}
      receivedPermissions.1:
+        {"permission":"interact","from":"zama:0xd82cF70FC102028cd01acB87D0E107780ae4F41F","description":"commit ciphertext and SNS ciphertext digests to CiphertextCommits alone while priority mode is active.","role":".gatewayPriorityCoprocessorTxSender"}
      receivedPermissions.3:
+        {"permission":"interact","from":"zama:0xDE537Be194777A56f8B19d14079E6a78249390ab","description":"finalize coprocessor consensus alone for encrypted input proofs and ciphertext material commitments while priority mode is active.","role":".getPriorityCoprocessorTxSender"}
    }
```

```diff
    EOA (zama:0x373E36A8684A3344E177C5894179845Cbe57AE44) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287","description":"finalize encrypted input proof verification or rejection in InputVerification alone while priority mode is active.","role":".gatewayPriorityCoprocessorTxSender"}
      receivedPermissions.4:
-        {"permission":"interact","from":"zama:0xd82cF70FC102028cd01acB87D0E107780ae4F41F","description":"commit ciphertext and SNS ciphertext digests to CiphertextCommits alone while priority mode is active.","role":".gatewayPriorityCoprocessorTxSender"}
      receivedPermissions.6:
-        {"permission":"interact","from":"zama:0xDE537Be194777A56f8B19d14079E6a78249390ab","description":"finalize coprocessor consensus alone for encrypted input proofs and ciphertext material commitments while priority mode is active.","role":".getPriorityCoprocessorTxSender"}
    }
```

```diff
    contract InputVerification (zama:0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287) [zama/InputVerification_v0_5_0] {
    +++ description: Gateway contract that receives encrypted input verification requests from registered and enabled host chains, collects coprocessor responses, and emits a threshold-signed attestation once coprocessor consensus is reached. Since v0.5.0, if GatewayConfig designates a priority coprocessor, that coprocessor's single response finalizes verification or rejection and the attestation carries only its signature. Ethereum InputVerifier verifies attestations against this contract's EIP-712 domain.
+++ description: Priority coprocessor transaction sender configured in GatewayConfig, or zero when disabled. While set, this single coprocessor finalizes encrypted input proof verification and rejection on its own and other coprocessor responses cannot finalize.
+++ severity: HIGH
      values.gatewayPriorityCoprocessorTxSender:
-        "zama:0x373E36A8684A3344E177C5894179845Cbe57AE44"
+        "zama:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract CiphertextCommits (zama:0xd82cF70FC102028cd01acB87D0E107780ae4F41F) [zama/CiphertextCommits_v0_5_0] {
    +++ description: Gateway contract that stores ciphertext and SNS ciphertext digests after coprocessor consensus, allowing decryption requests to reference committed ciphertext material. Digests referencing unregistered or disabled host chains are rejected. Since v0.5.0, if GatewayConfig designates a priority coprocessor, that coprocessor's single submission commits the material on its own.
+++ description: Priority coprocessor transaction sender configured in GatewayConfig, or zero when disabled. While set, this single coprocessor commits ciphertext material on its own and other coprocessor submissions cannot finalize.
+++ severity: HIGH
      values.gatewayPriorityCoprocessorTxSender:
-        "zama:0x373E36A8684A3344E177C5894179845Cbe57AE44"
+        "zama:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract GatewayConfig (zama:0xDE537Be194777A56f8B19d14079E6a78249390ab) [zama/GatewayConfig_v0_7_0] {
    +++ description: Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; the owner can create new contexts, retune the thresholds of any live context, and destroy non-current contexts, which immediately invalidates them for decryption. Registered host chains can be disabled, re-enabled, or removed by the owner. Since v0.7.0 the owner can designate a priority coprocessor transaction sender whose single response finalizes coprocessor consensus in InputVerification and CiphertextCommits, making the coprocessor majority threshold inert, and coprocessor set and threshold updates are applied live without pausing InputVerification.
+++ description: Priority coprocessor transaction sender, or zero when priority mode is disabled. While set, a single response from this registered coprocessor finalizes encrypted input proof verification and rejection in InputVerification and ciphertext material commitments in CiphertextCommits; the coprocessor majority threshold is inert and other coprocessors cannot finalize. The owner can set or remove it live, and updateCoprocessors cannot drop the active priority coprocessor or rotate its signer.
+++ severity: HIGH
      values.getPriorityCoprocessorTxSender:
-        "zama:0x373E36A8684A3344E177C5894179845Cbe57AE44"
+        "zama:0x0000000000000000000000000000000000000000"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792414872 (main branch discovery), not current.

```diff
    contract ZamaDeFiGovCore (eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C) [zama/GovCore] {
    +++ description: Aragon governance contract that stores permissions and executes action batches for whoever holds its execute permission.
      name:
-        "ZamaGovMemberDAO"
+        "ZamaDeFiGovCore"
      template:
-        "zama/ZamaDAO"
+        "zama/GovCore"
      description:
-        "Aragon DAO that stores governance state and executes proposal action batches."
+        "Aragon governance contract that stores permissions and executes action batches for whoever holds its execute permission."
+++ description: Current grantees of EXECUTE_PERMISSION on this contract, reconstructed from grant and revoke events.
+++ severity: HIGH
      values.daoExecutors:
+        ["eth:0x37c8bfa303f173350eefCB6D4a995E68FFbdF3FD"]
+++ description: Current grantees of ROOT_PERMISSION on this contract, reconstructed from grant and revoke events.
+++ severity: HIGH
      values.daoRootHolders:
+        ["eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"]
+++ description: Current grantees of UPGRADE_DAO_PERMISSION on this contract, reconstructed from grant and revoke events.
+++ severity: HIGH
      values.daoUpgraders:
+        ["eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C"]
      fieldMeta.daoExecutors:
+        {"severity":"HIGH","description":"Current grantees of EXECUTE_PERMISSION on this contract, reconstructed from grant and revoke events.","type":"PERMISSION"}
      fieldMeta.daoRootHolders:
+        {"severity":"HIGH","description":"Current grantees of ROOT_PERMISSION on this contract, reconstructed from grant and revoke events.","type":"PERMISSION"}
      fieldMeta.daoUpgraders:
+        {"severity":"HIGH","description":"Current grantees of UPGRADE_DAO_PERMISSION on this contract, reconstructed from grant and revoke events.","type":"PERMISSION"}
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C","description":"change multisig plugin settings.","role":".multisigSettingsAdmins"},{"permission":"interact","from":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C","description":"change multisig plugin target execution configuration.","role":".multisigTargetConfigAdmins"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x084fd3a517D6DaE1f8E3E5481b65107fd7e5eEc1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x1B731EC615165094Ec4d695b0a1c8eE31366Cf84","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x2B5eB25dA24dcd00A825487c60401F9736091006","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x2dEAFB36F3B118d434CDE4708e8350eae918724d","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x2FB51a8fe20D9cc830b9CA5251f8d845eb5BAAa7","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C","description":"change multisig plugin settings.","role":".multisigSettingsAdmins"},{"permission":"interact","from":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C","description":"change multisig plugin target execution configuration.","role":".multisigTargetConfigAdmins"},{"permission":"interact","from":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C","description":"grant and revoke permissions in this contract.","role":".daoRootHolders"},{"permission":"interact","from":"eth:0x321C9AaB1390100f6e7fE1735a928ec0F16252f0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x324EA89FD3784036673BfE6Ffee2334A088F40Cc","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x3a906d6509EB4171Ee9fC71D083fb1638BaF083D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x43e8f7B280B19637d2A7e3008657282AaF2C0E4b","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x4Ad6368aD783644F1BB780F0A0F00cD77ca06400","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x4f555b54842E609bA62843E0Ab4Ff184A436772e","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x52FfC3Aa2372D42d1cB413C0E36659ffF1e58EC1","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x6e05F3bE50c7890Ba10B30e9492b20683d5cC707","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x7320830992a924e6D2f3D3E9A74fbd103E9A20AE","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x737F4558c0cC7C29b56dd13c34B68e967C91E399","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x79e621c35B93329bbB6F06D9635981B9a5f4a255","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x7Afb2CD6D41C379e3d8B46f206346b63A67F4d43","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x807C367dA7B9228643b06390e199E33ccA7Cc533","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x83540Af3adFc4d3133139D57D4BAB17828902F05","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x87356ade88315aed3aC61B42caCC3a263730B1BD","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01","description":"grant and revoke market makers and pausers, curate asset pairs and fees, set the maker gateway, reveal per-asset swap volume and unpause.","role":".defaultAdminAC"},{"permission":"interact","from":"eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01","description":"pause intent creation, quoting, settlement and reclaims.","role":".pauserAC"},{"permission":"interact","from":"eth:0x96Cd3Faa7483783Ac2Eb715f6333361500F1eec9","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0x99384d982399a9D890873E402EC04DEE7dad8737","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xA07c00A3b955B805B3Ea76b086f95a3e793715D5","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xAC82e75FBA31122c1FEb575ebc371aA2EF78604D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xae09d50C6B6E91D9FBE50D168eA6567759e930f8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xbEbee65445dAD2F31628ADd14535fd0B3fC915b4","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xd26F1546e7aFD5881F132967637957416802865A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xd2f3f554F995c12e2BfE5E155397cB6272643744","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xD671b562fdecE574da12295D1680F6a7a0af2963","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xe1Bc291CF6fD71173dB73D58f1b25fC371B9Aa6D","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xe396FD82a7Aa2F89C16505c1AD46e91F3bc7d3b0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xE7761e3864b077728cafE4E18e9c8C23B6F896D0","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xf18Ad9F94a7EA994FdCbC5fD5C5Da326a341d8a8","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xFb21951F291E742f24aB4F5c0c11e7BC8864142A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xFc659Fa98AC62970cAe2C594Be32fe4F8b844Ea3","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"interact","from":"eth:0xfD899e481C7349d107005feFb1d19F33923b481A","description":"pause joins and dispatches, and set the minimum batch age, the callback deadline and the slippage limit.","role":".owner"},{"permission":"upgrade","from":"eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C","description":"upgrade this contract's implementation.","role":".daoUpgraders"},{"permission":"upgrade","from":"eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01","description":"upgrade the implementation.","role":".defaultAdminAC"}]
    }
```

```diff
    EOA (eth:0x6dd470B50BbC1Ec03bf2B13B30c7d864F2025874) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01","description":"pause intent creation, quoting, settlement and reclaims.","role":".pauserAC"}
    }
```

```diff
    EOA (eth:0x705380c013c13B4ce62338ab1F012036BAC802b3) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01","description":"pause intent creation, quoting, settlement and reclaims.","role":".pauserAC"}
    }
```

```diff
    EOA (eth:0x8edFb885a32C72aF32943D4db13D319181d18CB8) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01","description":"pause intent creation, quoting, settlement and reclaims.","role":".pauserAC"}
    }
```

```diff
    EOA (eth:0x9b828219ad863491eb9b5225aE2d133eEDEa9B71) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01","description":"decrypt the real order, amounts and minimum output of every swap intent, every quote and every settled amount.","role":".complianceAddress"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01","description":"pause intent creation, quoting, settlement and reclaims.","role":".pauserAC"}
    }
```

```diff
    contract ZamaGovCore (eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3) [zama/GovCore] {
    +++ description: Aragon governance contract that stores permissions and executes action batches for whoever holds its execute permission.
      name:
-        "DAO"
+        "ZamaGovCore"
      template:
-        "zama/ZamaDAO"
+        "zama/GovCore"
      description:
-        "Aragon DAO that stores governance state and executes proposal action batches."
+        "Aragon governance contract that stores permissions and executes action batches for whoever holds its execute permission."
      fieldMeta.daoExecutors.description:
-        "Current DAO executor grantees derived from Aragon grant/revoke events."
+        "Current grantees of EXECUTE_PERMISSION on this contract, reconstructed from grant and revoke events."
      fieldMeta.daoRootHolders.description:
-        "Current DAO root grantees derived from Aragon grant/revoke events."
+        "Current grantees of ROOT_PERMISSION on this contract, reconstructed from grant and revoke events."
      fieldMeta.daoUpgraders.description:
-        "Current DAO implementation-upgrade grantees derived from Aragon grant/revoke events."
+        "Current grantees of UPGRADE_DAO_PERMISSION on this contract, reconstructed from grant and revoke events."
      directlyReceivedPermissions.23.description:
-        "grant and revoke DAO permissions."
+        "grant and revoke permissions in this contract."
      directlyReceivedPermissions.61.description:
-        "upgrade the DAO implementation."
+        "upgrade this contract's implementation."
    }
```

```diff
    contract ZamaGovMultisigB (eth:0xBc860b6a4C860C5424B84A056E53ACFb2C99a38F) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.25.description:
-        "grant and revoke DAO permissions."
+        "grant and revoke permissions in this contract."
      receivedPermissions.63.description:
-        "upgrade the DAO implementation."
+        "upgrade this contract's implementation."
      directlyReceivedPermissions.0.description:
-        "execute arbitrary DAO actions, including calls as wrapper owner and UUPS upgrades."
+        "execute arbitrary calls from this contract."
    }
```

```diff
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.25.description:
-        "grant and revoke DAO permissions."
+        "grant and revoke permissions in this contract."
      receivedPermissions.63.description:
-        "upgrade the DAO implementation."
+        "upgrade this contract's implementation."
      directlyReceivedPermissions.0.description:
-        "execute arbitrary DAO actions, including calls as wrapper owner and UUPS upgrades."
+        "execute arbitrary calls from this contract."
    }
```

```diff
    contract ConfidentialTokenWrappersRegistry (eth:0xeb5015fF021DB115aCe010f23F55C2591059bBA0) [zama/ConfidentialTokenWrappersRegistry] {
    +++ description: Registry for Zama confidential token wrappers.
+++ description: Confidential wrappers the registry lists as valid.
      values.confidentialTokens:
+        ["eth:0xe978F22157048E5DB8E5d07971376e86671672B2","eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50","eth:0xda9396b82634Ea99243cE51258B6A5Ae512D4893","eth:0x85dE671c3bec1aDeD752c3Cea943521181C826bc","eth:0x80CB147Fd86dC6dEe3Eee7e4Cee33d1397d98071","eth:0xa873750ccBafD5ec7Dd13bfD5237d7129832eDD9","eth:0x73cc9aF9d6BEFdb3c3fAf8a5E8c05Cb95FdaEEf1","eth:0xBA4cFF6ED6F7Cb2A58776dECa4E984b498446762","eth:0x66Bf74E96900D1a19c7070D939D124f2F565C458","eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2","eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d","eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6","eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f","eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B","eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC","eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c","eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df","eth:0x77F8207ee451441336538bA07a2F425780dED8DB","eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c","eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73","eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273","eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B","eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A","eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30","eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f","eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F"]
      fieldMeta:
+        {"confidentialTokens":{"description":"Confidential wrappers the registry lists as valid."}}
    }
```

```diff
    EOA (eth:0xf299Cd189498D7d0F0FfACd4DdC94166f614fBBE) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01","description":"pause intent creation, quoting, settlement and reclaims.","role":".pauserAC"}]
    }
```

```diff
+   Status: CREATED
    contract RoxcUSDCDepositBatcher (eth:0x084fd3a517D6DaE1f8E3E5481b65107fd7e5eEc1) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract VaultBatcherConfidentialRouter (eth:0x11c6Acfd368DDFAB97d15649eB8043C0197fac4C) [zama/VaultBatcherConfidentialRouter]
    +++ description: Ownerless router that splits one confidential deposit or redemption across several vault batchers. It accepts only wrappers listed in the ConfidentialTokenWrappersRegistry.
```

```diff
+   Status: CREATED
    contract PendleUSDCDepositBatcher (eth:0x1B731EC615165094Ec4d695b0a1c8eE31366Cf84) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ArmUSDCpRedeemBatcher (eth:0x2B5eB25dA24dcd00A825487c60401F9736091006) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract RoxUSDCyDepositBatcher (eth:0x2dEAFB36F3B118d434CDE4708e8350eae918724d) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract BbqTGBPRedeemBatcher (eth:0x2FB51a8fe20D9cc830b9CA5251f8d845eb5BAAa7) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract BbqUSDCDepositBatcher (eth:0x321C9AaB1390100f6e7fE1735a928ec0F16252f0) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract SteakcUSDCDepositBatcherV1 (eth:0x324EA89FD3784036673BfE6Ffee2334A088F40Cc) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ZamaDeFiMultisig (eth:0x37c8bfa303f173350eefCB6D4a995E68FFbdF3FD) [zama/Multisig]
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
```

```diff
+   Status: CREATED
    contract SteakcUSDCRedeemBatcher (eth:0x3a906d6509EB4171Ee9fC71D083fb1638BaF083D) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract RoxcUSDCRedeemBatcher (eth:0x43e8f7B280B19637d2A7e3008657282AaF2C0E4b) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract SteakcUSDCRedeemBatcherV2 (eth:0x4Ad6368aD783644F1BB780F0A0F00cD77ca06400) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ArmUSDCsRedeemBatcher (eth:0x4f555b54842E609bA62843E0Ab4Ff184A436772e) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract PAPYRedeemBatcher (eth:0x52FfC3Aa2372D42d1cB413C0E36659ffF1e58EC1) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract SteakcUSDCDepositBatcherV2 (eth:0x6e05F3bE50c7890Ba10B30e9492b20683d5cC707) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ArmUSDTsDepositBatcher (eth:0x7320830992a924e6D2f3D3E9A74fbd103E9A20AE) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract SteakUSDTDepositBatcher (eth:0x737F4558c0cC7C29b56dd13c34B68e967C91E399) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ArmUSDTsRedeemBatcher (eth:0x79e621c35B93329bbB6F06D9635981B9a5f4a255) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract SteakUSDTRedeemBatcher (eth:0x7Afb2CD6D41C379e3d8B46f206346b63A67F4d43) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract BbqUSDCRedeemBatcher (eth:0x807C367dA7B9228643b06390e199E33ccA7Cc533) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ArmcWBTCRedeemBatcher (eth:0x83540Af3adFc4d3133139D57D4BAB17828902F05) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ArmUSDCsDepositBatcher (eth:0x87356ade88315aed3aC61B42caCC3a263730B1BD) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ConfidentialSwap (eth:0x8Fe22dC7e624c02b1805d41E09741490E1018C01) [zama/ConfidentialSwap]
    +++ description: Request-for-quote protocol for swaps between confidential tokens. A maker escrows an encrypted intent that hides the real order among candidate orders, whitelisted market makers quote every candidate in a sealed-bid auction, and the revealed winner settles within the settlement window or the maker reclaims the escrow.
```

```diff
+   Status: CREATED
    contract SteakcUSDCRedeemBatcherV1 (eth:0x96Cd3Faa7483783Ac2Eb715f6333361500F1eec9) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ArmUSDTpRedeemBatcher (eth:0x99384d982399a9D890873E402EC04DEE7dad8737) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract SteakcUSDCDepositBatcher (eth:0xA07c00A3b955B805B3Ea76b086f95a3e793715D5) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ArmcWBTCDepositBatcher (eth:0xAC82e75FBA31122c1FEb575ebc371aA2EF78604D) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract FAUSDeDepositBatcher (eth:0xae09d50C6B6E91D9FBE50D168eA6567759e930f8) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract FcUSDTDepositBatcher (eth:0xbEbee65445dAD2F31628ADd14535fd0B3fC915b4) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ArmUSDCpDepositBatcher (eth:0xd26F1546e7aFD5881F132967637957416802865A) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract FcUSDTRedeemBatcher (eth:0xd2f3f554F995c12e2BfE5E155397cB6272643744) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract PendleUSDCRedeemBatcher (eth:0xD671b562fdecE574da12295D1680F6a7a0af2963) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    EOA (eth:0xD87298Dde09403C68fF5c1FFa2aE02704CF930fe)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BbqUSDTDepositBatcher (eth:0xe1Bc291CF6fD71173dB73D58f1b25fC371B9Aa6D) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract PAPYDepositBatcher (eth:0xe396FD82a7Aa2F89C16505c1AD46e91F3bc7d3b0) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract Safe (eth:0xE53e32a669357Ab0360103d8f294812B914AF9e4) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    EOA (eth:0xe6EeB6aD4DC458A7A630a733FBfba49dC08072a8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract FAUSDeRedeemBatcher (eth:0xE7761e3864b077728cafE4E18e9c8C23B6F896D0) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract RoxUSDCyRedeemBatcher (eth:0xf18Ad9F94a7EA994FdCbC5fD5C5Da326a341d8a8) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract ArmUSDTpDepositBatcher (eth:0xFb21951F291E742f24aB4F5c0c11e7BC8864142A) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract BbqUSDTRedeemBatcher (eth:0xFc659Fa98AC62970cAe2C594Be32fe4F8b844Ea3) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

```diff
+   Status: CREATED
    contract BbqTGBPDepositBatcher (eth:0xfD899e481C7349d107005feFb1d19F33923b481A) [zama/VaultBatcherConfidential]
    +++ description: Batches confidential deposits into, or redemptions from, an ERC-4626 vault. Users join the current batch with an encrypted amount. A dispatched batch unwraps its total publicly, routes it through the vault and wraps the result, and each user claims an encrypted share of it.
```

Generated with discovered.json: 0x83a93eed67f12eaa9146c26c4d146ee88cf7855e

# Diff at Mon, 19 Oct 2026 13:02:56 GMT:

- id: 973a5756
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@63980edf2f672b670bf785d95749e721fa156171 block: 1791789284
- current timestamp: 1792414872

## Description

Safe 0x97E1…4e54 upgraded from Safe 1.4.1 to 1.5.0. The Aragon Multisig template now models its members, which changes no resolved permission here.

## Watched changes

```diff
    contract Safe (eth:0x97E18544e156724E4076945F10c288ecBBC94e54) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
+        "0xb66849da6643e8cd188f73efe4edb32704a1540eda5b1aef77a2217ad2d81f78"
      values.$implementation:
-        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0xFf51A5898e281Db6DfC7855790607438dF2ca44b"
      values.getChainId:
-        1
      values.VERSION:
-        "1.4.1"
+        "1.5.0"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0xFf51A5898e281Db6DfC7855790607438dF2ca44b:
+        "Safe"
    }
```

## Source code changes

```diff
.../Safe.sol                                       | 1537 ++++++++++++++------
 1 file changed, 1059 insertions(+), 478 deletions(-)
```

Generated with discovered.json: 0x748382de93acc207319b560b0be642e56dcb6acf

# Diff at Mon, 12 Oct 2026 07:17:01 GMT:

- id: d2fea842
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@04aa433dc68709f003e06fd592edac8330126cec block: 1791458506
- current timestamp: 1791789284

## Description

Gateway coprocessors expanded from one to five, and their majority threshold rose to three. ACL updates now need three responses.

## Watched changes

```diff
    contract MultichainACL (zama:0x055d9FD50a612A9027716ec8db663E7D68562468) [zama/MultichainACL] {
    +++ description: Gateway-side ACL mirror that records coprocessor consensus for host-chain public decryption permissions, account handle allowances, and delegated user-decryption access. For Ethereum, it mirrors ACL events emitted by the L1 ACL contract registered in GatewayConfig.
+++ description: Minimum number of matching coprocessor messages required before an ACL update reaches consensus.
+++ severity: HIGH
      values.gatewayCoprocessorMajorityThreshold:
-        1
+        3
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may update the gateway ACL mirror once enough coprocessors agree.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.1:
+        "zama:0x679953d556e71F62673F38EE4775d6E7CCb23E64"
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may update the gateway ACL mirror once enough coprocessors agree.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.2:
+        "zama:0xF6ee37de6bDaB31597E90ED70448B92073cD9634"
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may update the gateway ACL mirror once enough coprocessors agree.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.3:
+        "zama:0x2e809E897AA8046Ff6e936502b6275F0B8993456"
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may update the gateway ACL mirror once enough coprocessors agree.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.4:
+        "zama:0x68EDabe2F16CcC37cB2Bb05F1D1EDad3e1Eecbd7"
    }
```

```diff
    contract InputVerification (zama:0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287) [zama/InputVerification_v0_5_0] {
    +++ description: Gateway contract that receives encrypted input verification requests from registered and enabled host chains, collects coprocessor responses, and emits a threshold-signed attestation once coprocessor consensus is reached. Since v0.5.0, if GatewayConfig designates a priority coprocessor, that coprocessor's single response finalizes verification or rejection and the attestation carries only its signature. Ethereum InputVerifier verifies attestations against this contract's EIP-712 domain.
+++ description: Minimum number of matching coprocessor responses required for an encrypted input proof to be verified or rejected. Inert while a priority coprocessor is set in GatewayConfig (see gatewayPriorityCoprocessorTxSender).
+++ severity: HIGH
      values.gatewayCoprocessorMajorityThreshold:
-        1
+        3
+++ description: Coprocessor signer addresses configured in GatewayConfig. Their EIP-712 signatures determine whether encrypted input proofs reach consensus.
+++ severity: HIGH
      values.gatewayCoprocessorSigners.1:
+        "zama:0x679953d556e71F62673F38EE4775d6E7CCb23E64"
+++ description: Coprocessor signer addresses configured in GatewayConfig. Their EIP-712 signatures determine whether encrypted input proofs reach consensus.
+++ severity: HIGH
      values.gatewayCoprocessorSigners.2:
+        "zama:0xF6ee37de6bDaB31597E90ED70448B92073cD9634"
+++ description: Coprocessor signer addresses configured in GatewayConfig. Their EIP-712 signatures determine whether encrypted input proofs reach consensus.
+++ severity: HIGH
      values.gatewayCoprocessorSigners.3:
+        "zama:0x2e809E897AA8046Ff6e936502b6275F0B8993456"
+++ description: Coprocessor signer addresses configured in GatewayConfig. Their EIP-712 signatures determine whether encrypted input proofs reach consensus.
+++ severity: HIGH
      values.gatewayCoprocessorSigners.4:
+        "zama:0x68EDabe2F16CcC37cB2Bb05F1D1EDad3e1Eecbd7"
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may submit signed verification responses and rejection responses.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.1:
+        "zama:0x679953d556e71F62673F38EE4775d6E7CCb23E64"
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may submit signed verification responses and rejection responses.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.2:
+        "zama:0xF6ee37de6bDaB31597E90ED70448B92073cD9634"
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may submit signed verification responses and rejection responses.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.3:
+        "zama:0x2e809E897AA8046Ff6e936502b6275F0B8993456"
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may submit signed verification responses and rejection responses.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.4:
+        "zama:0x68EDabe2F16CcC37cB2Bb05F1D1EDad3e1Eecbd7"
    }
```

```diff
    contract CiphertextCommits (zama:0xd82cF70FC102028cd01acB87D0E107780ae4F41F) [zama/CiphertextCommits_v0_5_0] {
    +++ description: Gateway contract that stores ciphertext and SNS ciphertext digests after coprocessor consensus, allowing decryption requests to reference committed ciphertext material. Digests referencing unregistered or disabled host chains are rejected. Since v0.5.0, if GatewayConfig designates a priority coprocessor, that coprocessor's single submission commits the material on its own.
+++ description: Minimum number of matching coprocessor submissions required before ciphertext material is committed. Inert while a priority coprocessor is set in GatewayConfig (see gatewayPriorityCoprocessorTxSender).
+++ severity: HIGH
      values.gatewayCoprocessorMajorityThreshold:
-        1
+        3
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may submit ciphertext material commitments.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.1:
+        "zama:0x679953d556e71F62673F38EE4775d6E7CCb23E64"
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may submit ciphertext material commitments.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.2:
+        "zama:0xF6ee37de6bDaB31597E90ED70448B92073cD9634"
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may submit ciphertext material commitments.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.3:
+        "zama:0x2e809E897AA8046Ff6e936502b6275F0B8993456"
+++ description: Coprocessor transaction-sender addresses configured in GatewayConfig. These accounts may submit ciphertext material commitments.
+++ severity: HIGH
      values.gatewayCoprocessorTxSenders.4:
+        "zama:0x68EDabe2F16CcC37cB2Bb05F1D1EDad3e1Eecbd7"
    }
```

```diff
    contract GatewayConfig (zama:0xDE537Be194777A56f8B19d14079E6a78249390ab) [zama/GatewayConfig_v0_7_0] {
    +++ description: Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; the owner can create new contexts, retune the thresholds of any live context, and destroy non-current contexts, which immediately invalidates them for decryption. Registered host chains can be disabled, re-enabled, or removed by the owner. Since v0.7.0 the owner can designate a priority coprocessor transaction sender whose single response finalizes coprocessor consensus in InputVerification and CiphertextCommits, making the coprocessor majority threshold inert, and coprocessor set and threshold updates are applied live without pausing InputVerification.
+++ description: Minimum number of matching coprocessor messages required for gateway coprocessor consensus. Updates are applied live without pausing InputVerification. The threshold is inert while a priority coprocessor is set (see getPriorityCoprocessorTxSender).
+++ severity: HIGH
      values.getCoprocessorMajorityThreshold:
-        1
+        3
+++ description: Coprocessor signer addresses registered for this gateway. These sign encrypted input proof responses accepted by InputVerification.
+++ severity: HIGH
      values.getCoprocessorSigners.1:
+        "zama:0x679953d556e71F62673F38EE4775d6E7CCb23E64"
+++ description: Coprocessor signer addresses registered for this gateway. These sign encrypted input proof responses accepted by InputVerification.
+++ severity: HIGH
      values.getCoprocessorSigners.2:
+        "zama:0xF6ee37de6bDaB31597E90ED70448B92073cD9634"
+++ description: Coprocessor signer addresses registered for this gateway. These sign encrypted input proof responses accepted by InputVerification.
+++ severity: HIGH
      values.getCoprocessorSigners.3:
+        "zama:0x2e809E897AA8046Ff6e936502b6275F0B8993456"
+++ description: Coprocessor signer addresses registered for this gateway. These sign encrypted input proof responses accepted by InputVerification.
+++ severity: HIGH
      values.getCoprocessorSigners.4:
+        "zama:0x68EDabe2F16CcC37cB2Bb05F1D1EDad3e1Eecbd7"
+++ description: Coprocessor transaction-sender addresses registered for this gateway. These accounts submit input-verification, ACL, and ciphertext-material consensus messages.
+++ severity: HIGH
      values.getCoprocessorTxSenders.1:
+        "zama:0x679953d556e71F62673F38EE4775d6E7CCb23E64"
+++ description: Coprocessor transaction-sender addresses registered for this gateway. These accounts submit input-verification, ACL, and ciphertext-material consensus messages.
+++ severity: HIGH
      values.getCoprocessorTxSenders.2:
+        "zama:0xF6ee37de6bDaB31597E90ED70448B92073cD9634"
+++ description: Coprocessor transaction-sender addresses registered for this gateway. These accounts submit input-verification, ACL, and ciphertext-material consensus messages.
+++ severity: HIGH
      values.getCoprocessorTxSenders.3:
+        "zama:0x2e809E897AA8046Ff6e936502b6275F0B8993456"
+++ description: Coprocessor transaction-sender addresses registered for this gateway. These accounts submit input-verification, ACL, and ciphertext-material consensus messages.
+++ severity: HIGH
      values.getCoprocessorTxSenders.4:
+        "zama:0x68EDabe2F16CcC37cB2Bb05F1D1EDad3e1Eecbd7"
    }
```

Generated with discovered.json: 0x06ccc1160d798638819c0b5cbb9dbe4b25e68e82

# Diff at Thu, 08 Oct 2026 11:23:05 GMT:

- id: 5931caeb
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@ea0f844d485c4192528096e99c5cace57e234c4c block: 1790851379
- current timestamp: 1791458506

## Description

Upgraded:

- Gateway contracts introduce a priority coprocessor mode, where a single registered coprocessor can ignore the majority threshold and finalize input-proof verification and rejection, and ciphertext commits on its own (GatewayConfig: https://disco.l2beat.com/diff/zama:0x1950aD98e834f6c07553365196d4CddeD179c536/zama:0x94209410f6CAa4A8c6Fd7ED4AB67560eD8A3002C, InputVerification: https://disco.l2beat.com/diff/zama:0xf9f0F5ef8301CF1573EBe0F45E13A4CabB621821/zama:0xa9A3eA1cdD078a79bB31c3a284a4abA80bd0E8d8, CiphertextCommits: https://disco.l2beat.com/diff/zama:0xB373Ae42736E3C266D4A5D090c00c7f0Bda06622/zama:0x81a6CBD6B1bb0296BfFd38AD8584918640F35948). This mode effectively removes coprocessor decentralization. Zama coprocessor is also set as the priority coprocessor.
- FHEVMExecutor has new validity checks (https://disco.l2beat.com/diff/eth:0xf444B2B5e45cD07F1E735122F53A2d70A8c81dB5/eth:0x0675c7BFA34aF170C49e6590A2cBf845c3029d7B).

## Watched changes

```diff
    contract FHEVMExecutor (eth:0xD82385dADa1ae3E969447f20A3164F6213100e75) [zama/ZamaFHEVMExecutor_v0_5_0] {
    +++ description: FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results. v0.5.0 rejects plaintext scalar operands and trivial-encryption inputs that do not fit their FHE type, checks division by zero in the shared binary-operation path, and adds a checkHandleType view that asserts the type of an initialized handle.
      template:
-        "zama/ZamaFHEVMExecutor_v0_4_0"
+        "zama/ZamaFHEVMExecutor_v0_5_0"
      sourceHashes.1:
-        "0x8521799e0a57218bcbd587c2f46222a266bbcbe2f27780cc0bf6ed66eb9cda1f"
+        "0x270ee2b9f564ae13a2f925f057cc5baca30e031fab0362ab7ce086bdd2cd1a01"
      description:
-        "FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results. v0.4.0 adds the n-ary encrypted operations fheSum and fheIsIn (encrypted set membership) over bounded ciphertext collections."
+        "FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results. v0.5.0 rejects plaintext scalar operands and trivial-encryption inputs that do not fit their FHE type, checks division by zero in the shared binary-operation path, and adds a checkHandleType view that asserts the type of an initialized handle."
      values.$implementation:
-        "eth:0xf444B2B5e45cD07F1E735122F53A2d70A8c81dB5"
+        "eth:0x0675c7BFA34aF170C49e6590A2cBf845c3029d7B"
      values.$pastUpgrades.5:
+        ["2026-10-05T16:11:11.000Z","0x63594740e6849980ffeecf14392b8b7f3e1e382c2e1ea023eb7a3df345f61328",["eth:0x0675c7BFA34aF170C49e6590A2cBf845c3029d7B"]]
      values.$upgradeCount:
-        5
+        6
      values.getVersion:
-        "FHEVMExecutor v0.4.0"
+        "FHEVMExecutor v0.5.0"
      implementationNames.eth:0xf444B2B5e45cD07F1E735122F53A2d70A8c81dB5:
-        "FHEVMExecutor"
      implementationNames.eth:0x0675c7BFA34aF170C49e6590A2cBf845c3029d7B:
+        "FHEVMExecutor"
    }
```

```diff
    EOA (zama:0x373E36A8684A3344E177C5894179845Cbe57AE44) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"zama:0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287","description":"finalize encrypted input proof verification or rejection in InputVerification alone while priority mode is active.","role":".gatewayPriorityCoprocessorTxSender"}
      receivedPermissions.4:
+        {"permission":"interact","from":"zama:0xd82cF70FC102028cd01acB87D0E107780ae4F41F","description":"commit ciphertext and SNS ciphertext digests to CiphertextCommits alone while priority mode is active.","role":".gatewayPriorityCoprocessorTxSender"}
      receivedPermissions.6:
+        {"permission":"interact","from":"zama:0xDE537Be194777A56f8B19d14079E6a78249390ab","description":"finalize coprocessor consensus alone for encrypted input proofs and ciphertext material commitments while priority mode is active.","role":".getPriorityCoprocessorTxSender"}
    }
```

```diff
    contract SafeL2 (zama:0x5f0F86BcEad6976711C9B131bCa5D30E767fe2bE) [GnosisSafe] {
    +++ description: Gateway owner Safe. Its LayerZero governance module is outside the Zama Gateway protocol surface covered here.
      receivedPermissions.4.description:
-        "create KMS contexts that immediately become current, destroy historical KMS contexts, update thresholds of any live context, manage coprocessors, custodians and host chains, transfer ownership, and unpause gateway workflow contracts."
+        "create KMS contexts that immediately become current, destroy historical KMS contexts, update thresholds of any live context, manage coprocessors, custodians and host chains, set or remove the priority coprocessor that alone finalizes coprocessor consensus, transfer ownership, and unpause gateway workflow contracts."
    }
```

```diff
    contract InputVerification (zama:0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287) [zama/InputVerification_v0_5_0] {
    +++ description: Gateway contract that receives encrypted input verification requests from registered and enabled host chains, collects coprocessor responses, and emits a threshold-signed attestation once coprocessor consensus is reached. Since v0.5.0, if GatewayConfig designates a priority coprocessor, that coprocessor's single response finalizes verification or rejection and the attestation carries only its signature. Ethereum InputVerifier verifies attestations against this contract's EIP-712 domain.
      template:
-        "zama/InputVerification"
+        "zama/InputVerification_v0_5_0"
      sourceHashes.1:
-        "0x58bb055397e294a46ebccbc53c94bb2494bf05acd7ad77f2fb7cc46b3ef1eb92"
+        "0x5018850c43e4cdb57f9d66bfa3b13efd5321f0c3d39a78259aab0c007663a1ef"
      description:
-        "Gateway contract that receives encrypted input verification requests from registered and enabled host chains, collects coprocessor responses, and emits a threshold-signed attestation once coprocessor consensus is reached. Ethereum InputVerifier verifies attestations against this contract's EIP-712 domain."
+        "Gateway contract that receives encrypted input verification requests from registered and enabled host chains, collects coprocessor responses, and emits a threshold-signed attestation once coprocessor consensus is reached. Since v0.5.0, if GatewayConfig designates a priority coprocessor, that coprocessor's single response finalizes verification or rejection and the attestation carries only its signature. Ethereum InputVerifier verifies attestations against this contract's EIP-712 domain."
      values.$implementation:
-        "zama:0xf9f0F5ef8301CF1573EBe0F45E13A4CabB621821"
+        "zama:0xa9A3eA1cdD078a79bB31c3a284a4abA80bd0E8d8"
      values.$pastUpgrades.4:
+        ["2026-10-08T10:05:10.000Z","0x2dc9ffacebc169a90ee746b5818b83d470bf7dbc5855c1ae05268b76caf604aa",["zama:0xa9A3eA1cdD078a79bB31c3a284a4abA80bd0E8d8"]]
      values.$upgradeCount:
-        4
+        5
      values.getVersion:
-        "InputVerification v0.4.0"
+        "InputVerification v0.5.0"
+++ description: Priority coprocessor transaction sender configured in GatewayConfig, or zero when disabled. While set, this single coprocessor finalizes encrypted input proof verification and rejection on its own and other coprocessor responses cannot finalize.
+++ severity: HIGH
      values.gatewayPriorityCoprocessorTxSender:
+        "zama:0x373E36A8684A3344E177C5894179845Cbe57AE44"
      fieldMeta.gatewayCoprocessorMajorityThreshold.description:
-        "Minimum number of matching coprocessor responses required for an encrypted input proof to be verified or rejected."
+        "Minimum number of matching coprocessor responses required for an encrypted input proof to be verified or rejected. Inert while a priority coprocessor is set in GatewayConfig (see gatewayPriorityCoprocessorTxSender)."
      fieldMeta.gatewayPriorityCoprocessorTxSender:
+        {"severity":"HIGH","description":"Priority coprocessor transaction sender configured in GatewayConfig, or zero when disabled. While set, this single coprocessor finalizes encrypted input proof verification and rejection on its own and other coprocessor responses cannot finalize.","type":"PERMISSION"}
      implementationNames.zama:0xf9f0F5ef8301CF1573EBe0F45E13A4CabB621821:
-        "InputVerification"
      implementationNames.zama:0xa9A3eA1cdD078a79bB31c3a284a4abA80bd0E8d8:
+        "InputVerification"
    }
```

```diff
    contract CiphertextCommits (zama:0xd82cF70FC102028cd01acB87D0E107780ae4F41F) [zama/CiphertextCommits_v0_5_0] {
    +++ description: Gateway contract that stores ciphertext and SNS ciphertext digests after coprocessor consensus, allowing decryption requests to reference committed ciphertext material. Digests referencing unregistered or disabled host chains are rejected. Since v0.5.0, if GatewayConfig designates a priority coprocessor, that coprocessor's single submission commits the material on its own.
      template:
-        "zama/CiphertextCommits"
+        "zama/CiphertextCommits_v0_5_0"
      sourceHashes.1:
-        "0xa3aa22a184258ca16a5d83ce495ae0d307d4c5ec9fda8a7622d4f95728f4af03"
+        "0x2b3db0e0d5ff22923e545ffb64992573f75c3b020179bd81534fb16c054dfa7c"
      description:
-        "Gateway contract that stores ciphertext and SNS ciphertext digests after coprocessor consensus, allowing decryption requests to reference committed ciphertext material. Digests referencing unregistered or disabled host chains are rejected."
+        "Gateway contract that stores ciphertext and SNS ciphertext digests after coprocessor consensus, allowing decryption requests to reference committed ciphertext material. Digests referencing unregistered or disabled host chains are rejected. Since v0.5.0, if GatewayConfig designates a priority coprocessor, that coprocessor's single submission commits the material on its own."
      values.$implementation:
-        "zama:0xB373Ae42736E3C266D4A5D090c00c7f0Bda06622"
+        "zama:0x81a6CBD6B1bb0296BfFd38AD8584918640F35948"
      values.$pastUpgrades.4:
+        ["2026-10-08T10:05:10.000Z","0x2dc9ffacebc169a90ee746b5818b83d470bf7dbc5855c1ae05268b76caf604aa",["zama:0x81a6CBD6B1bb0296BfFd38AD8584918640F35948"]]
      values.$upgradeCount:
-        4
+        5
      values.getVersion:
-        "CiphertextCommits v0.4.0"
+        "CiphertextCommits v0.5.0"
+++ description: Priority coprocessor transaction sender configured in GatewayConfig, or zero when disabled. While set, this single coprocessor commits ciphertext material on its own and other coprocessor submissions cannot finalize.
+++ severity: HIGH
      values.gatewayPriorityCoprocessorTxSender:
+        "zama:0x373E36A8684A3344E177C5894179845Cbe57AE44"
      fieldMeta.gatewayCoprocessorMajorityThreshold.description:
-        "Minimum number of matching coprocessor submissions required before ciphertext material is committed."
+        "Minimum number of matching coprocessor submissions required before ciphertext material is committed. Inert while a priority coprocessor is set in GatewayConfig (see gatewayPriorityCoprocessorTxSender)."
      fieldMeta.gatewayPriorityCoprocessorTxSender:
+        {"severity":"HIGH","description":"Priority coprocessor transaction sender configured in GatewayConfig, or zero when disabled. While set, this single coprocessor commits ciphertext material on its own and other coprocessor submissions cannot finalize.","type":"PERMISSION"}
      implementationNames.zama:0xB373Ae42736E3C266D4A5D090c00c7f0Bda06622:
-        "CiphertextCommits"
      implementationNames.zama:0x81a6CBD6B1bb0296BfFd38AD8584918640F35948:
+        "CiphertextCommits"
    }
```

```diff
    contract GatewayConfig (zama:0xDE537Be194777A56f8B19d14079E6a78249390ab) [zama/GatewayConfig_v0_7_0] {
    +++ description: Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; the owner can create new contexts, retune the thresholds of any live context, and destroy non-current contexts, which immediately invalidates them for decryption. Registered host chains can be disabled, re-enabled, or removed by the owner. Since v0.7.0 the owner can designate a priority coprocessor transaction sender whose single response finalizes coprocessor consensus in InputVerification and CiphertextCommits, making the coprocessor majority threshold inert, and coprocessor set and threshold updates are applied live without pausing InputVerification.
      template:
-        "zama/GatewayConfig_v0_6_0"
+        "zama/GatewayConfig_v0_7_0"
      sourceHashes.1:
-        "0xe903576aaecdd97c5036c6bc029149a11b44484c78d9c6b0d802a882d4744597"
+        "0x26ff42c37647db207e8c9fa6bbc7ff8e6a15f782d4f85480a5fe711b95f25894"
      description:
-        "Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; the owner can create new contexts, retune the thresholds of any live context, and destroy non-current contexts, which immediately invalidates them for decryption. Registered host chains can be disabled, re-enabled, or removed by the owner."
+        "Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; the owner can create new contexts, retune the thresholds of any live context, and destroy non-current contexts, which immediately invalidates them for decryption. Registered host chains can be disabled, re-enabled, or removed by the owner. Since v0.7.0 the owner can designate a priority coprocessor transaction sender whose single response finalizes coprocessor consensus in InputVerification and CiphertextCommits, making the coprocessor majority threshold inert, and coprocessor set and threshold updates are applied live without pausing InputVerification."
      values.$implementation:
-        "zama:0x1950aD98e834f6c07553365196d4CddeD179c536"
+        "zama:0x94209410f6CAa4A8c6Fd7ED4AB67560eD8A3002C"
      values.$pastUpgrades.5:
+        ["2026-10-08T10:05:10.000Z","0x2dc9ffacebc169a90ee746b5818b83d470bf7dbc5855c1ae05268b76caf604aa",["zama:0x94209410f6CAa4A8c6Fd7ED4AB67560eD8A3002C"]]
      values.$upgradeCount:
-        5
+        6
      values.getVersion:
-        "GatewayConfig v0.6.0"
+        "GatewayConfig v0.7.0"
+++ description: Priority coprocessor transaction sender, or zero when priority mode is disabled. While set, a single response from this registered coprocessor finalizes encrypted input proof verification and rejection in InputVerification and ciphertext material commitments in CiphertextCommits; the coprocessor majority threshold is inert and other coprocessors cannot finalize. The owner can set or remove it live, and updateCoprocessors cannot drop the active priority coprocessor or rotate its signer.
+++ severity: HIGH
      values.getPriorityCoprocessorTxSender:
+        "zama:0x373E36A8684A3344E177C5894179845Cbe57AE44"
      fieldMeta.owner.description:
-        "Owner of GatewayConfig. This account creates and destroys KMS contexts, changes the thresholds of any live context, manages coprocessors, custodians and host chains (including disabling and removing them), transfers ownership, and unpauses gateway contracts. A newly created context becomes current immediately; older contexts remain selectable by Decryption requests until destroyed."
+        "Owner of GatewayConfig. This account creates and destroys KMS contexts, changes the thresholds of any live context, manages coprocessors, custodians and host chains (including disabling and removing them), sets or removes the priority coprocessor, transfers ownership, and unpauses gateway contracts. A newly created context becomes current immediately; older contexts remain selectable by Decryption requests until destroyed. Coprocessor set, threshold and priority updates are applied live without pausing InputVerification."
      fieldMeta.inputVerification.description:
-        "InputVerification workflow contract paused and unpaused by GatewayConfig. Coprocessor set and threshold updates require this contract to be paused first."
+        "InputVerification workflow contract paused and unpaused by GatewayConfig. Since v0.7.0 coprocessor set, threshold and priority coprocessor updates are applied live without pausing this contract first."
      fieldMeta.getCoprocessorMajorityThreshold.description:
-        "Minimum number of matching coprocessor messages required for gateway coprocessor consensus. Updates require InputVerification to be paused first."
+        "Minimum number of matching coprocessor messages required for gateway coprocessor consensus. Updates are applied live without pausing InputVerification. The threshold is inert while a priority coprocessor is set (see getPriorityCoprocessorTxSender)."
      fieldMeta.getPriorityCoprocessorTxSender:
+        {"severity":"HIGH","description":"Priority coprocessor transaction sender, or zero when priority mode is disabled. While set, a single response from this registered coprocessor finalizes encrypted input proof verification and rejection in InputVerification and ciphertext material commitments in CiphertextCommits; the coprocessor majority threshold is inert and other coprocessors cannot finalize. The owner can set or remove it live, and updateCoprocessors cannot drop the active priority coprocessor or rotate its signer.","type":"PERMISSION"}
      implementationNames.zama:0x1950aD98e834f6c07553365196d4CddeD179c536:
-        "GatewayConfig"
      implementationNames.zama:0x94209410f6CAa4A8c6Fd7ED4AB67560eD8A3002C:
+        "GatewayConfig"
    }
```

## Source code changes

```diff
.../CiphertextCommits/CiphertextCommits.sol        | 200 +++++++++---
 .../FHEVMExecutor/FHEVMExecutor.sol                |  83 +++--
 .../GatewayConfig/GatewayConfig.sol                | 363 +++++++++++++++++----
 .../InputVerification/InputVerification.sol        | 234 +++++++++----
 4 files changed, 673 insertions(+), 207 deletions(-)
```

Generated with discovered.json: 0xd28096c21188062bcb93ebf960294e1ac11a2606

# Diff at Thu, 01 Oct 2026 11:11:08 GMT:

- id: 0f767d21
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed7cdd77b1978c118fb9b1f824ae6cb10dfb566e block: 1790080832
- current timestamp: 1790851379

## Description

A Safe that is one of the signers of ZamaGovMultisigA (eth:0x69E55790880d0ABa56E48Ee1f7fc3834b0F5c223) lowered its own threshold from 3/5 to 2/5.

## Watched changes

```diff
    contract Safe (eth:0x69E55790880d0ABa56E48Ee1f7fc3834b0F5c223) [GnosisSafe] {
    +++ description: None
      values.$threshold:
-        3
+        2
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "2 of 5 (40%)"
    }
```

Generated with discovered.json: 0x9c2337f1349f40843ba0ec25bcd58fd329d73baa

# Diff at Thu, 17 Sep 2026 07:51:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@29bb658c1f188155aabbf6fea3ed820572bfd55f block: 1787834146
- current timestamp: 1789631397

## Description

Add 17 new confidential wrappers (WBTC, AUSD, PENDLE and 14 Morpho vault shares)

## Watched changes

```diff
    contract ConfidentialSteakUSDTWrapper (eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789152239
      sinceBlock:
+        25956032
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T18:43:59.000Z","0xe9f33dc7a110fea67894ef7f3ef9254918eaabeb7ad01facde7cefb240395b4d",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0x34822f7ff3c28eeffe2100070c17282c346ff85a1dff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a0000000000000000000000000beef003c68896c7d2c3c60d363e8d71a49ab2bf9000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000016436f6e666964656e7469616c20737465616b5553445400000000000000000000000000000000000000000000000000000000000000000000000000000000000a63737465616b555344540000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000ab646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c20737465616b55534454222c2273796d626f6c223a2263737465616b55534454222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f6620737465616b5553445420736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential steakUSDT\",\"symbol\":\"csteakUSDT\",\"description\":\"Confidential wrapper of steakUSDT shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":14680995207,"maxTotalSupply":"18446744073709551615","name":"Confidential steakUSDT","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"csteakUSDT","underlying":"eth:0xbeef003C68896c7D2c3c60d363e8d71a49Ab2bf9","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialArmUSDCpWrapper (eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789150751
      sinceBlock:
+        25955908
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T18:19:11.000Z","0xd55cc3a9346ae5156efdfbbb3d628e8d93de08f419e3f0ec55ae90bde92e28c0",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0x644c44341fb497f2c95372332a363de4c13716dae4ff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a00000000000000000000000005dc53a23adc9f2bed98de6f59f7f309a7c71ff2b000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000015436f6e666964656e7469616c2061726d5553444370000000000000000000000000000000000000000000000000000000000000000000000000000000000000096361726d5553444370000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a8646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2061726d5553444370222c2273796d626f6c223a226361726d5553444370222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f662061726d555344437020736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential armUSDCp\",\"symbol\":\"carmUSDCp\",\"description\":\"Confidential wrapper of armUSDCp shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":44322139,"maxTotalSupply":"18446744073709551615","name":"Confidential armUSDCp","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"carmUSDCp","underlying":"eth:0x5dc53a23AdC9f2Bed98de6F59F7F309a7c71FF2B","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialRoxUSDCyWrapper (eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789154375
      sinceBlock:
+        25956208
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T19:19:35.000Z","0x7a7eadb1e667732e52a0064b3a1f253a562fb35d34d1bc96663bbdf0f95a8f1a",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0x1e6c1758ea30006c2f61217e9871a6078eabde730dff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a0000000000000000000000000e0181090c22579b6a217f1522cbf8c9f1f0c1965000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000015436f6e666964656e7469616c20726f7855534443790000000000000000000000000000000000000000000000000000000000000000000000000000000000000963726f785553444379000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a8646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c20726f785553444379222c2273796d626f6c223a2263726f785553444379222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f6620726f78555344437920736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential roxUSDCy\",\"symbol\":\"croxUSDCy\",\"description\":\"Confidential wrapper of roxUSDCy shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":2439415333,"maxTotalSupply":"18446744073709551615","name":"Confidential roxUSDCy","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"croxUSDCy","underlying":"eth:0xE0181090c22579B6A217f1522cbf8c9f1F0C1965","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialBbqUSDCWrapper (eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789153067
      sinceBlock:
+        25956100
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T18:57:47.000Z","0x889469791190aaf6a60a02c423bd1080bf1dd4bfb768f778521e3ca927690d59",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0x758c540d42b12937c09fd38fa132bee98db9dd9d0eff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a0000000000000000000000000beeff2c5bf38f90e3482a8b19f12e5a6d2fca757000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000014436f6e666964656e7469616c20626271555344430000000000000000000000000000000000000000000000000000000000000000000000000000000000000008636262715553444300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a5646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2062627155534443222c2273796d626f6c223a226362627155534443222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f66206262715553444320736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential bbqUSDC\",\"symbol\":\"cbbqUSDC\",\"description\":\"Confidential wrapper of bbqUSDC shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":1956111260,"maxTotalSupply":"18446744073709551615","name":"Confidential bbqUSDC","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"cbbqUSDC","underlying":"eth:0xbeeff2C5bF38f90e3482a8b19F12E5a6D2FCa757","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialArmUSDTpWrapper (eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789153331
      sinceBlock:
+        25956122
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T19:02:11.000Z","0x46e9abc4237bb9560dc0595f6f18dd84cc984a09adfac882e44c84b37fcb23f0",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0x560fcb18c119c407d71736cdabda00a98dc7b5307bff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a0000000000000000000000000bf29043164660c60a2a72cd15ffe2304e87b6838000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000015436f6e666964656e7469616c2061726d5553445470000000000000000000000000000000000000000000000000000000000000000000000000000000000000096361726d5553445470000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a8646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2061726d5553445470222c2273796d626f6c223a226361726d5553445470222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f662061726d555344547020736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential armUSDTp\",\"symbol\":\"carmUSDTp\",\"description\":\"Confidential wrapper of armUSDTp shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":18928591,"maxTotalSupply":"18446744073709551615","name":"Confidential armUSDTp","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"carmUSDTp","underlying":"eth:0xBf29043164660C60A2a72Cd15FFe2304e87B6838","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialFAUSDeWrapper (eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789148387
      sinceBlock:
+        25955712
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T17:39:47.000Z","0x7eef71a0892e61b5b1db77cc9443cf2951497ef28c483823b22b69bf623c5f24",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0x2f395b4b3182fbeb1513ac72de45fd8382496e4788ff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a000000000000000000000000032401b9fb79065bc15949de0bd43927492f02f0c000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000013436f6e666964656e7469616c20664155534465000000000000000000000000000000000000000000000000000000000000000000000000000000000000000007636641555344650000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a2646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c20664155534465222c2273796d626f6c223a2263664155534465222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f662066415553446520736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential fAUSDe\",\"symbol\":\"cfAUSDe\",\"description\":\"Confidential wrapper of fAUSDe shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":120155535,"maxTotalSupply":"18446744073709551615","name":"Confidential fAUSDe","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"cfAUSDe","underlying":"eth:0x32401B9fb79065Bc15949DE0BD43927492f02F0C","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialArmUSDCsWrapper (eth:0x77F8207ee451441336538bA07a2F425780dED8DB) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789151411
      sinceBlock:
+        25955963
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T18:30:11.000Z","0x96d24e2718e693259e6f30d476fc2a1157018ee8b4978f224807e2ecb06f6c56",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0x04eede51a52f5c474b858c4dec93e3f8ddb87fba80ff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a0000000000000000000000000a2eaad0d586cf9fd73bb2c09cf6a7e3e187d68cd000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000015436f6e666964656e7469616c2061726d5553444373000000000000000000000000000000000000000000000000000000000000000000000000000000000000096361726d5553444373000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a8646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2061726d5553444373222c2273796d626f6c223a226361726d5553444373222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f662061726d555344437320736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential armUSDCs\",\"symbol\":\"carmUSDCs\",\"description\":\"Confidential wrapper of armUSDCs shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":48148590,"maxTotalSupply":"18446744073709551615","name":"Confidential armUSDCs","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"carmUSDCs","underlying":"eth:0xA2EAaD0D586cF9FD73bb2c09cF6A7E3e187D68cd","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0x77F8207ee451441336538bA07a2F425780dED8DB":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialBbqUSDTWrapper (eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789152695
      sinceBlock:
+        25956070
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T18:51:35.000Z","0x015d053c281a8ebb13d7170b1f91cdbac616e0aff901335a9cdb542dd15137dd",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0x4c174f25773bdd4f4283b52e5a6e86343af1338f0fff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a0000000000000000000000000beeff07d991c04cd640de9f15c08ba59c4fedeb7000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000014436f6e666964656e7469616c20626271555344540000000000000000000000000000000000000000000000000000000000000000000000000000000000000008636262715553445400000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a5646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2062627155534454222c2273796d626f6c223a226362627155534454222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f66206262715553445420736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential bbqUSDT\",\"symbol\":\"cbbqUSDT\",\"description\":\"Confidential wrapper of bbqUSDT shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":528600765,"maxTotalSupply":"18446744073709551615","name":"Confidential bbqUSDT","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"cbbqUSDT","underlying":"eth:0xbeeff07d991C04CD640DE9F15C08ba59c4FEDEb7","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialPENDLEWrapper (eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789150991
      sinceBlock:
+        25955928
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T18:23:11.000Z","0x81bc67cd541d90df6904fd05608b64880b98be74fb5c1c0f5e4f17a0ec779561",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0xba6c9ebe37b031712a8c7bc4ad41ca77a160d6ab93ff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a0000000000000000000000000808507121b80c02388fad14726482e061b8da827000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000013436f6e666964656e7469616c2050454e444c450000000000000000000000000000000000000000000000000000000000000000000000000000000000000000076350454e444c450000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a2646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2050454e444c45222c2273796d626f6c223a226350454e444c45222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f662050454e444c4520736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential PENDLE\",\"symbol\":\"cPENDLE\",\"description\":\"Confidential wrapper of PENDLE shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":22973360000,"maxTotalSupply":"18446744073709551615","name":"Confidential PENDLE","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"cPENDLE","underlying":"eth:0x808507121B80c02388fAd14726482e061B8da827","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Safe (eth:0x8c0E2c46F96756C49DBd6723F4C57a03a254B4B0) [GnosisSafe] {
    +++ description: None
      values.$members.2:
-        "eth:0x8a686b039c0323e990Be80991a16bdaAb78113AC"
+        "eth:0xFd23FcEFC76B5fCe924d0D460D9AE4a0e1CF0B99"
    }
```

```diff
    contract ConfidentialPAPYWrapper (eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789151975
      sinceBlock:
+        25956010
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T18:39:35.000Z","0xeb2532285d2ac5d8939481a8bfa78ddd8fc0418d031cfc525d97bf7201939a66",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0x2982980665e6d3df2f508ec3225920cf36877b15caff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a0000000000000000000000000b344e331a3cda61d329fb3cca2be5942da87c418000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef300000000000000000000000000000000000000000000000000000000000002600000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000028000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011436f6e666964656e7469616c205041505900000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000056350415059000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000009c646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2050415059222c2273796d626f6c223a226350415059222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f66205041505920736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential PAPY\",\"symbol\":\"cPAPY\",\"description\":\"Confidential wrapper of PAPY shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":310251261912,"maxTotalSupply":"18446744073709551615","name":"Confidential PAPY","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"cPAPY","underlying":"eth:0xB344e331A3cDa61D329fb3Cca2Be5942da87c418","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialFcUSDTWrapper (eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789388567
      sinceBlock:
+        25975670
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-14T12:22:47.000Z","0xac60b0c2440232297fb1e4b7aabe445e32b69cc56d0d7be02bef6f4bba219ff9",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0xa7bea747da47fb3d7e6e2afda103a240e2e974e913ff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a0000000000000000000000000b48c056c5608ba2ee4cd94af2bf4b1f25295bd7e000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000013436f6e666964656e7469616c20666355534454000000000000000000000000000000000000000000000000000000000000000000000000000000000000000007636663555344540000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a2646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c20666355534454222c2273796d626f6c223a2263666355534454222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f662066635553445420736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential fcUSDT\",\"symbol\":\"cfcUSDT\",\"description\":\"Confidential wrapper of fcUSDT shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":1680592832924,"maxTotalSupply":"18446744073709551615","name":"Confidential fcUSDT","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"cfcUSDT","underlying":"eth:0xb48C056C5608bA2Ee4cD94AF2bF4b1F25295Bd7e","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialRoxcUSDCWrapper (eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789153955
      sinceBlock:
+        25956174
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T19:12:35.000Z","0x3ef21251bb814e05e1ad9812ad70d000318e223d8655c395944d1ca345984f7a",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0xf3c25fec6e0e39fa9bb6dafe9cbc5e21e3da59e23dff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a0000000000000000000000000c207d3f66537d7f66456808379a0e560cf20da36000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000015436f6e666964656e7469616c20726f7863555344430000000000000000000000000000000000000000000000000000000000000000000000000000000000000963726f786355534443000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a8646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c20726f786355534443222c2273796d626f6c223a2263726f786355534443222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f6620726f78635553444320736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential roxcUSDC\",\"symbol\":\"croxcUSDC\",\"description\":\"Confidential wrapper of roxcUSDC shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":7942254635408,"maxTotalSupply":"18446744073709551615","name":"Confidential roxcUSDC","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"croxcUSDC","underlying":"eth:0xc207d3f66537D7F66456808379A0E560cF20Da36","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract DAO (eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3) [zama/ZamaDAO] {
    +++ description: Aragon DAO that stores governance state and executes proposal action batches.
      directlyReceivedPermissions.0:
+        {"permission":"interact","from":"eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.4:
+        {"permission":"interact","from":"eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.5:
+        {"permission":"interact","from":"eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.10:
+        {"permission":"interact","from":"eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.11:
+        {"permission":"interact","from":"eth:0x77F8207ee451441336538bA07a2F425780dED8DB","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.12:
+        {"permission":"interact","from":"eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.15:
+        {"permission":"interact","from":"eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.16:
+        {"permission":"interact","from":"eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.17:
+        {"permission":"interact","from":"eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.20:
+        {"permission":"interact","from":"eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.24:
+        {"permission":"interact","from":"eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.26:
+        {"permission":"interact","from":"eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.31:
+        {"permission":"interact","from":"eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.36:
+        {"permission":"interact","from":"eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.39:
+        {"permission":"interact","from":"eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner"}
      directlyReceivedPermissions.40:
+        {"permission":"upgrade","from":"eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73","role":"admin"}
      directlyReceivedPermissions.41:
+        {"permission":"upgrade","from":"eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c","role":"admin"}
      directlyReceivedPermissions.43:
+        {"permission":"upgrade","from":"eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f","role":"admin"}
      directlyReceivedPermissions.44:
+        {"permission":"upgrade","from":"eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B","role":"admin"}
      directlyReceivedPermissions.45:
+        {"permission":"upgrade","from":"eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A","role":"admin"}
      directlyReceivedPermissions.49:
+        {"permission":"upgrade","from":"eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6","role":"admin"}
      directlyReceivedPermissions.51:
+        {"permission":"upgrade","from":"eth:0x77F8207ee451441336538bA07a2F425780dED8DB","role":"admin"}
      directlyReceivedPermissions.52:
+        {"permission":"upgrade","from":"eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273","role":"admin"}
      directlyReceivedPermissions.55:
+        {"permission":"upgrade","from":"eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df","role":"admin"}
      directlyReceivedPermissions.56:
+        {"permission":"upgrade","from":"eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c","role":"admin"}
      directlyReceivedPermissions.57:
+        {"permission":"upgrade","from":"eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F","role":"admin"}
      directlyReceivedPermissions.60:
+        {"permission":"upgrade","from":"eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30","role":"admin"}
      directlyReceivedPermissions.62:
+        {"permission":"upgrade","from":"eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC","role":"admin"}
      directlyReceivedPermissions.64:
+        {"permission":"upgrade","from":"eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B","role":"admin"}
      directlyReceivedPermissions.69:
+        {"permission":"upgrade","from":"eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d","role":"admin"}
      directlyReceivedPermissions.73:
+        {"permission":"upgrade","from":"eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2","role":"admin"}
      directlyReceivedPermissions.76:
+        {"permission":"upgrade","from":"eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f","role":"admin"}
    }
```

```diff
    contract ConfidentialPendleUSDCWrapper (eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789150499
      sinceBlock:
+        25955887
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T18:14:59.000Z","0x245c01d53b1793bf5bcdcc33260534472552aeb287fa76e0330648a25385f7f1",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0x0c1aa706cc1144ed21d09130a4f9078a921fbd5033ff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a000000000000000000000000055c1b6e461a6334b567baf0feb5d728715446f05000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000017436f6e666964656e7469616c2070656e646c6555534443000000000000000000000000000000000000000000000000000000000000000000000000000000000b6370656e646c655553444300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000ae646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2070656e646c6555534443222c2273796d626f6c223a226370656e646c6555534443222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f662070656e646c655553444320736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential pendleUSDC\",\"symbol\":\"cpendleUSDC\",\"description\":\"Confidential wrapper of pendleUSDC shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":501767205337,"maxTotalSupply":"18446744073709551615","name":"Confidential pendleUSDC","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"cpendleUSDC","underlying":"eth:0x55C1B6e461a6334B567bAF0FEb5D728715446f05","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialArmUSDTsWrapper (eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789150187
      sinceBlock:
+        25955861
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T18:09:47.000Z","0x0126561c5f1b610e7f7dac5a364b5e6122bf5c3cb86f56908b94a94893df33b5",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0xd1389d02871d3a639bc4d6aba33b056ab38002446aff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a0000000000000000000000000500ae64100d7dbdb640531085c2f5d40cdc8930d000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000015436f6e666964656e7469616c2061726d5553445473000000000000000000000000000000000000000000000000000000000000000000000000000000000000096361726d5553445473000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a8646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2061726d5553445473222c2273796d626f6c223a226361726d5553445473222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f662061726d555344547320736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential armUSDTs\",\"symbol\":\"carmUSDTs\",\"description\":\"Confidential wrapper of armUSDTs shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":21141620,"maxTotalSupply":"18446744073709551615","name":"Confidential armUSDTs","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"carmUSDTs","underlying":"eth:0x500aE64100D7DbDb640531085C2F5d40cDC8930D","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ZamaGovMultisigB (eth:0xBc860b6a4C860C5424B84A056E53ACFb2C99a38F) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.5:
+        "eth:0x8aA8D71520d88a1Ed2B4257348134b94e00A9978"
+++ description: Number of addresses currently listed as multisig members.
+++ severity: HIGH
      values.addresslistLength:
-        5
+        6
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.10:
+        {"permission":"interact","from":"eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.11:
+        {"permission":"interact","from":"eth:0x77F8207ee451441336538bA07a2F425780dED8DB","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.15:
+        {"permission":"interact","from":"eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.16:
+        {"permission":"interact","from":"eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.17:
+        {"permission":"interact","from":"eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.20:
+        {"permission":"interact","from":"eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.26:
+        {"permission":"interact","from":"eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.28:
+        {"permission":"interact","from":"eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.33:
+        {"permission":"interact","from":"eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.38:
+        {"permission":"interact","from":"eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.41:
+        {"permission":"interact","from":"eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.42:
+        {"permission":"upgrade","from":"eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.43:
+        {"permission":"upgrade","from":"eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.45:
+        {"permission":"upgrade","from":"eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.46:
+        {"permission":"upgrade","from":"eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.47:
+        {"permission":"upgrade","from":"eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.51:
+        {"permission":"upgrade","from":"eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.53:
+        {"permission":"upgrade","from":"eth:0x77F8207ee451441336538bA07a2F425780dED8DB","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.54:
+        {"permission":"upgrade","from":"eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.57:
+        {"permission":"upgrade","from":"eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.58:
+        {"permission":"upgrade","from":"eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.59:
+        {"permission":"upgrade","from":"eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.62:
+        {"permission":"upgrade","from":"eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.64:
+        {"permission":"upgrade","from":"eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.66:
+        {"permission":"upgrade","from":"eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.71:
+        {"permission":"upgrade","from":"eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.75:
+        {"permission":"upgrade","from":"eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.78:
+        {"permission":"upgrade","from":"eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
    }
```

```diff
    contract ConfidentialWBTCWrapper (eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789148087
      sinceBlock:
+        25955687
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T17:34:47.000Z","0x2542e4587e213e5d97c9589fb98ce80648043a69f8e55417b045677f64bac13e",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0xb293c90de6003b4312a23ada60e8ae0e519e32ee59ff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a00000000000000000000000002260fac5e5542a773aa44fbcfedf7c193bc2c599000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef300000000000000000000000000000000000000000000000000000000000002600000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000028000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011436f6e666964656e7469616c205742544300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000056357425443000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000009c646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2057425443222c2273796d626f6c223a226357425443222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f66205742544320736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential WBTC\",\"symbol\":\"cWBTC\",\"description\":\"Confidential wrapper of WBTC shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":2455315,"maxTotalSupply":"18446744073709551615","name":"Confidential WBTC","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":100,"symbol":"cWBTC","underlying":"eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.10:
+        {"permission":"interact","from":"eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.11:
+        {"permission":"interact","from":"eth:0x77F8207ee451441336538bA07a2F425780dED8DB","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.15:
+        {"permission":"interact","from":"eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.16:
+        {"permission":"interact","from":"eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.17:
+        {"permission":"interact","from":"eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.20:
+        {"permission":"interact","from":"eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.26:
+        {"permission":"interact","from":"eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.28:
+        {"permission":"interact","from":"eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.33:
+        {"permission":"interact","from":"eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.38:
+        {"permission":"interact","from":"eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.41:
+        {"permission":"interact","from":"eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f","description":"block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership.","role":".owner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.42:
+        {"permission":"upgrade","from":"eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.43:
+        {"permission":"upgrade","from":"eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.45:
+        {"permission":"upgrade","from":"eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.46:
+        {"permission":"upgrade","from":"eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.47:
+        {"permission":"upgrade","from":"eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.51:
+        {"permission":"upgrade","from":"eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.53:
+        {"permission":"upgrade","from":"eth:0x77F8207ee451441336538bA07a2F425780dED8DB","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.54:
+        {"permission":"upgrade","from":"eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.57:
+        {"permission":"upgrade","from":"eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.58:
+        {"permission":"upgrade","from":"eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.59:
+        {"permission":"upgrade","from":"eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.62:
+        {"permission":"upgrade","from":"eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.64:
+        {"permission":"upgrade","from":"eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.66:
+        {"permission":"upgrade","from":"eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.71:
+        {"permission":"upgrade","from":"eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.75:
+        {"permission":"upgrade","from":"eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.78:
+        {"permission":"upgrade","from":"eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f","role":"admin","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
    }
```

```diff
    contract ConfidentialAUSDWrapper (eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789146719
      sinceBlock:
+        25955573
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T17:11:59.000Z","0x696d006e217f5ccda05c1bf61a575622009037f45ec832dac617dbce7edaf677",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0xda30806eba9dd325b0ab4aa4b31b25b773035efd6bff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a000000000000000000000000000000000efe302beaa2b3e6e1b18d08d69a9012a000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000260e816d97f00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000028000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011436f6e666964656e7469616c204155534400000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000056341555344000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000009c646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2041555344222c2273796d626f6c223a226341555344222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f66204155534420736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential AUSD\",\"symbol\":\"cAUSD\",\"description\":\"Confidential wrapper of AUSD shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0xe816d97f","inferredTotalSupply":196279400000,"maxTotalSupply":"18446744073709551615","name":"Confidential AUSD","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1,"symbol":"cAUSD","underlying":"eth:0x00000000eFE302BEAA2b3e6e1b18d08D69a9012a","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ConfidentialTokenWrappersRegistry (eth:0xeb5015fF021DB115aCe010f23F55C2591059bBA0) [zama/ConfidentialTokenWrappersRegistry] {
    +++ description: Registry for Zama confidential token wrappers.
      values.getTokenConfidentialTokenPairs.9:
+        {"tokenAddress":"eth:0x00000000eFE302BEAA2b3e6e1b18d08D69a9012a","confidentialTokenAddress":"eth:0xEa9A15A29DD180c40442142CaeEfC491d37bfDB2","isValid":true}
      values.getTokenConfidentialTokenPairs.10:
+        {"tokenAddress":"eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599","confidentialTokenAddress":"eth:0xd86aE89C089B380f064Fe01899B4071F1eb6Bb3d","isValid":true}
      values.getTokenConfidentialTokenPairs.11:
+        {"tokenAddress":"eth:0x32401B9fb79065Bc15949DE0BD43927492f02F0C","confidentialTokenAddress":"eth:0x76A3f985315aAc9789Cb5BF8A5bb83BFF55FD5a6","isValid":true}
      values.getTokenConfidentialTokenPairs.12:
+        {"tokenAddress":"eth:0x3d5EcCb62974178236A768A7ef14D3ce468Fbe91","confidentialTokenAddress":"eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f","isValid":true}
      values.getTokenConfidentialTokenPairs.13:
+        {"tokenAddress":"eth:0x500aE64100D7DbDb640531085C2F5d40cDC8930D","confidentialTokenAddress":"eth:0xbaC6DeDf2C10D6D381F9DBd9EFd69D93FfCef50B","isValid":true}
      values.getTokenConfidentialTokenPairs.14:
+        {"tokenAddress":"eth:0x55C1B6e461a6334B567bAF0FEb5D728715446f05","confidentialTokenAddress":"eth:0xb6e5299fc56053DD5440104Fd6Fd2A3CD064edbC","isValid":true}
      values.getTokenConfidentialTokenPairs.15:
+        {"tokenAddress":"eth:0x5dc53a23AdC9f2Bed98de6F59F7F309a7c71FF2B","confidentialTokenAddress":"eth:0x2ebBd099f66b0ca94DD82B4c06fe3eEf6AFf853c","isValid":true}
      values.getTokenConfidentialTokenPairs.16:
+        {"tokenAddress":"eth:0x808507121B80c02388fAd14726482e061B8da827","confidentialTokenAddress":"eth:0x8900123F7e17709C1D80eda1E611A9503Cf1B3df","isValid":true}
      values.getTokenConfidentialTokenPairs.17:
+        {"tokenAddress":"eth:0xA2EAaD0D586cF9FD73bb2c09cF6A7E3e187D68cd","confidentialTokenAddress":"eth:0x77F8207ee451441336538bA07a2F425780dED8DB","isValid":true}
      values.getTokenConfidentialTokenPairs.18:
+        {"tokenAddress":"eth:0xB344e331A3cDa61D329fb3Cca2Be5942da87c418","confidentialTokenAddress":"eth:0x9ABb8f3dC2863B1F108DeD7ea41902fEF6732A8c","isValid":true}
      values.getTokenConfidentialTokenPairs.19:
+        {"tokenAddress":"eth:0xbeef003C68896c7D2c3c60d363e8d71a49Ab2bf9","confidentialTokenAddress":"eth:0x1F6A937119c0c34Db0a2c4F000386a3BfD4A9e73","isValid":true}
      values.getTokenConfidentialTokenPairs.20:
+        {"tokenAddress":"eth:0xbeeff07d991C04CD640DE9F15C08ba59c4FEDEb7","confidentialTokenAddress":"eth:0x80Ae7dbCe3c1696d3eeD04Ec8348c3C432322273","isValid":true}
      values.getTokenConfidentialTokenPairs.21:
+        {"tokenAddress":"eth:0xbeeff2C5bF38f90e3482a8b19F12E5a6D2FCa757","confidentialTokenAddress":"eth:0x501b014f86a73A7199E00cB31C0e9565Ac51e51B","isValid":true}
      values.getTokenConfidentialTokenPairs.22:
+        {"tokenAddress":"eth:0xBf29043164660C60A2a72Cd15FFe2304e87B6838","confidentialTokenAddress":"eth:0x63a60aCC304b84eF829b263f28e7b636Bf77d45A","isValid":true}
      values.getTokenConfidentialTokenPairs.23:
+        {"tokenAddress":"eth:0xc207d3f66537D7F66456808379A0E560cF20Da36","confidentialTokenAddress":"eth:0xB1B18Ad1F16D744c470cb6B09Cb826AfFcc9EB30","isValid":true}
      values.getTokenConfidentialTokenPairs.24:
+        {"tokenAddress":"eth:0xE0181090c22579B6A217f1522cbf8c9f1F0C1965","confidentialTokenAddress":"eth:0x4FCCF8046FB7FB7AB76321BD39C27453e396B88f","isValid":true}
      values.getTokenConfidentialTokenPairs.25:
+        {"tokenAddress":"eth:0xb48C056C5608bA2Ee4cD94AF2bF4b1F25295Bd7e","confidentialTokenAddress":"eth:0xA28A369Df348ac232E4DAF7B0Ef90280d8707D7F","isValid":true}
      values.getTokenConfidentialTokenPairsLength:
-        9
+        26
    }
```

```diff
    contract ConfidentialArmcWBTCWrapper (eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "zama/ConfidentialWrapper"
      sourceHashes:
+        ["0x7df5501f3f5ffd35e0c61153fcd76f37533ab73a80adf20a7a19b30c246faea3","0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"]
      description:
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      deployerAddress:
+        "eth:0xe02e3b1cbEc07FC8D03B2eD15ddCe743403A013b"
      sinceTimestamp:
+        1789148987
      sinceBlock:
+        25955762
      values:
+        {"$admin":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","$implementation":"eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","$pastUpgrades":[["2026-09-11T17:49:47.000Z","0xd938d016e57611121abc327202b921dc60afe8d505b7eaee1f0dd7dd67eca127",["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD"]]],"$upgradeCount":1,"blockedUsers":[],"confidentialProtocolId":1,"confidentialTotalSupply":"0xdd80ab784134afca1c9b4e212234cbd1efc5af6adeff00000000000000010500","constructorArgs":["eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD","0x6e690fe60000000000000000000000000000000000000000000000000000000000000120000000000000000000000000000000000000000000000000000000000000016000000000000000000000000000000000000000000000000000000000000001a00000000000000000000000003d5eccb62974178236a768a7ef14d3ce468fbe91000000000000000000000000b6d69d5f334d8b97b194617b53c6ab62f8681ef30000000000000000000000000000000000000000000000000000000000000280000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000015436f6e666964656e7469616c2061726d6357425443000000000000000000000000000000000000000000000000000000000000000000000000000000000000096361726d6357425443000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000a8646174613a6170706c69636174696f6e2f6a736f6e3b757466382c7b226e616d65223a22436f6e666964656e7469616c2061726d6357425443222c2273796d626f6c223a226361726d6357425443222c226465736372697074696f6e223a22436f6e666964656e7469616c2077726170706572206f662061726d635742544320736869656c64696e6720697420696e746f206120636f6e666964656e7469616c20746f6b656e227d00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],"contractURI":"data:application/json;utf8,{\"name\":\"Confidential armcWBTC\",\"symbol\":\"carmcWBTC\",\"description\":\"Confidential wrapper of armcWBTC shielding it into a confidential token\"}","decimals":6,"fheAcl":"eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6","fheCoprocessor":"eth:0xD82385dADa1ae3E969447f20A3164F6213100e75","fheKmsVerifier":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","getUnderlyingDenyListSelector":"0x00000000","inferredTotalSupply":245032,"maxTotalSupply":"18446744073709551615","name":"Confidential armcWBTC","observers":[],"owner":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3","paused":false,"pauser":"eth:0x0000000000000000000000000000000000000000","pendingOwner":"eth:0x0000000000000000000000000000000000000000","rate":1000000000000,"symbol":"carmcWBTC","underlying":"eth:0x3d5EcCb62974178236A768A7ef14D3ce468Fbe91","UPGRADE_INTERFACE_VERSION":"5.0.0"}
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Current owner of the wrapper.","type":"PERMISSION"},"pendingOwner":{"severity":"HIGH","description":"Pending owner for a two-step ownership transfer.","type":"PERMISSION"},"underlying":{"description":"ERC-20 token escrowed by this wrapper."},"getUnderlyingDenyListSelector":{"severity":"HIGH","description":"Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.","type":"RISK_PARAMETER"},"blockedUsers":{"severity":"HIGH","description":"Wrapper-local denylist reconstructed from UserBlocked and UserUnblocked events.","type":"PERMISSION"},"observers":{"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"},"pauser":{"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"},"paused":{"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"},"fheAcl":{"description":"Zama ACL contract used by the confidential token stack to check which accounts/contracts may use encrypted handles."},"fheCoprocessor":{"description":"Zama FHE coprocessor/executor contract that receives encrypted-operation requests and stores encrypted-result handles."},"fheKmsVerifier":{"description":"Zama KMS verifier contract used to verify threshold decryption/signature material returned by the offchain KMS."}}
      implementationNames:
+        {"eth:0xF921A5B0634f4236B21A4e948317abf9a2E86B6f":"ERC1967Proxy","eth:0x35E980f5Fe42BBA64C1ed0332AADACb98faBDDaD":"ConfidentialWrapper"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

## Source code changes

```diff
.../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialAUSDWrapper/ERC1967Proxy.p.sol     |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialArmUSDCpWrapper/ERC1967Proxy.p.sol |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialArmUSDCsWrapper/ERC1967Proxy.p.sol |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialArmUSDTpWrapper/ERC1967Proxy.p.sol |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialArmUSDTsWrapper/ERC1967Proxy.p.sol |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialArmcWBTCWrapper/ERC1967Proxy.p.sol |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialBbqUSDCWrapper/ERC1967Proxy.p.sol  |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialBbqUSDTWrapper/ERC1967Proxy.p.sol  |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialFAUSDeWrapper/ERC1967Proxy.p.sol   |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialFcUSDTWrapper/ERC1967Proxy.p.sol   |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialPAPYWrapper/ERC1967Proxy.p.sol     |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialPENDLEWrapper/ERC1967Proxy.p.sol   |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ERC1967Proxy.p.sol                             |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialRoxUSDCyWrapper/ERC1967Proxy.p.sol |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialRoxcUSDCWrapper/ERC1967Proxy.p.sol |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ERC1967Proxy.p.sol                             |   612 +
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialWBTCWrapper/ERC1967Proxy.p.sol     |   612 +
 34 files changed, 331160 insertions(+)
```

Generated with discovered.json: 0xbcd0be3384308b413c0bb6d085893d42e1a15df6

# Diff at Thu, 27 Aug 2026 12:39:40 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@07685e2b690dd5d880203f3696ff2e1bc300a13d block: 1787648016
- current timestamp: 1787834146

## Description

All nine confidential token wrappers were upgraded to a shared new implementation named `ConfidentialWrapper` (eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8). Compared to the previous `ConfidentialWrapperV3`, the upgrade adds two subsystems:

1. Observers: the owner can add/remove observer accounts that receive a wildcard, non-expiring user-decryption delegation over all wrapper-owned encrypted handles, i.e. they can decrypt every confidential balance and transfer amount of the wrapper.
2. Pausing: an owner-set pauser address can pause wrapping, unwrapping, unwrap finalization and confidential transfers; only the owner can unpause.

## Watched changes

```diff
    contract ConfidentialSteakcUSDCWrapper (eth:0x66Bf74E96900D1a19c7070D939D124f2F565C458) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      template:
-        "zama/ConfidentialWrapperV3"
+        "zama/ConfidentialWrapper"
      sourceHashes.1:
-        "0xc6ef75f9a2275b9cfb58b0322dfb55b63e1630022b171af50f1851ee8052447b"
+        "0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"
      description:
-        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks."
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      values.$implementation:
-        "eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5"
+        "eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"
      values.$pastUpgrades.2:
+        ["2026-08-25T15:59:35.000Z","0x55c55172da4c231406a41da3838bff87dc9b361c62f208fe0e60994a1b82b0b0",["eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"]]
      values.$upgradeCount:
-        2
+        3
+++ description: Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.
+++ severity: HIGH
      values.getUnderlyingDenyListSelector:
-        {"isSet":false,"selector":"0x00000000"}
+        "0x00000000"
+++ description: Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.
+++ severity: HIGH
      values.observers:
+        []
+++ description: Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.
      values.paused:
+        false
+++ description: Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.
      values.pauser:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.getUnderlyingDenyListSelector.description:
-        "Underlying-token denylist hook used by the wrapper. If enabled, the wrapper calls this selector on the underlying token before restricted operations."
+        "Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations."
      fieldMeta.observers:
+        {"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"}
      fieldMeta.pauser:
+        {"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"}
      fieldMeta.paused:
+        {"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5:
-        "ConfidentialWrapperV3"
      implementationNames.eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8:
+        "ConfidentialWrapper"
    }
```

```diff
    contract ConfidentialXAUTWrapper (eth:0x73cc9aF9d6BEFdb3c3fAf8a5E8c05Cb95FdaEEf1) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      template:
-        "zama/ConfidentialWrapperV3"
+        "zama/ConfidentialWrapper"
      sourceHashes.1:
-        "0xc6ef75f9a2275b9cfb58b0322dfb55b63e1630022b171af50f1851ee8052447b"
+        "0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"
      description:
-        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks."
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      values.$implementation:
-        "eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5"
+        "eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"
      values.$pastUpgrades.3:
+        ["2026-08-25T15:59:35.000Z","0x55c55172da4c231406a41da3838bff87dc9b361c62f208fe0e60994a1b82b0b0",["eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.
+++ severity: HIGH
      values.getUnderlyingDenyListSelector:
-        {"isSet":true,"selector":"0xfbac3951"}
+        "0xfbac3951"
+++ description: Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.
+++ severity: HIGH
      values.observers:
+        []
+++ description: Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.
      values.paused:
+        false
+++ description: Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.
      values.pauser:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.getUnderlyingDenyListSelector.description:
-        "Underlying-token denylist hook used by the wrapper. If enabled, the wrapper calls this selector on the underlying token before restricted operations."
+        "Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations."
      fieldMeta.observers:
+        {"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"}
      fieldMeta.pauser:
+        {"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"}
      fieldMeta.paused:
+        {"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5:
-        "ConfidentialWrapperV3"
      implementationNames.eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8:
+        "ConfidentialWrapper"
    }
```

```diff
    contract ConfidentialZAMAWrapper (eth:0x80CB147Fd86dC6dEe3Eee7e4Cee33d1397d98071) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      template:
-        "zama/ConfidentialWrapperV3"
+        "zama/ConfidentialWrapper"
      sourceHashes.1:
-        "0xc6ef75f9a2275b9cfb58b0322dfb55b63e1630022b171af50f1851ee8052447b"
+        "0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"
      description:
-        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks."
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      values.$implementation:
-        "eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5"
+        "eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"
      values.$pastUpgrades.3:
+        ["2026-08-25T15:59:35.000Z","0x55c55172da4c231406a41da3838bff87dc9b361c62f208fe0e60994a1b82b0b0",["eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.
+++ severity: HIGH
      values.getUnderlyingDenyListSelector:
-        {"isSet":false,"selector":"0x00000000"}
+        "0x00000000"
+++ description: Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.
+++ severity: HIGH
      values.observers:
+        []
+++ description: Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.
      values.paused:
+        false
+++ description: Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.
      values.pauser:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.getUnderlyingDenyListSelector.description:
-        "Underlying-token denylist hook used by the wrapper. If enabled, the wrapper calls this selector on the underlying token before restricted operations."
+        "Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations."
      fieldMeta.observers:
+        {"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"}
      fieldMeta.pauser:
+        {"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"}
      fieldMeta.paused:
+        {"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5:
-        "ConfidentialWrapperV3"
      implementationNames.eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8:
+        "ConfidentialWrapper"
    }
```

```diff
    contract ConfidentialBRONWrapper (eth:0x85dE671c3bec1aDeD752c3Cea943521181C826bc) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      template:
-        "zama/ConfidentialWrapperV3"
+        "zama/ConfidentialWrapper"
      sourceHashes.1:
-        "0xc6ef75f9a2275b9cfb58b0322dfb55b63e1630022b171af50f1851ee8052447b"
+        "0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"
      description:
-        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks."
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      values.$implementation:
-        "eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5"
+        "eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"
      values.$pastUpgrades.3:
+        ["2026-08-25T15:59:35.000Z","0x55c55172da4c231406a41da3838bff87dc9b361c62f208fe0e60994a1b82b0b0",["eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.
+++ severity: HIGH
      values.getUnderlyingDenyListSelector:
-        {"isSet":false,"selector":"0x00000000"}
+        "0x00000000"
+++ description: Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.
+++ severity: HIGH
      values.observers:
+        []
+++ description: Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.
      values.paused:
+        false
+++ description: Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.
      values.pauser:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.getUnderlyingDenyListSelector.description:
-        "Underlying-token denylist hook used by the wrapper. If enabled, the wrapper calls this selector on the underlying token before restricted operations."
+        "Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations."
      fieldMeta.observers:
+        {"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"}
      fieldMeta.pauser:
+        {"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"}
      fieldMeta.paused:
+        {"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5:
-        "ConfidentialWrapperV3"
      implementationNames.eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8:
+        "ConfidentialWrapper"
    }
```

```diff
    contract ConfidentialTGBPWrapper (eth:0xa873750ccBafD5ec7Dd13bfD5237d7129832eDD9) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      template:
-        "zama/ConfidentialWrapperV3"
+        "zama/ConfidentialWrapper"
      sourceHashes.1:
-        "0xc6ef75f9a2275b9cfb58b0322dfb55b63e1630022b171af50f1851ee8052447b"
+        "0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"
      description:
-        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks."
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      values.$implementation:
-        "eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5"
+        "eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"
      values.$pastUpgrades.3:
+        ["2026-08-25T15:59:35.000Z","0x55c55172da4c231406a41da3838bff87dc9b361c62f208fe0e60994a1b82b0b0",["eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.
+++ severity: HIGH
      values.getUnderlyingDenyListSelector:
-        {"isSet":true,"selector":"0x97f735d5"}
+        "0x97f735d5"
+++ description: Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.
+++ severity: HIGH
      values.observers:
+        []
+++ description: Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.
      values.paused:
+        false
+++ description: Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.
      values.pauser:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.getUnderlyingDenyListSelector.description:
-        "Underlying-token denylist hook used by the wrapper. If enabled, the wrapper calls this selector on the underlying token before restricted operations."
+        "Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations."
      fieldMeta.observers:
+        {"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"}
      fieldMeta.pauser:
+        {"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"}
      fieldMeta.paused:
+        {"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5:
-        "ConfidentialWrapperV3"
      implementationNames.eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8:
+        "ConfidentialWrapper"
    }
```

```diff
    contract ConfidentialUSDTWrapper (eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      template:
-        "zama/ConfidentialWrapperV3"
+        "zama/ConfidentialWrapper"
      sourceHashes.1:
-        "0xc6ef75f9a2275b9cfb58b0322dfb55b63e1630022b171af50f1851ee8052447b"
+        "0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"
      description:
-        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks."
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      values.$implementation:
-        "eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5"
+        "eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"
      values.$pastUpgrades.3:
+        ["2026-08-25T15:59:35.000Z","0x55c55172da4c231406a41da3838bff87dc9b361c62f208fe0e60994a1b82b0b0",["eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.
+++ severity: HIGH
      values.getUnderlyingDenyListSelector:
-        {"isSet":true,"selector":"0x59bf1abe"}
+        "0x59bf1abe"
+++ description: Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.
+++ severity: HIGH
      values.observers:
+        []
+++ description: Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.
      values.paused:
+        false
+++ description: Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.
      values.pauser:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.getUnderlyingDenyListSelector.description:
-        "Underlying-token denylist hook used by the wrapper. If enabled, the wrapper calls this selector on the underlying token before restricted operations."
+        "Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations."
      fieldMeta.observers:
+        {"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"}
      fieldMeta.pauser:
+        {"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"}
      fieldMeta.paused:
+        {"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5:
-        "ConfidentialWrapperV3"
      implementationNames.eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8:
+        "ConfidentialWrapper"
    }
```

```diff
    contract DAO (eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3) [zama/ZamaDAO] {
    +++ description: Aragon DAO that stores governance state and executes proposal action batches.
      directlyReceivedPermissions.1.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      directlyReceivedPermissions.4.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      directlyReceivedPermissions.5.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      directlyReceivedPermissions.6.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      directlyReceivedPermissions.7.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      directlyReceivedPermissions.8.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      directlyReceivedPermissions.12.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      directlyReceivedPermissions.17.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      directlyReceivedPermissions.18.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
    }
```

```diff
    contract ConfidentialBbqTGBPWrapper (eth:0xBA4cFF6ED6F7Cb2A58776dECa4E984b498446762) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      template:
-        "zama/ConfidentialWrapperV3"
+        "zama/ConfidentialWrapper"
      sourceHashes.1:
-        "0xc6ef75f9a2275b9cfb58b0322dfb55b63e1630022b171af50f1851ee8052447b"
+        "0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"
      description:
-        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks."
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      values.$implementation:
-        "eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5"
+        "eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"
      values.$pastUpgrades.2:
+        ["2026-08-25T15:59:35.000Z","0x55c55172da4c231406a41da3838bff87dc9b361c62f208fe0e60994a1b82b0b0",["eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"]]
      values.$upgradeCount:
-        2
+        3
+++ description: Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.
+++ severity: HIGH
      values.getUnderlyingDenyListSelector:
-        {"isSet":false,"selector":"0x00000000"}
+        "0x00000000"
+++ description: Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.
+++ severity: HIGH
      values.observers:
+        []
+++ description: Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.
      values.paused:
+        false
+++ description: Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.
      values.pauser:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.getUnderlyingDenyListSelector.description:
-        "Underlying-token denylist hook used by the wrapper. If enabled, the wrapper calls this selector on the underlying token before restricted operations."
+        "Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations."
      fieldMeta.observers:
+        {"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"}
      fieldMeta.pauser:
+        {"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"}
      fieldMeta.paused:
+        {"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5:
-        "ConfidentialWrapperV3"
      implementationNames.eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8:
+        "ConfidentialWrapper"
    }
```

```diff
    contract ZamaGovMultisigB (eth:0xBc860b6a4C860C5424B84A056E53ACFb2C99a38F) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.1.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.4.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.5.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.6.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.7.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.8.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.14.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.19.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.20.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
    }
```

```diff
    contract ConfidentialWETHWrapper (eth:0xda9396b82634Ea99243cE51258B6A5Ae512D4893) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      template:
-        "zama/ConfidentialWrapperV3"
+        "zama/ConfidentialWrapper"
      sourceHashes.1:
-        "0xc6ef75f9a2275b9cfb58b0322dfb55b63e1630022b171af50f1851ee8052447b"
+        "0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"
      description:
-        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks."
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      values.$implementation:
-        "eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5"
+        "eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"
      values.$pastUpgrades.3:
+        ["2026-08-25T15:59:35.000Z","0x55c55172da4c231406a41da3838bff87dc9b361c62f208fe0e60994a1b82b0b0",["eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.
+++ severity: HIGH
      values.getUnderlyingDenyListSelector:
-        {"isSet":false,"selector":"0x00000000"}
+        "0x00000000"
+++ description: Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.
+++ severity: HIGH
      values.observers:
+        []
+++ description: Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.
      values.paused:
+        false
+++ description: Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.
      values.pauser:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.getUnderlyingDenyListSelector.description:
-        "Underlying-token denylist hook used by the wrapper. If enabled, the wrapper calls this selector on the underlying token before restricted operations."
+        "Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations."
      fieldMeta.observers:
+        {"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"}
      fieldMeta.pauser:
+        {"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"}
      fieldMeta.paused:
+        {"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5:
-        "ConfidentialWrapperV3"
      implementationNames.eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8:
+        "ConfidentialWrapper"
    }
```

```diff
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.1.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.4.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.5.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.6.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.7.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.8.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.14.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.19.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
      receivedPermissions.20.description:
-        "block and unblock users, and transfer ownership."
+        "block and unblock users, add and remove observers (wildcard decryption access to all balances of this wrapper), set the pauser and the underlying denylist selector, unpause, and transfer ownership."
    }
```

```diff
    contract ConfidentialUSDCWrapper (eth:0xe978F22157048E5DB8E5d07971376e86671672B2) [zama/ConfidentialWrapper] {
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing.
      template:
-        "zama/ConfidentialWrapperV3"
+        "zama/ConfidentialWrapper"
      sourceHashes.1:
-        "0xc6ef75f9a2275b9cfb58b0322dfb55b63e1630022b171af50f1851ee8052447b"
+        "0x111b5cc66fc29cac57ed685c50a509014181cbf98122b5fd89c0449eea3fab5f"
      description:
-        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks."
+        "ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, optional underlying-token denylist checks, owner-managed observers with wildcard decryption access, and pausing."
      values.$implementation:
-        "eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5"
+        "eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"
      values.$pastUpgrades.3:
+        ["2026-08-25T15:59:35.000Z","0x55c55172da4c231406a41da3838bff87dc9b361c62f208fe0e60994a1b82b0b0",["eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations.
+++ severity: HIGH
      values.getUnderlyingDenyListSelector:
-        {"isSet":true,"selector":"0xfe575a87"}
+        "0xfe575a87"
+++ description: Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.
+++ severity: HIGH
      values.observers:
+        []
+++ description: Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.
      values.paused:
+        false
+++ description: Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.
      values.pauser:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.getUnderlyingDenyListSelector.description:
-        "Underlying-token denylist hook used by the wrapper. If enabled, the wrapper calls this selector on the underlying token before restricted operations."
+        "Underlying-token denylist hook used by the wrapper. If enabled (non-zero), the wrapper calls this selector on the underlying token before restricted operations."
      fieldMeta.observers:
+        {"severity":"HIGH","description":"Accounts holding a wildcard user-decryption delegation over all wrapper-owned encrypted handles. Observers can decrypt every confidential balance and transfer amount of this wrapper, so adding one changes its privacy guarantees.","type":"PERMISSION"}
      fieldMeta.pauser:
+        {"description":"Address allowed to pause the wrapper (zero address means pausing is disabled). Only the owner can unpause.","type":"PERMISSION"}
      fieldMeta.paused:
+        {"description":"Whether wrapping, unwrapping, unwrap finalization and confidential transfers are currently halted.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x5226fe30Fa7Bf20C1Cd33F125f77D0c42d3c23b5:
-        "ConfidentialWrapperV3"
      implementationNames.eth:0x2ABad2203Eba104b52cf040cCcFA100Df15687F8:
+        "ConfidentialWrapper"
    }
```

## Source code changes

```diff
.../ConfidentialWrapper.sol}                       |  4239 ++++-
 .../ConfidentialWrapper.sol}                       |  4239 ++++-
 .../ConfidentialWrapper.sol}                       |  4239 ++++-
 .../ConfidentialWrapper.sol}                       |  4239 ++++-
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialWrapperV3.sol => /dev/null         | 15109 ---------------
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialWrapperV3.sol => /dev/null         | 15109 ---------------
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialWrapperV3.sol => /dev/null         | 15109 ---------------
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialWrapperV3.sol => /dev/null         | 15109 ---------------
 .../ConfidentialWrapper.sol                        | 18868 +++++++++++++++++++
 .../ConfidentialWrapperV3.sol => /dev/null         | 15109 ---------------
 14 files changed, 110336 insertions(+), 76505 deletions(-)
```

Generated with discovered.json: 0xdd6926b5de1bf6cee2ab80edba35ef3782a4c169

# Diff at Tue, 25 Aug 2026 08:55:02 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@afee435bc99a79b6a7bbb46fd9865fb0e8b74e89 block: 1786539392
- current timestamp: 1787648016

## Description

Add multisig signer.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x9402c42dB162d5a0927c032136f40Cc9C71853F2"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0x3cda5fd8197379092f8e08a01d89186879f3d6cc

# Diff at Wed, 12 Aug 2026 12:58:00 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fe520bd4ade03975f1066b4ec47ec40ba7f6e27f block: 1786107356
- current timestamp: 1786539392

## Description

Zama FHEVM host-chain upgrade (the Ethereum-side counterpart of the 2026-08-07 Gateway upgrade that moved KMS management off the Gateway): ZamaGovMultisigB executed a DAO (ACL owner) proposal that upgraded four host contracts and initialized two new ones in a single transaction. Governance is unchanged — everything below remains controlled by the Aragon DAO without a timelock.

- KMSVerifier v0.2.0 -> v0.3.0 ([implementation diff](https://disco.l2beat.com/diff/eth:0xd0d0C7E1bc1E2F6Cd00E3b4B1083DdD9969155FD/eth:0x390683dEa46a61786f4F0807bf3559038Cf43Fa4)): all KMS context management (signer sets, thresholds, context create/destroy) is removed from the verifier and moved to the new ProtocolConfig contract. The KMSVerifier is now a stateless proof checker whose signer- and threshold-reads delegate to ProtocolConfig. Public decryption proofs can still select any non-destroyed context via extraData v1.
- New ProtocolConfig v0.1.0 (proxy eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4, impl eth:0x25c76298Fb4d15bFADce4798519a7B37ac0076E7): ACL-owner-governed registry of KMS nodes (signer + tx-sender + metadata) and contexts, now with four separate per-context thresholds: publicDecryption (7), userDecryption (9), kmsGen and mpc. exactly one context is live. the ACL owner can now retune the thresholds of any live context — including the current one — in place, mirroring GatewayConfig v0.6.0 on the Gateway.
- New KMSGeneration v0.1.0 (proxy eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa, impl eth:0x5DD95e97287672b5d86dd3a427E855099E5AC940): FHE key- and CRS-generation is now orchestrated onchain on Ethereum (previously not orchestrated onchain at all after being removed from the Gateway KMSGeneration v0.5.0). The ACL owner triggers keygen/crsgen and can abort them; KMS nodes respond with EIP-712 signatures that reach consensus at the ProtocolConfig kmsGen threshold.
- ACL v0.3.0 -> v0.4.0 ([implementation diff](https://disco.l2beat.com/diff/eth:0x3F6D970d30E1FFE9657aa8072C82dA10eef1c3D6/eth:0x9A017e0ba4c19A325D5a89f5dd2112e605E85418)): adds wildcard user-decryption delegation — a user can delegate user decryption of their handles across all app contracts at once
- FHEVMExecutor v0.3.0 -> v0.4.0 ([implementation diff](https://disco.l2beat.com/diff/eth:0xC38aAfCBB73Fd4bd6f995275079C4Add9C1687E5/eth:0xf444B2B5e45cD07F1E735122F53A2d70A8c81dB5)): adds two n-ary encrypted operations, `fheSum` (sum over up to 100/60 ciphertexts depending on width) and `fheIsIn` (encrypted set membership), with per-element ACL checks on inputs.
- HCULimit v0.2.0 -> v0.3.0 ([implementation diff](https://disco.l2beat.com/diff/eth:0x0F2B7e8F19ADc874F21e27ADAA4B22FC00a0B442/eth:0x69A91389006443448d8E90Fd84B6bDF5ae253837)): adds HCU pricing for the new fheSum/fheIsIn operations and a guard reserving the zero transient-storage slot for the per-transaction HCU accumulator (a handle of 0x0 can no longer read/write it). Limits themselves are unchanged (empty reinitializer).

## Watched changes

```diff
    contract HCULimit (eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2) [zama/ZamaHCULimit_v0_3_0] {
    +++ description: Tracks and enforces per-transaction and per-block homomorphic computation unit limits for FHEVM operation requests. v0.3.0 adds pricing for the fheSum and fheIsIn operations.
      template:
-        "zama/ZamaHCULimit_v0_2_0"
+        "zama/ZamaHCULimit_v0_3_0"
      sourceHashes.1:
-        "0xc52e1b93c97602e6da1f1925e14fc5454426a778875655ec17910be5e217b98e"
+        "0x7ca7880da7a551111a41d9a1673890e2a6c1dd27c3cdf51a82f893b410b2d038"
      description:
-        "Tracks and enforces per-transaction and per-block homomorphic computation unit limits for FHEVM operation requests."
+        "Tracks and enforces per-transaction and per-block homomorphic computation unit limits for FHEVM operation requests. v0.3.0 adds pricing for the fheSum and fheIsIn operations."
      values.$implementation:
-        "eth:0x0F2B7e8F19ADc874F21e27ADAA4B22FC00a0B442"
+        "eth:0x69A91389006443448d8E90Fd84B6bDF5ae253837"
      values.$pastUpgrades.3:
+        ["2026-08-10T11:50:47.000Z","0x3a73cbfe82d45d522aafa83acbc4a44dd89a2b409530e3a52d0076009a036c78",["eth:0x69A91389006443448d8E90Fd84B6bDF5ae253837"]]
      values.$upgradeCount:
-        3
+        4
      values.getVersion:
-        "HCULimit v0.2.0"
+        "HCULimit v0.3.0"
      implementationNames.eth:0x0F2B7e8F19ADc874F21e27ADAA4B22FC00a0B442:
-        "HCULimit"
      implementationNames.eth:0x69A91389006443448d8E90Fd84B6bDF5ae253837:
+        "HCULimit"
    }
```

```diff
    EOA  (eth:0x41b19EB4585450db79ac03ba9503106EC7895905) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    EOA  (eth:0x5d0e7033774dD43eE546D49b72Bd0B561E52f7C8) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    EOA  (eth:0x6016DCA5e91e62826e3FEA1Fb0a763602dc1E385) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    EOA  (eth:0x6e5f02Cd4B33f0Cf4ED5326ac9eE25e5aA8c4921) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    contract KMSVerifier (eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03) [zama/ZamaKMSVerifier_v0_3_0] {
    +++ description: Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Since v0.3.0 it is a stateless proof checker: KMS signer sets and thresholds are read from the ProtocolConfig contract, and confidential token wrappers accept a decrypted value when it is signed by the threshold of the current or any explicitly selected non-destroyed KMS context.
      template:
-        "zama/ZamaKMSVerifier_v0_2_0"
+        "zama/ZamaKMSVerifier_v0_3_0"
      sourceHashes.1:
-        "0xa40292fe461810a065f80e305f6b85ab3ca2cfd416dc965d4791a111554cf638"
+        "0x83222b4971c6b79adbd52cb7d500d84b7d2d59886f828b6a1cdc128dcd2bb9d1"
      description:
-        "Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Confidential token wrappers accept a decrypted value when it is signed by the threshold of the current or any retained non-destroyed KMS context."
+        "Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Since v0.3.0 it is a stateless proof checker: KMS signer sets and thresholds are read from the ProtocolConfig contract, and confidential token wrappers accept a decrypted value when it is signed by the threshold of the current or any explicitly selected non-destroyed KMS context."
      values.$implementation:
-        "eth:0xd0d0C7E1bc1E2F6Cd00E3b4B1083DdD9969155FD"
+        "eth:0x390683dEa46a61786f4F0807bf3559038Cf43Fa4"
      values.$pastUpgrades.3:
+        ["2026-08-10T11:50:47.000Z","0x3a73cbfe82d45d522aafa83acbc4a44dd89a2b409530e3a52d0076009a036c78",["eth:0x390683dEa46a61786f4F0807bf3559038Cf43Fa4"]]
      values.$upgradeCount:
-        3
+        4
      values.createdKmsContexts:
-        []
      values.getVersion:
-        "KMSVerifier v0.2.0"
+        "KMSVerifier v0.3.0"
      values.initialKmsContextId:
-        "3166189940082864718613269121331309980362851143201109172953918312716374638593"
      values.initialKmsContextSigners:
-        ["eth:0xe9f7ecfF21a2e0Ca58eA26ae869FEF38ab49ed6f","eth:0xdC472efa1642D5afB684aAaa546E22FB24AAB965","eth:0xbf05c17BEB0BF2F2c78Cd491A53a148e035279C3","eth:0x915055c5F05C0d88BCdf1e3DfBA18aBD2a18350f","eth:0x41b19EB4585450db79ac03ba9503106EC7895905","eth:0x6e5f02Cd4B33f0Cf4ED5326ac9eE25e5aA8c4921","eth:0x966188a1f697F6A1B5cfA51495DD8A8A7b5CdB8D","eth:0x5d0e7033774dD43eE546D49b72Bd0B561E52f7C8","eth:0xDFc9Dcb3D206AA164770874f36a4B5AD2EE5194f","eth:0x7C5Eeb4D8CED0101799B8Cc212eE874097364F58","eth:0x7C17BE232e5968BDa9516478B798b9E90D013fCC","eth:0x6016DCA5e91e62826e3FEA1Fb0a763602dc1E385","eth:0xB7978e602D2AF68258dA614AF949E014BF0DE0eb"]
+++ description: ProtocolConfig contract that stores the KMS contexts (signer sets and thresholds) this verifier reads during proof verification. Referenced as a compile-time constant without a getter.
      values.protocolConfig:
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
      fieldMeta.aclOwner.severity:
-        "HIGH"
      fieldMeta.aclOwner.description:
-        "Owner of the Zama ACL contract. This account can create a new KMS signer context that immediately becomes the default verifier authority, and can destroy any non-current context."
+        "Owner of the Zama ACL contract. This account is authorized by onlyACLOwner for KMSVerifier upgrades. Context and threshold management moved to ProtocolConfig in v0.3.0."
      fieldMeta.getKmsSigners.severity:
-        "HIGH"
      fieldMeta.getKmsSigners.description:
-        "KMS signers in the current context. Permission coverage is also indexed through initialKmsContextSigners and createdKmsContexts so superseded contexts remain visible."
+        "KMS signers in the current context, read through from ProtocolConfig where they are indexed for permissions and monitoring."
      fieldMeta.initialKmsContextId:
-        {"severity":"HIGH","description":"Identifier of the first v0.2 KMS context created from the source-defined context counter during initialization or migration.","type":"RISK_PARAMETER"}
      fieldMeta.initialKmsContextSigners:
-        {"severity":"HIGH","description":"Signers in the first v0.2 KMS context. This code-defined context remains authorized for public decryption proofs after later rotations unless the ACL owner explicitly destroys it.","type":"PERMISSION"}
      fieldMeta.createdKmsContexts:
-        {"severity":"HIGH","description":"Non-destroyed KMS contexts created after the v0.2 migration, reconstructed from context creation and destruction events. Each context is an immutable signer and threshold snapshot that can attest results for any ciphertext handle; it is not scoped to ciphertext age or key ID.","type":"PERMISSION"}
      fieldMeta.getThreshold.severity:
-        "HIGH"
      fieldMeta.getThreshold.description:
-        "Minimum number of KMS signatures from the current context required to accept a public decryption result. Retained contexts keep their own immutable thresholds."
+        "Minimum number of unique valid KMS signatures required to accept a public decryption result, read through from the ProtocolConfig public-decryption threshold of the current context."
      fieldMeta.getCurrentKmsContextId.severity:
-        "HIGH"
      fieldMeta.getCurrentKmsContextId.description:
-        "Identifier of the context used when proof extraData is empty or starts with version 0. Version 1 extraData can explicitly select any non-destroyed historical context, including for ciphertexts created after that context was superseded."
+        "Identifier of the context used when proof extraData is empty or starts with version 0. Version 1 extraData can explicitly select any non-destroyed context, including for ciphertexts created after that context was superseded."
      fieldMeta.protocolConfig:
+        {"description":"ProtocolConfig contract that stores the KMS contexts (signer sets and thresholds) this verifier reads during proof verification. Referenced as a compile-time constant without a getter.","type":"EXTERNAL"}
      implementationNames.eth:0xd0d0C7E1bc1E2F6Cd00E3b4B1083DdD9969155FD:
-        "KMSVerifier"
      implementationNames.eth:0x390683dEa46a61786f4F0807bf3559038Cf43Fa4:
+        "KMSVerifier"
    }
```

```diff
    EOA  (eth:0x7C17BE232e5968BDa9516478B798b9E90D013fCC) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    EOA  (eth:0x7C5Eeb4D8CED0101799B8Cc212eE874097364F58) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    EOA  (eth:0x915055c5F05C0d88BCdf1e3DfBA18aBD2a18350f) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    EOA  (eth:0x966188a1f697F6A1B5cfA51495DD8A8A7b5CdB8D) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    contract DAO (eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3) [zama/ZamaDAO] {
    +++ description: Aragon DAO that stores governance state and executes proposal action batches.
      directlyReceivedPermissions.5:
-        {"permission":"interact","from":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","description":"create KMS signer contexts with arbitrary signer sets and thresholds, and destroy non-current contexts. A malicious context can attest an inflated unwrap amount and drain pooled wrapper backing.","role":".aclOwner"}
      directlyReceivedPermissions.15.description:
-        "transfer ACL ownership, unpause the ACL, block or unblock accounts, manage PauserSet membership, and create or destroy KMSVerifier signer contexts."
+        "transfer ACL ownership, unpause the ACL, block or unblock accounts, and manage PauserSet membership."
      directlyReceivedPermissions.16:
+        {"permission":"interact","from":"eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4","description":"create KMS contexts with arbitrary node sets and thresholds that immediately become the default verifier authority, destroy non-current contexts, and retune the per-context thresholds (public decryption, user decryption, key generation, MPC) of any live context including the current one. A malicious context or lowered threshold can attest an inflated unwrap amount and drain pooled wrapper backing.","role":".aclOwner"}
      directlyReceivedPermissions.22:
+        {"permission":"interact","from":"eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa","description":"trigger and abort FHE key and CRS generation rounds executed by the KMS nodes.","role":".aclOwner"}
      directlyReceivedPermissions.36:
+        {"permission":"upgrade","from":"eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4","description":"upgrade the ProtocolConfig implementation.","role":".aclOwner"}
      directlyReceivedPermissions.42:
+        {"permission":"upgrade","from":"eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa","description":"upgrade the KMSGeneration implementation.","role":".aclOwner"}
    }
```

```diff
    EOA  (eth:0xB7978e602D2AF68258dA614AF949E014BF0DE0eb) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    contract ZamaGovMultisigB (eth:0xBc860b6a4C860C5424B84A056E53ACFb2C99a38F) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.5:
-        {"permission":"interact","from":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","description":"create KMS signer contexts with arbitrary signer sets and thresholds, and destroy non-current contexts. A malicious context can attest an inflated unwrap amount and drain pooled wrapper backing.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.17.description:
-        "transfer ACL ownership, unpause the ACL, block or unblock accounts, manage PauserSet membership, and create or destroy KMSVerifier signer contexts."
+        "transfer ACL ownership, unpause the ACL, block or unblock accounts, and manage PauserSet membership."
      receivedPermissions.18:
+        {"permission":"interact","from":"eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4","description":"create KMS contexts with arbitrary node sets and thresholds that immediately become the default verifier authority, destroy non-current contexts, and retune the per-context thresholds (public decryption, user decryption, key generation, MPC) of any live context including the current one. A malicious context or lowered threshold can attest an inflated unwrap amount and drain pooled wrapper backing.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.24:
+        {"permission":"interact","from":"eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa","description":"trigger and abort FHE key and CRS generation rounds executed by the KMS nodes.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.38:
+        {"permission":"upgrade","from":"eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4","description":"upgrade the ProtocolConfig implementation.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.44:
+        {"permission":"upgrade","from":"eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa","description":"upgrade the KMSGeneration implementation.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
    }
```

```diff
    EOA  (eth:0xbf05c17BEB0BF2F2c78Cd491A53a148e035279C3) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    contract ACL (eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6) [zama/ZamaACL_v0_4_0] {
    +++ description: Ethereum host-chain access-control registry for encrypted handles, storing handle allowances and delegation state for ciphertext references. Its public-decryption and user-delegation events are mirrored into the Gateway MultichainACL by coprocessor consensus. Since v0.4.0 users can delegate user decryption of their handles across all app contracts at once via a wildcard delegation.
      template:
-        "zama/ZamaACL_v0_3_0"
+        "zama/ZamaACL_v0_4_0"
      sourceHashes.1:
-        "0x47f47986a3024b31fa3caee357720f4fba4ea3fae419ff53eebe1a66e87d69ef"
+        "0xa69c606dd333427d22d0b664b3c7b39118934dd95a2b7b37c737e37b39bba7e5"
      description:
-        "Ethereum host-chain access-control registry for encrypted handles, storing handle allowances and delegation state for ciphertext references. Its public-decryption and user-delegation events are mirrored into the Gateway MultichainACL by coprocessor consensus."
+        "Ethereum host-chain access-control registry for encrypted handles, storing handle allowances and delegation state for ciphertext references. Its public-decryption and user-delegation events are mirrored into the Gateway MultichainACL by coprocessor consensus. Since v0.4.0 users can delegate user decryption of their handles across all app contracts at once via a wildcard delegation."
      values.$implementation:
-        "eth:0x3F6D970d30E1FFE9657aa8072C82dA10eef1c3D6"
+        "eth:0x9A017e0ba4c19A325D5a89f5dd2112e605E85418"
      values.$pastUpgrades.4:
+        ["2026-08-10T11:50:47.000Z","0x3a73cbfe82d45d522aafa83acbc4a44dd89a2b409530e3a52d0076009a036c78",["eth:0x9A017e0ba4c19A325D5a89f5dd2112e605E85418"]]
      values.$upgradeCount:
-        4
+        5
      values.getVersion:
-        "ACL v0.3.0"
+        "ACL v0.4.0"
+++ description: Sentinel contract address that a user can pass to delegateForUserDecryption to delegate user decryption of their handles across all app contracts at once. The wildcard does not bypass per-handle allowances.
      values.WILDCARD_DELEGATION_ADDRESS:
+        "eth:0xFFfFfFffFFfffFFfFFfFFFFFffFFFffffFfFFFfF"
      fieldMeta.owner.description:
-        "Owner of the ACL and host-contract owner checked by onlyACLOwner in the Zama verifier and helper contracts."
+        "Owner of the ACL and host-contract owner checked by onlyACLOwner in the Zama verifier and helper contracts, including ProtocolConfig and KMSGeneration."
      fieldMeta.WILDCARD_DELEGATION_ADDRESS:
+        {"description":"Sentinel contract address that a user can pass to delegateForUserDecryption to delegate user decryption of their handles across all app contracts at once. The wildcard does not bypass per-handle allowances."}
      implementationNames.eth:0x3F6D970d30E1FFE9657aa8072C82dA10eef1c3D6:
-        "ACL"
      implementationNames.eth:0x9A017e0ba4c19A325D5a89f5dd2112e605E85418:
+        "ACL"
    }
```

```diff
    contract ProtocolConfig (eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4) [zama/ZamaProtocolConfig] {
    +++ description: Ethereum host-chain registry of KMS node sets, per-context thresholds, and context lifecycle, introduced in the v0.3.0 KMSVerifier upgrade. A KMS context snapshots node transaction senders and signers; the four per-context thresholds (public decryption, user decryption, key generation, MPC) can be retuned by the ACL owner for any live context, including the current one. A newly created context becomes current immediately; older contexts remain selectable for public decryption proofs until destroyed.
      name:
-        "EmptyUUPSProxy"
+        "ProtocolConfig"
      sourceHashes.1:
-        "0xc71891567f1a766aa3a25d1830c5362e3bcf7682574b11b20a51401acb718db4"
+        "0x3ded50e4089de288e1a23ff043bc49ad1ab743d9c4d68dff679355192bc0edbd"
      values.$implementation:
-        "eth:0xC94790325C61A7D98e90d835ea89777d64b17492"
+        "eth:0x25c76298Fb4d15bFADce4798519a7B37ac0076E7"
      values.$pastUpgrades.1:
+        ["2026-08-10T11:50:47.000Z","0x3a73cbfe82d45d522aafa83acbc4a44dd89a2b409530e3a52d0076009a036c78",["eth:0x25c76298Fb4d15bFADce4798519a7B37ac0076E7"]]
      values.$upgradeCount:
-        1
+        2
+++ description: Owner of the Zama ACL contract. This account is authorized by onlyACLOwner for all ProtocolConfig administration.
+++ severity: HIGH
      values.aclOwner:
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
+++ description: KMS contexts created after the ProtocolConfig migration, reconstructed from NewKmsContext and KmsContextDestroyed events with their node sets and creation thresholds. The context created by initializeFromMigration does not emit this event and is indexed through the live getters and project overrides. Thresholds can be retuned per context after creation.
+++ severity: HIGH
      values.createdKmsContexts:
+        []
+++ description: KMS signers from contexts created after the ProtocolConfig migration. They remain authorized for public decryption proofs that select their context until the ACL owner destroys that context.
+++ severity: HIGH
      values.createdKmsContextSigners:
+        []
+++ description: KMS transaction senders from contexts created after the ProtocolConfig migration. They remain authorized to submit key- and CRS-generation responses for their context until the ACL owner destroys that context.
      values.createdKmsContextTxSenders:
+        []
+++ description: KMS node transaction-sender addresses in the current context. These accounts submit key- and CRS-generation responses to the Ethereum KMSGeneration contract.
      values.currentKmsTxSenders:
+        ["eth:0x711EBE8aA590f9C9904ff279239E89dB2eFbC890","eth:0xB4CE988D382425F64c99A352375F72A5f1cf6FFB","eth:0x4eC7200E392B97913cbD6d8160B011406EB019F1","eth:0xEd1D622bd59d657580aBAc65312b40B4B2dA6236","eth:0x74a1E2e87a4026b7B8b5252c747E514159515e9a","eth:0x0e25B8DB74c754C8275C0B219ba2A6CD7c59E31D","eth:0x577Fd21e4BC7D644A4177C4B89146e1Ab394De04","eth:0xbaac6F9DD84bFB303F05B4DE45A88Eec86855BD0","eth:0x43e4c21cf9d24Dc5b4e00031349EC213A2ba8340","eth:0xC105B5933446658D226582f7A112F49a70b54364","eth:0xbcF4943A856497FB2345409D35f4d1eae9A0363E","eth:0xD227C4B573800EdA3bAdA6DAC872E9134E012e6D","eth:0x487e41623b7FeB464ff79F7326DCa791c9a1c5EC"]
+++ description: KMS contexts destroyed by the ACL owner. Destroyed contexts are invalid: their per-context getters revert and public decryption proofs can no longer select them.
+++ severity: HIGH
      values.destroyedKmsContexts:
+        []
+++ description: Identifier of the current KMS context, used by verifiers when a proof does not explicitly select a historical context.
      values.getCurrentKmsContextId:
+        "3166189940082864718613269121331309980362851143201109172953918312716374638593"
+++ description: Minimum number of KMS responses from the current context required to reach consensus on key- and CRS-generation results in KMSGeneration.
      values.getKmsGenThreshold:
+        7
+++ description: KMS signer addresses in the current context. Their signatures are accepted by the Ethereum KMSVerifier for public decryption results and by KMSGeneration for key- and CRS-generation responses. Signers from other live contexts remain authorized for proofs that select their context until that context is destroyed.
+++ severity: HIGH
      values.getKmsSigners:
+        ["eth:0xe9f7ecfF21a2e0Ca58eA26ae869FEF38ab49ed6f","eth:0xdC472efa1642D5afB684aAaa546E22FB24AAB965","eth:0xbf05c17BEB0BF2F2c78Cd491A53a148e035279C3","eth:0x915055c5F05C0d88BCdf1e3DfBA18aBD2a18350f","eth:0x41b19EB4585450db79ac03ba9503106EC7895905","eth:0x6e5f02Cd4B33f0Cf4ED5326ac9eE25e5aA8c4921","eth:0x966188a1f697F6A1B5cfA51495DD8A8A7b5CdB8D","eth:0x5d0e7033774dD43eE546D49b72Bd0B561E52f7C8","eth:0xDFc9Dcb3D206AA164770874f36a4B5AD2EE5194f","eth:0x7C5Eeb4D8CED0101799B8Cc212eE874097364F58","eth:0x7C17BE232e5968BDa9516478B798b9E90D013fCC","eth:0x6016DCA5e91e62826e3FEA1Fb0a763602dc1E385","eth:0xB7978e602D2AF68258dA614AF949E014BF0DE0eb"]
+++ description: MPC threshold recorded for the current context. The KMS SDK derives its effective MPC threshold from the nodes it knows about instead of reading this value.
      values.getMpcThreshold:
+        4
+++ description: Minimum number of KMS signatures from the current context required to accept a public decryption result. Retunable in place by the ACL owner without rotating the context.
+++ severity: HIGH
      values.getPublicDecryptionThreshold:
+        7
+++ description: Minimum number of KMS signatures from the current context required for user decryption verification. Retunable in place by the ACL owner without rotating the context.
+++ severity: HIGH
      values.getUserDecryptionThreshold:
+        9
      values.getVersion:
+        "ProtocolConfig v0.1.0"
+++ description: Live public-decryption threshold of the migrated context, retunable in place by the ACL owner. It remains security-critical after future rotations while the context is live. This call reverts once the context is destroyed; remove the field then.
+++ severity: HIGH
      values.migratedKmsContextPublicDecryptionThreshold:
+        7
+++ description: Live KMS signer set of the migrated context. Node membership is immutable, so these signers remain authorized for proofs selecting this context after future rotations. This call reverts once the context is destroyed; remove the field then.
+++ severity: HIGH
      values.migratedKmsContextSigners:
+        ["eth:0xe9f7ecfF21a2e0Ca58eA26ae869FEF38ab49ed6f","eth:0xdC472efa1642D5afB684aAaa546E22FB24AAB965","eth:0xbf05c17BEB0BF2F2c78Cd491A53a148e035279C3","eth:0x915055c5F05C0d88BCdf1e3DfBA18aBD2a18350f","eth:0x41b19EB4585450db79ac03ba9503106EC7895905","eth:0x6e5f02Cd4B33f0Cf4ED5326ac9eE25e5aA8c4921","eth:0x966188a1f697F6A1B5cfA51495DD8A8A7b5CdB8D","eth:0x5d0e7033774dD43eE546D49b72Bd0B561E52f7C8","eth:0xDFc9Dcb3D206AA164770874f36a4B5AD2EE5194f","eth:0x7C5Eeb4D8CED0101799B8Cc212eE874097364F58","eth:0x7C17BE232e5968BDa9516478B798b9E90D013fCC","eth:0x6016DCA5e91e62826e3FEA1Fb0a763602dc1E385","eth:0xB7978e602D2AF68258dA614AF949E014BF0DE0eb"]
+++ description: Live user-decryption threshold of the migrated context, retunable in place by the ACL owner. This call reverts once the context is destroyed; remove the field then.
      values.migratedKmsContextUserDecryptionThreshold:
+        9
      errors:
-        {"migratedKmsContextPublicDecryptionThreshold":"Processing error occurred.","migratedKmsContextSigners":"Processing error occurred.","migratedKmsContextUserDecryptionThreshold":"Processing error occurred.","proxiableUUID":"Processing error occurred."}
      fieldMeta.aclOwner:
+        {"severity":"HIGH","description":"Owner of the Zama ACL contract. This account is authorized by onlyACLOwner for all ProtocolConfig administration.","type":"PERMISSION"}
      fieldMeta.getKmsSigners:
+        {"severity":"HIGH","description":"KMS signer addresses in the current context. Their signatures are accepted by the Ethereum KMSVerifier for public decryption results and by KMSGeneration for key- and CRS-generation responses. Signers from other live contexts remain authorized for proofs that select their context until that context is destroyed.","type":"PERMISSION"}
      fieldMeta.currentKmsTxSenders:
+        {"description":"KMS node transaction-sender addresses in the current context. These accounts submit key- and CRS-generation responses to the Ethereum KMSGeneration contract.","type":"PERMISSION"}
      fieldMeta.getPublicDecryptionThreshold:
+        {"severity":"HIGH","description":"Minimum number of KMS signatures from the current context required to accept a public decryption result. Retunable in place by the ACL owner without rotating the context.","type":"RISK_PARAMETER"}
      fieldMeta.getUserDecryptionThreshold:
+        {"severity":"HIGH","description":"Minimum number of KMS signatures from the current context required for user decryption verification. Retunable in place by the ACL owner without rotating the context.","type":"RISK_PARAMETER"}
      fieldMeta.getKmsGenThreshold:
+        {"description":"Minimum number of KMS responses from the current context required to reach consensus on key- and CRS-generation results in KMSGeneration.","type":"RISK_PARAMETER"}
      fieldMeta.getMpcThreshold:
+        {"description":"MPC threshold recorded for the current context. The KMS SDK derives its effective MPC threshold from the nodes it knows about instead of reading this value.","type":"RISK_PARAMETER"}
      fieldMeta.getCurrentKmsContextId:
+        {"description":"Identifier of the current KMS context, used by verifiers when a proof does not explicitly select a historical context.","type":"RISK_PARAMETER"}
      fieldMeta.createdKmsContexts:
+        {"severity":"HIGH","description":"KMS contexts created after the ProtocolConfig migration, reconstructed from NewKmsContext and KmsContextDestroyed events with their node sets and creation thresholds. The context created by initializeFromMigration does not emit this event and is indexed through the live getters and project overrides. Thresholds can be retuned per context after creation.","type":"RISK_PARAMETER"}
      fieldMeta.createdKmsContextSigners:
+        {"severity":"HIGH","description":"KMS signers from contexts created after the ProtocolConfig migration. They remain authorized for public decryption proofs that select their context until the ACL owner destroys that context.","type":"PERMISSION"}
      fieldMeta.createdKmsContextTxSenders:
+        {"description":"KMS transaction senders from contexts created after the ProtocolConfig migration. They remain authorized to submit key- and CRS-generation responses for their context until the ACL owner destroys that context.","type":"PERMISSION"}
      fieldMeta.destroyedKmsContexts:
+        {"severity":"HIGH","description":"KMS contexts destroyed by the ACL owner. Destroyed contexts are invalid: their per-context getters revert and public decryption proofs can no longer select them.","type":"RISK_PARAMETER"}
      implementationNames.eth:0xC94790325C61A7D98e90d835ea89777d64b17492:
-        "EmptyUUPSProxy"
      implementationNames.eth:0x25c76298Fb4d15bFADce4798519a7B37ac0076E7:
+        "ProtocolConfig"
      template:
+        "zama/ZamaProtocolConfig"
      description:
+        "Ethereum host-chain registry of KMS node sets, per-context thresholds, and context lifecycle, introduced in the v0.3.0 KMSVerifier upgrade. A KMS context snapshots node transaction senders and signers; the four per-context thresholds (public decryption, user decryption, key generation, MPC) can be retuned by the ACL owner for any live context, including the current one. A newly created context becomes current immediately; older contexts remain selectable for public decryption proofs until destroyed."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract FHEVMExecutor (eth:0xD82385dADa1ae3E969447f20A3164F6213100e75) [zama/ZamaFHEVMExecutor_v0_4_0] {
    +++ description: FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results. v0.4.0 adds the n-ary encrypted operations fheSum and fheIsIn (encrypted set membership) over bounded ciphertext collections.
      template:
-        "zama/ZamaFHEVMExecutor_v0_3_0"
+        "zama/ZamaFHEVMExecutor_v0_4_0"
      sourceHashes.1:
-        "0xf475718e9125acfc2f69d3c9cca8cedb9a15c644da7490f7f5fe0ae2690a77cc"
+        "0x8521799e0a57218bcbd587c2f46222a266bbcbe2f27780cc0bf6ed66eb9cda1f"
      description:
-        "FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results."
+        "FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results. v0.4.0 adds the n-ary encrypted operations fheSum and fheIsIn (encrypted set membership) over bounded ciphertext collections."
      values.$implementation:
-        "eth:0xC38aAfCBB73Fd4bd6f995275079C4Add9C1687E5"
+        "eth:0xf444B2B5e45cD07F1E735122F53A2d70A8c81dB5"
      values.$pastUpgrades.4:
+        ["2026-08-10T11:50:47.000Z","0x3a73cbfe82d45d522aafa83acbc4a44dd89a2b409530e3a52d0076009a036c78",["eth:0xf444B2B5e45cD07F1E735122F53A2d70A8c81dB5"]]
      values.$upgradeCount:
-        4
+        5
      values.getVersion:
-        "FHEVMExecutor v0.3.0"
+        "FHEVMExecutor v0.4.0"
      implementationNames.eth:0xC38aAfCBB73Fd4bd6f995275079C4Add9C1687E5:
-        "FHEVMExecutor"
      implementationNames.eth:0xf444B2B5e45cD07F1E735122F53A2d70A8c81dB5:
+        "FHEVMExecutor"
    }
```

```diff
    EOA  (eth:0xdC472efa1642D5afB684aAaa546E22FB24AAB965) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    EOA  (eth:0xDFc9Dcb3D206AA164770874f36a4B5AD2EE5194f) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.5:
-        {"permission":"interact","from":"eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03","description":"create KMS signer contexts with arbitrary signer sets and thresholds, and destroy non-current contexts. A malicious context can attest an inflated unwrap amount and drain pooled wrapper backing.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.17.description:
-        "transfer ACL ownership, unpause the ACL, block or unblock accounts, manage PauserSet membership, and create or destroy KMSVerifier signer contexts."
+        "transfer ACL ownership, unpause the ACL, block or unblock accounts, and manage PauserSet membership."
      receivedPermissions.18:
+        {"permission":"interact","from":"eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4","description":"create KMS contexts with arbitrary node sets and thresholds that immediately become the default verifier authority, destroy non-current contexts, and retune the per-context thresholds (public decryption, user decryption, key generation, MPC) of any live context including the current one. A malicious context or lowered threshold can attest an inflated unwrap amount and drain pooled wrapper backing.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.24:
+        {"permission":"interact","from":"eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa","description":"trigger and abort FHE key and CRS generation rounds executed by the KMS nodes.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.38:
+        {"permission":"upgrade","from":"eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4","description":"upgrade the ProtocolConfig implementation.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.44:
+        {"permission":"upgrade","from":"eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa","description":"upgrade the KMSGeneration implementation.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
    }
```

```diff
    EOA  (eth:0xe9f7ecfF21a2e0Ca58eA26ae869FEF38ab49ed6f) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign public decryption results accepted by the KMSVerifier."
+        "sign public decryption results accepted by the KMSVerifier and key- and CRS-generation responses accepted by KMSGeneration."
      receivedPermissions.0.from:
-        "eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03"
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
    }
```

```diff
    contract KMSGeneration (eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa) [zama/ZamaKMSGeneration] {
    +++ description: Orchestrates FHE key and CRS generation on the Ethereum host chain, taking over the workflows removed from the Gateway KMSGeneration in v0.5.0. The ACL owner triggers and aborts generations; KMS node transaction senders registered in ProtocolConfig submit EIP-712-signed responses that activate a key or CRS once the ProtocolConfig key-generation threshold is reached.
      name:
-        "EmptyUUPSProxy"
+        "KMSGeneration"
      sourceHashes.1:
-        "0xc71891567f1a766aa3a25d1830c5362e3bcf7682574b11b20a51401acb718db4"
+        "0x265ec46d9bb4498caf973d6a60d3cbbe1f3ceff12597fcd3140bdff9e6322f76"
      values.$implementation:
-        "eth:0xC94790325C61A7D98e90d835ea89777d64b17492"
+        "eth:0x5DD95e97287672b5d86dd3a427E855099E5AC940"
      values.$pastUpgrades.1:
+        ["2026-08-10T11:50:47.000Z","0x3a73cbfe82d45d522aafa83acbc4a44dd89a2b409530e3a52d0076009a036c78",["eth:0x5DD95e97287672b5d86dd3a427E855099E5AC940"]]
      values.$upgradeCount:
-        1
+        2
+++ description: Owner of the Zama ACL contract. This account is authorized by onlyACLOwner for KMSGeneration administration.
      values.aclOwner:
+        "eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"
+++ description: EIP-712 domain against which KMS key- and CRS-generation response signatures are verified.
      values.eip712Domain:
+        {"fields":"0x0f","name":"KMSGeneration","version":"1","chainId":1,"verifyingContract":"eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]}
+++ description: Identifier of the currently active CRS generated through this contract.
      values.getActiveCrsId:
+        "2261564242916331941866620800950935700259179388000792266395655937654553313281"
+++ description: Identifier of the currently active FHE key generated through this contract.
      values.getActiveKeyId:
+        "1809251394333065553493296640760748560207343510400633813116524750123642650625"
      values.getCrsCounter:
+        "2261564242916331941866620800950935700259179388000792266395655937654553313281"
      values.getKeyCounter:
+        "1809251394333065553493296640760748560207343510400633813116524750123642650625"
      values.getVersion:
+        "KMSGeneration v0.1.0"
+++ description: ProtocolConfig contract providing the KMS node set and the key-generation consensus threshold. Referenced as a compile-time constant without a getter.
      values.protocolConfig:
+        "eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4"
      errors:
-        {"proxiableUUID":"Processing error occurred."}
      implementationNames.eth:0xC94790325C61A7D98e90d835ea89777d64b17492:
-        "EmptyUUPSProxy"
      implementationNames.eth:0x5DD95e97287672b5d86dd3a427E855099E5AC940:
+        "KMSGeneration"
      template:
+        "zama/ZamaKMSGeneration"
      description:
+        "Orchestrates FHE key and CRS generation on the Ethereum host chain, taking over the workflows removed from the Gateway KMSGeneration in v0.5.0. The ACL owner triggers and aborts generations; KMS node transaction senders registered in ProtocolConfig submit EIP-712-signed responses that activate a key or CRS once the ProtocolConfig key-generation threshold is reached."
      fieldMeta:
+        {"protocolConfig":{"description":"ProtocolConfig contract providing the KMS node set and the key-generation consensus threshold. Referenced as a compile-time constant without a getter.","type":"EXTERNAL"},"aclOwner":{"description":"Owner of the Zama ACL contract. This account is authorized by onlyACLOwner for KMSGeneration administration.","type":"PERMISSION"},"getActiveKeyId":{"description":"Identifier of the currently active FHE key generated through this contract."},"getActiveCrsId":{"description":"Identifier of the currently active CRS generated through this contract."},"eip712Domain":{"description":"EIP-712 domain against which KMS key- and CRS-generation response signatures are verified."}}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

## Source code changes

```diff
.../{.flat@1786107356 => .flat}/ACL/ACL.sol        |   93 +-
 .../EmptyUUPSProxy.sol => /dev/null                | 1172 -----
 .../EmptyUUPSProxy.sol => /dev/null                | 1172 -----
 .../FHEVMExecutor/FHEVMExecutor.sol                |  657 ++-
 .../HCULimit/HCULimit.sol                          |  237 +-
 .../ERC1967Proxy.p.sol                             |    0
 .../KMSGeneration.sol                              | 5465 ++++++++++++++++++++
 .../ERC1967Proxy.p.sol                             |    0
 .../KMSGeneration.sol                              |    0
 .../KMSVerifier/KMSVerifier.sol                    |  569 +-
 .../ProtocolConfig}/ERC1967Proxy.p.sol             |    0
 .../.flat/ProtocolConfig/ProtocolConfig.sol        | 3956 ++++++++++++++
 12 files changed, 10548 insertions(+), 2773 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786107356 (main branch discovery), not current.

```diff
    contract KMSVerifier (eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03) [zama/ZamaKMSVerifier_v0_2_0] {
    +++ description: Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Confidential token wrappers accept a decrypted value when it is signed by the threshold of the current or any retained non-destroyed KMS context.
      values.initialKmsContextThreshold:
-        7
      fieldMeta.initialKmsContextThreshold:
-        {"severity":"HIGH","description":"Immutable public-decryption threshold assigned to initialKmsContextId during the v0.2 migration. It remains security-critical after rotation while initialKmsContextSigners is non-empty; an empty signer list means the context was destroyed.","type":"RISK_PARAMETER"}
    }
```

```diff
+   Status: CREATED
    contract EmptyUUPSProxy (eth:0xD8236B57394f90726b26aB25D38CeAC776E1a7C4) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract EmptyUUPSProxy (eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa) [N/A]
    +++ description: None
```

Generated with discovered.json: 0x55d44c4022a34a2b451603062a4b613f2b96a88c

# Diff at Fri, 07 Aug 2026 12:57:23 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3952db2ad8479541c0493e01971033f3859abf91 block: 1785844532
- current timestamp: 1786107356

## Description

Zama Gateway upgrade: a larger upgrade that touches key generation and is only half deployed.

- Decryption v0.4.0 -> v0.5.0: requests now pin a KMS context at request time and responses must reference the pinned context
- GatewayConfig v0.5.0 -> v0.6.0: the owner can now destroy non-current KMS contexts (immediately invalidating them for decryption), retune thresholds of any live context (context-scoped events), and disable/enable/remove host chains. Coprocessor updates now require InputVerification to be paused.
- KMSGeneration v0.4.0 -> v0.5.0: now view-only; all key/CRS/PRSS/resharing workflows were removed from the gateway after their move to Ethereum (getActiveKeyId/getActiveCrsId are gone).
- InputVerification v0.3.0 -> v0.4.0 and CiphertextCommits v0.3.0 -> v0.4.0: minor; both now reject requests/handles from disabled host chains,  and CiphertextCommits dropped its KMSGeneration reference.
- a Polygon host chain (chainId 137) is now registered in GatewayConfig.

## Watched changes

```diff
    EOA  (zama:0x0e25B8DB74c754C8275C0B219ba2A6CD7c59E31D) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    contract Decryption (zama:0x0f6024a97684f7d90ddb0fAAD79cB15F2C888D24) [zama/Decryption_v0_5_0] {
    +++ description: Gateway contract that orchestrates public and user decryption requests and checks committed ciphertext material. Each request pins a KMS context at request time (explicitly through extraData or the then-current context) and rejects unknown or destroyed contexts; responses must reference the pinned context. Requests recorded before v0.5.0 fall back to the context declared by each response. KMS nodes enforce host-chain ACL state offchain, and Ethereum KMSVerifier verifies public results against this contract's EIP-712 domain.
      template:
-        "zama/Decryption_v0_4_0"
+        "zama/Decryption_v0_5_0"
      sourceHashes.1:
-        "0xcd821ac822a19a355acde1dd7ce435e2a6e16e21017756b899c058ee64552e28"
+        "0x1dd2af26cc2be12ff30232e8df9c95ec66fcbc987f40372ad56a9d8f1073260c"
      description:
-        "Gateway contract that orchestrates public and user decryption requests and checks committed ciphertext material. Each response independently selects a KMS context through extraData, or uses the context current when the response executes; requests do not store a context. KMS nodes enforce host-chain ACL state offchain, and Ethereum KMSVerifier verifies public results against this contract's EIP-712 domain."
+        "Gateway contract that orchestrates public and user decryption requests and checks committed ciphertext material. Each request pins a KMS context at request time (explicitly through extraData or the then-current context) and rejects unknown or destroyed contexts; responses must reference the pinned context. Requests recorded before v0.5.0 fall back to the context declared by each response. KMS nodes enforce host-chain ACL state offchain, and Ethereum KMSVerifier verifies public results against this contract's EIP-712 domain."
      values.$implementation:
-        "zama:0x943CEfD1A00d3ae5b298bB10D4EddA09B279C8B0"
+        "zama:0x86F8e9626cCff3f2eB3dA248F33DfF43531DBFD8"
      values.$pastUpgrades.4:
+        ["2026-08-06T17:11:04.000Z","0x350755101263bed64dc377ef6f3ef07f95f97918b689967a60ee625d0d9e025c",["zama:0x86F8e9626cCff3f2eB3dA248F33DfF43531DBFD8"]]
      values.$upgradeCount:
-        4
+        5
      values.getVersion:
-        "Decryption v0.4.0"
+        "Decryption v0.5.0"
      fieldMeta.gatewayMultichainACL.description:
-        "MultichainACL contract containing the gateway-side host-chain ACL mirror. The upgraded Decryption contract no longer checks it onchain and relies on KMS nodes to enforce ACL state."
+        "MultichainACL contract containing the gateway-side host-chain ACL mirror. Decryption does not check it onchain and relies on KMS nodes to enforce ACL state."
      fieldMeta.gatewayKmsTxSenders.description:
-        "KMS transaction-sender addresses configured in the current GatewayConfig context. Historical context senders can also submit responses when response extraData explicitly selects their retained context. Post-migration contexts are indexed on GatewayConfig; migration-created membership requires a project override because no creation event was emitted."
+        "KMS transaction-sender addresses configured in the current GatewayConfig context. Senders from other live contexts can still submit responses to requests that pinned their context; destroying a context revokes this. Post-migration contexts are indexed on GatewayConfig; migration-created membership requires a project override because no creation event was emitted."
      fieldMeta.gatewayKmsSigners.description:
-        "KMS signer addresses configured in the current GatewayConfig context. Historical context signers can also sign responses when response extraData explicitly selects their retained context. Post-migration contexts are indexed on GatewayConfig; migration-created membership requires a project override because no creation event was emitted."
+        "KMS signer addresses configured in the current GatewayConfig context. Signers from other live contexts can still sign responses to requests that pinned their context; destroying a context revokes this. Post-migration contexts are indexed on GatewayConfig; migration-created membership requires a project override because no creation event was emitted."
      fieldMeta.gatewayKmsContextId.description:
-        "Current GatewayConfig KMS context used by responses whose extraData is empty or starts with version 0. Requests do not bind this value, so a rotation can change the context used to answer an already pending request."
+        "Current GatewayConfig KMS context, pinned by new requests whose extraData is empty or starts with version 0. The pin is stored per request, so a later rotation does not change the context or thresholds used to answer a pending request. Requests recorded before v0.5.0 have no pin and fall back to the context declared by each response."
      fieldMeta.gatewayPublicDecryptionThreshold.description:
-        "Minimum matching-signature count for the current context. Public responses are grouped by a digest containing raw extraData; identical empty or version 0 extraData can accumulate responses across a context rotation while the last response selects the threshold checked."
+        "Minimum matching-signature count for public decryption consensus in the current context. Each request is answered under the threshold of its pinned context, which the GatewayConfig owner can retune per context."
      fieldMeta.gatewayUserDecryptionThreshold.description:
-        "Minimum response count for the current context. User response counts are stored per request rather than per context, so valid shares submitted under different contexts can be combined and the last response selects the threshold checked."
+        "Minimum response count for user decryption consensus in the current context. Each request is answered under the threshold of its pinned context, which the GatewayConfig owner can retune per context."
      implementationNames.zama:0x943CEfD1A00d3ae5b298bB10D4EddA09B279C8B0:
-        "Decryption"
      implementationNames.zama:0x86F8e9626cCff3f2eB3dA248F33DfF43531DBFD8:
+        "Decryption"
    }
```

```diff
    contract KMSGeneration (zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3) [zama/KMSGeneration_v0_5_0] {
    +++ description: View-only gateway contract retaining historical queries for previously generated FHE keys and CRS materials. All state-changing key-generation, CRS-generation, PRSS, and key-resharing workflows were removed in v0.5.0 after their move to Ethereum.
      template:
-        "zama/KMSGeneration"
+        "zama/KMSGeneration_v0_5_0"
      sourceHashes.1:
-        "0x24b946dbf9b33a087ddcfba5bef6adfb4fb85c47ee48d0f3d35487b5a76900dc"
+        "0x19abe2dec360556cd7dd3bbf0197f56dcaf76dc5889859f0e18046a971c70498"
      description:
-        "Gateway contract that orchestrates FHE key generation, CRS generation, PRSS initialization, and key resharing through threshold KMS responses."
+        "View-only gateway contract retaining historical queries for previously generated FHE keys and CRS materials. All state-changing key-generation, CRS-generation, PRSS, and key-resharing workflows were removed in v0.5.0 after their move to Ethereum."
      values.$implementation:
-        "zama:0x3d345DFc156381E6060Cdf652cDf7f92DF94fAFF"
+        "zama:0x68CEb7709aC1bcD60e36c4144a243A445A2cb076"
      values.$pastUpgrades.3:
+        ["2026-08-06T17:11:04.000Z","0x350755101263bed64dc377ef6f3ef07f95f97918b689967a60ee625d0d9e025c",["zama:0x68CEb7709aC1bcD60e36c4144a243A445A2cb076"]]
      values.$upgradeCount:
-        3
+        4
      values.gatewayKmsGenThreshold:
-        7
      values.gatewayKmsSigners:
-        ["zama:0xe9f7ecfF21a2e0Ca58eA26ae869FEF38ab49ed6f","zama:0xdC472efa1642D5afB684aAaa546E22FB24AAB965","zama:0xbf05c17BEB0BF2F2c78Cd491A53a148e035279C3","zama:0x915055c5F05C0d88BCdf1e3DfBA18aBD2a18350f","zama:0x41b19EB4585450db79ac03ba9503106EC7895905","zama:0x6e5f02Cd4B33f0Cf4ED5326ac9eE25e5aA8c4921","zama:0x966188a1f697F6A1B5cfA51495DD8A8A7b5CdB8D","zama:0x5d0e7033774dD43eE546D49b72Bd0B561E52f7C8","zama:0xDFc9Dcb3D206AA164770874f36a4B5AD2EE5194f","zama:0x7C5Eeb4D8CED0101799B8Cc212eE874097364F58","zama:0x7C17BE232e5968BDa9516478B798b9E90D013fCC","zama:0x6016DCA5e91e62826e3FEA1Fb0a763602dc1E385","zama:0xB7978e602D2AF68258dA614AF949E014BF0DE0eb"]
      values.gatewayKmsTxSenders:
-        ["zama:0x711EBE8aA590f9C9904ff279239E89dB2eFbC890","zama:0xB4CE988D382425F64c99A352375F72A5f1cf6FFB","zama:0x4eC7200E392B97913cbD6d8160B011406EB019F1","zama:0xEd1D622bd59d657580aBAc65312b40B4B2dA6236","zama:0x74a1E2e87a4026b7B8b5252c747E514159515e9a","zama:0x0e25B8DB74c754C8275C0B219ba2A6CD7c59E31D","zama:0x577Fd21e4BC7D644A4177C4B89146e1Ab394De04","zama:0xbaac6F9DD84bFB303F05B4DE45A88Eec86855BD0","zama:0x43e4c21cf9d24Dc5b4e00031349EC213A2ba8340","zama:0xC105B5933446658D226582f7A112F49a70b54364","zama:0xbcF4943A856497FB2345409D35f4d1eae9A0363E","zama:0xD227C4B573800EdA3bAdA6DAC872E9134E012e6D","zama:0x487e41623b7FeB464ff79F7326DCa791c9a1c5EC"]
      values.getActiveCrsId:
-        "2261564242916331941866620800950935700259179388000792266395655937654553313281"
      values.getActiveKeyId:
-        "1809251394333065553493296640760748560207343510400633813116524750123642650625"
      values.getVersion:
-        "KMSGeneration v0.4.0"
+        "KMSGeneration v0.5.0"
      fieldMeta.gatewayConfig.description:
-        "GatewayConfig contract used as the source of truth for the gateway owner, KMS set, and KMS generation threshold."
+        "GatewayConfig contract used as the source of truth for the gateway owner and for resolving KMS node storage URLs in historical material queries."
      fieldMeta.gatewayOwner.description:
-        "Owner of GatewayConfig. This account authorizes KMSGeneration upgrades and can trigger key, CRS, PRSS, and key-resharing workflows."
+        "Owner of GatewayConfig. This account authorizes KMSGeneration upgrades."
      fieldMeta.gatewayKmsTxSenders:
-        {"severity":"HIGH","description":"KMS transaction-sender addresses configured in GatewayConfig. These accounts may submit preprocessing keygen, keygen, and CRS generation responses.","type":"PERMISSION"}
      fieldMeta.gatewayKmsSigners:
-        {"severity":"HIGH","description":"KMS signer addresses configured in GatewayConfig. Their EIP-712 signatures determine whether key and CRS generation responses reach threshold.","type":"PERMISSION"}
      fieldMeta.gatewayKmsGenThreshold:
-        {"severity":"HIGH","description":"Minimum number of matching KMS responses required before key or CRS generation reaches consensus.","type":"RISK_PARAMETER"}
      fieldMeta.getActiveKeyId:
-        {"severity":"HIGH","description":"Identifier of the active FHE key generated through KMS consensus.","type":"RISK_PARAMETER"}
      fieldMeta.getActiveCrsId:
-        {"severity":"HIGH","description":"Identifier of the active CRS generated through KMS consensus.","type":"RISK_PARAMETER"}
      fieldMeta.eip712Domain.description:
-        "EIP-712 domain used when validating KMS signatures over key-generation and CRS-generation responses."
+        "EIP-712 domain retained from the KMS generation workflows removed in v0.5.0."
      implementationNames.zama:0x3d345DFc156381E6060Cdf652cDf7f92DF94fAFF:
-        "KMSGeneration"
      implementationNames.zama:0x68CEb7709aC1bcD60e36c4144a243A445A2cb076:
+        "KMSGeneration"
    }
```

```diff
    EOA  (zama:0x41b19EB4585450db79ac03ba9503106EC7895905) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    EOA  (zama:0x43e4c21cf9d24Dc5b4e00031349EC213A2ba8340) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    EOA  (zama:0x487e41623b7FeB464ff79F7326DCa791c9a1c5EC) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    EOA  (zama:0x4eC7200E392B97913cbD6d8160B011406EB019F1) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    EOA  (zama:0x577Fd21e4BC7D644A4177C4B89146e1Ab394De04) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    EOA  (zama:0x5d0e7033774dD43eE546D49b72Bd0B561E52f7C8) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    contract SafeL2 (zama:0x5f0F86BcEad6976711C9B131bCa5D30E767fe2bE) [GnosisSafe] {
    +++ description: Gateway owner Safe. Its LayerZero governance module is outside the Zama Gateway protocol surface covered here.
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"start KMS key generation, CRS generation, PRSS initialization, and key resharing.","role":".gatewayOwner"}
      receivedPermissions.5.description:
-        "create KMS contexts that immediately become current, update current thresholds and other gateway configuration, transfer ownership, and unpause gateway workflow contracts. Historical KMS contexts cannot be removed in this version."
+        "create KMS contexts that immediately become current, destroy historical KMS contexts, update thresholds of any live context, manage coprocessors, custodians and host chains, transfer ownership, and unpause gateway workflow contracts."
    }
```

```diff
    EOA  (zama:0x6016DCA5e91e62826e3FEA1Fb0a763602dc1E385) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    EOA  (zama:0x6e5f02Cd4B33f0Cf4ED5326ac9eE25e5aA8c4921) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    EOA  (zama:0x711EBE8aA590f9C9904ff279239E89dB2eFbC890) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    EOA  (zama:0x74a1E2e87a4026b7B8b5252c747E514159515e9a) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    EOA  (zama:0x7C17BE232e5968BDa9516478B798b9E90D013fCC) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    EOA  (zama:0x7C5Eeb4D8CED0101799B8Cc212eE874097364F58) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    EOA  (zama:0x915055c5F05C0d88BCdf1e3DfBA18aBD2a18350f) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    EOA  (zama:0x966188a1f697F6A1B5cfA51495DD8A8A7b5CdB8D) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    EOA  (zama:0xB4CE988D382425F64c99A352375F72A5f1cf6FFB) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    EOA  (zama:0xB7978e602D2AF68258dA614AF949E014BF0DE0eb) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    EOA  (zama:0xbaac6F9DD84bFB303F05B4DE45A88Eec86855BD0) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    EOA  (zama:0xbcF4943A856497FB2345409D35f4d1eae9A0363E) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    EOA  (zama:0xbf05c17BEB0BF2F2c78Cd491A53a148e035279C3) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    EOA  (zama:0xC105B5933446658D226582f7A112F49a70b54364) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    contract InputVerification (zama:0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287) [zama/InputVerification] {
    +++ description: Gateway contract that receives encrypted input verification requests from registered and enabled host chains, collects coprocessor responses, and emits a threshold-signed attestation once coprocessor consensus is reached. Ethereum InputVerifier verifies attestations against this contract's EIP-712 domain.
      sourceHashes.1:
-        "0x52c38ce781ecef28b118222541c9b079f2ae7d6402452584e620e84ca347875f"
+        "0x58bb055397e294a46ebccbc53c94bb2494bf05acd7ad77f2fb7cc46b3ef1eb92"
      values.$implementation:
-        "zama:0xA08c4367eB984945da2dad5BF7d94D1B2863197A"
+        "zama:0xf9f0F5ef8301CF1573EBe0F45E13A4CabB621821"
      values.$pastUpgrades.3:
+        ["2026-08-06T17:11:04.000Z","0x350755101263bed64dc377ef6f3ef07f95f97918b689967a60ee625d0d9e025c",["zama:0xf9f0F5ef8301CF1573EBe0F45E13A4CabB621821"]]
      values.$upgradeCount:
-        3
+        4
      values.getVersion:
-        "InputVerification v0.3.0"
+        "InputVerification v0.4.0"
      implementationNames.zama:0xA08c4367eB984945da2dad5BF7d94D1B2863197A:
-        "InputVerification"
      implementationNames.zama:0xf9f0F5ef8301CF1573EBe0F45E13A4CabB621821:
+        "InputVerification"
    }
```

```diff
    EOA  (zama:0xD227C4B573800EdA3bAdA6DAC872E9134E012e6D) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

```diff
    contract CiphertextCommits (zama:0xd82cF70FC102028cd01acB87D0E107780ae4F41F) [zama/CiphertextCommits] {
    +++ description: Gateway contract that stores ciphertext and SNS ciphertext digests after coprocessor consensus, allowing decryption requests to reference committed ciphertext material. Digests referencing unregistered or disabled host chains are rejected.
      sourceHashes.1:
-        "0x70a834887489420cb7ea7044739bcc74d735be01e262a27ea23132992d21a898"
+        "0xa3aa22a184258ca16a5d83ce495ae0d307d4c5ec9fda8a7622d4f95728f4af03"
      values.$implementation:
-        "zama:0xC92f2dc7eF79728ed32e745020EF463270217e78"
+        "zama:0xB373Ae42736E3C266D4A5D090c00c7f0Bda06622"
      values.$pastUpgrades.3:
+        ["2026-08-06T17:11:04.000Z","0x350755101263bed64dc377ef6f3ef07f95f97918b689967a60ee625d0d9e025c",["zama:0xB373Ae42736E3C266D4A5D090c00c7f0Bda06622"]]
      values.$upgradeCount:
-        3
+        4
      values.getVersion:
-        "CiphertextCommits v0.3.0"
+        "CiphertextCommits v0.4.0"
      implementationNames.zama:0xC92f2dc7eF79728ed32e745020EF463270217e78:
-        "CiphertextCommits"
      implementationNames.zama:0xB373Ae42736E3C266D4A5D090c00c7f0Bda06622:
+        "CiphertextCommits"
    }
```

```diff
    EOA  (zama:0xdC472efa1642D5afB684aAaa546E22FB24AAB965) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    contract GatewayConfig (zama:0xDE537Be194777A56f8B19d14079E6a78249390ab) [zama/GatewayConfig_v0_6_0] {
    +++ description: Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; the owner can create new contexts, retune the thresholds of any live context, and destroy non-current contexts, which immediately invalidates them for decryption. Registered host chains can be disabled, re-enabled, or removed by the owner.
      template:
-        "zama/GatewayConfig_v0_5_0"
+        "zama/GatewayConfig_v0_6_0"
      sourceHashes.1:
-        "0x1089121569189032b8cee0dae0c71eedecf7757f712a6d14ef684915093c6747"
+        "0xe903576aaecdd97c5036c6bc029149a11b44484c78d9c6b0d802a882d4744597"
      description:
-        "Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; historical contexts remain stored and selectable by Decryption because this version has no context-destruction function."
+        "Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; the owner can create new contexts, retune the thresholds of any live context, and destroy non-current contexts, which immediately invalidates them for decryption. Registered host chains can be disabled, re-enabled, or removed by the owner."
      values.$implementation:
-        "zama:0x2294E3C211238Ae31E2824576CCd7f996CC7Dc00"
+        "zama:0x1950aD98e834f6c07553365196d4CddeD179c536"
      values.$pastUpgrades.4:
+        ["2026-08-06T17:11:04.000Z","0x350755101263bed64dc377ef6f3ef07f95f97918b689967a60ee625d0d9e025c",["zama:0x1950aD98e834f6c07553365196d4CddeD179c536"]]
      values.$upgradeCount:
-        4
+        5
+++ description: Registered host chains and their host-chain FHEVMExecutor and ACL endpoints. Returned addresses belong to the listed host chain, not to the gateway chain; Ethereum entries are exposed as formatted cross-chain references in ethereumHostChains.
      values.getHostChains.1:
+        {"chainId":137,"fhevmExecutorAddress":"zama:0xAB0075E77fe06083f52bdf10e2ccDB3712483057","aclAddress":"zama:0x6737F17e31cf26a1b62fb0362acC5a16CB156F49","name":"polygon","website":"https://polygonscan.com"}
      values.getVersion:
-        "GatewayConfig v0.5.0"
+        "GatewayConfig v0.6.0"
+++ description: KMS contexts destroyed by the owner. Destroyed contexts are invalid: their per-context getters revert, new requests cannot pin them, and pending requests pinned to them can no longer reach consensus.
+++ severity: HIGH
      values.destroyedKmsContexts:
+        []
+++ description: Registered host chains currently disabled by the owner. Gateway workflows reject requests and ciphertext handles referencing disabled chains; a chain must be disabled before it can be removed.
+++ severity: HIGH
      values.disabledHostChains:
+        []
      fieldMeta.owner.description:
-        "Owner of GatewayConfig. This account creates KMS contexts, changes the current context's thresholds, manages coprocessors, custodians and host chains, transfers ownership, and unpauses gateway contracts. A newly created context becomes current immediately, while all older contexts remain selectable by Decryption."
+        "Owner of GatewayConfig. This account creates and destroys KMS contexts, changes the thresholds of any live context, manages coprocessors, custodians and host chains (including disabling and removing them), transfers ownership, and unpauses gateway contracts. A newly created context becomes current immediately; older contexts remain selectable by Decryption requests until destroyed."
      fieldMeta.inputVerification.description:
-        "InputVerification workflow contract paused and unpaused by GatewayConfig."
+        "InputVerification workflow contract paused and unpaused by GatewayConfig. Coprocessor set and threshold updates require this contract to be paused first."
      fieldMeta.ethereumHostChains.description:
-        "Ethereum host-chain endpoints registered in GatewayConfig, derived from getHostChains entries with chainId 1. These are the L1 FHEVMExecutor and ACL contracts whose state is used by the Gateway workflows."
+        "Ethereum host-chain endpoints registered in GatewayConfig, derived from getHostChains entries with chainId 1. These are the L1 FHEVMExecutor and ACL contracts whose state is used by the Gateway workflows. Disabled-but-not-removed chains still appear here; see disabledHostChains."
      fieldMeta.getKmsTxSenders.description:
-        "KMS transaction-sender addresses in the current Gateway context. Historical context senders remain authorized for Decryption responses that explicitly select their context; post-migration contexts are indexed here and the migrated context is indexed on Decryption."
+        "KMS transaction-sender addresses in the current Gateway context. Senders from other live contexts remain authorized for Decryption requests that pinned their context until the context is destroyed; post-migration contexts are indexed here and the migrated context is indexed on Decryption."
      fieldMeta.getKmsSigners.description:
-        "KMS signer addresses in the current Gateway context. Historical context signers remain authorized for explicitly selected Decryption responses; post-migration contexts are indexed here and the migrated context is indexed on Decryption."
+        "KMS signer addresses in the current Gateway context. Signers from other live contexts remain authorized for Decryption requests that pinned their context until the context is destroyed; post-migration contexts are indexed here and the migrated context is indexed on Decryption."
      fieldMeta.createdKmsContexts.description:
-        "KMS contexts created after migration, reconstructed from UpdateKmsContext events with their node set and creation thresholds. Nodes remain authorized for Decryption indefinitely; later threshold-update events do not identify a context, so final historical thresholds must be read through context-specific getters or project overrides."
+        "KMS contexts created after migration, reconstructed from UpdateKmsContext events with their node set and creation thresholds. Contexts stay selectable by Decryption requests until destroyed (see destroyedKmsContexts). Thresholds can be retuned per context after creation; current values must be read through context-specific getters or project overrides."
      fieldMeta.createdKmsContextTxSenders.description:
-        "KMS transaction senders from contexts created after migration. They remain authorized for Decryption responses that select their context because GatewayConfig has no context-destruction function."
+        "KMS transaction senders from contexts created after migration. They remain authorized for Decryption requests that pinned their context until the owner destroys that context."
      fieldMeta.createdKmsContextSigners.description:
-        "KMS signers from contexts created after migration. They remain authorized for Decryption responses that select their context because GatewayConfig has no context-destruction function."
+        "KMS signers from contexts created after migration. They remain authorized for Decryption requests that pinned their context until the owner destroys that context."
      fieldMeta.getMpcThreshold.description:
-        "MPC threshold for KMS key material generation in the current context."
+        "MPC threshold for KMS key material generation in the current context. The owner can retune it per context."
      fieldMeta.getCurrentKmsContextId.description:
-        "Identifier of the context used when a Decryption response has empty or version 0 extraData. Version 1 responses can explicitly select any historical context, and requests do not store or bind a context."
+        "Identifier of the context pinned by new Decryption requests whose extraData is empty or starts with version 0. Version 1 request extraData can explicitly pin any live context; responses must match the pinned context."
      fieldMeta.getPublicDecryptionThresholdForContext.description:
-        "Minimum number of KMS signatures required for public decryption consensus in the current context."
+        "Minimum number of KMS signatures required for public decryption consensus in the current context. The owner can retune it per context."
      fieldMeta.getUserDecryptionThresholdForContext.description:
-        "Minimum number of KMS shares required for user decryption consensus in the current context."
+        "Minimum number of KMS shares required for user decryption consensus in the current context. The owner can retune it per context."
      fieldMeta.getKmsGenThreshold.description:
-        "Minimum number of KMS signatures required for key and CRS generation consensus in the current context."
+        "Minimum number of KMS signatures required for key and CRS generation consensus in the current context. Consumed by the Ethereum-side KMS generation since gateway KMSGeneration v0.5.0."
      fieldMeta.getCoprocessorMajorityThreshold.description:
-        "Minimum number of matching coprocessor messages required for gateway coprocessor consensus."
+        "Minimum number of matching coprocessor messages required for gateway coprocessor consensus. Updates require InputVerification to be paused first."
      fieldMeta.destroyedKmsContexts:
+        {"severity":"HIGH","description":"KMS contexts destroyed by the owner. Destroyed contexts are invalid: their per-context getters revert, new requests cannot pin them, and pending requests pinned to them can no longer reach consensus.","type":"RISK_PARAMETER"}
      fieldMeta.disabledHostChains:
+        {"severity":"HIGH","description":"Registered host chains currently disabled by the owner. Gateway workflows reject requests and ciphertext handles referencing disabled chains; a chain must be disabled before it can be removed.","type":"RISK_PARAMETER"}
      implementationNames.zama:0x2294E3C211238Ae31E2824576CCd7f996CC7Dc00:
-        "GatewayConfig"
      implementationNames.zama:0x1950aD98e834f6c07553365196d4CddeD179c536:
+        "GatewayConfig"
    }
```

```diff
    EOA  (zama:0xDFc9Dcb3D206AA164770874f36a4B5AD2EE5194f) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    EOA  (zama:0xe9f7ecfF21a2e0Ca58eA26ae869FEF38ab49ed6f) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"sign KMS key-generation and CRS-generation material accepted by KMSGeneration.","role":".gatewayKmsSigners"}
      receivedPermissions.2.description:
-        "sign KMS decryption, key-generation, and CRS-generation material accepted by gateway contracts."
+        "sign KMS decryption material accepted by gateway contracts."
    }
```

```diff
    EOA  (zama:0xEd1D622bd59d657580aBAc65312b40B4B2dA6236) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3","description":"submit KMS key-generation and CRS-generation responses to KMSGeneration.","role":".gatewayKmsTxSenders"}
      receivedPermissions.2.description:
-        "submit KMS decryption, key-generation, and CRS-generation responses to gateway contracts."
+        "submit KMS decryption responses to gateway contracts."
    }
```

## Source code changes

```diff
.../CiphertextCommits/CiphertextCommits.sol        | 1042 ++++++-----
 .../Decryption/Decryption.sol                      |  424 ++++-
 .../GatewayConfig/GatewayConfig.sol                |  797 ++++++--
 .../InputVerification/InputVerification.sol        |  802 +++++---
 .../KMSGeneration/KMSGeneration.sol                | 1912 ++++++--------------
 5 files changed, 2679 insertions(+), 2298 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785844532 (main branch discovery), not current.

```diff
    contract Decryption (zama:0x0f6024a97684f7d90ddb0fAAD79cB15F2C888D24) [zama/Decryption_v0_4_0] {
    +++ description: Gateway contract that orchestrates public and user decryption requests and checks committed ciphertext material. Each response independently selects a KMS context through extraData, or uses the context current when the response executes; requests do not store a context. KMS nodes enforce host-chain ACL state offchain, and Ethereum KMSVerifier verifies public results against this contract's EIP-712 domain.
      fieldMeta.initialMigratedKmsContextId.description:
-        "Identifier assigned to the Gateway KMS context created by the v0.5 migration. Version 1 Decryption response metadata can continue to select it after later rotations."
+        "Identifier assigned to the Gateway KMS context created by the v0.5 migration. Since Decryption v0.5.0 requests pin a context at request time; this context stays selectable after later rotations until the owner destroys it (only possible once it is no longer current)."
      fieldMeta.initialMigratedKmsTxSenders.description:
-        "KMS transaction senders in the Gateway context created by the v0.5 migration. Node membership is immutable and GatewayConfig cannot destroy contexts, so these accounts remain authorized to submit responses to Decryption after future rotations."
+        "KMS transaction senders in the Gateway context created by the v0.5 migration. Node membership is immutable, so these accounts remain authorized to submit responses for requests pinned to this context after future rotations, until the owner destroys the context (only possible once it is no longer current)."
      fieldMeta.initialMigratedKmsSigners.description:
-        "KMS signers in the Gateway context created by the v0.5 migration. Node membership is immutable and GatewayConfig cannot destroy contexts, so this signer set remains authorized for Decryption responses after future rotations."
+        "KMS signers in the Gateway context created by the v0.5 migration. Node membership is immutable, so this signer set remains authorized for requests pinned to this context after future rotations, until the owner destroys the context (only possible once it is no longer current)."
      fieldMeta.initialMigratedPublicDecryptionThreshold.description:
-        "Snapshot of the public-decryption threshold in the context created by the v0.5 migration. Update this project-specific value if governance changes the initial context while it is current. This value remains security-critical after future context rotations."
+        "Snapshot of the public-decryption threshold in the context created by the v0.5 migration. Update this project-specific value if governance retunes this context's threshold (possible for any live context since GatewayConfig v0.6.0). This value remains security-critical after future context rotations while the context is live."
      fieldMeta.initialMigratedUserDecryptionThreshold.description:
-        "Snapshot of the user-decryption threshold in the context created by the v0.5 migration. Update this project-specific value if governance changes the initial context while it is current. This value remains security-critical after future context rotations."
+        "Snapshot of the user-decryption threshold in the context created by the v0.5 migration. Update this project-specific value if governance retunes this context's threshold (possible for any live context since GatewayConfig v0.6.0). This value remains security-critical after future context rotations while the context is live."
    }
```

```diff
    contract InputVerification (zama:0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287) [zama/InputVerification] {
    +++ description: Gateway contract that receives encrypted input verification requests from registered and enabled host chains, collects coprocessor responses, and emits a threshold-signed attestation once coprocessor consensus is reached. Ethereum InputVerifier verifies attestations against this contract's EIP-712 domain.
      description:
-        "Gateway contract that receives encrypted input verification requests from registered host chains, collects coprocessor responses, and emits a threshold-signed attestation once coprocessor consensus is reached. Ethereum InputVerifier verifies attestations against this contract's EIP-712 domain."
+        "Gateway contract that receives encrypted input verification requests from registered and enabled host chains, collects coprocessor responses, and emits a threshold-signed attestation once coprocessor consensus is reached. Ethereum InputVerifier verifies attestations against this contract's EIP-712 domain."
    }
```

```diff
    contract CiphertextCommits (zama:0xd82cF70FC102028cd01acB87D0E107780ae4F41F) [zama/CiphertextCommits] {
    +++ description: Gateway contract that stores ciphertext and SNS ciphertext digests after coprocessor consensus, allowing decryption requests to reference committed ciphertext material. Digests referencing unregistered or disabled host chains are rejected.
      description:
-        "Gateway contract that stores ciphertext and SNS ciphertext digests after coprocessor consensus, allowing decryption requests to reference committed ciphertext material."
+        "Gateway contract that stores ciphertext and SNS ciphertext digests after coprocessor consensus, allowing decryption requests to reference committed ciphertext material. Digests referencing unregistered or disabled host chains are rejected."
      values.kmsGeneration:
-        "zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3"
      fieldMeta.kmsGeneration:
-        {"description":"KMSGeneration contract referenced by the CiphertextCommits implementation for KMS key material context.","type":"EXTERNAL"}
    }
```

Generated with discovered.json: 0xc20ac24b3edc3828052271cdd51f43b296273f8d

# Diff at Tue, 04 Aug 2026 13:19:56 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@36c0588f2e6fd433fcb60f558353b75cea40247d block: 1784815701
- current timestamp: 1785844532

## Description

ZamaGovMultisigB executed a proposal rotating two ZamaGovMultisigA members while preserving its 9-of-17 threshold.

## Watched changes

```diff
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.5:
-        "eth:0x32f3D0D7E20Ca11Cad21f32Dad91506ea89f5897"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.6:
-        "eth:0xE53e32a669357Ab0360103d8f294812B914AF9e4"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.15:
+        "eth:0xc49376C4D044011eEce6eE69eFAe06f0Cc2bd008"
+++ description: Current multisig members reconstructed from MembersAdded and MembersRemoved events.
      values.$members.16:
+        "eth:0x27B1c34F2aeEc91F9704BD1CE288E5c667F29045"
    }
```

```diff
-   Status: DELETED
    contract Safe (eth:0xE53e32a669357Ab0360103d8f294812B914AF9e4) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
.../Safe.sol => /dev/null                          | 1216 --------------------
 .../SafeProxy.p.sol => /dev/null                   |   42 -
 2 files changed, 1258 deletions(-)
```

Generated with discovered.json: 0xb4c2e2ca4fa6219d510415bfc0f6ea329ea208dd

# Diff at Thu, 23 Jul 2026 14:09:37 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@efd03446560a8d585747f124c71622cbfa33fca4 block: 1783927795
- current timestamp: 1784815701

## Description

The Safe signer set changed from 2-of-3 to 3-of-5, removing two signers and adding four.

## Watched changes

```diff
-   Status: DELETED
    EOA  (eth:0x4202860Fa6afAF3e2977cD139Ac693a05e4f9450)
    +++ description: None
```

```diff
    contract Safe (eth:0x69E55790880d0ABa56E48Ee1f7fc3834b0F5c223) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x5e4f2616AA570d60EC6D7BBF08D070fb81353553"
      values.$members.1:
+        "eth:0x1E3eafD783D47c36dC5CD529721E6cc16456Cc0F"
      values.$members.1:
-        "eth:0x7df0Fe803832BB3Ca8906a6e49968C2421C1aE9B"
+        "eth:0x0BBc1d7ceB10a0a00dD3aeBcA37e85D60d4a1103"
      values.$members.2:
-        "eth:0x4202860Fa6afAF3e2977cD139Ac693a05e4f9450"
+        "eth:0xFa4902732675Ee16a508487E4fDcb910fFb00A20"
      values.$threshold:
-        2
+        3
      values.multisigThreshold:
-        "2 of 3 (67%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0xabfdb4e50f19d35c07b5b6d3642cd689e8a492c9

# Diff at Mon, 13 Jul 2026 09:17:17 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c168d01f86d16067de2977156e2af7e763a31d0d block: 1783513792
- current timestamp: 1783927795

## Description

Introduces KMS signer set rotation on Ethereum and the Gateway: each signer set is called a context and is valid and retains all permissions until specifically invalidated ('destroyed'). HCULimit adds per-transaction and per-block caps plus a bypass whitelist.

## Watched changes

```diff
    contract HCULimit (eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2) [zama/ZamaHCULimit_v0_2_0] {
    +++ description: Tracks and enforces per-transaction and per-block homomorphic computation unit limits for FHEVM operation requests.
      template:
-        "zama/ZamaHCULimit"
+        "zama/ZamaHCULimit_v0_2_0"
      sourceHashes.1:
-        "0xb4b32e3ee98a51750d9ec0af3a9c599dbb6e097cdf4f55f37e198a75f0f2e5eb"
+        "0xc52e1b93c97602e6da1f1925e14fc5454426a778875655ec17910be5e217b98e"
      description:
-        "Tracks and enforces homomorphic computation unit limits for FHEVM operation requests."
+        "Tracks and enforces per-transaction and per-block homomorphic computation unit limits for FHEVM operation requests."
      values.$implementation:
-        "eth:0x4E4329F10f7EE88a5dDB13716B8bE00c077CBeb6"
+        "eth:0x0F2B7e8F19ADc874F21e27ADAA4B22FC00a0B442"
      values.$pastUpgrades.2:
+        ["2026-07-10T08:34:11.000Z","0xec2212fb2d35b72388507e5fe9c218c97512b943b5f28cedbfba35b7ac9bd224",["eth:0x0F2B7e8F19ADc874F21e27ADAA4B22FC00a0B442"]]
      values.$upgradeCount:
-        2
+        3
      values.getVersion:
-        "HCULimit v0.1.0"
+        "HCULimit v0.2.0"
+++ description: Callers that bypass the global per-block HCU cap, reconstructed from whitelist events.
+++ severity: HIGH
      values.blockHCUWhitelist:
+        []
+++ description: Maximum HCU consumed by non-whitelisted callers in one block.
+++ severity: HIGH
      values.getGlobalHCUCapPerBlock:
+        281474976710655
+++ description: Maximum sequential HCU depth allowed in one transaction.
+++ severity: HIGH
      values.getMaxHCUDepthPerTx:
+        5000000
+++ description: Maximum total HCU allowed in one transaction.
+++ severity: HIGH
      values.getMaxHCUPerTx:
+        20000000
      fieldMeta.getGlobalHCUCapPerBlock:
+        {"severity":"HIGH","description":"Maximum HCU consumed by non-whitelisted callers in one block.","type":"RISK_PARAMETER"}
      fieldMeta.getMaxHCUDepthPerTx:
+        {"severity":"HIGH","description":"Maximum sequential HCU depth allowed in one transaction.","type":"RISK_PARAMETER"}
      fieldMeta.getMaxHCUPerTx:
+        {"severity":"HIGH","description":"Maximum total HCU allowed in one transaction.","type":"RISK_PARAMETER"}
      fieldMeta.blockHCUWhitelist:
+        {"severity":"HIGH","description":"Callers that bypass the global per-block HCU cap, reconstructed from whitelist events.","type":"PERMISSION"}
      fieldMeta.getBlockMeter:
+        {"description":"HCU consumed by non-whitelisted callers in the current block."}
      implementationNames.eth:0x4E4329F10f7EE88a5dDB13716B8bE00c077CBeb6:
-        "HCULimit"
      implementationNames.eth:0x0F2B7e8F19ADc874F21e27ADAA4B22FC00a0B442:
+        "HCULimit"
    }
```

```diff
    contract KMSVerifier (eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03) [zama/ZamaKMSVerifier_v0_2_0] {
    +++ description: Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Confidential token wrappers accept a decrypted value when it is signed by the threshold of the current or any retained non-destroyed KMS context.
      template:
-        "zama/ZamaKMSVerifier"
+        "zama/ZamaKMSVerifier_v0_2_0"
      sourceHashes.1:
-        "0xe6773e8f1549070f8e0fcae01d4bcf98332a43c1b6f2d4eca1a108295c327d8e"
+        "0xa40292fe461810a065f80e305f6b85ab3ca2cfd416dc965d4791a111554cf638"
      description:
-        "Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Confidential token wrappers use it before accepting decrypted values."
+        "Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Confidential token wrappers accept a decrypted value when it is signed by the threshold of the current or any retained non-destroyed KMS context."
      values.$implementation:
-        "eth:0x8210A6c69FAc2e9856C7a19Ee70b26cFa3A4F0E2"
+        "eth:0xd0d0C7E1bc1E2F6Cd00E3b4B1083DdD9969155FD"
      values.$pastUpgrades.2:
+        ["2026-07-10T08:34:11.000Z","0xec2212fb2d35b72388507e5fe9c218c97512b943b5f28cedbfba35b7ac9bd224",["eth:0xd0d0C7E1bc1E2F6Cd00E3b4B1083DdD9969155FD"]]
      values.$upgradeCount:
-        2
+        3
      values.getVersion:
-        "KMSVerifier v0.1.0"
+        "KMSVerifier v0.2.0"
+++ description: Non-destroyed KMS contexts created after the v0.2 migration, reconstructed from context creation and destruction events. Each context is an immutable signer and threshold snapshot that can attest results for any ciphertext handle; it is not scoped to ciphertext age or key ID.
+++ severity: HIGH
      values.createdKmsContexts:
+        []
+++ description: Identifier of the context used when proof extraData is empty or starts with version 0. Version 1 extraData can explicitly select any non-destroyed historical context, including for ciphertexts created after that context was superseded.
+++ severity: HIGH
      values.getCurrentKmsContextId:
+        "3166189940082864718613269121331309980362851143201109172953918312716374638593"
+++ description: Identifier of the first v0.2 KMS context created from the source-defined context counter during initialization or migration.
+++ severity: HIGH
      values.initialKmsContextId:
+        "3166189940082864718613269121331309980362851143201109172953918312716374638593"
+++ description: Signers in the first v0.2 KMS context. This code-defined context remains authorized for public decryption proofs after later rotations unless the ACL owner explicitly destroys it.
+++ severity: HIGH
      values.initialKmsContextSigners:
+        ["eth:0xe9f7ecfF21a2e0Ca58eA26ae869FEF38ab49ed6f","eth:0xdC472efa1642D5afB684aAaa546E22FB24AAB965","eth:0xbf05c17BEB0BF2F2c78Cd491A53a148e035279C3","eth:0x915055c5F05C0d88BCdf1e3DfBA18aBD2a18350f","eth:0x41b19EB4585450db79ac03ba9503106EC7895905","eth:0x6e5f02Cd4B33f0Cf4ED5326ac9eE25e5aA8c4921","eth:0x966188a1f697F6A1B5cfA51495DD8A8A7b5CdB8D","eth:0x5d0e7033774dD43eE546D49b72Bd0B561E52f7C8","eth:0xDFc9Dcb3D206AA164770874f36a4B5AD2EE5194f","eth:0x7C5Eeb4D8CED0101799B8Cc212eE874097364F58","eth:0x7C17BE232e5968BDa9516478B798b9E90D013fCC","eth:0x6016DCA5e91e62826e3FEA1Fb0a763602dc1E385","eth:0xB7978e602D2AF68258dA614AF949E014BF0DE0eb"]
      fieldMeta.aclOwner.description:
-        "Owner of the Zama ACL contract. This account is authorized by onlyACLOwner to rotate the KMS signer set and threshold."
+        "Owner of the Zama ACL contract. This account can create a new KMS signer context that immediately becomes the default verifier authority, and can destroy any non-current context."
      fieldMeta.getKmsSigners.description:
-        "KMS signers accepted by KMSVerifier. The threshold number of these signers must sign public decryption results for the Gateway Decryption EIP-712 domain before wrappers accept the decrypted values."
+        "KMS signers in the current context. Permission coverage is also indexed through initialKmsContextSigners and createdKmsContexts so superseded contexts remain visible."
      fieldMeta.getThreshold.description:
-        "Minimum number of configured KMS signer signatures required to accept a public decryption result."
+        "Minimum number of KMS signatures from the current context required to accept a public decryption result. Retained contexts keep their own immutable thresholds."
      fieldMeta.initialKmsContextId:
+        {"severity":"HIGH","description":"Identifier of the first v0.2 KMS context created from the source-defined context counter during initialization or migration.","type":"RISK_PARAMETER"}
      fieldMeta.initialKmsContextSigners:
+        {"severity":"HIGH","description":"Signers in the first v0.2 KMS context. This code-defined context remains authorized for public decryption proofs after later rotations unless the ACL owner explicitly destroys it.","type":"PERMISSION"}
      fieldMeta.createdKmsContexts:
+        {"severity":"HIGH","description":"Non-destroyed KMS contexts created after the v0.2 migration, reconstructed from context creation and destruction events. Each context is an immutable signer and threshold snapshot that can attest results for any ciphertext handle; it is not scoped to ciphertext age or key ID.","type":"PERMISSION"}
      fieldMeta.getCurrentKmsContextId:
+        {"severity":"HIGH","description":"Identifier of the context used when proof extraData is empty or starts with version 0. Version 1 extraData can explicitly select any non-destroyed historical context, including for ciphertexts created after that context was superseded.","type":"RISK_PARAMETER"}
      implementationNames.eth:0x8210A6c69FAc2e9856C7a19Ee70b26cFa3A4F0E2:
-        "KMSVerifier"
      implementationNames.eth:0xd0d0C7E1bc1E2F6Cd00E3b4B1083DdD9969155FD:
+        "KMSVerifier"
    }
```

```diff
    contract DAO (eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3) [zama/ZamaDAO] {
    +++ description: Aragon DAO that stores governance state and executes proposal action batches.
      directlyReceivedPermissions.0:
+        {"permission":"interact","from":"eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2","description":"change the per-block and per-transaction HCU limits and manage callers that bypass the per-block limit.","role":".aclOwner"}
      directlyReceivedPermissions.4.description:
-        "set the KMS signer set and signature threshold used for public decryption verification."
+        "create KMS signer contexts with arbitrary signer sets and thresholds, and destroy non-current contexts. A malicious context can attest an inflated unwrap amount and drain pooled wrapper backing."
      directlyReceivedPermissions.14.description:
-        "transfer ACL ownership, unpause the ACL, block or unblock accounts, manage PauserSet membership, and update Zama verifier signer sets and thresholds."
+        "transfer ACL ownership, unpause the ACL, block or unblock accounts, manage PauserSet membership, and create or destroy KMSVerifier signer contexts."
    }
```

```diff
    contract ZamaGovMultisigB (eth:0xBc860b6a4C860C5424B84A056E53ACFb2C99a38F) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2","description":"change the per-block and per-transaction HCU limits and manage callers that bypass the per-block limit.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.4.description:
-        "set the KMS signer set and signature threshold used for public decryption verification."
+        "create KMS signer contexts with arbitrary signer sets and thresholds, and destroy non-current contexts. A malicious context can attest an inflated unwrap amount and drain pooled wrapper backing."
      receivedPermissions.16.description:
-        "transfer ACL ownership, unpause the ACL, block or unblock accounts, manage PauserSet membership, and update Zama verifier signer sets and thresholds."
+        "transfer ACL ownership, unpause the ACL, block or unblock accounts, manage PauserSet membership, and create or destroy KMSVerifier signer contexts."
    }
```

```diff
    contract ACL (eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6) [zama/ZamaACL_v0_3_0] {
    +++ description: Ethereum host-chain access-control registry for encrypted handles, storing handle allowances and delegation state for ciphertext references. Its public-decryption and user-delegation events are mirrored into the Gateway MultichainACL by coprocessor consensus.
      template:
-        "zama/ZamaACL"
+        "zama/ZamaACL_v0_3_0"
      sourceHashes.1:
-        "0x5f835dee1c2a2676dc34ff636b1df73f1fe8b58073069d0a8df7687cd834f35f"
+        "0x47f47986a3024b31fa3caee357720f4fba4ea3fae419ff53eebe1a66e87d69ef"
      values.$implementation:
-        "eth:0x96B171e4f8eCda0FFdD128b319Fa185b14f99D76"
+        "eth:0x3F6D970d30E1FFE9657aa8072C82dA10eef1c3D6"
      values.$pastUpgrades.3:
+        ["2026-07-10T08:34:11.000Z","0xec2212fb2d35b72388507e5fe9c218c97512b943b5f28cedbfba35b7ac9bd224",["eth:0x3F6D970d30E1FFE9657aa8072C82dA10eef1c3D6"]]
      values.$upgradeCount:
-        3
+        4
      values.getVersion:
-        "ACL v0.2.0"
+        "ACL v0.3.0"
      implementationNames.eth:0x96B171e4f8eCda0FFdD128b319Fa185b14f99D76:
-        "ACL"
      implementationNames.eth:0x3F6D970d30E1FFE9657aa8072C82dA10eef1c3D6:
+        "ACL"
    }
```

```diff
    contract FHEVMExecutor (eth:0xD82385dADa1ae3E969447f20A3164F6213100e75) [zama/ZamaFHEVMExecutor_v0_3_0] {
    +++ description: FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results.
      template:
-        "zama/ZamaFHEVMExecutor"
+        "zama/ZamaFHEVMExecutor_v0_3_0"
      sourceHashes.1:
-        "0xc3b56811670be45b7f1aac864be6855e3875c8e449c2fe3cbb540143f0dacddb"
+        "0xf475718e9125acfc2f69d3c9cca8cedb9a15c644da7490f7f5fe0ae2690a77cc"
      values.$implementation:
-        "eth:0xde3624dA8d9c45B57674cA0AcAC40630682211bb"
+        "eth:0xC38aAfCBB73Fd4bd6f995275079C4Add9C1687E5"
      values.$pastUpgrades.3:
+        ["2026-07-10T08:34:11.000Z","0xec2212fb2d35b72388507e5fe9c218c97512b943b5f28cedbfba35b7ac9bd224",["eth:0xC38aAfCBB73Fd4bd6f995275079C4Add9C1687E5"]]
      values.$upgradeCount:
-        3
+        4
      values.getVersion:
-        "FHEVMExecutor v0.2.0"
+        "FHEVMExecutor v0.3.0"
      fieldMeta.getHCULimitAddress.description:
-        "HCULimit contract used to account for homomorphic computation units consumed by encrypted operations."
+        "HCULimit contract used to account for homomorphic computation units consumed by encrypted operations for the original external caller."
      fieldMeta.getHandleVersion.description:
-        "Current ciphertext handle version emitted by the executor."
+        "Current ciphertext handle version emitted by the executor. Version 1 result handles include operation-specific domain separation and block context in their derivation."
      implementationNames.eth:0xde3624dA8d9c45B57674cA0AcAC40630682211bb:
-        "FHEVMExecutor"
      implementationNames.eth:0xC38aAfCBB73Fd4bd6f995275079C4Add9C1687E5:
+        "FHEVMExecutor"
    }
```

```diff
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig] {
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2","description":"change the per-block and per-transaction HCU limits and manage callers that bypass the per-block limit.","role":".aclOwner","via":[{"address":"eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3"}]}
      receivedPermissions.4.description:
-        "set the KMS signer set and signature threshold used for public decryption verification."
+        "create KMS signer contexts with arbitrary signer sets and thresholds, and destroy non-current contexts. A malicious context can attest an inflated unwrap amount and drain pooled wrapper backing."
      receivedPermissions.16.description:
-        "transfer ACL ownership, unpause the ACL, block or unblock accounts, manage PauserSet membership, and update Zama verifier signer sets and thresholds."
+        "transfer ACL ownership, unpause the ACL, block or unblock accounts, manage PauserSet membership, and create or destroy KMSVerifier signer contexts."
    }
```

```diff
    contract Decryption (zama:0x0f6024a97684f7d90ddb0fAAD79cB15F2C888D24) [zama/Decryption_v0_4_0] {
    +++ description: Gateway contract that orchestrates public and user decryption requests and checks committed ciphertext material. Each response independently selects a KMS context through extraData, or uses the context current when the response executes; requests do not store a context. KMS nodes enforce host-chain ACL state offchain, and Ethereum KMSVerifier verifies public results against this contract's EIP-712 domain.
      template:
-        "zama/Decryption"
+        "zama/Decryption_v0_4_0"
      sourceHashes.1:
-        "0xd2e9269a1dc3580af2eaa84178722c052767a5d174734ececeddeea5bacd1929"
+        "0xcd821ac822a19a355acde1dd7ce435e2a6e16e21017756b899c058ee64552e28"
      description:
-        "Gateway contract that orchestrates public and user decryption requests, checks mirrored host-chain ACL state, collects KMS responses, and emits results once the configured KMS threshold is reached. Ethereum KMSVerifier verifies public decryption results against this contract's EIP-712 domain."
+        "Gateway contract that orchestrates public and user decryption requests and checks committed ciphertext material. Each response independently selects a KMS context through extraData, or uses the context current when the response executes; requests do not store a context. KMS nodes enforce host-chain ACL state offchain, and Ethereum KMSVerifier verifies public results against this contract's EIP-712 domain."
      values.$implementation:
-        "zama:0xe691cE3d7a71E2eC9E96AF5bdD263FfEB124F8dE"
+        "zama:0x943CEfD1A00d3ae5b298bB10D4EddA09B279C8B0"
      values.$pastUpgrades.3:
+        ["2026-07-10T08:15:40.000Z","0x5d63d8d9bf4790e7169cd1d6c440262aad29368190932f823377df311f389217",["zama:0x943CEfD1A00d3ae5b298bB10D4EddA09B279C8B0"]]
      values.$upgradeCount:
-        3
+        4
      values.getVersion:
-        "Decryption v0.3.0"
+        "Decryption v0.4.0"
+++ description: Current GatewayConfig KMS context used by responses whose extraData is empty or starts with version 0. Requests do not bind this value, so a rotation can change the context used to answer an already pending request.
+++ severity: HIGH
      values.gatewayKmsContextId:
+        "3166189940082864718613269121331309980362851143201109172953918312716374638593"
      fieldMeta.gatewayMultichainACL.description:
-        "MultichainACL contract containing the gateway-side ACL mirror checked before public or user decryptions are accepted."
+        "MultichainACL contract containing the gateway-side host-chain ACL mirror. The upgraded Decryption contract no longer checks it onchain and relies on KMS nodes to enforce ACL state."
      fieldMeta.gatewayKmsTxSenders.description:
-        "KMS transaction-sender addresses configured in GatewayConfig. These accounts may submit signed public decryption results and user decryption shares."
+        "KMS transaction-sender addresses configured in the current GatewayConfig context. Historical context senders can also submit responses when response extraData explicitly selects their retained context. Post-migration contexts are indexed on GatewayConfig; migration-created membership requires a project override because no creation event was emitted."
      fieldMeta.gatewayKmsSigners.description:
-        "KMS signer addresses configured in GatewayConfig. Their EIP-712 signatures determine whether public decryption results and user decryption shares reach threshold."
+        "KMS signer addresses configured in the current GatewayConfig context. Historical context signers can also sign responses when response extraData explicitly selects their retained context. Post-migration contexts are indexed on GatewayConfig; migration-created membership requires a project override because no creation event was emitted."
      fieldMeta.gatewayPublicDecryptionThreshold.description:
-        "Minimum number of matching KMS signatures required before a public decryption result is emitted."
+        "Minimum matching-signature count for the current context. Public responses are grouped by a digest containing raw extraData; identical empty or version 0 extraData can accumulate responses across a context rotation while the last response selects the threshold checked."
      fieldMeta.gatewayUserDecryptionThreshold.description:
-        "Minimum number of KMS shares required before a user decryption request is considered threshold-reached."
+        "Minimum response count for the current context. User response counts are stored per request rather than per context, so valid shares submitted under different contexts can be combined and the last response selects the threshold checked."
      fieldMeta.gatewayKmsContextId:
+        {"severity":"HIGH","description":"Current GatewayConfig KMS context used by responses whose extraData is empty or starts with version 0. Requests do not bind this value, so a rotation can change the context used to answer an already pending request.","type":"RISK_PARAMETER"}
      implementationNames.zama:0xe691cE3d7a71E2eC9E96AF5bdD263FfEB124F8dE:
-        "Decryption"
      implementationNames.zama:0x943CEfD1A00d3ae5b298bB10D4EddA09B279C8B0:
+        "Decryption"
    }
```

```diff
    contract SafeL2 (zama:0x5f0F86BcEad6976711C9B131bCa5D30E767fe2bE) [GnosisSafe] {
    +++ description: Gateway owner Safe. Its LayerZero governance module is outside the Zama Gateway protocol surface covered here.
      receivedPermissions.5.description:
-        "update KMS, coprocessor, custodian, host-chain, and threshold configuration, transfer GatewayConfig ownership, and unpause gateway workflow contracts."
+        "create KMS contexts that immediately become current, update current thresholds and other gateway configuration, transfer ownership, and unpause gateway workflow contracts. Historical KMS contexts cannot be removed in this version."
    }
```

```diff
    contract GatewayConfig (zama:0xDE537Be194777A56f8B19d14079E6a78249390ab) [zama/GatewayConfig_v0_5_0] {
    +++ description: Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; historical contexts remain stored and selectable by Decryption because this version has no context-destruction function.
      template:
-        "zama/GatewayConfig"
+        "zama/GatewayConfig_v0_5_0"
      sourceHashes.1:
-        "0x40662103941fd76e1fc3b63e38f9036b39d3394d96fe2c46db9640bcbbc76d4b"
+        "0x1089121569189032b8cee0dae0c71eedecf7757f712a6d14ef684915093c6747"
      description:
-        "Central configuration contract for the Zama Gateway. It stores the KMS, coprocessor, custodian, host-chain, pauser, and consensus-threshold configuration used by the gateway workflow contracts."
+        "Central configuration contract for the Zama Gateway. A KMS context snapshots node transaction senders, signers, and workflow thresholds; historical contexts remain stored and selectable by Decryption because this version has no context-destruction function."
      values.$implementation:
-        "zama:0xDa97dfc327349F7C1333610C80cc20971eD0eb0f"
+        "zama:0x2294E3C211238Ae31E2824576CCd7f996CC7Dc00"
      values.$pastUpgrades.3:
+        ["2026-07-10T08:15:40.000Z","0x5d63d8d9bf4790e7169cd1d6c440262aad29368190932f823377df311f389217",["zama:0x2294E3C211238Ae31E2824576CCd7f996CC7Dc00"]]
      values.$upgradeCount:
-        3
+        4
      values.getPublicDecryptionThreshold:
-        7
      values.getUserDecryptionThreshold:
-        9
      values.getVersion:
-        "GatewayConfig v0.4.0"
+        "GatewayConfig v0.5.0"
+++ description: KMS contexts created after migration, reconstructed from UpdateKmsContext events with their node set and creation thresholds. Nodes remain authorized for Decryption indefinitely; later threshold-update events do not identify a context, so final historical thresholds must be read through context-specific getters or project overrides.
+++ severity: HIGH
      values.createdKmsContexts:
+        []
+++ description: KMS signers from contexts created after migration. They remain authorized for Decryption responses that select their context because GatewayConfig has no context-destruction function.
+++ severity: HIGH
      values.createdKmsContextSigners:
+        []
+++ description: KMS transaction senders from contexts created after migration. They remain authorized for Decryption responses that select their context because GatewayConfig has no context-destruction function.
+++ severity: HIGH
      values.createdKmsContextTxSenders:
+        []
+++ description: Identifier of the context used when a Decryption response has empty or version 0 extraData. Version 1 responses can explicitly select any historical context, and requests do not store or bind a context.
+++ severity: HIGH
      values.getCurrentKmsContextId:
+        "3166189940082864718613269121331309980362851143201109172953918312716374638593"
+++ description: Minimum number of KMS signatures required for public decryption consensus in the current context.
+++ severity: HIGH
      values.getPublicDecryptionThresholdForContext:
+        7
+++ description: Minimum number of KMS shares required for user decryption consensus in the current context.
+++ severity: HIGH
      values.getUserDecryptionThresholdForContext:
+        9
      fieldMeta.owner.description:
-        "Owner of GatewayConfig. This account manages KMS nodes, coprocessors, custodians, host chains, consensus thresholds, ownership, and gateway unpausing."
+        "Owner of GatewayConfig. This account creates KMS contexts, changes the current context's thresholds, manages coprocessors, custodians and host chains, transfers ownership, and unpauses gateway contracts. A newly created context becomes current immediately, while all older contexts remain selectable by Decryption."
      fieldMeta.getKmsTxSenders.description:
-        "KMS transaction-sender addresses registered for this gateway. These accounts submit KMS responses to gateway contracts."
+        "KMS transaction-sender addresses in the current Gateway context. Historical context senders remain authorized for Decryption responses that explicitly select their context; post-migration contexts are indexed here and the migrated context is indexed on Decryption."
      fieldMeta.getKmsSigners.description:
-        "KMS signer addresses registered for this gateway. Thresholds over these signers secure public and user decryption, key generation, and CRS generation."
+        "KMS signer addresses in the current Gateway context. Historical context signers remain authorized for explicitly selected Decryption responses; post-migration contexts are indexed here and the migrated context is indexed on Decryption."
      fieldMeta.getMpcThreshold.description:
-        "MPC threshold for KMS key material generation."
+        "MPC threshold for KMS key material generation in the current context."
      fieldMeta.getPublicDecryptionThreshold:
-        {"severity":"HIGH","description":"Minimum number of KMS signatures required for public decryption consensus.","type":"RISK_PARAMETER"}
      fieldMeta.getUserDecryptionThreshold:
-        {"severity":"HIGH","description":"Minimum number of KMS shares required for user decryption consensus.","type":"RISK_PARAMETER"}
      fieldMeta.getKmsGenThreshold.description:
-        "Minimum number of KMS signatures required for key and CRS generation consensus."
+        "Minimum number of KMS signatures required for key and CRS generation consensus in the current context."
      fieldMeta.createdKmsContexts:
+        {"severity":"HIGH","description":"KMS contexts created after migration, reconstructed from UpdateKmsContext events with their node set and creation thresholds. Nodes remain authorized for Decryption indefinitely; later threshold-update events do not identify a context, so final historical thresholds must be read through context-specific getters or project overrides.","type":"RISK_PARAMETER"}
      fieldMeta.createdKmsContextTxSenders:
+        {"severity":"HIGH","description":"KMS transaction senders from contexts created after migration. They remain authorized for Decryption responses that select their context because GatewayConfig has no context-destruction function.","type":"PERMISSION"}
      fieldMeta.createdKmsContextSigners:
+        {"severity":"HIGH","description":"KMS signers from contexts created after migration. They remain authorized for Decryption responses that select their context because GatewayConfig has no context-destruction function.","type":"PERMISSION"}
      fieldMeta.getCurrentKmsContextId:
+        {"severity":"HIGH","description":"Identifier of the context used when a Decryption response has empty or version 0 extraData. Version 1 responses can explicitly select any historical context, and requests do not store or bind a context.","type":"RISK_PARAMETER"}
      fieldMeta.getPublicDecryptionThresholdForContext:
+        {"severity":"HIGH","description":"Minimum number of KMS signatures required for public decryption consensus in the current context.","type":"RISK_PARAMETER"}
      fieldMeta.getUserDecryptionThresholdForContext:
+        {"severity":"HIGH","description":"Minimum number of KMS shares required for user decryption consensus in the current context.","type":"RISK_PARAMETER"}
      implementationNames.zama:0xDa97dfc327349F7C1333610C80cc20971eD0eb0f:
-        "GatewayConfig"
      implementationNames.zama:0x2294E3C211238Ae31E2824576CCd7f996CC7Dc00:
+        "GatewayConfig"
    }
```

## Source code changes

```diff
.../{.flat@1783513792 => .flat}/ACL/ACL.sol        |   28 +-
 .../Decryption/Decryption.sol                      | 1115 +++++++--------
 .../FHEVMExecutor/FHEVMExecutor.sol                |  617 ++++++---
 .../GatewayConfig/GatewayConfig.sol                | 1434 ++++++++++----------
 .../HCULimit/HCULimit.sol                          |  507 +++++--
 .../KMSVerifier/KMSVerifier.sol                    |  287 +++-
 6 files changed, 2239 insertions(+), 1749 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1783513792 (main branch discovery), not current.

```diff
    contract KMSVerifier (eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03) [zama/ZamaKMSVerifier] {
    +++ description: Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Confidential token wrappers use it before accepting decrypted values.
+++ description: Immutable public-decryption threshold assigned to initialKmsContextId during the v0.2 migration. It remains security-critical after rotation while initialKmsContextSigners is non-empty; an empty signer list means the context was destroyed.
+++ severity: HIGH
      values.initialKmsContextThreshold:
+        7
      fieldMeta.initialKmsContextThreshold:
+        {"severity":"HIGH","description":"Immutable public-decryption threshold assigned to initialKmsContextId during the v0.2 migration. It remains security-critical after rotation while initialKmsContextSigners is non-empty; an empty signer list means the context was destroyed.","type":"RISK_PARAMETER"}
    }
```

```diff
    contract Decryption (zama:0x0f6024a97684f7d90ddb0fAAD79cB15F2C888D24) [zama/Decryption] {
    +++ description: Gateway contract that orchestrates public and user decryption requests, checks mirrored host-chain ACL state, collects KMS responses, and emits results once the configured KMS threshold is reached. Ethereum KMSVerifier verifies public decryption results against this contract's EIP-712 domain.
+++ description: Identifier assigned to the Gateway KMS context created by the v0.5 migration. Version 1 Decryption response metadata can continue to select it after later rotations.
+++ severity: HIGH
      values.initialMigratedKmsContextId:
+        "3166189940082864718613269121331309980362851143201109172953918312716374638593"
+++ description: KMS signers in the Gateway context created by the v0.5 migration. Node membership is immutable and GatewayConfig cannot destroy contexts, so this signer set remains authorized for Decryption responses after future rotations.
+++ severity: HIGH
      values.initialMigratedKmsSigners:
+        ["zama:0xe9f7ecfF21a2e0Ca58eA26ae869FEF38ab49ed6f","zama:0xdC472efa1642D5afB684aAaa546E22FB24AAB965","zama:0xbf05c17BEB0BF2F2c78Cd491A53a148e035279C3","zama:0x915055c5F05C0d88BCdf1e3DfBA18aBD2a18350f","zama:0x41b19EB4585450db79ac03ba9503106EC7895905","zama:0x6e5f02Cd4B33f0Cf4ED5326ac9eE25e5aA8c4921","zama:0x966188a1f697F6A1B5cfA51495DD8A8A7b5CdB8D","zama:0x5d0e7033774dD43eE546D49b72Bd0B561E52f7C8","zama:0xDFc9Dcb3D206AA164770874f36a4B5AD2EE5194f","zama:0x7C5Eeb4D8CED0101799B8Cc212eE874097364F58","zama:0x7C17BE232e5968BDa9516478B798b9E90D013fCC","zama:0x6016DCA5e91e62826e3FEA1Fb0a763602dc1E385","zama:0xB7978e602D2AF68258dA614AF949E014BF0DE0eb"]
+++ description: KMS transaction senders in the Gateway context created by the v0.5 migration. Node membership is immutable and GatewayConfig cannot destroy contexts, so these accounts remain authorized to submit responses to Decryption after future rotations.
+++ severity: HIGH
      values.initialMigratedKmsTxSenders:
+        ["zama:0x711EBE8aA590f9C9904ff279239E89dB2eFbC890","zama:0xB4CE988D382425F64c99A352375F72A5f1cf6FFB","zama:0x4eC7200E392B97913cbD6d8160B011406EB019F1","zama:0xEd1D622bd59d657580aBAc65312b40B4B2dA6236","zama:0x74a1E2e87a4026b7B8b5252c747E514159515e9a","zama:0x0e25B8DB74c754C8275C0B219ba2A6CD7c59E31D","zama:0x577Fd21e4BC7D644A4177C4B89146e1Ab394De04","zama:0xbaac6F9DD84bFB303F05B4DE45A88Eec86855BD0","zama:0x43e4c21cf9d24Dc5b4e00031349EC213A2ba8340","zama:0xC105B5933446658D226582f7A112F49a70b54364","zama:0xbcF4943A856497FB2345409D35f4d1eae9A0363E","zama:0xD227C4B573800EdA3bAdA6DAC872E9134E012e6D","zama:0x487e41623b7FeB464ff79F7326DCa791c9a1c5EC"]
+++ description: Snapshot of the public-decryption threshold in the context created by the v0.5 migration. Update this project-specific value if governance changes the initial context while it is current. This value remains security-critical after future context rotations.
+++ severity: HIGH
      values.initialMigratedPublicDecryptionThreshold:
+        7
+++ description: Snapshot of the user-decryption threshold in the context created by the v0.5 migration. Update this project-specific value if governance changes the initial context while it is current. This value remains security-critical after future context rotations.
+++ severity: HIGH
      values.initialMigratedUserDecryptionThreshold:
+        9
      fieldMeta.initialMigratedKmsContextId:
+        {"severity":"HIGH","description":"Identifier assigned to the Gateway KMS context created by the v0.5 migration. Version 1 Decryption response metadata can continue to select it after later rotations.","type":"RISK_PARAMETER"}
      fieldMeta.initialMigratedKmsTxSenders:
+        {"severity":"HIGH","description":"KMS transaction senders in the Gateway context created by the v0.5 migration. Node membership is immutable and GatewayConfig cannot destroy contexts, so these accounts remain authorized to submit responses to Decryption after future rotations.","type":"PERMISSION"}
      fieldMeta.initialMigratedKmsSigners:
+        {"severity":"HIGH","description":"KMS signers in the Gateway context created by the v0.5 migration. Node membership is immutable and GatewayConfig cannot destroy contexts, so this signer set remains authorized for Decryption responses after future rotations.","type":"PERMISSION"}
      fieldMeta.initialMigratedPublicDecryptionThreshold:
+        {"severity":"HIGH","description":"Snapshot of the public-decryption threshold in the context created by the v0.5 migration. Update this project-specific value if governance changes the initial context while it is current. This value remains security-critical after future context rotations.","type":"RISK_PARAMETER"}
      fieldMeta.initialMigratedUserDecryptionThreshold:
+        {"severity":"HIGH","description":"Snapshot of the user-decryption threshold in the context created by the v0.5 migration. Update this project-specific value if governance changes the initial context while it is current. This value remains security-critical after future context rotations.","type":"RISK_PARAMETER"}
    }
```

Generated with discovered.json: 0x755dc68568a28f6800ab2d7043af99d88031b4f7

# Diff at Mon, 29 Jun 2026 15:21:07 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1782746392

## Description

Initial discovery.

## Initial discovery

```diff
+   Status: CREATED
    contract ZamaGovMemberDAO (eth:0x31bBD7a242A38372DE92CA304fE29C12C90A382C) [zama/ZamaDAO]
    +++ description: Aragon DAO that stores governance state and executes proposal action batches.
```

```diff
+   Status: CREATED
    contract HCULimit (eth:0x3b4da65e45Fda2CAa0285A735ab4361a44F171E2) [zama/ZamaHCULimit]
    +++ description: Tracks and enforces homomorphic computation unit limits for FHEVM operation requests.
```

```diff
+   Status: CREATED
    EOA  (eth:0x4202860Fa6afAF3e2977cD139Ac693a05e4f9450)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ConfidentialSteakcUSDCWrapper (eth:0x66Bf74E96900D1a19c7070D939D124f2F565C458) [zama/ConfidentialWrapperV3]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x69E55790880d0ABa56E48Ee1f7fc3834b0F5c223) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Staking (Coprocessor) (eth:0x7147485b892158f2B875f7aC5Ea48A9937C66AE8) [zama/ProtocolStaking]
    +++ description: Staking contract that escrows ZAMA, issues non-transferable staked voting tokens, and mints protocol rewards to eligible stakers at a configurable reward rate.
```

```diff
+   Status: CREATED
    contract ConfidentialXAUTWrapper (eth:0x73cc9aF9d6BEFdb3c3fAf8a5E8c05Cb95FdaEEf1) [zama/ConfidentialWrapperV3]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks.
```

```diff
+   Status: CREATED
    contract KMSVerifier (eth:0x77627828a55156b04Ac0DC0eb30467f1a552BB03) [zama/ZamaKMSVerifier]
    +++ description: Ethereum host-chain verifier for public decryption results produced through the Zama Gateway Decryption contract. Confidential token wrappers use it before accepting decrypted values.
```

```diff
+   Status: CREATED
    contract ConfidentialZAMAWrapper (eth:0x80CB147Fd86dC6dEe3Eee7e4Cee33d1397d98071) [zama/ConfidentialWrapperV3]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks.
```

```diff
+   Status: CREATED
    contract ConfidentialBRONWrapper (eth:0x85dE671c3bec1aDeD752c3Cea943521181C826bc) [zama/ConfidentialWrapperV3]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x8c0E2c46F96756C49DBd6723F4C57a03a254B4B0) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Safe (eth:0x97E18544e156724E4076945F10c288ecBBC94e54) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ConfidentialTGBPWrapper (eth:0xa873750ccBafD5ec7Dd13bfD5237d7129832eDD9) [zama/ConfidentialWrapperV3]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks.
```

```diff
+   Status: CREATED
    contract ConfidentialUSDTWrapper (eth:0xAe0207C757Aa2B4019Ad96edD0092ddc63EF0c50) [zama/ConfidentialWrapperV3]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks.
```

```diff
+   Status: CREATED
    contract DAO (eth:0xB6D69D5F334d8B97B194617B53c6aB62f8681Ef3) [zama/ZamaDAO]
    +++ description: Aragon DAO that stores governance state and executes proposal action batches.
```

```diff
+   Status: CREATED
    contract ConfidentialBbqTGBPWrapper (eth:0xBA4cFF6ED6F7Cb2A58776dECa4E984b498446762) [zama/ConfidentialWrapperV3]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks.
```

```diff
+   Status: CREATED
    contract PauserSet (eth:0xbBfE1680b4a63ED05f7F80CE330BED7C992A586C) [zama/ZamaPauserSet]
    +++ description: Maintains the pauser account set used in pause-control checks.
```

```diff
+   Status: CREATED
    contract ZamaGovMultisigB (eth:0xBc860b6a4C860C5424B84A056E53ACFb2C99a38F) [zama/Multisig]
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
```

```diff
+   Status: CREATED
    contract ACL (eth:0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6) [zama/ZamaACL]
    +++ description: Ethereum host-chain access-control registry for encrypted handles, storing handle allowances and delegation state for ciphertext references. Its public-decryption and user-delegation events are mirrored into the Gateway MultichainACL by coprocessor consensus.
```

```diff
+   Status: CREATED
    contract InputVerifier (eth:0xCe0FC2e05CFff1B719EFF7169f7D80Af770c8EA2) [zama/ZamaInputVerifier]
    +++ description: Ethereum host-chain verifier for encrypted input attestations produced by the Zama Gateway InputVerification contract. The FHEVMExecutor calls it before accepting user-provided ciphertext handles.
```

```diff
+   Status: CREATED
    contract FHEVMExecutor (eth:0xD82385dADa1ae3E969447f20A3164F6213100e75) [zama/ZamaFHEVMExecutor]
    +++ description: FHEVM executor that accepts encrypted operation requests, accounts for computation usage, and stores ciphertext handles for operation results.
```

```diff
+   Status: CREATED
    contract ConfidentialWETHWrapper (eth:0xda9396b82634Ea99243cE51258B6A5Ae512D4893) [zama/ConfidentialWrapperV3]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks.
```

```diff
+   Status: CREATED
    contract ZamaGovMultisigA (eth:0xE43c73aAb2b6aBBad6d0461997ce1cfea5ABe66f) [zama/Multisig]
    +++ description: Aragon multisig plugin for creating proposals and collecting approvals against a configurable threshold.
```

```diff
+   Status: CREATED
    contract Safe (eth:0xE53e32a669357Ab0360103d8f294812B914AF9e4) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ConfidentialUSDCWrapper (eth:0xe978F22157048E5DB8E5d07971376e86671672B2) [zama/ConfidentialWrapperV3]
    +++ description: ERC-20 wrapper that escrows an underlying token and issues confidential balances. It supports encrypted transfers, wrapping, unwrapping, local blocking, and optional underlying-token denylist checks.
```

```diff
+   Status: CREATED
    contract Staking (KMS) (eth:0xe9b176CCaA8840DC3b3567bb83e2cD2a6c36F4Ab) [zama/ProtocolStaking]
    +++ description: Staking contract that escrows ZAMA, issues non-transferable staked voting tokens, and mints protocol rewards to eligible stakers at a configurable reward rate.
```

```diff
+   Status: CREATED
    contract ConfidentialTokenWrappersRegistry (eth:0xeb5015fF021DB115aCe010f23F55C2591059bBA0) [zama/ConfidentialTokenWrappersRegistry]
    +++ description: Registry for Zama confidential token wrappers.
```

```diff
+   Status: CREATED
    contract MultichainACL (zama:0x055d9FD50a612A9027716ec8db663E7D68562468) [zama/MultichainACL]
    +++ description: Gateway-side ACL mirror that records coprocessor consensus for host-chain public decryption permissions, account handle allowances, and delegated user-decryption access. For Ethereum, it mirrors ACL events emitted by the L1 ACL contract registered in GatewayConfig.
```

```diff
+   Status: CREATED
    contract Decryption (zama:0x0f6024a97684f7d90ddb0fAAD79cB15F2C888D24) [zama/Decryption]
    +++ description: Gateway contract that orchestrates public and user decryption requests, checks mirrored host-chain ACL state, collects KMS responses, and emits results once the configured KMS threshold is reached. Ethereum KMSVerifier verifies public decryption results against this contract's EIP-712 domain.
```

```diff
+   Status: CREATED
    contract KMSGeneration (zama:0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3) [zama/KMSGeneration]
    +++ description: Gateway contract that orchestrates FHE key generation, CRS generation, PRSS initialization, and key resharing through threshold KMS responses.
```

```diff
+   Status: CREATED
    contract GatewayPauserSet (zama:0x571ecb596fCc5c840DA35CbeCA175580db50ac1b) [zama/GatewayPauserSet]
    +++ description: Maintains the set of accounts allowed to pause gateway contracts. The set is managed by the GatewayConfig owner.
```

```diff
+   Status: CREATED
    contract SafeL2 (zama:0x5f0F86BcEad6976711C9B131bCa5D30E767fe2bE) [GnosisSafe]
    +++ description: Gateway owner Safe. Its LayerZero governance module is outside the Zama Gateway protocol surface covered here.
```

```diff
+   Status: CREATED
    contract ProtocolPayment (zama:0x7E179E45E5fe0a21015Be25185363B4F2F2F7e89) [zama/ProtocolPayment]
    +++ description: Gateway fee contract that charges ZAMA fees for encrypted input verification, public decryption, and user decryption requests, then forwards the collected fees to the configured fee burner sender.
```

```diff
+   Status: CREATED
    contract InputVerification (zama:0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287) [zama/InputVerification]
    +++ description: Gateway contract that receives encrypted input verification requests from registered host chains, collects coprocessor responses, and emits a threshold-signed attestation once coprocessor consensus is reached. Ethereum InputVerifier verifies attestations against this contract's EIP-712 domain.
```

```diff
+   Status: CREATED
    contract CiphertextCommits (zama:0xd82cF70FC102028cd01acB87D0E107780ae4F41F) [zama/CiphertextCommits]
    +++ description: Gateway contract that stores ciphertext and SNS ciphertext digests after coprocessor consensus, allowing decryption requests to reference committed ciphertext material.
```

```diff
+   Status: CREATED
    contract GatewayConfig (zama:0xDE537Be194777A56f8B19d14079E6a78249390ab) [zama/GatewayConfig]
    +++ description: Central configuration contract for the Zama Gateway. It stores the KMS, coprocessor, custodian, host-chain, pauser, and consensus-threshold configuration used by the gateway workflow contracts.
```

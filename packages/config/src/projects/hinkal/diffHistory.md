Generated with discovered.json: 0x6f216d6f370b17d4baacd5a455840446c127c13a

# Diff at Sun, 20 Dec 2026 09:39:28 GMT:

- id: 5f5160b8
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@5898246caa8a70a5bff619959941d15a0ca33de7 block: 1796886461
- current timestamp: 1796886461

## Description

TimelockController modelling now credits a party with the timelock's permissions only when it can both propose and execute, or holds the admin role as a multisig or EOA. The Safe holds both roles, so its permissions are unchanged (now attributed to its proposer role).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886461 (main branch discovery), not current.

```diff
    contract Safe (eth:0x4d28b33517aB72e7e2f728FF6527F8256CceD7fB) [GnosisSafe] {
    +++ description: None
      directlyReceivedPermissions.0.role:
-        ".Executor"
+        ".Proposer"
    }
```

Generated with discovered.json: 0x2ffdd1160e08f17835db7014e3441faf51e89686

# Diff at Thu, 17 Dec 2026 09:56:37 GMT:

- id: d785e4b5
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@3b8d25022de66cba8b5d575cd61f34f130fbc4f0 block: 1796886461
- current timestamp: 1796886461

## Description

Move ReceiveVaultFactory UUPS upgrade permission from $admin to owner.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886461 (main branch discovery), not current.

```diff
    contract ReceiveVaultFactory (eth:0xB2445b1f2fB462F4cF4EAdb90584ce19DBB0acfd) [hinkal/ReceiveVaultFactory] {
    +++ description: Upgradeable factory of the deposit addresses (receive vaults) that take public transfers for a private account. A whitelisted relayer settles a deposit address: the factory deploys the vault, pays the relayer its fee and deposits the rest into Hinkal for the recipient fixed in the address. The key that owns a deposit address can instead sign a recovery of its funds to any address. Anyone can submit the signed recovery, or a whitelisted relayer can submit it and take a fee that the key also signed.
      fieldMeta.$admin:
-        {"severity":"HIGH","description":"Owner of the factory, who authorizes its upgrades."}
    }
```

```diff
    EOA (eth:0xBdc77a0c69f13207aCB70a6981Cad60B4c1D1942) {
    +++ description: None
      receivedPermissions.4.role:
-        ".$admin"
+        ".owner"
    }
```

Generated with discovered.json: 0x04904d9234162ab23e21658b19619c700a612bcd

# Diff at Wed, 16 Dec 2026 10:27:27 GMT:

- id: 541a5b9c
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@57bcd835e1e9069934a884bb94f9b8f33829628d block: 1796886461
- current timestamp: 1796886461

## Description

Ossification review: the ReceiveVaultFactory is critical, since its upgrade can move the funds waiting at every deposit address.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886461 (main branch discovery), not current.

```diff
    contract ReceiveVaultFactory (eth:0xB2445b1f2fB462F4cF4EAdb90584ce19DBB0acfd) [hinkal/ReceiveVaultFactory] {
    +++ description: Upgradeable factory of the deposit addresses (receive vaults) that take public transfers for a private account. A whitelisted relayer settles a deposit address: the factory deploys the vault, pays the relayer its fee and deposits the rest into Hinkal for the recipient fixed in the address. The key that owns a deposit address can instead sign a recovery of its funds to any address. Anyone can submit the signed recovery, or a whitelisted relayer can submit it and take a fee that the key also signed.
      critical:
+        true
    }
```

Generated with discovered.json: 0x43c517f04b48c34998ecf6e248bcfbeef4eb3fef

# Diff at Mon, 14 Dec 2026 17:52:57 GMT:

- id: 76da4d1b
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796886461
- current timestamp: 1796886461

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886461 (main branch discovery), not current.

```diff
    contract SwapGroth16VerifierEVM2x2x1 (eth:0x04864a507102C7c63Cc6d798Afc4d1fE3eB05131) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract SwapVerifierEVM2x6x1 (eth:0x054388101D8a799541B4E094bBEb6Dff783e2C76) [hinkal/SwapVerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x8391788640Bc7002A97ab218C899D6567C3114E7"]
    }
```

```diff
    contract PoseidonHasher4 (eth:0x07BecBAE072343c08F1cbf0F3Ab682E5873a1026) [N/A] {
    +++ description: Poseidon hash contract with four inputs, used to hash onchain commitments. Its bytecode is generated by circomlibjs v0.1.7 (poseidonContract.createCode(4)) and was manually verified against the generator output.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract SwapGroth16VerifierEVM3x6x1 (eth:0x0B9efB1e28a570fb930432d542f4Ee5332dc7b11) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract HinkalFactory (eth:0x0c612040C6b4F8E560c68156D27AA12F7f76923c) [hinkal/HinkalFactory] {
    +++ description: One-time deployer of the Hinkal contract from creation code stored in chunks. It keeps the DEFAULT_ADMIN_ROLE it received on Hinkal, and no function of it uses the role or deploys again.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SwapGroth16VerifierEVM3x2x1 (eth:0x14eBe78aE7Cf7e4EED6dF7eb837C29e17F376cab) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract SwapGroth16VerifierEVM1x6x1 (eth:0x2592E6C9e5A493598bd29FeC0CDdCeD99227D0B6) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract VerifierEVM4x6x1v4 (eth:0x272738a20d8EC72C3b6CA88f2CDE9FDc09f66634) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0xA8d3E41A1531dC002B51F00afdC6FAFe7BD5cAB7"]
    }
```

```diff
    contract VerifierEVM2x2x2v4 (eth:0x27b498B9D7c97CD26501551CB20b1535B0dFE0A8) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x54828b631Df9F0D804b1A316d8cEBcF1773b4484"]
    }
```

```diff
    contract mainEVMCircuit1x2x1v4 (eth:0x2cd65aC8E4bF2Ac3d21fDb0b9330CF6233b1Ca4d) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract VerifierEVM2x6x2v4 (eth:0x30c17EbC851203bc3d756C3afAB2D0a3d98138cC) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0xC3681c62468784b49BbdACe3bF5E50ED1b0163b0"]
    }
```

```diff
    contract VerifierEVM2x2x1v4 (eth:0x3ad4aA1cf04a6f36f98fFCCc2CE63B2736b01C69) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x64489e6F9C2b0767d7b57CD4c896EcAa4E98eA61"]
    }
```

```diff
    contract SwapVerifierEVM1x2x1 (eth:0x3b98ca90b01fd48e6cD072Ba25189BD065bdAB21) [hinkal/SwapVerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0xa7997B7b18BB23b32a4f6c6074B0FBFA0b7e17E5"]
    }
```

```diff
    contract Safe (eth:0x4d28b33517aB72e7e2f728FF6527F8256CceD7fB) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract mainEVMCircuit2x2x2v4 (eth:0x54828b631Df9F0D804b1A316d8cEBcF1773b4484) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract VerifierEVM4x2x1v4 (eth:0x5A9411e5F21e6c970773Ff708f931EE2cd12bE43) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0xE8405c68A5c0aFF32128FDe91a2f059D7fF4DC89"]
    }
```

```diff
    contract mainEVMCircuit2x6x1v4 (eth:0x637b83147535231a4488d472490226dF69AB0408) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract mainEVMCircuit2x2x1v4 (eth:0x64489e6F9C2b0767d7b57CD4c896EcAa4E98eA61) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract HinkalHelper (eth:0x65BA6e273f2f829B6eD14E064D97811580E2b607) [hinkal/HinkalHelper] {
    +++ description: Helper that the Hinkal contract calls on every transaction. It checks that a relayed transaction is sent by a whitelisted relayer, that the calldata hash and the transaction dimensions are consistent, and builds the public inputs of the proof from the transaction data. It also holds the relayer list.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract HinkalWrapper (eth:0x6998fE93f3a3AbDb31df1922EB91BC282F42aa1d) [hinkal/HinkalWrapper] {
    +++ description: Periphery contract for proofless deposits into Hinkal. It takes the deposit fee in ETH or a token, pulls the deposited tokens from the user and forwards them to the configured Hinkal contract.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DepositOnChainUtxosExternalAction (eth:0x6D9e70F10b93a0E81ae643d0365B517D921ed60d) [hinkal/DepositOnChainUtxosExternalAction] {
    +++ description: Hinkal external action that deposits tokens from the transaction's original sender as one or more notes, pulling them with that sender's approval. Scheduled sends deposit through it.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract mainEVMCircuit1x2x2v4 (eth:0x6Fc16639da7bd937E283eE8d460D4DbB57fBAB79) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x729A813606F1f85849768A8d26E02707aAA26EA5) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Emporium (eth:0x795884e56c58D4fF1B26Eb1494F39FcfB38917a1) [hinkal/Emporium] {
    +++ description: Upgradeable Hinkal external action. It runs a batch of calls with shielded funds, or through a public account's HinkalWallet when that account signed the batch, pays the relayer and returns the resulting token balances to Hinkal.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract VerifierEVMMin0v4 (eth:0x7a8Ff2a17bA07854e9A4f557f5A58426b680C510) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0xb1c3C21f4DCc7d95B3D514f4Fd5A70C89016dE8c"]
    }
```

```diff
    contract SwapVerifierEVM1x6x1 (eth:0x7A912eb23F6362069FFfAE94E211Cc07a09E3f4b) [hinkal/SwapVerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x2592E6C9e5A493598bd29FeC0CDdCeD99227D0B6"]
    }
```

```diff
    contract SwapVerifierEVM3x6x1 (eth:0x7b479ff8B48E818a285963D8b59508Aa3c65729C) [hinkal/SwapVerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x0B9efB1e28a570fb930432d542f4Ee5332dc7b11"]
    }
```

```diff
    contract VerifierEVM3x2x1v4 (eth:0x7b5dF2116a6835Ae5F151E5528d86C5426f854d5) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0xCE6A76b544d7CcbD2dD5F649479304866810541E"]
    }
```

```diff
    contract VerifierEVM1x6x2v4 (eth:0x7B723617244a925c6fC723CF8d705Db2dc3654f6) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0xc0291cCc4e8E86C88106B4ABb194812C7191fc4A"]
    }
```

```diff
    contract Hinkal (eth:0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4) [hinkal/Hinkal] {
    +++ description: Main Hinkal contract and escrow of all shielded funds. It accepts deposits, verifies Groth16 proofs of private transfers and withdrawals, keeps the commitment Merkle tree and spent nullifiers, and routes funds to registered external actions (swaps and other DeFi calls) on behalf of shielded users.
      values.$bytecodeAddresses:
+        ["eth:0x07BecBAE072343c08F1cbf0F3Ab682E5873a1026","eth:0xAEfBA46bbfE44943a36AE42F15EBc8D22Af4C1c9"]
    }
```

```diff
    contract mainEVMCircuit1x6x1v4 (eth:0x7DEDDE9C37c81a6d30D3934933b73B8E42DeB14D) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract SwapGroth16VerifierEVM2x6x1 (eth:0x8391788640Bc7002A97ab218C899D6567C3114E7) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract mainEVMCircuit5x2x1v4 (eth:0x843cA657cE751A0B5aD601deC214953e9E7E155F) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract mainEVMCircuit5x6x1v4 (eth:0x846D2B3b5cc5B6AA94a0b4ca9814EA2a353570a9) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract VerifierEVM1x2x1v4 (eth:0x8c16D510bD236479bc4a61819599338bebe26c36) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x2cd65aC8E4bF2Ac3d21fDb0b9330CF6233b1Ca4d"]
    }
```

```diff
    contract VerifierEVM5x2x1v4 (eth:0x9A2eEedfcc80Ef0B398cb20Ed6B7c4bE183C7Bd1) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x843cA657cE751A0B5aD601deC214953e9E7E155F"]
    }
```

```diff
    contract VerifierEVM5x6x1v4 (eth:0xA02c9A53A8B1B45d0AD949e4E904749A6D33A7b3) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x846D2B3b5cc5B6AA94a0b4ca9814EA2a353570a9"]
    }
```

```diff
    contract VerifierEVM2x6x1v4 (eth:0xa1c4DEf5f62469ea9059305112E4D07b66a8e4a3) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x637b83147535231a4488d472490226dF69AB0408"]
    }
```

```diff
    contract SwapGroth16VerifierEVM1x2x1 (eth:0xa7997B7b18BB23b32a4f6c6074B0FBFA0b7e17E5) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract mainEVMCircuit4x6x1v4 (eth:0xA8d3E41A1531dC002B51F00afdC6FAFe7BD5cAB7) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract PoseidonHasher2 (eth:0xAEfBA46bbfE44943a36AE42F15EBc8D22Af4C1c9) [N/A] {
    +++ description: Poseidon hash contract with two inputs, used to build the commitment Merkle tree. Its bytecode is generated by circomlibjs v0.1.7 (poseidonContract.createCode(2)) and was manually verified against the generator output.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract mainEVMCircuitMin0v4 (eth:0xb1c3C21f4DCc7d95B3D514f4Fd5A70C89016dE8c) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract HinkalWallet (eth:0xB24043ebDC72ddC1923ec749cFBDFbEfF3FC82f6) [hinkal/HinkalWallet] {
    +++ description: Immutable code that public accounts delegate to with EIP-7702. Only the Emporium can call it, and through it the Emporium makes the account run any call and pay relayers. It accepts ERC-1271 signatures only from the account's own key.
      values.$bytecodeAddresses:
+        ["eth:0x795884e56c58D4fF1B26Eb1494F39FcfB38917a1"]
    }
```

```diff
    contract ReceiveVaultFactory (eth:0xB2445b1f2fB462F4cF4EAdb90584ce19DBB0acfd) [hinkal/ReceiveVaultFactory] {
    +++ description: Upgradeable factory of the deposit addresses (receive vaults) that take public transfers for a private account. A whitelisted relayer settles a deposit address: the factory deploys the vault, pays the relayer its fee and deposits the rest into Hinkal for the recipient fixed in the address. The key that owns a deposit address can instead sign a recovery of its funds to any address. Anyone can submit the signed recovery, or a whitelisted relayer can submit it and take a fee that the key also signed.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x056603249c6dBb72BCF0946cf5A192aEAC1bf321"]
    }
```

```diff
    contract mainEVMCircuit1x6x2v4 (eth:0xc0291cCc4e8E86C88106B4ABb194812C7191fc4A) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract mainEVMCircuit2x6x2v4 (eth:0xC3681c62468784b49BbdACe3bF5E50ED1b0163b0) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract mainEVMCircuit3x2x1v4 (eth:0xCE6A76b544d7CcbD2dD5F649479304866810541E) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract VerifierEVM1x2x2v4 (eth:0xd7d9eBEDb36C80265B83FC69A83134C90352a091) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x6Fc16639da7bd937E283eE8d460D4DbB57fBAB79"]
    }
```

```diff
    contract mainEVMCircuit3x6x1v4 (eth:0xdC93693a1Cd128b15094514EFe3C35F413D841a8) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract VerifierEVM3x6x1v4 (eth:0xE38b4cb3B37268e1B2f423B7af03125233bA5fAB) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0xdC93693a1Cd128b15094514EFe3C35F413D841a8"]
    }
```

```diff
    contract VerifierEVM1x6x1v4 (eth:0xE64C0Ee4fB95621203151bEf3c9e58737CdBC126) [hinkal/VerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x7DEDDE9C37c81a6d30D3934933b73B8E42DeB14D"]
    }
```

```diff
    contract mainEVMCircuit4x2x1v4 (eth:0xE8405c68A5c0aFF32128FDe91a2f059D7fF4DC89) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract SwapVerifierEVM2x2x1 (eth:0xeC138727d8779E61054DD5DFe158b77B6Ef28702) [hinkal/SwapVerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x04864a507102C7c63Cc6d798Afc4d1fE3eB05131"]
    }
```

```diff
    contract TimelockController (eth:0xF04310839973454155d9886a4023451F8D3Db7D0) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 6h.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SwapVerifierEVM3x2x1 (eth:0xf7A8BB4A259b5974dC0a72f251c41d9E98D333Ee) [hinkal/SwapVerifierEVM] {
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
      values.$bytecodeAddresses:
+        ["eth:0x14eBe78aE7Cf7e4EED6dF7eb837C29e17F376cab"]
    }
```

```diff
    contract LifiExternalAction (eth:0xfF0b792E9833B8aFb8BDE1f6695717e1A87968A3) [hinkal/LifiExternalAction] {
    +++ description: Hinkal external action that swaps shielded funds through the LI.FI router with caller-supplied calldata and returns the output token to Hinkal, paying the relayer from the output.
      values.$bytecodeAddresses:
+        ["eth:0x1231DEB6f5749EF6cE6943a275A1D3E7486F4EaE"]
    }
```

Generated with discovered.json: 0x56346e43ad2f4c5ff1b54659b8881499928a3e00

# Diff at Fri, 11 Dec 2026 12:33:23 GMT:

- id: 0de802d7
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0a0c502df43843a1e0e6f05c089543fe70de1f41
- current timestamp: 1796992403

## Description

Start monitoring the contracts and circuits repository

## Offchain changes

```diff
    contractsCircuits {
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:README.md: {"sha":"53bae2792ccaa2c81254e36970c394931f0218ce","size":1222}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/BabyJubjubConstants.circom: {"sha":"9d9814b90ee8b3b2e6abe735ca26457c25b5d5f3","size":758}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/BabyJubjubSubgroupCheck.circom: {"sha":"7c33fe89bb3f7b57db0d8e154fca7e8b1a0fb035","size":1172}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/ConditionalOverflowPreventer.circom: {"sha":"ba03932fecc54f0c465402ef2c55d3869535c142","size":841}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/MainEVMCircuit.circom: {"sha":"97cea0904207ab505f8135b2b0e1c5710382fcf7","size":7502}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/MainEVMCircuitMin.circom: {"sha":"a73437bc1091915371605be9b650376340820993","size":333}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/MerkleRootCalculator.circom: {"sha":"ed7e4a05a4962b3f5df895edf05c8c52e1acced9","size":2149}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/NullifierCalculator.circom: {"sha":"50f9b9557e7465dd68b2b702a55a838f4e50b4ec","size":573}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/OriginalCommitmentCalculator.circom: {"sha":"9fc7cf578ee70fc095975715eb05f26caf0ca2b3","size":682}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/OverflowPreventer.circom: {"sha":"22936bb47cec2eb25334ffaf15b76352a0aaa69b","size":298}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/PointCompressor.circom: {"sha":"39fe421be5e841e779e5110893f3e2bd2239b0e5","size":491}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/Signature.circom: {"sha":"8f9c78875eda1225bdd9822e5a39492d3aa982de","size":349}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/SignatureVerifier.circom: {"sha":"9a95136d5efa2c1d71e3030cc4f855f7ab063afd","size":964}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/StealthAddressCalculator.circom: {"sha":"9f42dba8e27e79e833b5fd4efcd4a3f06c5e944d","size":1454}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:circuits/StealthAddressCompressor.circom: {"sha":"2b9c0bc381f7307e30cf752660af1d4e1eaf241b","size":503}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/CircomDataBuilder.sol: {"sha":"781f5677ea6bf6e57a23daffc6125f19415a1e63","size":8432}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/Constants.sol: {"sha":"661d89022f4e9c9c7d427e16bc38cb3b5383079b","size":443}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/Hinkal.sol: {"sha":"6f009b99ac8d5180c680263e93deec0a2a760c45","size":14126}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/HinkalBase.sol: {"sha":"b4b1d0a207abc8674b2b8dd1354833e741c78193","size":6011}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/HinkalFactory.sol: {"sha":"0ac7bb2a1094f0bd8b5406e93f060aefea2a8e5f","size":3297}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/HinkalFactoryDeployer.sol: {"sha":"2f28462cf20b83e8187e3cdc889cbd6acf6473df","size":771}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/HinkalHelper.sol: {"sha":"6b060b454988b951e52abb2e343f5ddfae3ac0e9","size":8355}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/HinkalWrapper.sol: {"sha":"9c68af9b52edabf35a83ec431d9c4dca8cdbd01e","size":3644}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/Merkle.sol: {"sha":"d4b643cc330bbeb22d44b40c4aaa29bbe985b792","size":5463}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/MerkleBase.sol: {"sha":"09c1f678426395beadb5f36915b978feccc0193e","size":2315}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/OwnerHinkal.sol: {"sha":"9f20e9659f6c0fc1934eb0b6904a9dfbc9830e2e","size":288}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/OwnerHinkalUpgradeable.sol: {"sha":"524c7dbb4e181dcb9c920e048c9752ebae363b90","size":364}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/RelayStore.sol: {"sha":"fa01f24c8a4b6baf743825f8fde6990c4876fb62","size":2325}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/Transferer.sol: {"sha":"148cda63ae865bb8756c7342edd74e08ba6f5e86","size":5671}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/TransfererBase.sol: {"sha":"3bd74c6867a7b1ff35d639a987b409d7d5c3ff09","size":1303}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/VerifierFacade.sol: {"sha":"119ad8357a70e111aa7519f3749bd7446e34a8c5","size":1913}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/external-actions/DepositOnChainUtxosExternalAction.sol: {"sha":"327b153f7c853b02df008f0e888313648f7b875a","size":3358}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/external-actions/ExternalActionBaseUpgradeable.sol: {"sha":"a90e5f315391410180b6dda3d00a47bf2d5ea6d4","size":2615}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/external-actions/ExternalActionBaseV2.sol: {"sha":"00d17890c52e043d5862f38e798f2a34dd0d4699","size":1404}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/external-actions/emporium/EmporiumStack.sol: {"sha":"734c16954f783f1852c72098333306c522d9655f","size":343}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/external-actions/emporium/HinkalWallet.sol: {"sha":"929afe418f3e2ced3cadb824dd02f1a6116dc21b","size":2249}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/external-actions/emporium/upgradeable/EmporiumStorage.sol: {"sha":"cfca948651c0eb0eff3108c8e5871b2cc5311652","size":827}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/external-actions/emporium/upgradeable/EmporiumUpgradeable.sol: {"sha":"2ca534378c8c33db8f10acea29624943c74cc637","size":11839}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/external-actions/swaps/ExternalActionSwap.sol: {"sha":"9f8bf4c3c1957f4b7aecf6d686ff7f90db97c6b5","size":3599}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/external-actions/swaps/LifiExternalAction.sol: {"sha":"cef238d8bce52c56df04520386488e6c34bb5133","size":1188}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/lib/UTXOLib.sol: {"sha":"72f8f0d71c0bfe907ca6320232fb8ebba60b1166","size":268}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/CircomData.sol: {"sha":"1eb01f8e3011e3793db437daccfd0b902e2c7bcf","size":1179}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/Dimensions.sol: {"sha":"ffc1dd65f1e6326e9f41bfee23dd8dda64d626b0","size":161}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IExternalAction.sol: {"sha":"f981c9fec8c6ddbd4b53e824785bbd9f0cf6f5ec","size":274}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IExternalActionV2.sol: {"sha":"11d635842f332328fa50a964761ccd8ff161b2d2","size":322}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IHinkal.sol: {"sha":"67d5a7b0d7462f9406c7a473d32a01257f112671","size":1068}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IHinkalBase.sol: {"sha":"3f77a9ff253d23566535d1556c0f1f206fe54885","size":1056}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IHinkalHelper.sol: {"sha":"8a5c3bde61c0a308dff628c18971e115ee5fc49b","size":896}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IHinkalWallet.sol: {"sha":"cc28dbc913b0f5ef025adbe084aa859cb967363c","size":510}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IMerkle.sol: {"sha":"61d7eb424aa0f4ef3554a7c962ec89ed9adb1cb5","size":526}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IPoseidon2.sol: {"sha":"83c6b76aff4071b67d31a440c27f655107ca3b9b","size":249}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IPoseidon4.sol: {"sha":"bddbbcc3356e8a13e280af1bc573baab1e7d291a","size":249}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IRelayStore.sol: {"sha":"9aaf76f94aaeed8b336ec07548adf5184a9b97c3","size":598}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/ITransactHook.sol: {"sha":"2f32d30f7343952ca4976e5477678083acbad0e7","size":304}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifier.sol: {"sha":"179bf47544d9bd81d58b3a0b60d67f9a63a03b16","size":297}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM1x2x1v4.sol: {"sha":"51e1ca98418df95762c185c63a67f98ad22c93c2","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM1x2x2v4.sol: {"sha":"f17549d4685f1b78b447f29ab16db9bf0ea4c9c3","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM1x6x1v4.sol: {"sha":"b6e529b73bae5fd6f5d29162d41f8a856a749a23","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM1x6x2v4.sol: {"sha":"9fe233c7f431f5819c5ab9d4765f28e02646ec9a","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM2x2x1v4.sol: {"sha":"fb5579dabca3757d15b98cfa4bfed00373835852","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM2x2x2v4.sol: {"sha":"465cc17163310167f0e4f07e4152e0f3a5939663","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM2x6x1v4.sol: {"sha":"3fb5229ba64d04d9bcbd73feee27669d76188c59","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM2x6x2v4.sol: {"sha":"baea2b2056b459b811b0bd031d91cdc864d57c67","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM3x2x1v4.sol: {"sha":"d11253f0574408b6ebdac77365dca44b823d9e77","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM3x6x1v4.sol: {"sha":"4dc41159585e72a30e0de8670ef01befe8ea6e02","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM4x2x1v4.sol: {"sha":"983cdb7987fa33189d897f8029d7af302b24127f","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM4x6x1v4.sol: {"sha":"57a6aeca90475b2af3fa49dd9648fa6612c86920","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM5x2x1v4.sol: {"sha":"81ce3c7a612c410e45464262aaac4f1aba123bd8","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVM5x6x1v4.sol: {"sha":"84c8f0a9bd8fb7048ae7b39fd95ce1e2576036b9","size":342}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierEVMMin0v4.sol: {"sha":"2eb632501cb9dab645be392a250b91276f302d06","size":340}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IVerifierFacade.sol: {"sha":"fd7fc3d48432410b48ad1195bcd6f2fa693a6fd1","size":604}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/IWrapper.sol: {"sha":"3db81a4dd09b17f2f7544b9a7fb2db73581d69e8","size":250}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/ProoflessFeeStructure.sol: {"sha":"0f22af20722ad0328ed209428085002a6c867b73","size":166}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/StealthAddressStructure.sol: {"sha":"2e0ad86899ef5a50c8659f517a7d48fed171b444","size":192}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/TokenWithAmount.sol: {"sha":"789dbbd85f19e6359b68a32b9aaaf4403599f90e","size":136}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/types/UTXO.sol: {"sha":"d887b42dfad80604b4d7eae751d60085e5c9a37a","size":376}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM1x2x1v4.sol: {"sha":"059a4b9487fc3f44db76318d75930a4fdf0a2027","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM1x2x2v4.sol: {"sha":"4b7cf4f0bb3a0d947cb84b062dccbf0f2138715b","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM1x6x1v4.sol: {"sha":"bf54905c0deb93e271637538881dd37381b954f8","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM1x6x2v4.sol: {"sha":"ad5355cba4540b6f76806c260625b1efde2d9677","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM2x2x1v4.sol: {"sha":"00b815ca67dc237d2d80cfeb3fdde85241d568fe","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM2x2x2v4.sol: {"sha":"cf8ecff259ed18e68deba0595fc21e985d0120d2","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM2x6x1v4.sol: {"sha":"66e9abc151e4f86c96a7cfdb4eca492cd22c6985","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM2x6x2v4.sol: {"sha":"176d18672257e4716640045de310fba675b4cc16","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM3x2x1v4.sol: {"sha":"e30a0ad8e01408faca8c836aa807ee973abeb90c","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM3x6x1v4.sol: {"sha":"b789cf2604870c5fae025f65c351fff585f66788","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM4x2x1v4.sol: {"sha":"dd447851c2ac48733f09aa95976dfece893064c8","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM4x6x1v4.sol: {"sha":"53efecd9d9b8cd9002e6e562bbf0f743eb6644e2","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM5x2x1v4.sol: {"sha":"0c70397b55a385c5d08b5f5c2fe764d842c5a450","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVM5x6x1v4.sol: {"sha":"3029f103826224b6f6b9d4d5cef19027ebcb46ce","size":948}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/VerifierEVMMin0v4.sol: {"sha":"c3dddcff9c421509217ddc4f7182a0262d6761c5","size":943}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit1x2x1v4.sol: {"sha":"f2b98452089e1789f3159f69284bfbf74cd13272","size":12536}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit1x2x2v4.sol: {"sha":"4dcb7239630db023b5a5bc7c841fc732b0e2b276","size":12930}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit1x6x1v4.sol: {"sha":"d0c8cb5a62ac8365507ac498cf877861775c8950","size":14103}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit1x6x2v4.sol: {"sha":"f09731d40d93c0678e5d3bbfed075be0f98243ac","size":14505}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit2x2x1v4.sol: {"sha":"9bb1ad3b038a9dc358ef14d8d558901e0187576b","size":14492}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit2x2x2v4.sol: {"sha":"53ff762b5677fa4edf61d77a9b365e06dcf135ad","size":15291}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit2x6x1v4.sol: {"sha":"07959ca0b1ac1eab05c4daa643553b58d5038afd","size":17643}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit2x6x2v4.sol: {"sha":"a03fa4a26f83d5c5adf9051d09c35bcab6c9bda4","size":18430}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit3x2x1v4.sol: {"sha":"aeb7c8eee490a0f84082caf279bf37915178da16","size":16463}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit3x6x1v4.sol: {"sha":"c85f43bb2fed61856d672d678711b966ac4316e0","size":21189}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit4x2x1v4.sol: {"sha":"190a489f15d1c879895290ffb644e36e9e93c910","size":18429}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit4x6x1v4.sol: {"sha":"b2957510e09c830848bdf3c1eb967bdbfc0d6173","size":24738}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit5x2x1v4.sol: {"sha":"54bd2d564a4073c3aaa45baa4c842a53dbb52260","size":20408}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuit5x6x1v4.sol: {"sha":"65acada15e6ae074e10eb1567e1806caf735a061","size":28310}
+     Hinkal-Protocol/Hinkal-Contracts-Circuits:contracts/verifiers/mainEVMCircuitMin0v4.sol: {"sha":"7ada992f63118b8b3773c0c5bb64689d4739fe3e","size":7843}
    }
```

# Diff at Mon, 07 Dec 2026 10:10:57 GMT:

- id: 1d21a58b
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796035337
- current timestamp: 1796035337

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796035337 (main branch discovery), not current.

```diff
    contract SwapGroth16VerifierEVM2x2x1 (eth:0x04864a507102C7c63Cc6d798Afc4d1fE3eB05131) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract PoseidonHasher4 (eth:0x07BecBAE072343c08F1cbf0F3Ab682E5873a1026) [N/A] {
    +++ description: Poseidon hash contract with four inputs, used to hash onchain commitments. Its bytecode is generated by circomlibjs v0.1.7 (poseidonContract.createCode(4)) and was manually verified against the generator output.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract SwapGroth16VerifierEVM3x6x1 (eth:0x0B9efB1e28a570fb930432d542f4Ee5332dc7b11) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract SwapGroth16VerifierEVM3x2x1 (eth:0x14eBe78aE7Cf7e4EED6dF7eb837C29e17F376cab) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract SwapGroth16VerifierEVM1x6x1 (eth:0x2592E6C9e5A493598bd29FeC0CDdCeD99227D0B6) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract mainEVMCircuit1x2x1v4 (eth:0x2cd65aC8E4bF2Ac3d21fDb0b9330CF6233b1Ca4d) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Safe (eth:0x4d28b33517aB72e7e2f728FF6527F8256CceD7fB) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract mainEVMCircuit2x2x2v4 (eth:0x54828b631Df9F0D804b1A316d8cEBcF1773b4484) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract mainEVMCircuit2x6x1v4 (eth:0x637b83147535231a4488d472490226dF69AB0408) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract mainEVMCircuit2x2x1v4 (eth:0x64489e6F9C2b0767d7b57CD4c896EcAa4E98eA61) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract mainEVMCircuit1x2x2v4 (eth:0x6Fc16639da7bd937E283eE8d460D4DbB57fBAB79) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Emporium (eth:0x795884e56c58D4fF1B26Eb1494F39FcfB38917a1) [hinkal/Emporium] {
    +++ description: Upgradeable Hinkal external action. It runs a batch of calls with shielded funds, or through a public account's HinkalWallet when that account signed the batch, pays the relayer and returns the resulting token balances to Hinkal.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract mainEVMCircuit1x6x1v4 (eth:0x7DEDDE9C37c81a6d30D3934933b73B8E42DeB14D) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract SwapGroth16VerifierEVM2x6x1 (eth:0x8391788640Bc7002A97ab218C899D6567C3114E7) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract mainEVMCircuit5x2x1v4 (eth:0x843cA657cE751A0B5aD601deC214953e9E7E155F) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract mainEVMCircuit5x6x1v4 (eth:0x846D2B3b5cc5B6AA94a0b4ca9814EA2a353570a9) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract SwapGroth16VerifierEVM1x2x1 (eth:0xa7997B7b18BB23b32a4f6c6074B0FBFA0b7e17E5) [hinkal/SwapGroth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract mainEVMCircuit4x6x1v4 (eth:0xA8d3E41A1531dC002B51F00afdC6FAFe7BD5cAB7) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract PoseidonHasher2 (eth:0xAEfBA46bbfE44943a36AE42F15EBc8D22Af4C1c9) [N/A] {
    +++ description: Poseidon hash contract with two inputs, used to build the commitment Merkle tree. Its bytecode is generated by circomlibjs v0.1.7 (poseidonContract.createCode(2)) and was manually verified against the generator output.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract mainEVMCircuitMin0v4 (eth:0xb1c3C21f4DCc7d95B3D514f4Fd5A70C89016dE8c) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract HinkalWallet (eth:0xB24043ebDC72ddC1923ec749cFBDFbEfF3FC82f6) [hinkal/HinkalWallet] {
    +++ description: Immutable code that public accounts delegate to with EIP-7702. Only the Emporium can call it, and through it the Emporium makes the account run any call and pay relayers. It accepts ERC-1271 signatures only from the account's own key.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ReceiveVaultFactory (eth:0xB2445b1f2fB462F4cF4EAdb90584ce19DBB0acfd) [hinkal/ReceiveVaultFactory] {
    +++ description: Upgradeable factory of the deposit addresses (receive vaults) that take public transfers for a private account. A whitelisted relayer settles a deposit address: the factory deploys the vault, pays the relayer its fee and deposits the rest into Hinkal for the recipient fixed in the address. The key that owns a deposit address can instead sign a recovery of its funds to any address. Anyone can submit the signed recovery, or a whitelisted relayer can submit it and take a fee that the key also signed.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract mainEVMCircuit1x6x2v4 (eth:0xc0291cCc4e8E86C88106B4ABb194812C7191fc4A) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract mainEVMCircuit2x6x2v4 (eth:0xC3681c62468784b49BbdACe3bF5E50ED1b0163b0) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract mainEVMCircuit3x2x1v4 (eth:0xCE6A76b544d7CcbD2dD5F649479304866810541E) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract mainEVMCircuit3x6x1v4 (eth:0xdC93693a1Cd128b15094514EFe3C35F413D841a8) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract mainEVMCircuit4x2x1v4 (eth:0xE8405c68A5c0aFF32128FDe91a2f059D7fF4DC89) [hinkal/Groth16VerifierEVM] {
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract LifiExternalAction (eth:0xfF0b792E9833B8aFb8BDE1f6695717e1A87968A3) [hinkal/LifiExternalAction] {
    +++ description: Hinkal external action that swaps shielded funds through the LI.FI router with caller-supplied calldata and returns the output token to Hinkal, paying the relayer from the output.
      values.$precompilesIncomplete:
+        true
    }
```

Generated with discovered.json: 0x89bb4e896772a9e65eaec0d7ac50c78b2d8543e7

# Diff at Mon, 30 Nov 2026 10:43:22 GMT:

- id: 3ad2c48b
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@bed019c6adb03b2a646e6452d75477bb015405db block: 1795605838
- current timestamp: 1796035337

## Description

ReceiveVaultFactory upgrade: adds `recoverWithFee`. A whitelisted relayer submits an owner-signed recovery and receives the fee the owner signed. `recover` is unchanged. The new implementation was deployed unverified; its source was rebuilt to match the bytecode and verified on Etherscan and Sourcify.

## Watched changes

```diff
    contract ReceiveVaultFactory (eth:0xB2445b1f2fB462F4cF4EAdb90584ce19DBB0acfd) [hinkal/ReceiveVaultFactory] {
    +++ description: Upgradeable factory of the deposit addresses (receive vaults) that take public transfers for a private account. A whitelisted relayer settles a deposit address: the factory deploys the vault, pays the relayer its fee and deposits the rest into Hinkal for the recipient fixed in the address. The key that owns a deposit address can instead sign a recovery of its funds to any address. Anyone can submit the signed recovery, or a whitelisted relayer can submit it and take a fee that the key also signed.
      sourceHashes.1:
-        "0x72364d089d75776bedd65151d196dfdc9efb6883f1611537a4b115fe523cdbd3"
+        "0x00cbff76dc6686a22cdf5d4ae05462bb30f3bfa88b49304fa89faa47c29cca89"
      values.$implementation:
-        "eth:0xA8934082A0174ff8C44EE638a35B2c49475af148"
+        "eth:0x056603249c6dBb72BCF0946cf5A192aEAC1bf321"
      values.$pastUpgrades.2:
+        ["2026-11-28T05:05:59.000Z","0x55f6f1098b3a52ffe1743b507af825febc52712c1eafe68222fa26fc782810b9",["eth:0x056603249c6dBb72BCF0946cf5A192aEAC1bf321"]]
      values.$upgradeCount:
-        2
+        3
      implementationNames.eth:0xA8934082A0174ff8C44EE638a35B2c49475af148:
-        "ReceiveVaultFactory"
      implementationNames.eth:0x056603249c6dBb72BCF0946cf5A192aEAC1bf321:
+        "ReceiveVaultFactory"
    }
```

## Source code changes

```diff
.../ReceiveVaultFactory/ReceiveVaultFactory.sol    | 77 +++++++++++++++++++++-
 1 file changed, 74 insertions(+), 3 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795605838 (main branch discovery), not current.

```diff
    contract ReceiveVaultFactory (eth:0xB2445b1f2fB462F4cF4EAdb90584ce19DBB0acfd) [hinkal/ReceiveVaultFactory] {
    +++ description: Upgradeable factory of the deposit addresses (receive vaults) that take public transfers for a private account. A whitelisted relayer settles a deposit address: the factory deploys the vault, pays the relayer its fee and deposits the rest into Hinkal for the recipient fixed in the address. The key that owns a deposit address can instead sign a recovery of its funds to any address. Anyone can submit the signed recovery, or a whitelisted relayer can submit it and take a fee that the key also signed.
      description:
-        "Upgradeable factory of the deposit addresses (receive vaults) that take public transfers for a private account. A whitelisted relayer settles a deposit address: the factory deploys the vault, pays the relayer its fee and deposits the rest into Hinkal for the recipient fixed in the address. The key that owns a deposit address can instead sign a recovery of its funds to any address."
+        "Upgradeable factory of the deposit addresses (receive vaults) that take public transfers for a private account. A whitelisted relayer settles a deposit address: the factory deploys the vault, pays the relayer its fee and deposits the rest into Hinkal for the recipient fixed in the address. The key that owns a deposit address can instead sign a recovery of its funds to any address. Anyone can submit the signed recovery, or a whitelisted relayer can submit it and take a fee that the key also signed."
    }
```

Generated with discovered.json: 0xc2f9b5e77375df2759b2394fcb019d164f9a7200

# Diff at Fri, 27 Nov 2026 15:21:45 GMT:

- id: dc6539c8
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@d291347d0b7c704458e8b61c6b53e670fd9474de block: 1795605838
- current timestamp: 1795605838

## Description

Manually verified the Poseidon hasher bytecode against its generator (circomlibjs v0.1.7, or Tornado's circomlib fork at 3b492f9 for Tornado Cash).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795605838 (main branch discovery), not current.

```diff
    contract PoseidonHasher4 (eth:0x07BecBAE072343c08F1cbf0F3Ab682E5873a1026) [N/A] {
    +++ description: Poseidon hash contract with four inputs, used to hash onchain commitments. Its bytecode is generated by circomlibjs v0.1.7 (poseidonContract.createCode(4)) and was manually verified against the generator output.
      unverified:
-        true
      description:
-        "Unverified Poseidon hash contract with four inputs, used to hash onchain commitments."
+        "Poseidon hash contract with four inputs, used to hash onchain commitments. Its bytecode is generated by circomlibjs v0.1.7 (poseidonContract.createCode(4)) and was manually verified against the generator output."
      sourceHashes:
+        ["0xfaadfb45ab5920acd7e2c70de1d9aea24ed3d59abff508fa0e52ff8d46a6a619"]
      references:
+        [{"text":"Source Code","href":"https://github.com/iden3/circomlibjs/blob/v0.1.7/src/poseidon_gencontract.js"}]
    }
```

```diff
    contract PoseidonHasher2 (eth:0xAEfBA46bbfE44943a36AE42F15EBc8D22Af4C1c9) [N/A] {
    +++ description: Poseidon hash contract with two inputs, used to build the commitment Merkle tree. Its bytecode is generated by circomlibjs v0.1.7 (poseidonContract.createCode(2)) and was manually verified against the generator output.
      unverified:
-        true
      description:
-        "Unverified Poseidon hash contract with two inputs, used to build the commitment Merkle tree."
+        "Poseidon hash contract with two inputs, used to build the commitment Merkle tree. Its bytecode is generated by circomlibjs v0.1.7 (poseidonContract.createCode(2)) and was manually verified against the generator output."
      sourceHashes:
+        ["0xfaadfb45ab5920acd7e2c70de1d9aea24ed3d59abff508fa0e52ff8d46a6a619"]
      references:
+        [{"text":"Source Code","href":"https://github.com/iden3/circomlibjs/blob/v0.1.7/src/poseidon_gencontract.js"}]
    }
```

```diff
    contract ReceiveVaultFactory (eth:0xB2445b1f2fB462F4cF4EAdb90584ce19DBB0acfd) [hinkal/ReceiveVaultFactory] {
    +++ description: Upgradeable factory of the deposit addresses (receive vaults) that take public transfers for a private account. A whitelisted relayer settles a deposit address: the factory deploys the vault, pays the relayer its fee and deposits the rest into Hinkal for the recipient fixed in the address. The key that owns a deposit address can instead sign a recovery of its funds to any address.
      critical:
-        true
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    EOA (eth:0xBdc77a0c69f13207aCB70a6981Cad60B4c1D1942) {
    +++ description: None
      eoaWithUpgradePermissions:
-        true
    }
```

Generated with discovered.json: 0x92d90765df49fdc84f70963587a30984702c1107

# Diff at Wed, 25 Nov 2026 11:27:35 GMT:

- id: dc4f3a79
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- current timestamp: 1795605838

## Description

Initial discovery of Hinkal on Ethereum: the Hinkal escrow, its helper, verifiers, external actions, wrapper and wallet, and the 6h timelock with its Safe.

## Initial discovery

```diff
+   Status: CREATED
    contract SwapGroth16VerifierEVM2x2x1 (eth:0x04864a507102C7c63Cc6d798Afc4d1fE3eB05131) [hinkal/SwapGroth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract SwapVerifierEVM2x6x1 (eth:0x054388101D8a799541B4E094bBEb6Dff783e2C76) [hinkal/SwapVerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract PoseidonHasher4 (eth:0x07BecBAE072343c08F1cbf0F3Ab682E5873a1026) [N/A]
    +++ description: Unverified Poseidon hash contract with four inputs, used to hash onchain commitments.
```

```diff
+   Status: CREATED
    contract SwapGroth16VerifierEVM3x6x1 (eth:0x0B9efB1e28a570fb930432d542f4Ee5332dc7b11) [hinkal/SwapGroth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract HinkalFactory (eth:0x0c612040C6b4F8E560c68156D27AA12F7f76923c) [hinkal/HinkalFactory]
    +++ description: One-time deployer of the Hinkal contract from creation code stored in chunks. It keeps the DEFAULT_ADMIN_ROLE it received on Hinkal, and no function of it uses the role or deploys again.
```

```diff
+   Status: CREATED
    contract SwapGroth16VerifierEVM3x2x1 (eth:0x14eBe78aE7Cf7e4EED6dF7eb837C29e17F376cab) [hinkal/SwapGroth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract SwapGroth16VerifierEVM1x6x1 (eth:0x2592E6C9e5A493598bd29FeC0CDdCeD99227D0B6) [hinkal/SwapGroth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract VerifierEVM4x6x1v4 (eth:0x272738a20d8EC72C3b6CA88f2CDE9FDc09f66634) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract VerifierEVM2x2x2v4 (eth:0x27b498B9D7c97CD26501551CB20b1535B0dFE0A8) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract mainEVMCircuit1x2x1v4 (eth:0x2cd65aC8E4bF2Ac3d21fDb0b9330CF6233b1Ca4d) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract VerifierEVM2x6x2v4 (eth:0x30c17EbC851203bc3d756C3afAB2D0a3d98138cC) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract VerifierEVM2x2x1v4 (eth:0x3ad4aA1cf04a6f36f98fFCCc2CE63B2736b01C69) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract SwapVerifierEVM1x2x1 (eth:0x3b98ca90b01fd48e6cD072Ba25189BD065bdAB21) [hinkal/SwapVerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract Safe (eth:0x4d28b33517aB72e7e2f728FF6527F8256CceD7fB) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract mainEVMCircuit2x2x2v4 (eth:0x54828b631Df9F0D804b1A316d8cEBcF1773b4484) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract VerifierEVM4x2x1v4 (eth:0x5A9411e5F21e6c970773Ff708f931EE2cd12bE43) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract mainEVMCircuit2x6x1v4 (eth:0x637b83147535231a4488d472490226dF69AB0408) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract mainEVMCircuit2x2x1v4 (eth:0x64489e6F9C2b0767d7b57CD4c896EcAa4E98eA61) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract HinkalHelper (eth:0x65BA6e273f2f829B6eD14E064D97811580E2b607) [hinkal/HinkalHelper]
    +++ description: Helper that the Hinkal contract calls on every transaction. It checks that a relayed transaction is sent by a whitelisted relayer, that the calldata hash and the transaction dimensions are consistent, and builds the public inputs of the proof from the transaction data. It also holds the relayer list.
```

```diff
+   Status: CREATED
    contract HinkalWrapper (eth:0x6998fE93f3a3AbDb31df1922EB91BC282F42aa1d) [hinkal/HinkalWrapper]
    +++ description: Periphery contract for proofless deposits into Hinkal. It takes the deposit fee in ETH or a token, pulls the deposited tokens from the user and forwards them to the configured Hinkal contract.
```

```diff
+   Status: CREATED
    contract DepositOnChainUtxosExternalAction (eth:0x6D9e70F10b93a0E81ae643d0365B517D921ed60d) [hinkal/DepositOnChainUtxosExternalAction]
    +++ description: Hinkal external action that deposits tokens from the transaction's original sender as one or more notes, pulling them with that sender's approval. Scheduled sends deposit through it.
```

```diff
+   Status: CREATED
    contract mainEVMCircuit1x2x2v4 (eth:0x6Fc16639da7bd937E283eE8d460D4DbB57fBAB79) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x729A813606F1f85849768A8d26E02707aAA26EA5) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Emporium (eth:0x795884e56c58D4fF1B26Eb1494F39FcfB38917a1) [hinkal/Emporium]
    +++ description: Upgradeable Hinkal external action. It runs a batch of calls with shielded funds, or through a public account's HinkalWallet when that account signed the batch, pays the relayer and returns the resulting token balances to Hinkal.
```

```diff
+   Status: CREATED
    contract VerifierEVMMin0v4 (eth:0x7a8Ff2a17bA07854e9A4f557f5A58426b680C510) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract SwapVerifierEVM1x6x1 (eth:0x7A912eb23F6362069FFfAE94E211Cc07a09E3f4b) [hinkal/SwapVerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract SwapVerifierEVM3x6x1 (eth:0x7b479ff8B48E818a285963D8b59508Aa3c65729C) [hinkal/SwapVerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract VerifierEVM3x2x1v4 (eth:0x7b5dF2116a6835Ae5F151E5528d86C5426f854d5) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract VerifierEVM1x6x2v4 (eth:0x7B723617244a925c6fC723CF8d705Db2dc3654f6) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract Hinkal (eth:0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4) [hinkal/Hinkal]
    +++ description: Main Hinkal contract and escrow of all shielded funds. It accepts deposits, verifies Groth16 proofs of private transfers and withdrawals, keeps the commitment Merkle tree and spent nullifiers, and routes funds to registered external actions (swaps and other DeFi calls) on behalf of shielded users.
```

```diff
+   Status: CREATED
    contract mainEVMCircuit1x6x1v4 (eth:0x7DEDDE9C37c81a6d30D3934933b73B8E42DeB14D) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract SwapGroth16VerifierEVM2x6x1 (eth:0x8391788640Bc7002A97ab218C899D6567C3114E7) [hinkal/SwapGroth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract mainEVMCircuit5x2x1v4 (eth:0x843cA657cE751A0B5aD601deC214953e9E7E155F) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract mainEVMCircuit5x6x1v4 (eth:0x846D2B3b5cc5B6AA94a0b4ca9814EA2a353570a9) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract VerifierEVM1x2x1v4 (eth:0x8c16D510bD236479bc4a61819599338bebe26c36) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract VerifierEVM5x2x1v4 (eth:0x9A2eEedfcc80Ef0B398cb20Ed6B7c4bE183C7Bd1) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract VerifierEVM5x6x1v4 (eth:0xA02c9A53A8B1B45d0AD949e4E904749A6D33A7b3) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract VerifierEVM2x6x1v4 (eth:0xa1c4DEf5f62469ea9059305112E4D07b66a8e4a3) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract SwapGroth16VerifierEVM1x2x1 (eth:0xa7997B7b18BB23b32a4f6c6074B0FBFA0b7e17E5) [hinkal/SwapGroth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit of transactions through a swap external action, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract mainEVMCircuit4x6x1v4 (eth:0xA8d3E41A1531dC002B51F00afdC6FAFe7BD5cAB7) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract PoseidonHasher2 (eth:0xAEfBA46bbfE44943a36AE42F15EBc8D22Af4C1c9) [N/A]
    +++ description: Unverified Poseidon hash contract with two inputs, used to build the commitment Merkle tree.
```

```diff
+   Status: CREATED
    contract mainEVMCircuitMin0v4 (eth:0xb1c3C21f4DCc7d95B3D514f4Fd5A70C89016dE8c) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract HinkalWallet (eth:0xB24043ebDC72ddC1923ec749cFBDFbEfF3FC82f6) [hinkal/HinkalWallet]
    +++ description: Immutable code that public accounts delegate to with EIP-7702. Only the Emporium can call it, and through it the Emporium makes the account run any call and pay relayers. It accepts ERC-1271 signatures only from the account's own key.
```

```diff
+   Status: CREATED
    contract ReceiveVaultFactory (eth:0xB2445b1f2fB462F4cF4EAdb90584ce19DBB0acfd) [hinkal/ReceiveVaultFactory]
    +++ description: Upgradeable factory of the deposit addresses (receive vaults) that take public transfers for a private account. A whitelisted relayer settles a deposit address: the factory deploys the vault, pays the relayer its fee and deposits the rest into Hinkal for the recipient fixed in the address. The key that owns a deposit address can instead sign a recovery of its funds to any address.
```

```diff
+   Status: CREATED
    contract mainEVMCircuit1x6x2v4 (eth:0xc0291cCc4e8E86C88106B4ABb194812C7191fc4A) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract mainEVMCircuit2x6x2v4 (eth:0xC3681c62468784b49BbdACe3bF5E50ED1b0163b0) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract mainEVMCircuit3x2x1v4 (eth:0xCE6A76b544d7CcbD2dD5F649479304866810541E) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract VerifierEVM1x2x2v4 (eth:0xd7d9eBEDb36C80265B83FC69A83134C90352a091) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract mainEVMCircuit3x6x1v4 (eth:0xdC93693a1Cd128b15094514EFe3C35F413D841a8) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract VerifierEVM3x6x1v4 (eth:0xE38b4cb3B37268e1B2f423B7af03125233bA5fAB) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract VerifierEVM1x6x1v4 (eth:0xE64C0Ee4fB95621203151bEf3c9e58737CdBC126) [hinkal/VerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier. It checks the number of public inputs and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract mainEVMCircuit4x2x1v4 (eth:0xE8405c68A5c0aFF32128FDe91a2f059D7fF4DC89) [hinkal/Groth16VerifierEVM]
    +++ description: Stateless Groth16 verifier generated for one Hinkal circuit, with the verification key hardcoded. The name gives the transaction shape: tokens x nullifiers x outputs.
```

```diff
+   Status: CREATED
    contract SwapVerifierEVM2x2x1 (eth:0xeC138727d8779E61054DD5DFe158b77B6Ef28702) [hinkal/SwapVerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract TimelockController (eth:0xF04310839973454155d9886a4023451F8D3Db7D0) [global/TimelockController]
    +++ description: A timelock with access control. The current minimum delay is 6h.
```

```diff
+   Status: CREATED
    contract SwapVerifierEVM3x2x1 (eth:0xf7A8BB4A259b5974dC0a72f251c41d9E98D333Ee) [hinkal/SwapVerifierEVM]
    +++ description: Immutable adapter between Hinkal and one Groth16 verifier for transactions through a swap external action. It copies the public inputs into a fixed-size array and passes the proof to the verifier for one transaction shape (tokens x nullifiers x outputs in the name).
```

```diff
+   Status: CREATED
    contract LifiExternalAction (eth:0xfF0b792E9833B8aFb8BDE1f6695717e1A87968A3) [hinkal/LifiExternalAction]
    +++ description: Hinkal external action that swaps shielded funds through the LI.FI router with caller-supplied calldata and returns the output token to Hinkal, paying the relayer from the output.
```

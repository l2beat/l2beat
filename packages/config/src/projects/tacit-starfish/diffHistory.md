Generated with discovered.json: 0xe28cce333576217e7920dc9550d5145f29bc405a

# Diff at Tue, 29 Dec 2026 15:07:07 GMT:

- id: a92da8e2
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@84296e4193bb74a64bcb2314ce43dcff3e395767 block: 1798018333
- current timestamp: 1798556260

## Description

tacit.wei points at [version 4 of the app page](https://etherscan.io/address/0x000000007B0abD51C00a2f8ECfC625d983FD1eCA), a new contract that no one can change. Deposits have no caps.

## Watched changes

```diff
    contract TacitBlocksV2 (eth:0x000000000000001a8f86d612db457d7c0252a282) [tacit-starfish/TacitBlocksV2] {
    +++ description: The Starfish chain: holds every deposited ETH, TAC, DAI and wstETH and pays every exit. It accepts a block of private spends only when each of its block verifiers accepts the block's proof and the posted lists of notes, memos, nullifiers, deposits and exits match it. It also keeps the queue of forced spends and runs the exodus.
+++ description: Deposit caps packed as four 64-bit numbers in units of 1e-8 of a token: ETH, TAC, DAI, wstETH from the high bits down.
+++ severity: LOW
      values.caps:
-        "0x000000037e11d600000044364c5bb00000000da475abf00000000000b2d05e00"
+        "0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"
      values.capsBefore:
-        "0x00000002cb41780000003691d6afc000000009184e72a00000000000b2d05e00"
+        "0x000000037e11d600000044364c5bb00000000da475abf00000000000b2d05e00"
      values.capsFrom:
-        1797905843
+        1798080227
    }
```

```diff
    contract TacitV2Page8244 (eth:0x000000007B0abD51C00a2f8ECfC625d983FD1eCA) [tacit-starfish/TacitV2Page8244] {
    +++ description: One version of the tacit.wei web app stored as contract code (ERC-8244). html() returns the page from immutable chunk contracts and checks it against PAGE_HASH. The steward can append one successor version, which latest() follows.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
+++ description: Contract the name tacit.wei resolves to in WNS, which tacit.wei.limo serves.
+++ severity: HIGH
      values.tacitWeiTarget:
-        "eth:0x00000009DaFf44d0496AA5E2C3c0eF133B2E4Abb"
+        "eth:0x000000007B0abD51C00a2f8ECfC625d983FD1eCA"
      values.$bytecodeAddresses:
+        ["eth:0x00000009DaFf44d0496AA5E2C3c0eF133B2E4Abb"]
      values.$immutable:
+        true
      values.BOXES:
+        "eth:0x0000000000004a589bA6E2edA4B4f4909bba600c"
      values.chunkCount:
+        39
      values.CORE:
+        "eth:0x000000000000001a8f86d612db457d7c0252a282"
      values.EXIT_ROUTER:
+        "eth:0x000000000001D6c63B3B5A3013AB50215C407aFB"
      values.generation:
+        4
      values.latest:
+        "eth:0x000000007B0abD51C00a2f8ECfC625d983FD1eCA"
      values.NAME:
+        "tacit.wei"
      values.PAGE_HASH:
+        "0x0fe4b9d1cc1e16548b5df18c11943f010efc438ce27ddb2c29596da1f5b8fc1e"
      values.PAGE_LENGTH:
+        952343
      values.pendingSteward:
+        "eth:0x0000000000000000000000000000000000000000"
      values.PREVIOUS:
+        "eth:0x00000009DaFf44d0496AA5E2C3c0eF133B2E4Abb"
      values.QUOTER:
+        "eth:0x000000bd2DB80567c23E353ca95a251c573cBf9B"
      values.REGISTRY:
+        "eth:0x0000000000029534a955A164223417fc5f4fA405"
      values.resolveMode:
+        "0x3532313900000000000000000000000000000000000000000000000000000000"
      values.SEATS:
+        "eth:0x000000000001c30175A9c8d3f72CD1b756FcD312"
      values.STABLE_ZAP:
+        "eth:0x0000000000016243148c63Bf552735cb4C57c562"
      values.STABLE_ZAP_2:
+        "eth:0x0000000000028bA55dCfb437AeddE0Bd7aE7d5d2"
      values.steward:
+        "eth:0x006CD14F36F65eCbB29b2519cCBe63A0DC8549F2"
      values.succeededAt:
+        0
      values.successor:
+        "eth:0x0000000000000000000000000000000000000000"
      values.SWAP_ZAP:
+        "eth:0x000000A04402Bf4D29ba783Fd385DFA1c7cFD836"
      values.SWAP_ZAP_TAC:
+        "eth:0x00000231f50079Db98acd691211f2C64ACaA42B2"
      values.VERSION:
+        "4"
      values.ZAP:
+        "eth:0x0000000000005D6d505cdA49ff6C6B2Fa23c3632"
      name:
+        "TacitV2Page8244"
      template:
+        "tacit-starfish/TacitV2Page8244"
      sourceHashes:
+        ["0x1fb15def0a45786ac4bcf4c081fdd936b01917671ebeb38b991a4fd8fd0de9aa"]
      description:
+        "One version of the tacit.wei web app stored as contract code (ERC-8244). html() returns the page from immutable chunk contracts and checks it against PAGE_HASH. The steward can append one successor version, which latest() follows."
      deployerAddress:
+        "eth:0x1C0Aa8cCD568d90d61659F060D1bFb1e6f855A20"
      sinceTimestamp:
+        1798283747
      sinceBlock:
+        26714166
      implementationNames:
+        {"eth:0x000000007B0abD51C00a2f8ECfC625d983FD1eCA":"TacitV2Page8244"}
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract Tacit Operations Multisig (eth:0x006CD14F36F65eCbB29b2519cCBe63A0DC8549F2) [tacit-starfish/Multisig] {
    +++ description: Multisig that queues each call for its delay after the threshold of owners signed. All owners together can execute immediately through the executor when forwarding is enabled.
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x0000000000029534a955A164223417fc5f4fA405","description":"change the Ethereum endpoints that the tacit.wei page adds and the leaders it suggests.","role":".owner"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x000000007B0abD51C00a2f8ECfC625d983FD1eCA","description":"append the successor version of the app, which latest() then returns.","role":".steward"}
    }
```

```diff
+   Status: CREATED
    contract TacitV2StableZap2 (eth:0x0000000000028bA55dCfb437AeddE0Bd7aE7d5d2) [tacit-starfish/TacitV2StableZap2]
    +++ description: Swaps the USDe or BOLD a user signs over into DAI and deposits the result into the Starfish chain in the same transaction. It holds nothing between calls.
```

```diff
+   Status: CREATED
    contract TacitPayRegistry (eth:0x0000000000029534a955A164223417fc5f4fA405) [tacit-starfish/TacitPayRegistry]
    +++ description: Lists that the tacit.wei page reads: Ethereum endpoints it adds to its own and leaders it suggests.
```

## Source code changes

```diff
.../tacit-starfish/.flat/TacitPayRegistry.sol      |  310 ++
 .../tacit-starfish/.flat/TacitV2Page8244.sol       |  348 +++
 .../tacit-starfish/.flat/TacitV2StableZap2.sol     | 3124 ++++++++++++++++++++
 3 files changed, 3782 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1798018333 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract TacitV2StableZap2 (eth:0x0000000000028bA55dCfb437AeddE0Bd7aE7d5d2) [tacit-starfish/TacitV2StableZap2]
    +++ description: Swaps the USDe or BOLD a user signs over into DAI and deposits the result into the Starfish chain in the same transaction. It holds nothing between calls.
```

```diff
-   Status: DELETED
    contract TacitPayRegistry (eth:0x0000000000029534a955A164223417fc5f4fA405) [tacit-starfish/TacitPayRegistry]
    +++ description: Lists that the tacit.wei page reads: Ethereum endpoints it adds to its own and leaders it suggests.
```

```diff
-   Status: DELETED
    contract TacitV2Page8244 (eth:0x00000009DaFf44d0496AA5E2C3c0eF133B2E4Abb) [tacit-starfish/TacitV2Page8244]
    +++ description: One version of the tacit.wei web app stored as contract code (ERC-8244). html() returns the page from immutable chunk contracts and checks it against PAGE_HASH. The steward can append one successor version, which latest() follows.
```

```diff
    contract Tacit Operations Multisig (eth:0x006CD14F36F65eCbB29b2519cCBe63A0DC8549F2) [tacit-starfish/Multisig] {
    +++ description: Multisig that queues each call for its delay after the threshold of owners signed. All owners together can execute immediately through the executor when forwarding is enabled.
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0x0000000000029534a955A164223417fc5f4fA405","description":"change the Ethereum endpoints that the tacit.wei page adds and the leaders it suggests.","role":".owner"}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0x00000009DaFf44d0496AA5E2C3c0eF133B2E4Abb","description":"append the successor version of the app, which latest() then returns.","role":".steward"}
      receivedPermissions.3.from:
-        "eth:0x00000009DaFf44d0496AA5E2C3c0eF133B2E4Abb"
+        "eth:0x000000007B0abD51C00a2f8ECfC625d983FD1eCA"
    }
```

Generated with discovered.json: 0x3dadd625d91bb50ee67019a68a7859f222d7779f

# Diff at Wed, 23 Dec 2026 09:33:15 GMT:

- id: 4930101f
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1798018333

## Description

Initial discovery of the Starfish beta chain: an immutable contract that holds ETH, TAC, DAI and wstETH and accepts a block only with both a Ziren and an SP1 proof. The Tacit Operations Multisig can set deposit caps, drop one verifier with 7 days' notice, retire the chain and replace TAC inside it, each 1 hour after 2 of 5 owners sign or immediately with all 5. The tacit.wei app is an immutable page, and the multisig can point the name at another one.

## Initial discovery

```diff
+   Status: CREATED
    contract TacitBlocksV2 (eth:0x000000000000001a8f86d612db457d7c0252a282) [tacit-starfish/TacitBlocksV2]
    +++ description: The Starfish chain: holds every deposited ETH, TAC, DAI and wstETH and pays every exit. It accepts a block of private spends only when each of its block verifiers accepts the block's proof and the posted lists of notes, memos, nullifiers, deposits and exits match it. It also keeps the queue of forced spends and runs the exodus.
```

```diff
+   Status: CREATED
    contract TacitV2Boxes (eth:0x0000000000004a589bA6E2edA4B4f4909bba600c) [tacit-starfish/TacitV2Boxes]
    +++ description: Deposit boxes for the Starfish chain. A box is an address fixed by its owner key and asset that anyone can pay by plain transfer. The owner's signature then deposits the balance into the chain or sends it back.
```

```diff
+   Status: CREATED
    contract TacitV2Zap (eth:0x0000000000005D6d505cdA49ff6C6B2Fa23c3632) [tacit-starfish/TacitV2Zap]
    +++ description: Deposits TAC, DAI or wstETH into the Starfish chain in one transaction through a token permit or Permit2, and turns ETH into wstETH on the way. It holds nothing between calls.
```

```diff
+   Status: CREATED
    contract ZirenBlockVerifier (eth:0x0000000000005E0dDc8E5D477Bcda62E21B5F1FC) [tacit-starfish/ZirenBlockVerifier]
    +++ description: Hash-based leg of the Starfish block proof. It accepts a block when the pinned Ziren shrink verifier has recorded a verified proof for the block's public values.
```

```diff
+   Status: CREATED
    contract SP1BlockVerifier (eth:0x000000000000D3a9d3c6ca12d444d32e4E42681B) [tacit-starfish/SP1BlockVerifier]
    +++ description: SP1 leg of the Starfish block proof. It holds the key of the block program and accepts a block when the pinned SP1 Groth16 verifier accepts a proof of that program.
```

```diff
+   Status: CREATED
    contract TacitV2Hasher (eth:0x000000000000D60948F04baE9eEF705346924947) [tacit-starfish/TacitV2Hasher]
    +++ description: Poseidon2 and SHA-256 hashing for the exodus, which checks a note's place in the frozen note tree and the absence of its nullifier without a proof system.
```

```diff
+   Status: CREATED
    contract SP1VerifierPraxis (eth:0x000000000000fa120efbce808Fb2E21a1fba21f6) [tacit-starfish/SP1VerifierPraxis]
    +++ description: SP1 v6.1.0 Groth16 verifier on BN254 whose verifying key comes from Tacit's Praxis ceremony, an extension of Succinct's trusted setup.
```

```diff
+   Status: CREATED
    contract TacitV2StableZap (eth:0x0000000000016243148c63Bf552735cb4C57c562) [tacit-starfish/TacitV2StableZap]
    +++ description: Swaps the USDC, USDT or USDS a user signs over into DAI and deposits the result into the Starfish chain in the same transaction. It holds nothing between calls.
```

```diff
+   Status: CREATED
    contract ZirenShrinkVerifier (eth:0x000000000001a133bB85ca514d60EF5A62ACbeEa) [tacit-starfish/CompiledTerminalVerifier]
    +++ description: Generated verifier for the Ziren shrink proof of the Starfish block program, a WHIR proof over Keccak without elliptic curves. It checks a proof over several transactions and spreads its code over kernel contracts.
```

```diff
+   Status: CREATED
    contract TacitSeatsV2 (eth:0x000000000001c30175A9c8d3f72CD1b756FcD312) [tacit-starfish/TacitSeatsV2]
    +++ description: Decides which address may land the next Starfish block first. Anyone takes a seat by locking a fixed amount of TAC, and each slot of 50 Ethereum blocks draws one seat from the epoch's randomness. The house holds 10 standing seats, which need no stake, and leads every epoch that has no seed.
```

```diff
+   Status: CREATED
    contract TacitV2Calls (eth:0x000000000001D6c63B3B5A3013AB50215C407aFB) [tacit-starfish/TacitV2Calls]
    +++ description: Escrows for exits that continue into other contracts. An exit pays a one-time address derived from the full intent, and anyone can then run the intent's calls once, with the output going to its recipient and any rest to its refund address.
```

```diff
+   Status: CREATED
    contract TacitV2StableZap2 (eth:0x0000000000028bA55dCfb437AeddE0Bd7aE7d5d2) [tacit-starfish/TacitV2StableZap2]
    +++ description: Swaps the USDe or BOLD a user signs over into DAI and deposits the result into the Starfish chain in the same transaction. It holds nothing between calls.
```

```diff
+   Status: CREATED
    contract TacitPayRegistry (eth:0x0000000000029534a955A164223417fc5f4fA405) [tacit-starfish/TacitPayRegistry]
    +++ description: Lists that the tacit.wei page reads: Ethereum endpoints it adds to its own and leaders it suggests.
```

```diff
+   Status: CREATED
    contract TimelockExecutor (eth:0x00000000a72A30AdBf38e14d36BCE2610ec3973F) [tacit-starfish/TimelockExecutor]
    +++ description: Executor shared by multisigs of this type. With the signatures of every owner it executes a call without the multisig's delay, if the multisig enabled forwarding, and with a threshold of signatures it cancels a queued call.
```

```diff
+   Status: CREATED
    contract TacitV2Page8244 (eth:0x00000009DaFf44d0496AA5E2C3c0eF133B2E4Abb) [tacit-starfish/TacitV2Page8244]
    +++ description: One version of the tacit.wei web app stored as contract code (ERC-8244). html() returns the page from immutable chunk contracts and checks it against PAGE_HASH. The steward can append one successor version, which latest() follows.
```

```diff
+   Status: CREATED
    contract TacitV2SwapZap (eth:0x000000A04402Bf4D29ba783Fd385DFA1c7cFD836) [tacit-starfish/TacitV2SwapZap]
    +++ description: Swaps the ETH a user sends into DAI or wstETH and deposits the result into the Starfish chain in the same transaction. It holds nothing between calls.
```

```diff
+   Status: CREATED
    contract TacitV2SwapZap2 (eth:0x00000231f50079Db98acd691211f2C64ACaA42B2) [tacit-starfish/TacitV2SwapZap2]
    +++ description: Swaps the ETH a user sends into TAC, DAI or wstETH and deposits the result into the Starfish chain in the same transaction. It holds nothing between calls.
```

```diff
+   Status: CREATED
    contract Tacit Operations Multisig (eth:0x006CD14F36F65eCbB29b2519cCBe63A0DC8549F2) [tacit-starfish/Multisig]
    +++ description: Multisig that queues each call for its delay after the threshold of owners signed. All owners together can execute immediately through the executor when forwarding is enabled.
```

```diff
+   Status: CREATED
    contract Shares (eth:0x00a6bA94BBb5474725515De88fE04F854f2dCb12) [majeur/Shares]
    +++ description: Voting token of a Majeur DAO with delegation and vote snapshots.
```

```diff
+   Status: CREATED
    EOA (eth:0x0578944c0Cf5F70F360b8B6C5527669f7b804547)
    +++ description: None
```

```diff
+   Status: CREATED
    EOA (eth:0x1C0Aa8cCD568d90d61659F060D1bFb1e6f855A20)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Moloch (eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E) [majeur/Moloch]
    +++ description: DAO of the Majeur framework. Holders of its shares vote on arbitrary calls, which the contract executes after the timelock. A proposal passes as soon as the quorum has voted with more votes for than against. Members can burn shares or loot for a pro-rata part of the treasury while ragequit is on.
```

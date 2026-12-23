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

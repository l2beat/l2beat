Generated with discovered.json: 0xc998236fda0942e08c88ea807e1c7025d6385f94

# Diff at Wed, 23 Dec 2026 18:06:46 GMT:

- id: 488dfe43
- author: Luca Donno (<donnoh99@gmail.com>)
- current timestamp: 1798036999

## Description

Initial discovery of Eco on Ethereum: the Portal, which locks the tokens and executes the deliveries, and the two contracts that confirm the deliveries for nearly all the value. The discovery ends at the bridges they receive messages from (Hyperlane, LayerZero, CCIP and CCTP).

## Initial discovery

```diff
+   Status: CREATED
    contract Executor (eth:0x8B5D51AF4C4542f241C4e54CFd903CeEd145f082) [eco/Executor]
    +++ description: Makes the calls that deliver an intent, for example the transfer of the tokens to the recipient. Only the contract that deployed it can use it.
```

```diff
+   Status: CREATED
    contract Portal (eth:0xEC000769A73b70e16f361a442292500b3BCf4A85) [eco/Portal]
    +++ description: Holds the tokens of each intent in a separate vault and executes the intents delivered on this chain. A vault pays whoever delivered the intent once the contract named by the intent confirms the delivery. Without a confirmation, anyone can send the tokens back to the creator of the intent after a deadline.
```

```diff
+   Status: CREATED
    contract HyperProver (AggregatorProver member) (eth:0xEC03ABb6dE97b153cC31724cd8dA9aA897d1b075) [eco/HyperProver]
    +++ description: Receives confirmations of deliveries on other chains as Hyperlane messages and stores them for the Portal. It accepts them from a fixed list of senders and does not choose how they are verified, so the default verification of the Hyperlane Mailbox applies.
```

```diff
+   Status: CREATED
    contract AggregatorProver (eth:0xeC05E4851F6e3c8d260917c88bd244388449ba3B) [eco/AggregatorProver]
    +++ description: Combines a list of contracts that confirm deliveries: a confirmation from one of them is enough. The list is fixed at deployment.
```

```diff
+   Status: CREATED
    contract HyperProver (eth:0xEC08fb4647f3f50d1162a578d481266687C60fc5) [eco/HyperProver]
    +++ description: Receives confirmations of deliveries on other chains as Hyperlane messages and stores them for the Portal. It accepts them from a fixed list of senders and does not choose how they are verified, so the default verification of the Hyperlane Mailbox applies.
```

```diff
+   Status: CREATED
    contract CCTPProver (eth:0xEC0A380C2e31894809640ECF3F6deD476a5aB7A2) [eco/CCTPProver]
    +++ description: Receives confirmations of deliveries on other chains as messages attested by Circle and stores them for the Portal. It accepts them from a fixed list of senders, also when Circle attests them before the other chain is final.
```

```diff
+   Status: CREATED
    contract CCIPProver (eth:0xEC0B53A81C996da376F125E541E40082815CDcDc) [eco/CCIPProver]
    +++ description: Receives confirmations of deliveries on other chains as Chainlink CCIP messages and stores them for the Portal. It accepts them from a fixed list of senders.
```

```diff
+   Status: CREATED
    contract LayerZeroProver (eth:0xeC0BfBc759810Fa1b45CB8B49C759382dc32A914) [eco/LayerZeroProver]
    +++ description: Receives confirmations of deliveries on other chains as LayerZero messages and stores them for the Portal. It accepts them from a fixed list of senders.
```

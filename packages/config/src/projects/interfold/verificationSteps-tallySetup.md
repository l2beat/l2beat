## Trusted setup of the tally

`OpenVmHalo2Verifier` ([source](https://etherscan.io/address/0x75cECF62f1ADe2C7b95d5a93460f450c6885F904#code)) embeds the negated setup point `-[tau]_2` in its final pairing check. The point equals the one in Axiom's published setup file `challenge_0085`, the [Perpetual Powers of Tau](https://github.com/privacy-scaling-explorations/perpetualpowersoftau#readme) after contribution 0084. That state rests on 65 contributions, since 0078 [continues from 0058](https://github.com/privacy-scaling-explorations/perpetualpowersoftau#note-on-chain-fork).

1. Download a setup file: `curl -O https://axiom-crypto.s3.amazonaws.com/challenge_0085/kzg_bn254_8.srs`.
2. Read the last 128 bytes as four little-endian field elements in Montgomery form: `x.c0`, `x.c1`, `y.c0`, `y.c1`.
3. Negate both parts of `y` modulo the BN254 base field. Compare the result and `x` with the constants before the last pairing call in the verifier.

| Value | Setup file and verifier |
| --- | --- |
| `x.c1` | `0x172aa93c41f16e1e04d62ac976a5d945f4be0acab990c6dc19ac4a7cf68bf77b` |
| `x.c0` | `0x2ae0c8c3a090f7200ff398ee9845bbae8f8c1445ae7b632212775f60a0e21600` |
| `-y.c1` | `0x190fa476a5b352809ed41d7a0d7fe12b8f685e3c12a6d83855dba27aaf469643` |
| `-y.c0` | `0x1c0a500618907df9e4273d5181e31088deb1f05132de037cbfe73888f97f77c9` |

Checked on 2026-12-24.

## Addresses per vote

Take the vote id from `topic1` of `PlaintextOutputPublished`. `getE3(voteId).e3Program` on the Interfold contract names the vote's CRISP program. Read its `InputPublished` events (`topic0` `0xbeebd5a7…`) from block 25,900,000, filtered by the vote id in `topic1`. Count distinct `slotAddress` values in `topic2`. Anyone can add masks to an eligible address, which makes this an upper bound for voters.

The public totals are in the `PlaintextOutputPublished` event of the [Interfold contract](https://etherscan.io/address/0x28cF63B459e6218C69EA97ea7D90541cf648c715). Since 19 October each option is one little-endian `uint64`. On 2 October each option took 33 of them, highest digit first. Multiply digit `i`, counted from zero, by 2^(32−i) and add them up.

| Totals published | Inputs | Addresses | Yes, no, abstain |
| --- | --- | --- | --- |
| [2026-10-02](https://etherscan.io/tx/0x71b8f01267c7edaf4015a58407eef393418e3eb56feb66950bed04c4a96c0660#eventlog) | 68 | 37 | 184110402, 0, 0 |
| [2026-10-19](https://etherscan.io/tx/0x687161e76146a9f223176a64992e93132cd988bd44f9543559e0301a41ef54c6#eventlog) | 72 | 53 | 579055, 0, 0 |
| [2026-10-21](https://etherscan.io/tx/0x27250151215568eefedbf0242cf7e406b6eaf6e4496bb608edb36dce568ceef4#eventlog) | 57 | 52 | 497103, 800, 0 |

No later vote took place up to block 26,752,138 on 2026-12-31.

## Seats per draw

A committee has 19 seats, and ten members can decrypt. `threshold()` of the vote's `decryptionVerifier` returns 9, and decryption takes one member more. Each ticket of an active operator draws a random score. The lowest scores win, and each bond owner gets at most one seat.

1. Use an archive node. Take the active operators from the [BondingRegistry](https://etherscan.io/address/0x0ec90465095C21830BEcED07e032809A2Bd2915F). `BondOwnerSet` events list the candidates and `isActive` filters them.
2. Add up `availableTickets` per `bondOwnerOf`. At block 26,705,866 on 25 December 2026, 27 owners held the 130 tickets of 35 active operators.
3. Simulate the draws:

```python
import random
tickets = [10] + [8] * 8 + [6] * 3 + [5] * 4 + [3] * 2 + [2] * 3 + [1] * 6
random.seed(1)
draws = 200000
for largest in (10, 11, 12, 14):
    hits = 0
    for _ in range(draws):
        # the lowest of t random scores
        scores = sorted((1 - random.random() ** (1 / t), i < largest) for i, t in enumerate(tickets))
        hits += sum(big for _, big in scores[:19]) >= 10
    print(largest, hits / draws)
```

| Owners with the most tickets | Draws in which they get ten seats |
| --- | --- |
| 10 | 48% |
| 11 | 83% |
| 12 | 96% |
| 14 | 99.9% |

Who stands behind an owner address is unknown. One group can hold several.

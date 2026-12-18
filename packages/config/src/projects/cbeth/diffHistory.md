Generated with discovered.json: 0x177ca2c367777150d6185bb23b4281044b252392

# Diff at Mon, 14 Dec 2026 17:52:45 GMT:

- id: 48d8df68
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1792491622
- current timestamp: 1792491622

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792491622 (main branch discovery), not current.

```diff
    contract MintForwarder (eth:0x6D44bfB8432d17882bB6e84652f5C3B36fcC8280) [cbeth/MintForwarder] {
    +++ description: Rate-limited minting relay registered as a minter of the token. Whitelisted callers mint tokens to any address through it, each within an allowance that refills linearly over its interval. No ETH is attached to a mint.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ExchangeRateUpdater (eth:0x9b37180d847B27ADC13C2277299045C1237Ae281) [shared-wrapped-tokens/ExchangeRateUpdater] {
    +++ description: Rate-limited relay registered as the token's oracle. Whitelisted callers write the exchange rate through it, and each caller has an allowance that caps the cumulative absolute change it may push, refilling linearly over its interval. Apart from the token's own minimum-value check, this is the only bound on the exchange rate, and the token owner can bypass it by repointing the oracle.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract cbETH (eth:0xBe9895146f7AF43049ca1c1AE358B0541Ea49704) [cbeth/StakedTokenV1] {
    +++ description: Value-accruing staked-ETH token (cbETH) built on Circle's FiatToken code with an exchange-rate layer on top. The contract has no deposit or redemption function and holds no ETH: supply changes only through mint() and burn() by configured minters, and the ETH-per-token exchange rate is a single storage value written by the oracle address, bounded only to be non-zero. Transfers, approvals, mints and burns revert while the token is paused or when either party is blacklisted.
      values.$bytecodeAddresses:
+        ["eth:0x20616c6c6f77616E636546696174546f6B656e3A","eth:0x2062616C616E636546696174546f6b656E3a2063","eth:0x206E6f7420746865206f7261636c654552433230","eth:0x46696174546f6B656e3a206E6577207061757365","eth:0x526573637561626C653A2063616C6c6572206973","eth:0x526573637561626c653a206e6577207265736375","eth:0x656420616C6C6F77616E63652062656c6F77207A","eth:0x7461626C653A206E657720626c61636b6C697374","eth:0x7563636565645374616B6564546f6b656E56313a"]
    }
```

Generated with discovered.json: 0xfcd2708b492ad969d8b3df79e39150e0b09f7f5c

# Diff at Mon, 07 Dec 2026 10:10:25 GMT:

- id: 10682e1d
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1792491622
- current timestamp: 1792491622

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792491622 (main branch discovery), not current.

```diff
    contract cbETH (eth:0xBe9895146f7AF43049ca1c1AE358B0541Ea49704) [cbeth/StakedTokenV1] {
    +++ description: Value-accruing staked-ETH token (cbETH) built on Circle's FiatToken code with an exchange-rate layer on top. The contract has no deposit or redemption function and holds no ETH: supply changes only through mint() and burn() by configured minters, and the ETH-per-token exchange rate is a single storage value written by the oracle address, bounded only to be non-zero. Transfers, approvals, mints and burns revert while the token is paused or when either party is blacklisted.
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x22444215927b11b862e2a5dc5c05b6f4307b057d

# Diff at Wed, 11 Nov 2026 10:51:50 GMT:

- id: 55eab8a8
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- current timestamp: 1792491622

## Description

Initial discovery of Coinbase's cbETH: the token, its rate-limited oracle relay and its rate-limited minting relay.

## Initial discovery

```diff
+   Status: CREATED
    contract MintForwarder (eth:0x6D44bfB8432d17882bB6e84652f5C3B36fcC8280) [cbeth/MintForwarder]
    +++ description: Rate-limited minting relay registered as a minter of the token. Whitelisted callers mint tokens to any address through it, each within an allowance that refills linearly over its interval. No ETH is attached to a mint.
```

```diff
+   Status: CREATED
    contract ExchangeRateUpdater (eth:0x9b37180d847B27ADC13C2277299045C1237Ae281) [shared-wrapped-tokens/ExchangeRateUpdater]
    +++ description: Rate-limited relay registered as the token's oracle. Whitelisted callers write the exchange rate through it, and each caller has an allowance that caps the cumulative absolute change it may push, refilling linearly over its interval. Apart from the token's own minimum-value check, this is the only bound on the exchange rate, and the token owner can bypass it by repointing the oracle.
```

```diff
+   Status: CREATED
    contract cbETH (eth:0xBe9895146f7AF43049ca1c1AE358B0541Ea49704) [cbeth/StakedTokenV1]
    +++ description: Value-accruing staked-ETH token (cbETH) built on Circle's FiatToken code with an exchange-rate layer on top. The contract has no deposit or redemption function and holds no ETH: supply changes only through mint() and burn() by configured minters, and the ETH-per-token exchange rate is a single storage value written by the oracle address, bounded only to be non-zero. Transfers, approvals, mints and burns revert while the token is paused or when either party is blacklisted.
```

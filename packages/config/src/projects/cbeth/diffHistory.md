Generated with discovered.json: 0x9a076bfa42f4a5f90cc007df001967df8e0dd5c0

# Diff at Fri, 04 Dec 2026 11:27:40 GMT:

- id: 113062cc
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@1592265b6835d314c7a8bab42453ffec48c63ba8 block: 1792491622
- current timestamp: 1792491622

## Description

List address fields the permission model does not read (unknownControl.unaccountedFields).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792491622 (main branch discovery), not current.

```diff
    contract MintForwarder (eth:0x6D44bfB8432d17882bB6e84652f5C3B36fcC8280) [cbeth/MintForwarder] {
    +++ description: Rate-limited minting relay registered as a minter of the token. Whitelisted callers mint tokens to any address through it, each within an allowance that refills linearly over its interval. No ETH is attached to a mint.
      unknownControl:
+        {"unaccountedFields":["callerLimits","tokenContract"]}
    }
```

```diff
    contract ExchangeRateUpdater (eth:0x9b37180d847B27ADC13C2277299045C1237Ae281) [shared-wrapped-tokens/ExchangeRateUpdater] {
    +++ description: Rate-limited relay registered as the token's oracle. Whitelisted callers write the exchange rate through it, and each caller has an allowance that caps the cumulative absolute change it may push, refilling linearly over its interval. Apart from the token's own minimum-value check, this is the only bound on the exchange rate, and the token owner can bypass it by repointing the oracle.
      unknownControl:
+        {"unaccountedFields":["callerLimits","tokenContract"]}
    }
```

```diff
    contract cbETH (eth:0xBe9895146f7AF43049ca1c1AE358B0541Ea49704) [cbeth/StakedTokenV1] {
    +++ description: Value-accruing staked-ETH token (cbETH) built on Circle's FiatToken code with an exchange-rate layer on top. The contract has no deposit or redemption function and holds no ETH: supply changes only through mint() and burn() by configured minters, and the ETH-per-token exchange rate is a single storage value written by the oracle address, bounded only to be non-zero. Transfers, approvals, mints and burns revert while the token is paused or when either party is blacklisted.
      unknownControl:
+        {"unaccountedFields":["minterAllowances"]}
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

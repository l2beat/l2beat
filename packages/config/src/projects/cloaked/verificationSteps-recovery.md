# Recovery without Cloaked

On 24 December 2026 we created an unfunded passkey account in the [web app](https://app.clkd.xyz) and exported its password-encrypted backup. The [recovery tool](https://github.com/cloakedxyz/clkd-recovery/tree/8637d8d6a138983f33d19c151cb93c81b707ea8b) at commit 8637d8d opened that backup offline.

## Addresses Cloaked never issued

1. Create the account, request one address and export the backup. The file records the last address number that Cloaked used, here 1.
2. Decrypt the file with the tool's `decryptRecoveryKit`. Derive address numbers 0 to 5 with `deriveStealthKeysFromRaw`. The tool's page does the same with Derive More.
3. Compare numbers 0 and 1 with the addresses in the app. Both matched.
4. Request two more addresses in the app. Cloaked returned the addresses the tool had already derived for numbers 2 and 3.

Address number 5 was never requested from Cloaked. The tool gave its address and private key.

## Spending

1. Fork Ethereum with Anvil from block 26,702,487.
2. Send 200 USDC to address number 5.
3. Send 0.01 ETH for gas to that address from an unrelated account.
4. Sign a USDC `transfer` with the exported key. The recipient received all 200 USDC.

The gas transfer is public. An address with a link to you would connect you to the payment.

## Substituted address

The app asks `POST /payment-address` on api.clkd.xyz for each new address. A changed answer simulates a hostile server.

1. Open Receive with the server's own answer. Click "Verify this address is controlled by your Cloaked wallet" and unlock the vault at `auth.clkd.xyz/v24`. The vault derives the address from your keys and compares the two. It reported a match.
2. Replace the address in the answer with `0x1111111111111111111111111111111111111111` and repeat. The app hid the address and told us not to use it.

The app shows a new address before you click. The check runs only on request.

## Fields the vault signs

We read the signing vault v24, whose hash stands in the next section. We did not submit a funded send.

The code for sends decodes each transfer that the server prepares. It compares recipient and amount with what you entered. It derives the funding and change addresses again from your keys and fixes the delegate contract. The server resolves names, and the review shows the resulting address.

Each send also carries an `expiry` that the server chooses. The vault compares neither this field nor `seqKey` with anything. The Porto account contract treats an expiry of 0 as none. The server can therefore keep a signed send and submit it later. Of 161 plain transfers we decoded from the [Orchestrator](https://etherscan.io/address/0x36A7Cd5b1F475122A2b52580FC8e170A2Cd312eF) in blocks 26,500,000 to 26,704,807, 159 had an expiry and a `seqKey` of 0.

We replayed a second send from the same address on a fork. With the same sequence number the first send failed. With another `seqKey` it failed once the address was empty. With another `seqKey` and enough change left behind, both sends paid the recipient.

When you create a passkey account, the vault posts the viewing key and both public keys to `/accounts/{id}/signers`.

## Highest address number

Cloaked's server assigns the number of each address. The [signing vault](https://auth.clkd.xyz/v24/vault.html) v24 (sha256 `a677fbdf7b936d0f28b7a787894fdfc84075edbe4063aa615121c42be423fb22`) derives the address from your keys and that number. It accepts every number below 2^59.

1. Install `@cloakedxyz/clkd-stealth` 1.1.1, the library of the recovery tool.
2. Derive a key with `deriveDeterministicEphemeralKey` at number 288,230,376,151,724,089. It returns a valid key. The library refuses numbers from 2^59 on, the same limit as in the vault.
3. Derive 500 numbers in a row. This took 0.4 seconds.

At that speed a search through all numbers takes millions of years. The recovery tool starts with the [numbers up to the last one in your backup](https://github.com/cloakedxyz/clkd-recovery/blob/8637d8d6a138983f33d19c151cb93c81b707ea8b/src/app/page.tsx#L336-L340), or with 500, and counts on from there. Funds at a distant number stay out of reach unless Cloaked names it. We saw no such number in use.

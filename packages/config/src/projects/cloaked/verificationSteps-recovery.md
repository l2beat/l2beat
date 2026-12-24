# Receiving and spending without Cloaked

On 24 December 2026 we created an unfunded passkey account in the [web app](https://app.clkd.xyz) and exported its password-encrypted backup. The [recovery tool](https://github.com/cloakedxyz/clkd-recovery/tree/8637d8d6a138983f33d19c151cb93c81b707ea8b) at commit 8637d8d opened that backup offline.

## Derive addresses that Cloaked has not issued

1. Create the account, request one address and export the backup. The file records the last address number that Cloaked used, here 1.
2. Decrypt the file with the tool's `decryptRecoveryKit`. Derive address numbers 0 to 5 with `deriveStealthKeysFromRaw`. The tool's page does the same with Derive More.
3. Compare numbers 0 and 1 with the addresses in the app. Both matched.
4. Request two more addresses in the app. Cloaked returned the addresses the tool had already derived for numbers 2 and 3.

Address number 5 was never requested from Cloaked. The tool gave its address and private key.

## Spend from one of them

1. Fork Ethereum with Anvil from block 26,702,487.
2. Send 200 USDC to address number 5.
3. Send 0.01 ETH for gas to that address from an unrelated account.
4. Sign a USDC `transfer` with the exported key. The recipient received all 200 USDC.

The gas transfer is public. An address with a link to you would connect you to the payment.

## Check a substituted address

The app asks `POST /payment-address` on api.clkd.xyz for each new address. A changed answer simulates a hostile server.

1. Open Receive with the server's own answer. Click "Verify this address is controlled by your Cloaked wallet" and unlock the vault at `auth.clkd.xyz/v24`. The vault derives the address from your keys and compares the two. It reported a match.
2. Replace the address in the answer with `0x1111111111111111111111111111111111111111` and repeat. The app hid the address and told us not to use it.

The app shows a new address before you click. The check runs only on request.

The vault's code for sends decodes each transfer that the server prepares. It compares recipient and amount with what you entered. It derives the funding and change addresses again from your keys and fixes the delegate contract. A name is resolved by the server, and the review shows the resulting address. We read this code and did not submit a funded send.

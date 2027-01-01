# Recovery without Cloaked

On 24 December 2026 we created an unfunded passkey account in the [web app](https://app.clkd.xyz) and exported its password-encrypted backup. The [recovery tool](https://github.com/cloakedxyz/clkd-recovery/tree/8637d8d6a138983f33d19c151cb93c81b707ea8b) at commit 8637d8d opened that backup offline.

## Addresses Cloaked never issued

1. Create the account. Open Receive, choose "Create a new address" once and export the backup. The app's #1 and #2 are numbers 0 and 1. The file records the last address number that Cloaked used, here 1.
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

Cloaked installs [this delegate contract](https://etherscan.io/address/0x7c27e3aecbf42879b64d76f604dc3430f4886462#code) with the first send. Ask a node for its admin:

```sh
cast call 0x7c27e3aecbf42879b64d76f604dc3430f4886462 "admin()(address)" --rpc-url <node>
```

On 1 January 2027 it returned the zero address.

## Your own copy of the tool

The tool has no release, tag or package. Cloaked hosts a ready copy at [recovery.clkd.xyz](https://recovery.clkd.xyz) and at its older domain staycloaked.xyz. We found no other. On 31 December 2026 we built the tool from source and ran it with every outside request blocked.

1. Install [Node.js](https://nodejs.org) 24 and [Foundry](https://getfoundry.sh). Build commit 8637d8d. This needs GitHub, the npm registry, Google Fonts and 1.6 GB of disk space. pnpm 12 stops with an error.

```sh
git clone https://github.com/cloakedxyz/clkd-recovery && cd clkd-recovery
git checkout 8637d8d6a138983f33d19c151cb93c81b707ea8b
npx pnpm@10 install --frozen-lockfile
npx pnpm@10 build
npx next start -H 127.0.0.1
```

2. Disconnect from the internet. Open `http://127.0.0.1:3000` and choose Passkey. Select the backup file and enter its password. If you signed up with a wallet and a PIN, choose Wallet + PIN instead, connect that wallet, enter the PIN and sign. The tool then lists 500 addresses.
3. Choose "Derive 500 More" to list addresses you created after the backup. Choose "Export JSON". The file holds the private keys of all listed addresses. Delete it when you are done.
4. The tool shows no balances. Reconnect and look them up in the folder of the exported file.

```sh
node -e 'for (const k of JSON.parse(fs.readFileSync(process.argv[1]))) console.log(k.nonce, k.address)' cloaked-recovery-*.json |
while read n a; do echo "$n $a $(cast balance --ether $a --rpc-url https://ethereum-rpc.publicnode.com < /dev/null)"; done
```

If you exported twice, name the newest file instead of the pattern. This finds only ETH on Ethereum. The addresses are the same on other chains, so repeat it with an RPC of each chain you used. We took that from the code and did not test it. For a token use `cast erc20 balance <token> $a` in place of `cast balance --ether $a`.

5. Send the ETH from each funded address. Enter its private key when asked. Leave a little ETH for gas. `cast` sends at once and does not check capital letters, so compare the whole address first. A wallet that imports private keys works too.

```sh
cast send <recipient> --value 0.499ether --interactive --rpc-url https://ethereum-rpc.publicnode.com
```

A token needs a little ETH for gas at the same address. The amount is in the token's smallest unit, 1000000 for 1 USDC.

```sh
cast send <token> 'transfer(address,uint256)' <recipient> <amount> --interactive --rpc-url https://ethereum-rpc.publicnode.com
```

We used the repository's [test backup](https://github.com/cloakedxyz/clkd-recovery/blob/8637d8d6a138983f33d19c151cb93c81b707ea8b/src/lib/fixtures/README.md), which records 42 as its last number. It is the file `recovery-kit-v1-passkey.json` with the password `correct-horse-battery-staple`. The tool derived numbers 0 to 42 in 3 seconds and numbers up to 542 in 3 more.

On a fork from block 26,752,296 we gave number 100 a balance of 0.5 ETH and number 101 one of 0.3 ETH. We also gave number 101 the delegate contract that Cloaked installs with the first send. Both sent their ETH with the exported key and paid their own gas. On 1 January 2027 we exported the keys again on a computer without any network and repeated the payments on a fork. The token command moved 200 USDC from number 5.

The endpoint sees your IP address and all addresses you look up. Use an [IP-hiding route](https://ethbeat.org/publications/privacy-methodology#routes). Send each balance to a separate address to keep them unlinked onchain.

## Substituted address

The app asks `POST /payment-address` on api.clkd.xyz for each new address. A changed answer simulates a hostile server.

1. Open Receive with the server's own answer. Click "Verify this address is controlled by your Cloaked wallet" and unlock the vault at `auth.clkd.xyz/v24`. The vault derives the address from your keys and compares the two. It reported a match.
2. Replace the address in the answer with `0x1111111111111111111111111111111111111111` and repeat. The app hid the address and showed "Try again. If this continues, don't use this address and contact support."

The app shows a new address before you click. The check runs only on request.

## Fields the vault signs

We read the signing vault v24, whose hash stands under [Highest address number](#highest-address-number). We did not submit a funded send.

The code for sends decodes each transfer that the server prepares. It compares recipient and amount with what you entered. It derives the funding and change addresses again from your keys and fixes the delegate contract. The server resolves names, and the review shows the resulting address.

Each send also carries an `expiry` that the server chooses. For sends the vault compares neither this field nor `nonce` with anything. The upper 192 bits of `nonce` are the `seqKey`, which starts a separate sequence. The Orchestrator contract treats an expiry of 0 as none. The server can therefore keep a signed send and submit it later. We decoded 161 signed sends submitted to the [Orchestrator](https://etherscan.io/address/0x36A7Cd5b1F475122A2b52580FC8e170A2Cd312eF) in blocks 26,500,000 to 26,704,807. All of them only transfer ETH or tokens. In 159 of them `expiry` and `seqKey` were 0.

We replayed a second send from the same address on a fork. With the same sequence number the first send failed: `IntentExecuted` reports an error and the recipient gets nothing. With another `seqKey` it failed once the address was empty. With another `seqKey` and enough change left behind, both sends paid the recipient.

When you create a passkey account, the vault posts the viewing key and both public keys to `/accounts`.

## A failed send

Cloaked can hold a signed send back and submit it later, as the section above shows. That send fails once the ETH or token it pays out is gone from the sending address. We tested this on a fork with ETH, also with another sequence number. For tokens we infer it, since a token contract refuses a transfer without balance. We did not run the steps below in the app.

1. Look up the sending address on a block explorer. Check its ETH, internal and token transfers for this payment. An older payment to the same recipient does not count. If you find it, stop here.
2. In the app, create a new address and check it as the step Receive says. Paste it as the recipient and send it everything the old address holds of the ETH or token you were paying with. Check in the signing details that amount and fee add up to the balance and that nothing comes back as change. Anyone can see that the two addresses belong together.
3. If the details do not add up, cancel. In that case, or if the app refuses or this send fails or hangs, export the private key of the old address with the [recovery tool](#your-own-copy-of-the-tool) and import it into another wallet. Move the whole balance from there to the new address. A token needs ETH for gas at the old address. Take it from a source with no link to you.
4. Wait until the move is confirmed. Look for the first payment once more, then pay from the new address.
5. Receive nothing at the old address again.

## Highest address number

Cloaked's server assigns the number of each address. The [signing vault](https://auth.clkd.xyz/v24/vault.html) v24 (sha256 `a677fbdf7b936d0f28b7a787894fdfc84075edbe4063aa615121c42be423fb22`) derives the address from your keys and that number. It accepts every number below 2^59 − 1.

1. Install `@cloakedxyz/clkd-stealth` 1.1.1, a later version of the recovery tool's library. Bundle it first, since plain Node cannot import it.
2. Derive a key with `deriveDeterministicEphemeralKey` at number 288,230,376,151,724,089. It returns a valid key. The library has the same limit as the vault.
3. Derive 500 numbers in a row. This took 0.4 seconds.

At that speed a search through all numbers takes millions of years. The recovery tool starts with the [numbers up to the last one in your backup](https://github.com/cloakedxyz/clkd-recovery/blob/8637d8d6a138983f33d19c151cb93c81b707ea8b/src/app/page.tsx#L336-L340), or with 500, and counts on from there. Funds at a distant number stay out of reach unless Cloaked names it. We saw no such number in use.

The app shows the number of a receiving address, counted from 1. On 31 December 2026 we changed the number in the server's answer to 288,230,376,151,724,089. The app showed "#288,230,376,151,724,090" beside the address.

## Other services the app loads

We traced these on 30 October 2026. WalletConnect's maker Reown sees your IP whenever a sign-in or approval opens. A payment link loads its font from Google, which learns your Cloaked name and the payer's IP. The email login page loads hCaptcha, Google Analytics and Segment.

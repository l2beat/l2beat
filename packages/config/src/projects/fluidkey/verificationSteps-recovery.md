# Recovery without Fluidkey

On 24 December 2026 we derived Safes for a disposable wallet with Fluidkey's [stealth account kit](https://github.com/fluidkey/fluidkey-stealth-account-kit/tree/2a4ccfafef127165c11ba16fc16235c919698ec2) and the defaults of its recovery app [SARA](https://github.com/fluidkey/sara/tree/749396ac6bd4f0415a7d2dd2de83a8632d759b3d). Fluidkey's servers took no part.

## Safes Fluidkey never issued

1. Sign the message from `generateFluidkeyMessage` with the sign-in wallet and the PIN. Pass the signature to `generateKeysFromSignature`.
2. Pass the viewing key to `extractViewingPrivateKeyNode` with node 0. For each number, derive the one-time owner from the result with `generateEphemeralPrivateKey` and `generateStealthAddresses`. Use chain ID 0, as SARA does.
3. Predict the address of a 1/1 Safe v1.3.0 with that owner and no modules. Use `predictStealthSafeAddressWithBytecode` with the proxy bytecode from [SARA](https://github.com/fluidkey/sara/blob/749396ac6bd4f0415a7d2dd2de83a8632d759b3d/src/utils/fluidkey.ts).
4. Compare numbers 1 and 2 with the addresses the web app had handed out for this account. Both matched.

Number 3 was never requested from Fluidkey.

## Your own copy of SARA

SARA can show whether a new address is yours before you share it. SARA has no release or tag. Its ready copies are websites, one from Fluidkey and a [demo](https://sara-eight.vercel.app) on Vercel. On 25 December 2026 we built SARA at commit `749396a` and opened it in Chromium with every outside request blocked.

1. Build SARA with [Node.js](https://nodejs.org) 24 and serve it on your computer. After this step it derives Safes without internet.

```sh
git clone https://github.com/fluidkey/sara && cd sara
git checkout 749396ac6bd4f0415a7d2dd2de83a8632d759b3d
npx yarn@1.22.22 install --frozen-lockfile
npx vite build --outDir build
python3 -m http.server 3789 --bind 127.0.0.1 -d build
```

2. Open `http://127.0.0.1:3789`. Connect the sign-in wallet as a browser wallet. A QR code for a phone wallet needs a WalletConnect project ID, which the source leaves empty.
3. Enter your PIN and choose "Generate Stealth Keys", then "Recover Stealth Accounts". Leave the auto-earn profile on "Disabled" if you never used auto-earn. Otherwise choose the profile you had when the Safe was created, since each profile gives other addresses.
4. Compare the list with the address in the Fluidkey app. Numbers 1 and 2 matched the two addresses the app had handed out for our test account on 11 November 2026.

The list also shows the owner key of each Safe.

On 31 December 2026 the build's main script `index-Ba8Kn8uv.js` was identical to the one at [recovery.fluidkey.com](https://recovery.fluidkey.com) (sha256 `0c8ede005e0f66206a29d0dda9286093445c0e08d67d6fc78275dc6d57409861`).

## Spending ETH

On 31 December 2026 we moved ETH out of a Safe with our own copy of SARA and [Eternal Safe](https://github.com/eternalsafe/wallet) from IPFS. We used a new wallet, a random PIN and a fork of Ethereum from block 26,752,296. No request went to Fluidkey.

1. Derive the Safes as [above](#your-own-copy-of-sara). SARA lists Safes 0 to 99. Raise "Last Nonce" for more. To see balances, choose "Advanced settings" and enter an RPC under "Check balances onchain". A token shows only if you enter it under "Token balance address". The addresses are the same on other chains, so repeat this with an RPC of each chain you used. We took that from the code and did not test it. Looking up 100 Safes took 21 seconds.
2. Note the Safe and its "Signer Key". Import that key into your browser wallet.
3. Switch the wallet to an account with ETH for gas and no link to you. Choose "Deploy" next to the Safe. The deployment used 258,568 gas.
4. Send a little ETH for gas to the owner address of the Safe.
5. Load Eternal Safe from your own IPFS node. Install [Kubo](https://docs.ipfs.tech/install/command-line/), then run `ipfs init` once and `ipfs daemon`. Open the address below and reload the page once. Enter an RPC, choose "Save" and open the address again.

```
http://bafybeie35n6rokcysg6e7vfwhebxgrbrdmnnla4qjvqby7vn3yups3ldqa.ipfs.localhost:8080/balances/?safe=eth:<Safe address>
```

6. Close the message about the transaction history. Choose "Connect wallet", "Detected Wallet" and the owner account. Choose "New transaction" and "Send tokens". Enter a recipient and an amount, then "Execute". For a token, first choose "Add Token" and enter its address.

The Safe held 0.5 ETH. A first payment of 0.2 ETH went out by script, a second one through Eternal Safe. Both recipients received the full amount. A test script stood in for the browser wallet, and the fork answered in place of `eth.merkle.io`.

The chain shows who pays the gas in steps 3 and 4. An account that pays for two Safes links them.

### Deploy without the button

SARA sends step 3 through the public RPC `eth.merkle.io`, which you cannot change. On 31 December 2026 it refused two of our three test requests, on 1 January 2027 all three. In that case deploy with [Foundry](https://getfoundry.sh). `OWNER` is the "Signer Address" of the Safe. The `cast call` must print your Safe before you send.

```sh
OWNER=<Signer Address>
ZERO=0x0000000000000000000000000000000000000000
INIT=$(cast calldata 'setup(address[],uint256,address,bytes,address,address,uint256,address)' "[$OWNER]" 1 $ZERO 0x 0xf48f2B2d2a534e402487b3ee7C18c33Aec0Fe5e4 $ZERO 0 $ZERO)
cast call 0xa6B71E26C5e0845f74c812102Ca7114b6a896AB2 'createProxyWithNonce(address,bytes,uint256)(address)' 0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552 $INIT 0 --rpc-url <RPC>
cast send 0xa6B71E26C5e0845f74c812102Ca7114b6a896AB2 'createProxyWithNonce(address,bytes,uint256)' 0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552 $INIT 0 --interactive --rpc-url <RPC>
```

On the fork this call gives the same Safe address as SARA. It fits only Safes of the profile "Disabled".

### Tokens

On 24 December 2026 the undeployed Safe at number 3 received 200 USDC on a fork from block 26,702,487. An unrelated account deployed it with the [call that SARA makes](https://github.com/fluidkey/sara/blob/749396ac6bd4f0415a7d2dd2de83a8632d759b3d/src/hooks/useDeployStealthSafe.ts#L73-L160). A script signed the transfer with the owner key. The recipient received all 200 USDC. On 1 January 2027 we sent 200 USDC from a Safe through Eternal Safe.

## Data sent and signed

On 31 December 2026 the [web app](https://app.fluidkey.com) loaded `entrypoint-a1fd5d1b423514da2431a0820a607cc3.js`, version 1.87.1 (sha256 `58a0fdb1be3c795038546290040887a09cae55cce0b4a262be1ac4a3d52eb329`).

1. Search for `buildAcceptStepApprovals`. When you confirm an action, the app takes its steps from the server's answer to `GET_ACTION`. It signs every step with the status `Quote`. `buildAcceptStepTypedData` copies recipient and amount from the answer into the signed message. We found no comparison with the recipient or amount on the screen. The answer also holds the data to sign (`dataToSign`) and the Safe's nonce (`safeNonce`). The server can have two transfers with successive nonces signed and execute both.
2. Search for `viewingKeyInitialNode`. At signup the app sends this node with both public keys. The server derives the viewing key of every payment from it. The app always sends node 0. The path is [hardened](https://github.com/fluidkey/fluidkey-stealth-account-kit/blob/2a4ccfafef127165c11ba16fc16235c919698ec2/src/extractViewingPrivateKeyNode.ts#L13-L30), so node 0 reveals no other node.
3. Search for `IsAddressOwnedBySmartAccount`. The address check in the app is this query. It asks the same server that created the address.

We read this code and did not submit a funded payment. In a recorded session with a new wallet, the login, receive and send screens contacted no RPC provider.

The analytics service Plausible receives your username when someone opens your payment page, the support chat Intercom when you open Support. Sentry receives app errors.

## Keys from the sign-in wallet

The app accepts only wallets that give the same signature twice. The wallet's private key and the PIN therefore give all keys of the account.

1. On 31 December 2026 we signed up with a new wallet and a four-digit PIN. The app showed two receiving addresses.
2. For each PIN from 0000 on, create the message with `generateFluidkeyMessage` and sign it with the wallet's key. Derive Safes 0 to 3 as [above](#safes-fluidkey-never-issued).
3. Compare them with the first and last digits of the addresses in the app.

The right PIN came up after 53 seconds and gave the first address as Safe 1. With this PIN the second address is Safe 6. All 10,000 PINs took 255 seconds on one core.

A wallet's first transaction publishes its public key. Whoever breaks secp256k1 computes the private key from it. The chain does not show which wallets are Fluidkey sign-ins. We therefore cannot count the accounts that would stay hidden.

## Highest Safe number

Fluidkey's server assigns the number of each Safe. The app has no check of its own that would reveal a distant one.

1. Install `@fluidkey/stealth-account-kit` 1.1.3.
2. Derive a Safe owner with `generateEphemeralPrivateKey` and `generateStealthAddresses` at number 288,230,376,151,724,089. It returns a valid address. The library refuses numbers from 2^59 on.
3. SARA [counts through the range you enter](https://github.com/fluidkey/sara/blob/749396ac6bd4f0415a7d2dd2de83a8632d759b3d/src/components/RecoverAddressesJourneyStep.tsx#L179-L186), one number at a time.

Searching all numbers takes millions of years at the speed of the library. Funds at a distant number stay out of reach unless Fluidkey names it. We saw no such number in use.

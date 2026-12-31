# Recovery without Fluidkey

On 24 December 2026 we derived Safes for a disposable wallet with Fluidkey's [stealth account kit](https://github.com/fluidkey/fluidkey-stealth-account-kit/tree/2a4ccfafef127165c11ba16fc16235c919698ec2) and the defaults of its recovery app [SARA](https://github.com/fluidkey/sara/tree/749396ac6bd4f0415a7d2dd2de83a8632d759b3d). Fluidkey's servers took no part.

## Safes Fluidkey never issued

1. Sign the message from `generateFluidkeyMessage` with the sign-in wallet and the PIN. Pass the signature to `generateKeysFromSignature`.
2. Pass the viewing key to `extractViewingPrivateKeyNode` with node 0. For each number, derive the one-time owner from the result with `generateEphemeralPrivateKey` and `generateStealthAddresses`. Use chain ID 0, as SARA does.
3. Predict the address of a 1/1 Safe v1.3.0 with that owner and no modules. Use `predictStealthSafeAddressWithBytecode` with the proxy bytecode from [SARA](https://github.com/fluidkey/sara/blob/749396ac6bd4f0415a7d2dd2de83a8632d759b3d/src/utils/fluidkey.ts).
4. Compare numbers 1 and 2 with the addresses the web app had handed out for this account. Both matched.

Number 3 was never requested from Fluidkey.

## Your own copy of SARA

SARA can show whether a new address is yours before you share it. On 25 December 2026 we built it at commit `749396a` and opened it in Chromium with every outside request blocked.

1. Run `yarn install --frozen-lockfile` and `npx vite build --outDir build` in the repository. Serve the folder `build` on your computer. After this step SARA needs no internet.
2. Connect the sign-in wallet as a browser wallet. A QR code for a phone wallet needs a WalletConnect project ID, which the source leaves empty.
3. Enter your PIN and choose "Generate Stealth Keys", then "Recover Stealth Accounts". Leave the auto-earn profile on "Disabled".
4. Compare the list with the address in the Fluidkey app. Numbers 1 and 2 matched the two addresses the app had handed out for our test account on 11 November 2026.

The list also shows the owner key of each Safe.

## Spending

1. Fork Ethereum with Anvil from block 26,702,487.
2. Send 200 USDC to the undeployed Safe at number 3.
3. Deploy it from an unrelated account with the [`createProxyWithNonce` call that SARA makes](https://github.com/fluidkey/sara/blob/749396ac6bd4f0415a7d2dd2de83a8632d759b3d/src/hooks/useDeployStealthSafe.ts#L73-L160).
4. Derive the owner key with `generateStealthPrivateKey`. Sign a Safe transaction that transfers the USDC. Submit it from the unrelated account. The recipient received all 200 USDC.

SARA deploys from the wallet connected at that moment. Switch accounts after it has derived the Safes, or the deployment links your sign-in wallet to the Safe.

This run signed the transfer with a script. [Eternal Safe](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/safe/verificationSteps-recovery.md) signs and executes payments from the same Safe version in a released app.

## Data sent and signed

On 31 December 2026 the [web app](https://app.fluidkey.com) loaded `entrypoint-a1fd5d1b423514da2431a0820a607cc3.js`, version 1.87.1 (sha256 `58a0fdb1be3c795038546290040887a09cae55cce0b4a262be1ac4a3d52eb329`).

1. Search for `buildAcceptStepApprovals`. When you confirm an action, the app takes its steps from the server's answer to `GET_ACTION`. It signs every step with the status `Quote`. `buildAcceptStepTypedData` copies recipient and amount from the answer into the signed message. We found no comparison with the recipient or amount on the screen.
2. Search for `viewingKeyInitialNode`. At signup the app sends this node with both public keys. The server derives the viewing key of every payment from it. The app always sends node 0. The path is [hardened](https://github.com/fluidkey/fluidkey-stealth-account-kit/blob/2a4ccfafef127165c11ba16fc16235c919698ec2/src/extractViewingPrivateKeyNode.ts#L13-L30), so node 0 reveals no other node.
3. Search for `IsAddressOwnedBySmartAccount`. The address check in the app is this query. It asks the same server that created the address.

We read this code and did not submit a funded payment. In a recorded session with a new wallet, the login, receive and send screens contacted no RPC provider.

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

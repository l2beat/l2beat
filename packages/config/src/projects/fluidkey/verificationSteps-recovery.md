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

On 25 December 2026 the [web app](https://app.fluidkey.com) loaded `entrypoint-72526033d77a9d3a764bc9b0404dfd99.js` (sha256 `f2d9eee79cece9174429b5b933b342a6270f4b6c9899b5704325a3e146a5ef3b`).

1. Search for `buildAcceptStepApprovals`. When you confirm an action, the app asks the server for its steps with `GET_ACTION`. It signs every step with the status `Quote`. `buildAcceptStepTypedData` copies recipient and amount from the answer into the signed message. We found no comparison with the recipient or amount on the screen.
2. Search for `viewingKeyInitialNode`. At signup the app sends this node with both public keys. The server derives the viewing key of every payment from it.
3. Search for `IsAddressOwnedBySmartAccount`. The address check in the app is this query. It asks the same server that created the address.

We read this code and did not submit a funded payment.

## Highest Safe number

Fluidkey's server assigns the number of each Safe. The app has no check of its own that would reveal a distant one.

1. Install `@fluidkey/stealth-account-kit` 1.1.3.
2. Derive a Safe owner with `generateEphemeralPrivateKey` and `generateStealthAddresses` at number 288,230,376,151,724,089. It returns a valid address. The library refuses numbers from 2^59 on.
3. SARA [counts through the range you enter](https://github.com/fluidkey/sara/blob/749396ac6bd4f0415a7d2dd2de83a8632d759b3d/src/components/RecoverAddressesJourneyStep.tsx#L179-L186), one number at a time.

Searching all numbers takes millions of years at the speed of the library. Funds at a distant number stay out of reach unless Fluidkey names it. We saw no such number in use.

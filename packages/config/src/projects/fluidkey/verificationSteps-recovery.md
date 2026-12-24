# Receiving and spending without Fluidkey

On 24 December 2026 we derived Safes for a disposable wallet with Fluidkey's [stealth account kit](https://github.com/fluidkey/fluidkey-stealth-account-kit/tree/2a4ccfafef127165c11ba16fc16235c919698ec2) and the defaults of its recovery app [SARA](https://github.com/fluidkey/sara/tree/749396ac6bd4f0415a7d2dd2de83a8632d759b3d). Fluidkey's servers took no part.

## Derive Safes that Fluidkey has not issued

1. Sign the message from `generateFluidkeyMessage` with the sign-in wallet and the PIN. Pass the signature to `generateKeysFromSignature`.
2. For each number, derive the one-time owner with `generateEphemeralPrivateKey` and `generateStealthAddresses`. Use chain ID 0, as SARA does.
3. Predict the address of a 1/1 Safe v1.3.0 with that owner and no modules.
4. Compare numbers 1 and 2 with the addresses the web app had handed out for this account. Both matched.

Number 3 was never requested from Fluidkey.

## Spend from one of them

1. Fork Ethereum with Anvil from block 26,702,487.
2. Send 200 USDC to the undeployed Safe at number 3.
3. Deploy it from an unrelated account with the [`createProxyWithNonce` call that SARA makes](https://github.com/fluidkey/sara/blob/749396ac6bd4f0415a7d2dd2de83a8632d759b3d/src/hooks/useDeployStealthSafe.ts#L73-L160).
4. Derive the owner key with `generateStealthPrivateKey`. Sign a Safe transaction that transfers the USDC. Submit it from the unrelated account. The recipient received all 200 USDC.

SARA deploys from the wallet connected at that moment. Switch accounts after it has derived the Safes, or the deployment links your sign-in wallet to the Safe.

This run signed the transfer with a script. [Eternal Safe](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/safe/verificationSteps-recovery.md) signs and executes payments from the same Safe version in a released app.

## Check how high a Safe number can go

Fluidkey's server assigns the number of each Safe. The app has no check of its own that would reveal a distant one.

1. Install `@fluidkey/stealth-account-kit` 1.1.3.
2. Derive a Safe owner with `generateEphemeralPrivateKey` and `generateStealthAddresses` at number 288,230,376,151,724,089. It returns a valid address. The library refuses numbers from 2^59 on.
3. SARA [counts through the range you enter](https://github.com/fluidkey/sara/blob/749396ac6bd4f0415a7d2dd2de83a8632d759b3d/src/components/RecoverAddressesJourneyStep.tsx#L179-L186), one number at a time.

Searching all numbers takes millions of years at the speed of the library. Funds at a distant number stay out of reach unless Fluidkey names it. We saw no such number in use.

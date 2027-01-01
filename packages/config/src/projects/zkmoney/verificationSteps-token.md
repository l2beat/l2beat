# Token contracts on Aztec v5

The Ethereum portals pin the DAI and sUSDS token addresses. Compare each token's contract class at the freeze with a fresh build from public source.

1. Clone [zkmoney-public](https://github.com/aztec-labs-eng/zkmoney-public) and check out `1ac7d607e2a524aa7e6ab881a7f14c0a7a02d585`. Install its dependencies with `pnpm install --frozen-lockfile`, using pnpm `9.14.4`. Install the Aztec toolchain with `VERSION=5.2.0 bash -i <(curl -sL https://install.aztec.network)`. Checkout and toolchain take 3.5 GB.
2. Compile the token from the checkout root:
   ```bash
   SKIP_CONTRACTS_DIST_REBUILD=1 VERSION=5.2.0 pnpm build-contracts -c oxide_token_contract
   ```
   The build script uses `--inliner-aggressiveness 0`, matching the deployment pipeline. The output is `packages/contracts/src/artifacts/target/oxide_token_contract/oxide_token_contract-OxideToken.json`. Derive the class id from this fresh artifact, rather than trusting the id embedded in a wallet release. The Aztec image yields the same class without the monorepo:
   ```bash
   docker run --rm -e PATH=/usr/src/noir/noir-repo/target/release:/usr/local/bin:/usr/bin:/bin -v "$PWD/vendor/oxide:/src" -w /src/noir-projects/oxide_token_contract aztecprotocol/aztec:5.2.0 compile --inliner-aggressiveness 0
   ```
   It writes `vendor/oxide/noir-projects/oxide_token_contract/target/oxide_token_contract-OxideToken.json` as root. Put that path into step 4.
3. Set `ETHEREUM_RPC_URL` to an Ethereum mainnet node and `AZTEC_NODE_URL` to the [restored v5 snapshot](./verificationSteps-recovery.md#restore-the-v5-snapshot), a download of 2.7 GB that needs 10 GB of disk. Read both token addresses from the portals, DAI first and sUSDS second:
   ```bash
   unset ZKMONEY_L2_TOKENS
   zkmoney_l2_tokens() {
     local portal token tokens=()
     for portal in \
       0xdf410ad448A0f7165181FBdB32f8896f4a0d9449 \
       0xD7Ae00b91ba0B8e0240B22Cd75fE447d177C260f; do
       token=$(cast call "$portal" 'L2_PORTAL()(bytes32)' --rpc-url "$ETHEREUM_RPC_URL") || return 1
       if [[ ! $token =~ ^0x[0-9a-fA-F]{64}$ || $token =~ ^0x0{64}$ ]]; then
         echo "Invalid L2 token from portal $portal: $token" >&2
         return 1
       fi
       tokens+=("$token")
     done
     (( ${#tokens[@]} == 2 )) || return 1
     local IFS=,
     echo "${tokens[*]}"
   }
   tokens=$(zkmoney_l2_tokens) && export ZKMONEY_L2_TOKENS=$tokens
   ```
   The variable is exported only after both lookups return a non-zero 32-byte address.
4. From `packages/contracts`, compare the compiled class with each instance at the frozen block:
   ```bash
   node --input-type=module <<'JS'
   import { readFileSync } from 'node:fs'
   import { strict as assert } from 'node:assert'
   import { createAztecNodeClient } from '@aztec/aztec.js/node'
   import { AztecAddress } from '@aztec/stdlib/aztec-address'
   import { loadContractArtifact } from '@aztec/stdlib/abi'
   import { getContractClassFromArtifact } from '@aztec/stdlib/contract'

   const raw = JSON.parse(readFileSync('./src/artifacts/target/oxide_token_contract/oxide_token_contract-OxideToken.json', 'utf8'))
   const compiled = await getContractClassFromArtifact(loadContractArtifact(raw))
   assert(process.env.AZTEC_NODE_URL, 'Set AZTEC_NODE_URL to the v5 snapshot')
   const node = createAztecNodeClient(process.env.AZTEC_NODE_URL)
   const freeze = { number: 140331 }
   const block = await node.getBlockData(freeze)
   assert.equal(block?.archive.root.toString(), '0x103a50a830507b89a1c34cafa4060a839d437f85df3c63e0e8e6b3f832c545d7')
   const tokens = process.env.ZKMONEY_L2_TOKENS?.split(',') ?? []
   assert.equal(tokens.length, 2, 'Run step 3 first: it exports the DAI and sUSDS tokens')
   for (const token of tokens) {
     assert.match(token, /^0x[0-9a-fA-F]{64}$/)
     const address = AztecAddress.fromBuffer(Buffer.from(token.slice(2), 'hex'))
     const instance = await node.getContract(address, freeze)
     assert(instance, `The L1-pinned token instance ${token} is missing`)
     assert.equal(compiled.id.toString(), instance.currentContractClassId.toString())
     console.log(`L1-pinned token ${token}: class ${compiled.id} matches the fresh build`)
   }
   JS
   ```

Both checks print class `0x1979a8fdbb3e928c486554559baa63a9c81a143a9a7741f1bc9195f549198013`. A matching class id binds the published artifact's functions and verification keys to the running instances. This check covers the tokens (L2 contracts) only.

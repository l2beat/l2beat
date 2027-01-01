import { definePrivacyCompliance } from '../../common/privacyCompliance'

const WRAPPER =
  'https://github.com/zama-ai/protocol-apps/blob/85eef95c797da20875fe7eeae7f8d212d760486f/contracts/confidential-wrapper/contracts/ConfidentialWrapper.sol'

export const zamaCwCompliance = definePrivacyCompliance({
  description:
    "Each token's owner, controlled by the multisigs, can block users and check them against the underlying token's denylist, as cUSDC does with USDC's blacklist. It can also appoint a pauser that halts the token, and observers that decrypt all of its balances and amounts. No token has a pauser of its own or an observer. Shared pausers can halt all tokens at once. A compliance address set at deployment can decrypt every order and amount in ConfidentialSwap. Issuers of underlying tokens like USDC can freeze a token's whole escrow. The Zama app also sends the connected address to Elliptic before each action, which a direct contract call skips. It also blocks the app or some of its features by the country of the user's IP address.",
  disclosure: {
    tool: { name: 'Zama SDK', url: 'https://github.com/zama-ai/sdk' },
    level: 2,
    source: {
      title: 'SDK delegation',
      url: 'https://github.com/zama-ai/sdk/blob/main/docs/gitbook/src/reference/sdk/delegation.md',
      checked: '2026-11-27',
    },
  },
  privacy: [
    {
      rung: 2,
      holders: [{ role: 'governance multisigs' }],
      text: 'The governance multisigs can appoint observers that decrypt all balances and amounts, and each decryption is a public Zama Gateway request naming the observer.',
      source: {
        title: 'Only the owner can appoint an observer',
        url: `${WRAPPER}#L306`,
      },
    },
  ],
  funds: [
    {
      rung: 3,
      holders: [{ role: 'governance multisigs' }],
      text: "Each token's owner, controlled by the governance multisigs, can block users, which freezes their balances.",
      source: {
        title: 'The owner can block any user',
        url: `${WRAPPER}#L228-L231`,
      },
    },
    {
      rung: 3,
      holders: [{ role: 'USDC blacklist', entity: 'Circle' }],
      text: "cUSDC also blocks every address on USDC's blacklist, which Circle controls, and so freezes its balance.",
      source: { contract: 'ConfidentialUSDCWrapper' },
    },
  ],
})

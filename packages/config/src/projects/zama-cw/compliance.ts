import { definePrivacyCompliance } from '../../common/privacyCompliance'

const WRAPPER =
  'https://github.com/zama-ai/protocol-apps/blob/85eef95c797da20875fe7eeae7f8d212d760486f/contracts/confidential-wrapper/contracts/ConfidentialWrapper.sol'

export const zamaCwCompliance = definePrivacyCompliance({
  description:
    "Each token's owner, controlled by the multisigs, can block users and check them against the underlying token's denylist, as cUSDC does with USDC's blacklist. It can also appoint a pauser that halts the token, and observers that decrypt all of its balances and amounts. No token has a pauser or an observer. ConfidentialSwap has its own compliance address, set at deployment. Issuers of underlying tokens like USDC can freeze a token's whole escrow. The Zama app also sends the connected address to Elliptic before each action, which a direct contract call skips. It also blocks the app or some of its features by the country of the user's IP address.",
  disclosure: {
    tool: { name: 'Zama SDK', url: 'https://github.com/zama-ai/sdk' },
    level: 2,
    text: "Zama's open SDK lets a user delegate decryption of one token's balances, revocably and with an expiry.",
    verifiableWithoutOperator: false,
    singleVerifier: true,
    sources: [
      {
        title: 'SDK delegation',
        url: 'https://github.com/zama-ai/sdk/blob/main/docs/gitbook/src/reference/sdk/delegation.md',
        checked: '2026-11-27',
      },
    ],
  },
  entryScreening: true,
  locationBlocking: true,
  powers: [
    {
      ladder: 'privacy',
      rung: 3,
      holders: [{ role: 'governance multisigs', entity: 'Zama' }],
      text: "Each token's owner, controlled by the governance multisigs, can appoint observers that decrypt all its balances and amounts.",
      sources: [
        {
          title: 'addObserver: only the owner',
          url: `${WRAPPER}#L306`,
        },
      ],
    },
    {
      ladder: 'funds',
      rung: 3,
      holders: [{ role: 'governance multisigs', entity: 'Zama' }],
      text: "Each token's owner, controlled by the governance multisigs, can block users, which freezes their balances.",
      sources: [
        {
          title: 'blockUser: only the owner',
          url: `${WRAPPER}#L228-L231`,
        },
      ],
    },
    {
      ladder: 'funds',
      rung: 3,
      holders: [{ role: 'USDC blacklist', entity: 'Circle' }],
      text: "cUSDC also blocks every address on USDC's blacklist, which Circle controls, and so freezes its balance.",
      sources: [{ contract: 'ConfidentialUSDCWrapper' }],
    },
  ],
})

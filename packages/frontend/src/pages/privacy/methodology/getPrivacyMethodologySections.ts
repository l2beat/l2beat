import {
  NOTICE_DAYS,
  PARTIES,
  PARTY_ORDER,
} from '@l2beat/config/build/common/parties'
import {
  PRIVACY_TOOLS,
  type PrivacyTool,
} from '@l2beat/config/build/common/privacyTools'
import lowerFirst from 'lodash/lowerFirst'
import { ANONYMITY_SET_TOOLTIPS } from '~/server/features/privacy/anonymity-set/anonymitySetTooltips'
import { ANONYMITY_SET_WINDOW_DAYS } from '~/server/features/privacy/anonymity-set/calculateAnonymitySets'
import { bulletList, heading, joinBlocks } from '~/server/markdown/markdown'
import { TRUSTED_SETUP_FRAMEWORK_LINK } from '~/server/markdown/zkSectionBodies'
import { DELIVERY, VERIFIED_BUILD } from '../referenceAppUi'
import {
  PRIVACY_ADVICE_ANCHOR,
  PRIVACY_ADVICE_TITLE,
  PRIVACY_IP_HIDING_ROUTES_ANCHOR,
  PRIVACY_REFERENCE_APP_ANCHOR,
  PRIVACY_ROUTES_ANCHOR,
} from './paths'

export type PrivacyMethodologySections = ReturnType<
  typeof getPrivacyMethodologySections
>

export function getPrivacyMethodologySections() {
  return {
    intro: joinBlocks([
      'Who can see your private activity, stop you from using an app or take your funds? The Sovereignty rosette rates your privacy, liveness and safety against each party.',
      'A pool can hide which deposit funded a withdrawal even when both amounts are public. Try the example below to see how timing narrows the possibilities. The counter tracks how often at most two coins fit. For a real withdrawal, we count plausible users.',
    ]),
    ratings: joinBlocks([
      heading(2, 'Sovereignty'),
      `We name the action, deployment and asset we rate. For privacy projects, we say what should stay private and which [steps](#${PRIVACY_ADVICE_ANCHOR}) we assume you follow.`,
      'We trace the action from a released app through settlement. A recovery tool must work with the account and funds you already have. We exclude a feature only if you can skip it, get the same result and leave no permissions behind.',
      'We assume Ethereum includes and finalizes transactions normally and you can pay gas from a wallet you choose. We flag when the wallet must have no public link to you. We explain Ethereum’s own limits separately and rate each chain, asset or service the project requires.',
      heading(3, 'Privacy, liveness and safety'),
      'We rate the power each party has over three properties.',
      bulletList([
        '**Privacy** — Can this party learn what you expect to keep private? Green means the information stays private. Yellow means partial disclosure or substantial effort to protect it. Red means disclosure or too few plausible users.',
        '**Liveness** — Can you finish in time if this party refuses to help? Green means you can finish with ordinary effort. Yellow means extra work, delay or reduced privacy. Red means you lose the action or the privacy essential to it.',
        '**Safety** — How much control can you lose? Green means the party cannot take control. Yellow can cost you a whole payment or change your vote. Red puts existing balances, lasting permissions or your last way out at risk. Safety does not cover software bugs.',
      ]),
      'For Liveness, we check what happens if one provider refuses you and if every provider in that role disappears. The worse result counts. A role anyone can join without permission is yellow at worst, because a new provider can take over. You need working tools, the right data and a way to pay fees before the deadline. A public refund recovers funds but cannot complete a private payment.',
      'For Safety, ask what the party could spend if you stopped using the app after the next confirmation. A swap provider may control the entire payment in transit. An unused allowance can also expose other funds. A wallet protects you only against effects you can check independently before signing.',
      'Each rating links to its evidence. A missing check leaves the power unreviewed unless the evidence already establishes the risk.',
      heading(3, 'Reading a slice'),
      'Each slice shows the highest known risk for one role. On a tie, the label gives priority to Safety, then Privacy, then Liveness. Missing evidence replaces green with a question mark. A known yellow or red risk stays visible. A dash means the power does not apply.',
      'A project can remove one power while another keeps the slice red. For example, letting voters submit ballots directly can remove a service’s veto even while administrators retain control of the escrow.',
      'Each project page lists what would improve every yellow or red power. Once a change is live and checked, the power gets the colour we named.',
      heading(3, 'Time to leave'),
      'Notice measures how long you have to start an exit. Count from the first public warning until the party can act. Subtract the time needed to finish leaving without help, a vote or a buyer. You must have the data, tools and any required bond. A blocked exit or a power already available gives zero notice.',
      `A ten-day delay with four days needed to withdraw leaves six days to react. With ${NOTICE_DAYS.yellow} days to react, a delayed power is at most yellow. Safety turns green if the power affects only one action. With ${NOTICE_DAYS.green} days, any delayed power turns green. Leaving cannot undo past disclosure.`,
      heading(3, 'Hiding in a crowd'),
      'How many users could plausibly have taken the same action? We filter by time, asset, amount and eligibility and exclude decoys. With fewer than 50 candidates, Privacy is red. With 50 to 999, it is at best yellow. Reaching 1,000 clears this test alone. We use yellow when credible estimates fall on both sides of a threshold.',
      'We give the date or block and explain how to reproduce the count. A rating for one withdrawal amount may not hold for a larger one. Where the count is missing, we say so and report any exposure we can establish independently.',
    ]),
    parties: joinBlocks([
      heading(2, 'Five roles'),
      bulletList(
        PARTY_ORDER.map(
          (id) => `**${PARTIES[id].label}** — ${PARTIES[id].description}`,
        ),
      ),
      'One operator can fill several roles. Changing the code you run falls under App. Refusing to serve it falls under Servers. A service signature that another client can bypass falls under Servers. A signature the protocol requires falls under Keyholders.',
      'We identify the smallest group that can act and check for shared signers across committees. We combine what the same operator learns in different roles. When several parties must act together, we rate the role with the decisive permission.',
      'The security council of the chain a project runs on counts as yellow if it meets the [Stage 1](/stages) requirements.',
      'A provider can link requests by their contents, session or timing. It can also influence what you reveal. If a list contains just one real deposit, the operator can identify it when you withdraw, even among thousands of decoys.',
      'Codebreaker Privacy (Archive) covers what a future observer could learn from public records if elliptic curves, pairings and RSA broke. It includes everything Public can see today.',
      'Codebreaker Safety covers [trusted setups](#trusted-setup). We also check whether a separate signature protects payouts if someone can forge proofs. This rating excludes software bugs and future signature forgery.',
    ]),
    // A raw heading, since markdown headings render without an id to link.
    ipHidingRoutes: joinBlocks([
      `<h2 id="${PRIVACY_IP_HIDING_ROUTES_ANCHOR}">IP-hiding routes</h2>`,
      'An IP-hiding route keeps your IP address from the services an app contacts. The entry sees your IP address and the exit sees the destination. We check each route against three conditions.',
      bulletList([
        "It carries all of the app's traffic, and the exit gets no identifier that links connections.",
        'At each location we test, no single operator or hosting company controls both ends of more than 1% of connections.',
        "Its client's source and node list are public.",
      ]),
      'We call a route decentralised if no two operators or hosting companies together control both ends of more than 10% of connections.',
      `See the [routes we recommend](#${PRIVACY_ROUTES_ANCHOR}).`,
    ]),

    // A raw heading, since markdown headings render without an id to link.
    // Project pages link the section once, the habits carry no anchors.
    advice: joinBlocks([
      `<h2 id="${PRIVACY_ADVICE_ANCHOR}">${PRIVACY_ADVICE_TITLE}</h2>`,
      'The steps reduce avoidable leaks in the reference app. Read the remaining risks before depositing. A service may still identify you even after every step.',
      heading(3, 'Fresh address'),
      'Exit to an address with no history and no public link to you, and use a new one for every exit.',
      heading(3, 'Separate wallet'),
      'Keep the fresh address in a separate wallet app with its own seed. Some wallets send their servers all the addresses they manage, including unused ones. Your spending can reveal which wallet you use. A common wallet with default settings makes you less distinctive.',
      heading(3, 'Relayers'),
      "A relayer submits the exit and takes its fee from the withdrawn funds. The receiving address then needs no gas from a wallet you own. Gas you pay yourself shows your wallet's fingerprint, such as its fee habits, even from a fresh address.",
      heading(3, 'Timing and amounts'),
      `Avoid withdrawing immediately or after a predictable delay. Vary the wait and check whether other people have deposited and withdrawn comparable amounts. We count activity over ${ANONYMITY_SET_WINDOW_DAYS} days. Waiting that long cannot hide a distinctive amount or create cover in a quiet pool.`,
      heading(3, 'Sessions'),
      'Start a new session for each step. In Tor Browser, use New Identity. With a system-wide route, reconnect for a different exit and open a new private browsing session. Signing back into the same account can link both sessions. Remove the deposit wallet before exiting if the app loads all your wallets together.',
      heading(3, 'Wallet in Tor Browser'),
      'Tor Browser comes without a wallet. A wallet extension such as MetaMask can make your browser stand out to websites. The extension keeps its accounts across restarts. Keep only the account you need for this step. If you use WalletConnect, the phone needs its own IP-hiding route. Otherwise the relay and the wallet’s RPC provider can see the phone’s IP address.',
      heading(3, 'Own node'),
      `A hosted endpoint can learn which addresses or notes you look up. A local [Ethereum node](#${PRIVACY_TOOLS.ethereumNode.anchor}) answers those requests on your machine. Set it as the endpoint in the app and, where advised, in your depositing wallet. The node’s peers see its IP address when it broadcasts transactions. Use an IP-hiding route for submissions or run the node behind one.`,
      heading(3, 'App delivery'),
      `A website can send different code to one visitor. The owner of an ENS name can change where it points. Load the [reviewed release](#${PRIVACY_REFERENCE_APP_ANCHOR}) using the hash or contract address in the steps. A public IPFS gateway can substitute other code. With [IPFS Desktop](#${PRIVACY_TOOLS.ipfsDesktop.anchor}), open http://localhost:8080/ipfs/ followed by the hash. For reproducible builds, you can also build the reviewed source yourself.`,
      // A raw heading, since markdown headings render without an id to link.
      `<h3 id="${PRIVACY_ROUTES_ANCHOR}">Routes</h3>`,
      `The routes below meet our [IP-hiding](#${PRIVACY_IP_HIDING_ROUTES_ANCHOR}) and decentralisation requirements. We list the easiest first and recommend the simplest one that works with each app. Use Tor Browser for a website and a route that covers all traffic for a native app.`,
      toolList('route'),
      heading(3, 'Tools'),
      'Each tool below has an official download link and a reason we recommend it.',
      toolList('tool'),
    ]),

    referenceApp: joinBlocks([
      // A raw heading, since markdown headings render without an id to link.
      `<h2 id="${PRIVACY_REFERENCE_APP_ANCHOR}">Reference app</h2>`,
      'Of the released apps we checked, we choose the one that reveals the least while completing the assessed action. Each project page names the release, compares other clients and explains when recovery requires a different app.',
      'First, check how you get the app and whether you can identify the reviewed version.',
      bulletList(
        Object.values(DELIVERY.kinds).map(
          (kind) => `**${kind.label}** — ${kind.description}`,
        ),
      ),
      'Next, check whether the release matches public source code.',
      bulletList(
        Object.values(DELIVERY.sources).map(
          (source) => `**${source.label}** — ${source.description}`,
        ),
      ),
      `A pinned, reproducible app is shown as a **${VERIFIED_BUILD.label}**.`,
      'Public source alone cannot protect a hosted app. Verify the release hash when loading or installing it and compare binaries with a public rebuild.',
      'Installing an app, checking its hash and running a local Ethereum node count as ordinary effort. Writing software, using a second operating system or combining a node with an external privacy route takes substantial effort.',
    ]),

    categories: joinBlocks([
      heading(2, 'Categories'),
      'Categories describe how a protocol tries to hide data. Pools, shielded ledgers and anonymous access usually promise to hide a link. Stealth addresses hide a recipient. Confidential amounts hide an amount. Secret ballots hide how each voter voted. A project keeps its category even when it fails that promise.',
    ]),

    columns: joinBlocks([
      heading(2, 'Summary table'),
      'The [privacy summary](/privacy/summary) groups projects by privacy goal. Each group starts with the projects that have the fewest red powers, then the fewest yellow ones. The Archive rating does not count. Select Privacy, Liveness or Safety to compare it across roles. Open a rating to check the action and its evidence.',
      'The anonymity set column measures recent activity. A particular payment may have far fewer plausible senders. One person may also control several addresses.',
      bulletList([
        `**Anonymity set** — For link privacy, ${lowerFirst(ANONYMITY_SET_TOOLTIPS.deposits)} For recipient privacy, ${lowerFirst(ANONYMITY_SET_TOOLTIPS['key-registrations'])}`,
        'Value locked measures funds in the protocol. Volume counts deposits over the last 30 days.',
      ]),
      '<h3 id="trusted-setup">Trusted setup</h3>',
      `A compromised ceremony can let someone forge proofs. Each project page lists its ceremonies and links to the evidence. We use the ${TRUSTED_SETUP_FRAMEWORK_LINK}. A dash means the project uses no relevant trusted setup.`,
    ]),
  }
}

/**
 * The registry's entries of one kind, each under the anchor steps link. The
 * anchor is a raw span, since markdown list items render without an id.
 */
function toolList(kind: PrivacyTool['kind']) {
  const tools: PrivacyTool[] = Object.values(PRIVACY_TOOLS)
  return bulletList(
    tools
      .filter((tool) => tool.kind === kind)
      .map(
        (tool) =>
          `<span id="${tool.anchor}"></span>**${tool.head}** — ${tool.text}`,
      ),
  )
}

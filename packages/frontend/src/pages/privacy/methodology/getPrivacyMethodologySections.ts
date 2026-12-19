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
      'The Sovereignty rosette asks who can see your private activity, stop you from using an app or take control of your funds.',
      'A pool can hide which deposit funded a withdrawal even when both amounts are public. The example below shows what each observer learns. Its timing counter measures how often two or fewer coins remain. We rate real projects by the number of plausible users.',
    ]),
    ratings: joinBlocks([
      heading(2, 'Sovereignty'),
      `Each assessment names the action, deployment and asset. For privacy projects, we also name the secret and the [steps](#${PRIVACY_ADVICE_ANCHOR}) we assume you follow. We trace one released app through settlement. If recovery needs a different client, it must accept the state the first app leaves behind. We exclude optional features only if skipping them preserves the outcome and leaves no authority behind.`,
      'We assume ordinary Ethereum inclusion, finality and gas paid from a wallet you choose. We flag when that wallet must have no public link to you. We describe unavoidable limits of Ethereum separately. We count every dependency the design adds, including a required chain, asset or service.',
      heading(3, 'Three powers'),
      bulletList([
        '**See** — Can the role learn the promised secret? Green means the secret stays hidden. Yellow means partial disclosure or protection requiring substantial effort. Red means disclosure or too few plausible users.',
        '**Stop** — Can you still finish in time? Green means you can continue with ordinary effort. Yellow means extra work, delay or reduced privacy. Red means you lose the action or its essential privacy.',
        '**Take** — What can you lose? Green means the role cannot take control. Yellow can cost the entire payment or change your vote. Red puts existing balances, lasting permissions or your last way out at risk.',
      ]),
      'For Stop, test one refusal and then the disappearance of every provider in that role. Use the worse result. You can run your own node. Writing software takes substantial effort. Check that the tools, data and fees are available together before the deadline. A public refund cannot complete a private payment.',
      'For Take, ask what the party could still spend if you stopped after the next confirmation. A swap provider can keep the amount in transit even if it promises refunds. An unused allowance that reaches other funds counts as lasting authority. Give a wallet credit only for effects you can check independently before signing.',
      'We link the evidence for each power. When a necessary step remains unverified, we mark it unreviewed. A demonstrated risk still counts even when another route remains untested.',
      heading(3, 'Reading a slice'),
      'Each slice shows the highest known risk for one role. Ties favor Take, then See, then Stop. A question mark means evidence is missing. It overrides green, but a known yellow or red risk stays visible. A dash means the power does not apply.',
      'A project can improve one power while another keeps the slice red. For example, letting users submit a ballot without a service signature removes a veto even if administrators can still upgrade the escrow.',
      heading(3, 'Time to leave'),
      'Notice is the time you have to start leaving before a party can use its power. Start at the first public warning. Subtract the time to finish an exit without help, a vote or a buyer. You need the data, tools and any required bond. An existing power or blocked exit gives zero notice.',
      `With ${NOTICE_DAYS.yellow} days to react, every power is at most yellow. Take limited to one action becomes green. With ${NOTICE_DAYS.green} days, every power becomes green. Leaving cannot undo past disclosure. A ten-day delay with four days needed to withdraw leaves only six days to react.`,
      heading(3, 'Hiding in a crowd'),
      'Count users who could plausibly have taken this action. Filter by time, asset, amount and eligibility. Exclude decoys. Fewer than 1,000 means at best yellow and fewer than 50 means red. Use yellow when credible estimates straddle a threshold.',
      'A measured count needs a date or block and a reproducible filter. When it is missing, report that limit alongside any independently established exposure. An operator who can isolate a user can break privacy even in a large pool.',
    ]),
    parties: joinBlocks([
      heading(2, 'Five roles'),
      bulletList(
        PARTY_ORDER.map(
          (id) => `**${PARTIES[id].label}** — ${PARTIES[id].description}`,
        ),
      ),
      'One operator can hold several positions. Changing code belongs to App. Refusing to serve it belongs to Servers. A signature that another client can bypass belongs to Servers. One the protocol requires belongs to Keyholders.',
      'Name the smallest group that can act. Check whether different committees share signers. Combine information available to the same operator across roles. Attribute a joint power to the role with the decisive permission.',
      'A provider can combine content, sessions and timing. Test what it can learn by changing inputs, too. A list keeper who can isolate one real deposit can identify the next withdrawal, however long the list looks.',
      'Codebreaker See (Archive) asks what someone could learn from archived public data if elliptic curves, pairings and RSA broke. It includes what the public already sees.',
      'Codebreaker Take (Trusted setup) reports [trusted setup risk](#trusted-setup). A compromised setup could allow forged proofs. Check whether a separate signature still protects the payout. A dash means there is no trusted setup. Software bugs and future signature forgery fall outside this test.',
    ]),
    // A raw heading, since markdown headings render without an id to link.
    ipHidingRoutes: joinBlocks([
      `<h2 id="${PRIVACY_IP_HIDING_ROUTES_ANCHOR}">IP-hiding routes</h2>`,
      "An IP-hiding route hides the user's IP from the services an app calls. Our advice names one where an app needs it. Its entry sees the user's IP, and its exit sees the destination. We list a route when it passes three checks:",
      bulletList([
        "It carries all of the app's traffic, and the exit gets no identifier that links connections.",
        'One operator or hosting company holds both the entry and the exit of at most 1% of connections, at every location we test.',
        "Its client's source and node list are public.",
      ]),
      'A route is decentralised when any two operators or hosting companies together hold the entry and the exit of at most 10% of connections.',
      `The routes that pass are listed under [Routes](#${PRIVACY_ROUTES_ANCHOR}).`,
    ]),

    // A raw heading, since markdown headings render without an id to link.
    // Project pages link the section once, the habits carry no anchors.
    advice: joinBlocks([
      `<h2 id="${PRIVACY_ADVICE_ANCHOR}">${PRIVACY_ADVICE_TITLE}</h2>`,
      'The steps reduce avoidable leaks in the reference app. Read the remaining risks before depositing. A service may still identify you even after every step.',
      heading(3, 'Fresh address'),
      'Exit to an address with no history and no public link to you, and use a new one for every exit.',
      heading(3, 'Separate wallet'),
      "Keep the fresh address in a different wallet app, created from its own seed. A wallet app can send every address it holds to its servers, and look up the next addresses of its seed. Spending from the fresh address later shows that app's fingerprint, so a common app on default settings blends in best.",
      heading(3, 'Relayers'),
      "A relayer submits the exit and takes its fee from the withdrawn funds. The receiving address then needs no gas from a wallet you own. Gas you pay yourself shows your wallet's fingerprint, such as its fee habits, even from a fresh address.",
      heading(3, 'Timing and amounts'),
      `Avoid withdrawing immediately or after a predictable delay. Vary the wait and check whether other people have deposited and withdrawn comparable amounts. We count activity over ${ANONYMITY_SET_WINDOW_DAYS} days. Waiting that long cannot hide a distinctive amount or create cover in a quiet pool.`,
      heading(3, 'Sessions'),
      "Give each step its own network session, so no service ties the steps by IP, cookie or login. Tor Browser's New Identity starts one. With an ip-hiding route covering all traffic, reconnect it for a new exit and open the app in a private window, which starts without cookies or stored site data. An app that loads every wallet it holds ties them in one session, so remove the deposit wallet before the exit.",
      heading(3, 'Wallet in Tor Browser'),
      "Tor Browser ships no wallet. A wallet extension installed in it, like MetaMask, sends all its traffic through Tor and keeps its accounts across restarts. Every site can see that a wallet is installed, which sets this browser apart from other Tor Browsers. Keep only the account a step needs in it, since the wallet's servers see every account it holds. A phone wallet joined through WalletConnect is the alternative, but it shows the phone's IP to the WalletConnect relay and to the wallet's own RPC, unless the phone runs a route too.",
      heading(3, 'Own node'),
      `An app that reads the chain through a hosted service tells it which addresses or notes you hold. A local [Ethereum node](#${PRIVACY_TOOLS.ethereumNode.anchor}) answers those reads without a third party. A transaction it sends shows its IP to the node's peers, so send transactions through an IP-hiding route, or run the node behind one. Set the node as the endpoint in the app, and in the depositing wallet if advised.`,
      heading(3, 'App delivery'),
      `A hosted website can serve different code at any time, to you alone. An onchain name, like an ENS record, serves whatever its owner or governance points it to. Load the [reviewed release](#${PRIVACY_REFERENCE_APP_ANCHOR}) by the hash or contract address the steps name. For an IPFS hash, use your own IPFS node, since a public gateway can serve other code. [IPFS Desktop](#${PRIVACY_TOOLS.ipfsDesktop.anchor}) serves it at http://localhost:8080/ipfs/ followed by the hash. Where the build reproduces, building it from the reviewed source we point at gives the same release without IPFS.`,
      // A raw heading, since markdown headings render without an id to link.
      `<h3 id="${PRIVACY_ROUTES_ANCHOR}">Routes</h3>`,
      `These routes pass the [IP-hiding route checks](#${PRIVACY_IP_HIDING_ROUTES_ANCHOR}) and are decentralised, listed by the effort they take. Our steps name the lightest one that works with the app. Use Tor Browser for a website, and a route that carries all traffic for a native app.`,
      toolList('route'),
      heading(3, 'Tools'),
      'Our steps link every outside app they name to its entry, here or among the routes above. Each entry has the official download and why we chose the app.',
      toolList('tool'),
    ]),

    referenceApp: joinBlocks([
      // A raw heading, since markdown headings render without an id to link.
      `<h2 id="${PRIVACY_REFERENCE_APP_ANCHOR}">Reference app</h2>`,
      'We choose a released app that supports the assessed action and minimizes disclosure. Each page identifies the release and describes other clients we checked. A workaround that requires a different app gets a separate explanation.',
      'Each reference app shows how its code reaches the user and what the user can check, most checkable first.',
      bulletList(
        Object.values(DELIVERY.kinds).map(
          (kind) => `**${kind.label}**: ${kind.description}`,
        ),
      ),
      'It also shows whether the app comes from public source.',
      bulletList(
        Object.values(DELIVERY.sources).map(
          (source) => `**${source.label}**: ${source.description}`,
        ),
      ),
      `A pinned, reproducible app is shown as a **${VERIFIED_BUILD.label}**.`,
      'Public source alone cannot protect a hosted app. Verify the release hash when loading or installing it and compare binaries with a public rebuild.',
      'Installation, hash checks and running a local Ethereum node count as ordinary effort. Examples of substantial effort include developer work, a second operating system and combining that node with an external privacy route.',
    ]),

    categories: joinBlocks([
      heading(2, 'Categories'),
      'Categories describe how a protocol tries to hide data. Pools, shielded ledgers and anonymous access usually promise to hide a link. Stealth addresses hide a recipient. Confidential amounts hide an amount. Secret ballots hide how each voter voted. A project keeps its category even when it fails that promise.',
    ]),

    columns: joinBlocks([
      heading(2, 'Summary table'),
      'The [privacy summary](/privacy/summary) groups projects by privacy goal. Each group starts in alphabetical order. Select See, Stop or Take to compare one power across roles. Open a rating to check the action and its evidence.',
      'The anonymity set column measures recent activity. A particular payment may have far fewer plausible senders. One person may also control several addresses.',
      bulletList([
        `**Anonymity set**: For link privacy, ${lowerFirst(ANONYMITY_SET_TOOLTIPS.deposits)} For recipient privacy, ${lowerFirst(ANONYMITY_SET_TOOLTIPS['key-registrations'])}`,
        'Value locked measures funds in the protocol. Volume counts deposits over the last 30 days.',
      ]),
      '<h3 id="trusted-setup">Trusted setup</h3>',
      `A compromised ceremony can let someone forge proofs. The project page lists the ceremonies and links their evidence. We use the ${TRUSTED_SETUP_FRAMEWORK_LINK}. Without a relevant setup, this power is inapplicable.`,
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
          `<span id="${tool.anchor}"></span>**${tool.head}**: ${tool.text}`,
      ),
  )
}

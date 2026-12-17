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
      'We start with the privacy promise. A pool might hide which deposit funded a withdrawal while publishing both amounts. The example below isolates what each party can see. The timing estimates apply only to this example.',
    ]),
    ratings: joinBlocks([
      heading(2, 'Sovereignty'),
      `We first identify what you want to do, on which chain, with which asset and by when. We name what must stay private. We follow one released app and one set of [privacy steps](#${PRIVACY_ADVICE_ANCHOR}) from first use through settlement and recovery. A feature is optional only if skipping it preserves the outcome and leaves no exposure behind.`,
      'We assume ordinary Ethereum inclusion, finality and gas paid from a wallet you choose. We flag when that wallet must have no public link to you. We describe unavoidable limits of Ethereum separately. We count every dependency the design adds, including a required chain, asset or service.',
      heading(3, 'Three powers'),
      bulletList([
        '**See** — Green means the promised secret stays hidden. Yellow means partial disclosure or protection that takes substantial effort. Red means the party can learn the secret.',
        '**Stop** — Green means you can continue with ordinary effort. Yellow means extra work, delay or reduced privacy. Red means you cannot finish in time with the promised secret intact.',
        '**Take** — Green means the party cannot take control. Yellow puts only the intended action at risk. Red covers existing funds, lasting authority, destruction or blocking your last exit.',
      ]),
      'For Stop, try the best remaining route when one provider refuses and again when all providers in that role disappear. Use the worse result. Check that the fallbacks work together. You can run infrastructure yourself. Count only the extra effort and disclosure. A refund preserves funds but cannot complete a payment.',
      'For Take, include whoever can decide a payout or act in your name. Count everything a normal confirmation can authorize. An independent wallet limits that power only if you can check the actual effect, including the recipient, amount and approvals.',
      heading(3, 'Reading a slice'),
      'Each slice shows the highest risk from one party. Ties favor Take, then See, then Stop. A grey slice has no rating. In the table, a dash means the power does not apply. A question mark means the evidence is incomplete, even when another power determines the slice.',
      heading(3, 'Time to leave'),
      'Notice is the time you have to start leaving before a party can use its power. Start at the first public warning. Subtract the time to finish an exit without help, a vote or a buyer. You need the data, tools and any required bond. An existing power or blocked exit gives zero notice.',
      `With ${NOTICE_DAYS.yellow} days to react, see and take are at most yellow. Take limited to one action becomes green. With ${NOTICE_DAYS.green} days, both become green. Leaving cannot undo past disclosure.`,
      heading(3, 'Hiding in a crowd'),
      'Count plausible users for the action, excluding decoys. Distinguish the crowd available today from the ability to isolate someone by changing the list. Fewer than 1,000 means at best yellow and fewer than 50 means red. Use yellow when credible estimates straddle a threshold.',
    ]),
    parties: joinBlocks([
      heading(2, 'Five parties'),
      bulletList(
        PARTY_ORDER.map(
          (id) => `**${PARTIES[id].label}** — ${PARTIES[id].description}`,
        ),
      ),
      'One operator can hold several positions. Changing code belongs to App. Refusing to serve it belongs to Servers. A signature that another client can bypass belongs to Servers. One the protocol requires belongs to Keyholders.',
      'We identify the smallest group that can act and combine roles under common control. A joint power belongs where the decisive permission lies.',
      'A provider can combine content, sessions and timing. Test what it can learn by changing inputs, too. A list keeper who can isolate one real deposit can identify the next withdrawal, however long the list looks.',
      'Codebreaker inherits public information and reads the archive after elliptic curves, pairings and RSA break. Its take verdict follows the [trusted setup assessment](#trusted-setup). Without a trusted setup, take is grey. Bugs and future signature or proof forgery fall outside this rating. A broken proof system could still let someone withdraw funds.',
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
      'Each project page gives our advice as steps that keep the privacy promise with the reference app, in the order the user takes them. Most steps follow the habits below.',
      heading(3, 'Fresh address'),
      'Exit to an address with no history and no public link to you, and use a new one for every exit.',
      heading(3, 'Separate wallet'),
      "Keep the fresh address in a different wallet app, created from its own seed. A wallet app can send every address it holds to its servers, and look up the next addresses of its seed. Spending from the fresh address later shows that app's fingerprint, so a common app on default settings blends in best.",
      heading(3, 'Relayers'),
      "A relayer submits the exit and takes its fee from the withdrawn funds. The receiving address then needs no gas from a wallet you own. Gas you pay yourself shows your wallet's fingerprint, such as its fee habits, even from a fresh address.",
      heading(3, 'Timing and amounts'),
      `A withdrawal right after its deposit is the easiest pair to guess, and a fixed wait is detected by an analyst. Draw the wait at random between 0 and ${ANONYMITY_SET_WINDOW_DAYS} days, the window our anonymity set counts. Every depositor of that window is then an equal candidate. On a quiet pool no wait helps, so exit only after many others have moved funds in and out. Move common amounts rather than the exact sum you deposited. Use the pool with the most depositors.`,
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
      'Each project names a reference app, the most private released app we found for the protocol. The ratings assume this app. Other apps we checked appear below it, each with one sourced finding that shows it leaks more.',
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
      'The [privacy summary](/privacy/summary) compares projects with the same privacy goal. Incomplete reviews come last. We prefer fewer red slices, then fewer yellow slices. Ties favor fewer red powers, then fewer yellow powers, before tracking coverage and value locked.',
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

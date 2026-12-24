import type { PartyId } from '@l2beat/config'
import {
  CROWD,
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
import {
  bulletList,
  heading,
  joinBlocks,
  table,
} from '~/server/markdown/markdown'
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

/** One typical red and one typical green case per party. */
const PARTY_EXAMPLES: Record<PartyId, { red: string; green: string }> = {
  public: {
    red: 'Fewer than 50 users could have made your withdrawal.',
    green: 'More than 1,000 could have.',
  },
  app: {
    red: 'The website can serve new code at each visit.',
    green:
      'You run a fixed release that anyone can rebuild from public source.',
  },
  servers: {
    red: "Payments need one company's server.",
    green: 'Your own node and wallet can do the same.',
  },
  keyholders: {
    red: 'A multisig can replace the contract that holds your funds at once.',
    green: 'No key can change the contracts.',
  },
  codebreaker: {
    red: 'Your payments are onchain, encrypted with elliptic curves.',
    green: 'The chain stores only hashes.',
  },
}

export function getPrivacyMethodologySections() {
  return {
    intro: joinBlocks([
      'The Sovereignty rosette shows who can expose you, stop you or take your funds. It rates five parties around an app.',
      'The example pool below shows how timing narrows which deposit could have funded a withdrawal. The counter tracks how often at most two coins fit.',
    ]),
    ratings: joinBlocks([
      heading(2, 'Sovereignty'),
      'We assume that each party turns against you or disappears, then rate what follows.',
      bulletList([
        '**Privacy**: It exposes what the app promises to hide.',
        '**Liveness**: It stops you or locks your funds.',
        '**Safety**: It takes your funds or acts in your name.',
      ]),
      'The colour shows how far you depend on the party.',
      bulletList([
        '**Green**: You do not depend on it.',
        '**Yellow**: You depend on it within a limit.',
        '**Red**: You depend on it without a limit.',
      ]),
      heading(3, 'Limits'),
      'Every power starts red. The strongest limit we can verify sets its colour.',
      table(
        ['Limit', 'Yellow', 'Green'],
        [
          [
            '**Way around**: You get the same result without the party.',
            'With substantial effort, or once someone else fills an open role.',
            'With ordinary effort.',
          ],
          [
            '**Time**: You can leave before the party can act.',
            `With ${NOTICE_DAYS.yellow} days to leave.`,
            `With ${NOTICE_DAYS.green} days to leave.`,
          ],
          [
            '**Reach**: The party gets only a part.',
            'One payment or vote of any size, a part of what the app hides, or a pause that ends by itself.',
            '',
          ],
          [
            '**Check**: The party cannot act alone.',
            'It also needs a council that meets [Stage 1](/stages), a break of an enclave whose code anyone can rebuild, or every contributor to a trusted setup with at least 30.',
            'It also needs a second independent proof, or every contributor to a trusted setup with at least 150.',
          ],
          [
            '**Crowd**: Others could have done the same.',
            `At least ${CROWD.yellow} users.`,
            `At least ${CROWD.green.toLocaleString('en-US')} users.`,
          ],
        ],
      ),
      '**Way around.** Effort is ordinary if released apps and their settings are enough, including a local Ethereum node. It is substantial if you need the command line, contract calls, exported keys, your own software or a system-wide IP-hiding route. A way out that reveals what the app hides does not count. Checking what you sign counts only if your wallet shows the full effect.',
      '**Time.** We count from the public warning until the party can act and subtract the time you need to leave without help. A ten-day delay with a four-day withdrawal leaves six days and stays red. Leaving cannot undo what someone has already seen.',
      '**Reach.** A token approval that stays open or a signature over several payments reaches further than one payment.',
      '**Check.** The [Trusted Setups Risk Framework](#trusted-setup) also asks for an open ceremony and identified contributors.',
      '**Crowd.** We count addresses that could have made the same payment, for the amount we name. Decoys and users who took their own deposit back do not count. A party that picks the crowd can shrink it to you alone.',
      heading(3, 'What we assume'),
      bulletList([
        'Each page names one action, network and asset. We follow it from a released app to settlement. A feature is out of scope if you get the same result without it.',
        `You follow the [steps](#${PRIVACY_ADVICE_ANCHOR}) on the page with the [reference app](#${PRIVACY_REFERENCE_APP_ANCHOR}).`,
        'A party is everyone in its role. If an app offers two relayers, we ask what happens when both refuse.',
        'Ethereum works: it includes your transactions and its signatures hold. We do not rate software bugs.',
      ]),
      heading(3, 'Reading the rosette'),
      'A slice shows the worst colour of its party and what the party can do. On a tie, safety comes before privacy and privacy before liveness. A question mark replaces green while evidence is missing. A dash means the question does not apply.',
      'Every yellow or red rating names the change that would improve it. The colour moves once the change is live and we have checked it.',
    ]),
    parties: joinBlocks([
      heading(2, 'Five parties'),
      table(
        ['Party', 'Red', 'Green'],
        PARTY_ORDER.map((id) => [
          `**${PARTIES[id].label}**: ${PARTIES[id].description}`,
          PARTY_EXAMPLES[id].red,
          PARTY_EXAMPLES[id].green,
        ]),
      ),
      'One company can be several parties. We sort each power by its source. Changing your code falls under App, refusing to serve you under Servers and withholding a signature the protocol requires under Keyholders. We combine what one operator learns in different roles.',
      'Codebreaker reads the same record as Public once elliptic curves are broken. The summary shows this privacy rating as Archive. Its safety rating covers proofs forged with the secret of a trusted setup. It does not yet cover proofs forged by breaking the curve itself, which the page warns about.',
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
      'We rate the released app that reveals the least while completing the action. The project page names the release, lists what other clients leak and says when recovery needs a different app.',
      'The first label says how the app reaches you.',
      bulletList(
        Object.values(DELIVERY.kinds).map(
          (kind) => `**${kind.label}**: ${kind.description}`,
        ),
      ),
      'The second says how it relates to public source code.',
      bulletList(
        Object.values(DELIVERY.sources).map(
          (source) => `**${source.label}**: ${source.description}`,
        ),
      ),
      `A pinned, reproducible app is shown as a **${VERIFIED_BUILD.label}**.`,
      'A hosted app stays red with public source, because the website can still serve different code.',
    ]),

    categories: joinBlocks([
      heading(2, 'Categories'),
      'Categories describe how a protocol tries to hide data. Pools, shielded ledgers and anonymous access usually promise to hide a link. Stealth addresses hide a recipient. Confidential amounts hide an amount. Secret ballots hide how each voter voted. A project keeps its category even when it fails that promise.',
    ]),

    columns: joinBlocks([
      heading(2, 'Summary table'),
      'The [privacy summary](/privacy/summary) groups projects by privacy goal. Projects with the fewest red ratings come first, then those with the fewest yellow ones. Archive does not count. Select Privacy, Liveness or Safety to compare it across projects.',
      'The anonymity set column measures recent activity. A particular payment may have far fewer plausible senders. One person may also control several addresses.',
      bulletList([
        `**Anonymity set**: For link privacy, ${lowerFirst(ANONYMITY_SET_TOOLTIPS.deposits)} For recipient privacy, ${lowerFirst(ANONYMITY_SET_TOOLTIPS['key-registrations'])}`,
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
          `<span id="${tool.anchor}"></span>**${tool.head}**: ${tool.text}`,
      ),
  )
}

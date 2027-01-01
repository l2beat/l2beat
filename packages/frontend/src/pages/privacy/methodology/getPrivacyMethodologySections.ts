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
import { BN254_ADVISORY } from '../bn254-flows/bn254Advisory'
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
    green: 'At least 1,000 users could have made it.',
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
    red: "The team's multisig can replace the contract that holds your funds without delay.",
    green: 'No key can change the contracts.',
  },
  codebreaker: {
    red: 'Withdrawals rest on proofs over the insecure BN254 curve.',
    green: 'The chain stores only hashes. No proof needs a trusted setup.',
  },
}

/** The changes most project pages ask for, so that a new app can start with them. */
const FREQUENT_IMPROVEMENTS: Record<PartyId, string> = {
  public:
    'Give all transactions the same format, whichever wallet sends them. Suggest common amounts.',
  app: 'Publish each release by its hash, with public source and a recipe that rebuilds it.',
  servers:
    'Let users set every endpoint and keep viewing keys on the device. Sign a second try only with the notes or the sequence number of the first.',
  keyholders:
    'Give up the role. Or delay every change by 30 days plus the time an exit takes, 7 days for yellow.',
  codebreaker:
    'Use proofs that rest on hashes. Draw viewing keys at random instead of deriving them from a wallet signature.',
}

export function getPrivacyMethodologySections() {
  return {
    intro: joinBlocks([
      'The Sovereignty rosette shows who can expose you, stop you or take your funds. It rates five parties around an app.',
      'Pick a party in the example pool below and change the design choice its rating depends on. Under Public, the verdict shows how often a withdrawal fits only one or two deposits. Project pages count users instead.',
    ]),
    ratings: joinBlocks([
      heading(2, 'Ratings'),
      'We assume that each party turns against you or disappears, then rate what it can do.',
      bulletList([
        '**Privacy**: It exposes what the app promises to hide.',
        '**Liveness**: It stops the rated action or locks your funds.',
        '**Safety**: It takes your funds, hands them to others or acts in your name.',
      ]),
      'The colour shows how far you depend on the party.',
      bulletList([
        '**Green**: You do not depend on it.',
        '**Yellow**: You depend on it within a limit.',
        '**Red**: You depend on it without a limit.',
      ]),
      heading(3, 'Limits'),
      'Every power starts red. The strongest limit we can verify sets its colour. If a party can do the same harm in several ways, the worst one counts.',
      table(
        ['Limit', 'Yellow', 'Green'],
        [
          [
            '**Way around**: You finish the action without the party.',
            'Substantial effort, or a role open to anyone who pays its cost.',
            'Ordinary effort.',
          ],
          [
            '**Time**: You can leave before the party can act.',
            `${NOTICE_DAYS.yellow} days to leave.`,
            `${NOTICE_DAYS.green} days to leave.`,
          ],
          [
            '**Reach**: The party gets only a part.',
            'One lost payment while the rest of your funds stays safe, clues that only narrow down what the app hides, a single pause of at most 30 days, or a stop of new deposits while you can still leave.',
            'Not enough for green.',
          ],
          [
            '**Check**: Someone independent would have to fail too.',
            'A security council that meets [Stage 1](/stages), an enclave whose code anyone can rebuild, or a trusted setup with at least 30 contributions.',
            'A second independent proof, or a trusted setup with at least 150 contributions.',
          ],
          [
            '**Crowd**: Others could have done the same.',
            `${CROWD.yellow} users or more.`,
            `${CROWD.green.toLocaleString('en-US')} users or more.`,
          ],
        ],
      ),
      'A **way around** takes ordinary effort with released apps and their settings, an unlinked wallet with ETH for gas, a hash check or a local Ethereum or IPFS node. It takes substantial effort with other use of the command line, contract calls, exported keys, your own software or a system-wide IP-hiding route. Another app for the same contracts counts, a competing service does not. The way must not reveal what the app hides or hand your keys to a website.',
      "A leak or a false value does its damage before you can react. A way around them counts only if the page's steps take it every time. Reach can still limit the damage.",
      'The **time** to leave runs from the start of a vote or timelock until the change takes effect. We subtract the days it takes to leave without help. If that wait varies, the longest of the last year counts. A ten-day delay with a four-day withdrawal leaves six days and stays red. An exit in public saves your funds and gives up your privacy. It counts for safety only.',
      `Cryptography has a time limit as well. No known attack breaks an established elliptic curve today. You can still move your funds before one does, which is green. The record of your payments stays public. If a break would open it, or leave fewer than 1,000 users to hide you, that is yellow. The BN254 curve is an exception: the Ethereum Foundation [advises](${BN254_ADVISORY.url}) treating it as insecure. A protection that rests only on proofs over it is red.`,
      'A loss has a **reach** of one payment if it stays within the amount you confirmed and you would notice it before your next payment. A leak, a change you cannot see, an open token approval or a website that can ask you for any signature has no such limit. A clue about who paid must leave at least 50 candidates.',
      'An independent **check** counts only for what it verifies itself. Your own check of what you sign earns yellow if your wallet shows the full effect. A trusted setup also needs an open ceremony and identified contributors, as our [risk framework](#trusted-setup) defines them. The weaker of two phases counts.',
      'The **crowd** is the number of separate users who could have made the same payment of 0.1 ETH or 200 dollars. If the app hides the recipient, it is the number who could own the address. An address counts as one user unless the chain ties several together. If the chain shows only payments or one-time addresses, every ten of them count as one user instead. Only users whose payment or address would look the same count, in token, fee and wallet format. Fake deposits and users who took their own deposit back do not count. If the chain shows the payment, a small crowd counts once, under Public. If only a server sees it, the crowd counts there. A party that picks your crowd is red, since it can shrink it to you alone.',
      heading(3, 'Assumptions'),
      bulletList([
        'Each page names one action, network and asset. We follow it from a released app to settlement. A feature is out of scope if you get the same result without it.',
        `You follow the [steps](#${PRIVACY_ADVICE_ANCHOR}) on the page with the [reference app](#${PRIVACY_REFERENCE_APP_ANCHOR}). Your device, your browser and any separate wallet work as they should.`,
        'Providers you can choose from count as one party. If an app offers two relayers, we ask what happens when both refuse. Companies that the steps separate count alone if their owners are known and different, otherwise as one. The page then says what they could learn together.',
        'A party outside the project, like the issuer of a token, counts if the contracts build in its power or the app leaves you no alternative.',
        'Ethereum works: it includes your transactions and its signatures hold today. A known flaw that is still live counts. Undiscovered software bugs do not.',
      ]),
      heading(3, 'Reading the rosette'),
      'A slice has the worst colour among the powers of its party. Its label names every power in that colour. "Stop you" means that your funds can still leave, if only in public. "Lock funds" means that the party can close every way out. We show a question mark instead of green until the evidence is complete. A dash means that the app promises no privacy.',
      'Public is rated on the record itself and has a privacy rating only. App and Codebreaker have no liveness rating. A website that disappears counts under Servers.',
      'Every yellow or red rating of a live project names what would improve it. Changes that move a slice to its next colour come first.',
    ]),
    parties: joinBlocks([
      heading(2, 'Five parties'),
      table(
        ['Party', 'Red, for example', 'Green, for example'],
        PARTY_ORDER.map((id) => [
          `**${PARTIES[id].label}**: ${PARTIES[id].description}`,
          PARTY_EXAMPLES[id].red,
          PARTY_EXAMPLES[id].green,
        ]),
      ),
      'One company can be several parties. We sort each power by its source. Changing your code falls under App, refusing service or publishing what it receives under Servers. Withholding a signature or picking your crowd falls under Keyholders if the contracts enforce it. We combine what one operator learns in different roles.',
      heading(3, 'Building for green'),
      'A few design choices cause most red ratings. These changes come up most often on project pages.',
      table(
        ['Party', 'What earns a better colour'],
        PARTY_ORDER.map((id) => [
          `**${PARTIES[id].label}**`,
          FREQUENT_IMPROVEMENTS[id],
        ]),
      ),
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
      'The steps on a project page remove the leaks you control. Its ratings show what remains.',
      heading(3, 'Fresh address'),
      'Exit to an address with no history and no public link to you. Use a new one for every exit.',
      heading(3, 'Separate wallet'),
      'Keep the fresh address in a separate wallet app with its own seed. Some wallets send their servers all the addresses they manage, including unused ones. Your spending can reveal which wallet you use. A common wallet with default settings makes you less distinctive.',
      heading(3, 'Relayers'),
      "A relayer submits the exit and takes its fee from the withdrawn funds. The receiving address needs no gas from a wallet you own. Gas you pay yourself shows your wallet's fingerprint, such as its fee habits, even from a fresh address. If every relayer refuses, a relayed withdrawal from another privacy app can fund a fresh wallet with gas.",
      heading(3, 'Timing and amounts'),
      `Wait a random time before you withdraw. Project pages draw a time within ${ANONYMITY_SET_WINDOW_DAYS} days. Check that others have deposited and withdrawn similar amounts since your deposit. A wait cannot hide a distinctive amount or create cover in a quiet pool.`,
      heading(3, 'Sessions'),
      'Start a new session for each step. In Tor Browser, use New Identity. With a system-wide route, reconnect for a different exit and open a new private browsing session. Signing in to the same account again links both sessions. Remove the deposit wallet before you withdraw if the app loads all your wallets together.',
      heading(3, 'Wallet in Tor Browser'),
      'Tor Browser comes without a wallet. A wallet extension such as MetaMask can make your browser stand out to websites. The extension keeps its accounts across restarts. Keep only the account you need for this step. If you use WalletConnect, the phone needs its own IP-hiding route. Otherwise the relay and the wallet’s RPC provider can see the phone’s IP address.',
      heading(3, 'Own node'),
      `A hosted endpoint can learn which addresses or notes you look up. A local [Ethereum node](#${PRIVACY_TOOLS.ethereumNode.anchor}) answers those requests on your machine. Set it as the endpoint in the app and, where advised, in your depositing wallet. The node’s peers see its IP address when it broadcasts transactions. Use an IP-hiding route for submissions or run the node behind one.`,
      heading(3, 'App delivery'),
      `A website can send different code to one visitor. The owner of an ENS name can change where it points. Load the [reviewed release](#${PRIVACY_REFERENCE_APP_ANCHOR}) using the hash or contract address in the steps. A public IPFS gateway can substitute other code. With [IPFS Desktop](#${PRIVACY_TOOLS.ipfsDesktop.anchor}), open http://localhost:8080/ipfs/ followed by the hash. Servers can see that a request comes from a local copy, which few people run. Where that could link two sessions, the steps separate them or the Servers rating counts it.`,
      'To compare the hash of a download, run `sha256sum` on Linux, `shasum -a 256` on macOS or `certutil -hashfile <file> SHA256` on Windows. If the build is reproducible, you can also build the reviewed source yourself.',
      // A raw heading, since markdown headings render without an id to link.
      `<h3 id="${PRIVACY_ROUTES_ANCHOR}">Routes</h3>`,
      `These routes pass our [checks](#${PRIVACY_IP_HIDING_ROUTES_ANCHOR}), including decentralisation. The easiest comes first. Use Tor Browser for a website and a route that covers all traffic for a native app.`,
      toolList('route'),
      heading(3, 'Tools'),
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
      'A hosted app stays red with public source, because the website can still serve different code. A release that no one can rebuild stays red too, because a hidden change in it would go unnoticed.',
    ]),

    categories: joinBlocks([
      heading(2, 'Categories'),
      'A category describes how a protocol hides data. Pools, shielded ledgers and anonymous access hide a link. Stealth addresses hide a recipient, confidential amounts an amount and secret ballots a vote. A project keeps its category even if it fails its promise.',
    ]),

    columns: joinBlocks([
      heading(2, 'Summary table'),
      'The [privacy summary](/privacy/summary) groups projects by privacy goal. Projects with the fewest red slices come first, then those with the fewest yellow ones. The ratings behind the slices break ties. Select Privacy, Liveness or Safety to compare it across projects.',
      `The anonymity set column counts the last ${ANONYMITY_SET_WINDOW_DAYS} days. The Public rating counts every user who could have made the payment. One person can control several addresses.`,
      bulletList([
        `**Anonymity set**: For link privacy, ${lowerFirst(ANONYMITY_SET_TOOLTIPS.deposits)} For recipient privacy, ${lowerFirst(ANONYMITY_SET_TOOLTIPS['key-registrations'])}`,
        '**TVL**: Funds in the protocol today.',
        '**30D vol.**: Deposits over the last 30 days.',
      ]),
      '<h3 id="trusted-setup">Trusted setup</h3>',
      `A compromised ceremony can let someone forge proofs. Each project page lists its ceremonies and links to the evidence. We use the ${TRUSTED_SETUP_FRAMEWORK_LINK}.`,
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

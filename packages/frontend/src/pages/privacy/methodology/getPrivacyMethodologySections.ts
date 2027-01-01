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

/** The limits, which the colours link. */
const LIMITS_ANCHOR = 'limits'

/** A typical red rating per party and the change that project pages ask for most. */
const PARTY_EXAMPLES: Record<PartyId, { red: string; better: string }> = {
  public: {
    red: `Fewer than ${CROWD.yellow} users could have made the same payment.`,
    better:
      'Give all transactions the same format, whichever wallet sends them. Suggest common amounts.',
  },
  app: {
    red: 'The website can serve new code at each visit.',
    better:
      'Publish each release by its hash, with public source and a recipe that rebuilds it.',
  },
  servers: {
    red: "Payments need one company's server.",
    better:
      'Let users set every endpoint and keep viewing keys on the device. Sign a second try so that the contracts accept only one of the two.',
  },
  keyholders: {
    red: "The team's multisig can replace the contract that holds your funds without delay.",
    better: `Give up the role. Or delay every change by the time an exit takes plus ${NOTICE_DAYS.green} days, or plus ${NOTICE_DAYS.yellow} for yellow.`,
  },
  codebreaker: {
    red: 'Withdrawals rest on proofs over the BN254 curve, which counts as insecure.',
    better:
      'Use proofs that rest on hashes. Draw viewing keys at random instead of deriving them from a wallet signature.',
  },
}

export type PrivacyMethodologySections = ReturnType<
  typeof getPrivacyMethodologySections
>

export function getPrivacyMethodologySections() {
  return {
    intro: joinBlocks([
      'The Sovereignty rosette is a wheel with five slices, one for each party around an app. Its colours show who can expose you, stop you or take your funds.',
      'Pick a party in the example pool below. Under Public, it shows how often an onlooker can match a withdrawal to just one or two deposits. Project pages count users instead.',
    ]),

    parties: joinBlocks([
      heading(2, 'Five parties'),
      table(
        ['Party', 'Red, for example', 'Most frequent improvement'],
        PARTY_ORDER.map((id) => [
          `**${PARTIES[id].label}**: ${PARTIES[id].description}`,
          PARTY_EXAMPLES[id].red,
          PARTY_EXAMPLES[id].better,
        ]),
      ),
    ]),

    ratings: joinBlocks([
      heading(2, 'Ratings'),
      `We rate what each party can do if it turns against you or disappears. You follow the [steps](#${PRIVACY_ADVICE_ANCHOR}) on the project page with the [reference app](#${PRIVACY_REFERENCE_APP_ANCHOR}).`,
      bulletList([
        '**Privacy**: It exposes what the app promises to hide.',
        '**Liveness**: It stops the rated action or locks your funds.',
        '**Safety**: It takes or destroys your funds, decides who gets them or acts in your name.',
      ]),
      'Each power gets a colour.',
      bulletList([
        '**Green**: You do not depend on the party, or a strong limit holds it.',
        `**Yellow**: You depend on it within a [limit](#${LIMITS_ANCHOR}), such as ${CROWD.yellow} users to hide among or ${NOTICE_DAYS.yellow} days to leave.`,
        '**Red**: You depend on it without a limit.',
      ]),
      heading(3, 'Reading the rosette'),
      'A slice shows the worst colour of its party. Its label names every power in that colour, such as "Can expose you and take funds".',
      bulletList([
        '**Stop you**: The party can stop the action. Your funds can still leave, perhaps only where everyone sees it.',
        '**Lock funds**: The party can stop the action and close every way out.',
        '**Question mark**: We have not rated this power yet.',
        '**Dash**: This power does not apply, or the app promises no privacy. Public has only a privacy rating. App and Codebreaker have no liveness rating.',
      ]),
    ]),

    // A raw heading, since markdown headings render without an id to link.
    // Project pages link the section once, the habits carry no anchors.
    advice: joinBlocks([
      `<h2 id="${PRIVACY_ADVICE_ANCHOR}">${PRIVACY_ADVICE_TITLE}</h2>`,
      bulletList([
        '**Fresh address**: Exit to an address with no history and no public link to you. Use a new one for every exit. Keep it in a separate wallet app with its own seed.',
        '**Relayers**: Let a relayer submit the exit. The receiving address needs no gas from a wallet you own.',
        `**IP address**: Use [Tor Browser](#${PRIVACY_TOOLS.torBrowser.anchor}) for a website and a [route](#${PRIVACY_ROUTES_ANCHOR}) that covers all traffic for a native app.`,
        '**Timing**: Wait a random time before you withdraw.',
        '**Sessions**: Start a new session for each step. It forgets your settings, so enter your own node and other endpoints again. In Tor Browser, use New Identity. With a system-wide route, reconnect for a different exit and open a new private browsing session.',
        '**Wallet in Tor Browser**: Keep only the account you need for this step. If you use WalletConnect, the phone needs its own IP-hiding route.',
        '**Own node**: Use an IP-hiding route for submissions or run the node behind one.',
        `**App delivery**: A public IPFS gateway can substitute other code. With [IPFS Desktop](#${PRIVACY_TOOLS.ipfsDesktop.anchor}), open http://localhost:8080/ipfs/ followed by the hash. To compare the hash of a download, run \`sha256sum\` on Linux, \`shasum -a 256\` on macOS or \`certutil -hashfile <file> SHA256\` on Windows.`,
      ]),
    ]),

    // A raw heading, since markdown headings render without an id to link.
    limits: joinBlocks([
      `<h2 id="${LIMITS_ANCHOR}">Limits</h2>`,
      'Every rating starts at red. It is green if we can show that the party does not have the power, for example because your app refuses a false answer. Otherwise a limit can lift it. If several limits hold back one way to do harm, the strongest one we can verify counts. If a party can harm you in several ways, the worst colour counts. If the facts we can verify fit two colours, we give the better one and the page names the doubt. A future break has its own rule under Cryptography.',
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
            `At least ${NOTICE_DAYS.yellow} days.`,
            `At least ${NOTICE_DAYS.green} days.`,
          ],
          [
            '**Reach**: The party gets only a part.',
            'One lost payment. Clues that only narrow down a hidden amount. A single pause of at most 30 days. A stop of new deposits or of payments from ordinary wallets while everything else goes on.',
            'This limit never earns green.',
          ],
          [
            '**Check**: Someone independent would have to fail too.',
            'A security council of at least 8 named members, 75% of whom must sign, an enclave whose code anyone can rebuild, or a trusted setup with at least 30 contributions.',
            'A second independent proof, or a trusted setup with at least 150 contributions.',
          ],
          [
            '**Crowd**: Others could have done the same.',
            `At least ${CROWD.yellow} users.`,
            `At least ${CROWD.green.toLocaleString('en-US')} users.`,
          ],
        ],
      ),
      heading(3, 'Exact rules'),
      heading(4, 'Assumptions'),
      'Each page names one action, network and asset. We follow it from a released app to settlement. A feature is out of scope if you get the same result without it.',
      'Your device, browser and separate wallet work as they should. Ethereum includes your transactions and its signatures hold today. Only known flaws that are still live count.',
      heading(4, 'Parties'),
      "Each power counts under its source. A service or website that refuses you, disappears or publishes what it receives counts under Servers. If the contracts demand a party's signature or the crowd it picks, withholding or picking counts under Keyholders. So does an enclave whose signature they demand, with everything it reads.",
      'Providers you can choose from count as one party, websites that serve the same app included. We combine what one operator learns in different roles. Companies that the steps separate also count as one, unless their owners are known and different. If they are, the page says what they could learn together.',
      'A party outside the project counts if the contracts build in its power or the app leaves you no alternative. A token issuer that counts is a keyholder.',
      heading(4, 'Way around'),
      'Ordinary effort covers released apps and their settings, an unlinked wallet with ETH for gas, a hash check and a local Ethereum or IPFS node. Substantial effort covers other command-line use, contract calls, exported keys, your own software and a system-wide IP-hiding route.',
      "Another app for the same contracts counts. A competing service or an exit alone does not. A way counts once the code shows that it works, even if no one has used it. A role is still open to anyone if the only company it needs is a cloud provider that serves everybody. The way must not reveal what the app hides or hand your keys to a website. A way around a leak or a false value counts only if the page's steps take it every time.",
      heading(4, 'Time'),
      'The time to leave runs from the start of a vote or timelock until the change takes effect. We subtract the days it takes to leave without help, using the longest wait of the last year. An exit within a day counts as zero. We also subtract any pause of exits that can start without the same notice. A sale to someone else is no exit. A ten-day delay with a four-day withdrawal leaves six days and stays red. An exit in public counts for safety only. Notice does not protect payments you have already made if the party can read them later.',
      heading(4, 'Reach'),
      'One lost payment or one tested guess about you is yellow if you would notice it before the next. The loss may not exceed the payment you are making. Your whole balance is more than one payment. This limit does not cover a leak, a change you cannot see, an open token approval or a website that can ask for any signature. A clue about who paid is rated by the crowd that remains.',
      heading(4, 'Check'),
      'A check counts only for what it verifies itself. A security council counts if the party cannot do the harm without its signatures. Needing it for your rescue is not enough. An enclave is a sealed program on special hardware. Your own check of what you sign earns yellow if your wallet shows the full effect. A trusted setup also needs an open ceremony and identified contributors, as our [risk framework](#trusted-setup) defines them. If a setup has two phases, the weaker one counts.',
      heading(4, 'Cryptography'),
      'No known attack breaks the elliptic curves in use today. A future break leaves safety green, since you can move your funds before it. It makes privacy yellow if it would open the record of your payments or open so many other accounts that fewer than 1,000 users remain to hide you. Proofs and records on hashes alone survive it. A trusted setup is rated by the limit Check.',
      `We make one exception and treat the BN254 curve as broken, since the Ethereum Foundation [advises](${BN254_ADVISORY.url}) treating it as insecure. A protection that rests only on proofs over it is red under Codebreaker.`,
      heading(4, 'Crowd'),
      'The crowd is the number of separate users who could have made the same payment of 0.1 ETH or 200 dollars. If the app hides the recipient, it is the number who could own the address. Their payment or address must look like yours in token, fee and wallet format. Fake deposits and users who took at least 90% of their deposit back do not count. If the chain splits a pool, we count the part that a new deposit joins. In a vote, you hide among the voters whose choice the result does not give away. A result with at least 90% on one side counts like a unanimous one.',
      'An address counts as one user unless the chain ties several together, for example by the personal wallet that first funded them. If the chain shows only payments or one-time addresses, every ten count as one user.',
      'A small crowd counts once: under Servers if only a server can see it, otherwise under Public. Against a party that picks your crowd, we count one user, since it can leave you alone in it. A future break is counted apart.',
    ]),

    referenceApp: joinBlocks([
      // A raw heading, since markdown headings render without an id to link.
      `<h2 id="${PRIVACY_REFERENCE_APP_ANCHOR}">Reference app</h2>`,
      'We rate the released app that reveals the least while completing the action. Without a privacy promise, we rate the one most people use.',
      'The first label says how the app reaches you.',
      bulletList(
        Object.values(DELIVERY.kinds).map(
          (kind) => `**${kind.label}**: ${kind.description}`,
        ),
      ),
      'The second says how it relates to public source.',
      bulletList(
        Object.values(DELIVERY.sources).map(
          (source) => `**${source.label}**: ${source.description}`,
        ),
      ),
      `A pinned, reproducible app is shown as a **${VERIFIED_BUILD.label}**. It is green if only you can update it, and red if its maker can do so without you. Public source alone keeps a hosted app red. A release that no one can rebuild stays red.`,
    ]),

    categories: joinBlocks([
      heading(2, 'Categories'),
      'A category describes how a protocol hides data. A project keeps its category even if it fails its promise.',
    ]),

    columns: joinBlocks([
      heading(2, 'Summary table'),
      'The [privacy summary](/privacy/summary) groups projects by privacy goal. Projects with the fewest red slices come first, then the fewest yellow ones. The ratings behind the slices break ties.',
      `The anonymity set column counts the last ${ANONYMITY_SET_WINDOW_DAYS} days. The Public rating counts every user who could have made the payment.`,
      '<h3 id="trusted-setup">Trusted setup</h3>',
      `We use the ${TRUSTED_SETUP_FRAMEWORK_LINK}.`,
    ]),

    // A raw heading, since markdown headings render without an id to link.
    ipHidingRoutes: joinBlocks([
      `<h2 id="${PRIVACY_IP_HIDING_ROUTES_ANCHOR}">IP-hiding routes</h2>`,
      'An IP-hiding route keeps your IP address from the services an app contacts. The entry sees your IP address and the exit sees the destination. We check each route against three conditions.',
      bulletList([
        "It carries all of the app's traffic, and no identifier tells the exit that two connections share a user.",
        'At each location we test, no single operator or hosting company controls both ends of more than 1% of connections.',
        "Its client's source and node list are public.",
      ]),
      'We call a route decentralised if no two operators or hosting companies together control both ends of more than 10% of connections.',
      // A raw heading, since markdown headings render without an id to link.
      `<h3 id="${PRIVACY_ROUTES_ANCHOR}">Routes</h3>`,
      `These routes pass our [checks](#${PRIVACY_IP_HIDING_ROUTES_ANCHOR}), including decentralisation.`,
      toolList('route'),
      heading(2, 'Tools'),
      toolList('tool'),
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

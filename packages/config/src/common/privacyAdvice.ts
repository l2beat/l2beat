import {
  PRIVACY_TOOLS,
  type PrivacyTool,
  type PrivacyToolId,
} from './privacyTools'

export const PRIVACY_METHODOLOGY_URL = '/publications/privacy-methodology'

/**
 * Anchors in the methodology, rendered by the frontend. Steps link only the
 * list of routes and the tool entries: the project page links the How to stay
 * private section once.
 */
export const ADVICE_ANCHORS = {
  routes: 'routes',
} as const

/** A markdown link into the methodology, for a step's IP-hiding route. */
export function adviceLink(text: string, anchor: keyof typeof ADVICE_ANCHORS) {
  return `[${text}](${PRIVACY_METHODOLOGY_URL}#${ADVICE_ANCHORS[anchor]})`
}
/**
 * Markdown link from a step to a tool's methodology entry, which holds its
 * download. `text` defaults to the tool's first name and must contain one of
 * its names, e.g. "local Ethereum node".
 */
export function toolLink(id: PrivacyToolId, text?: string) {
  const tool: PrivacyTool = PRIVACY_TOOLS[id]
  return `[${text ?? tool.names[0]}](${PRIVACY_METHODOLOGY_URL}#${tool.anchor})`
}

/**
 * Imperative sentences for `advice` steps, one per habit the methodology
 * explains. A step prints one unchanged or writes its own sentence.
 */
export const ADVICE_SNIPPETS = {
  /** Pools. `relayer` is the project's word for it. */
  relayer: (relayer: string) =>
    `Use a ${relayer} for the exit. No wallet of yours then pays gas for the receiving address.`,
  commonAmounts:
    'Split your total into common amounts such as 0.1 ETH or 200 dollars.',
  /** Set `randomWait` on its step, so the page draws the time. */
  wait: 'Draw a random time and withdraw then, since a quick exit points to your deposit. If few others have used the pool by then, draw again.',
  freshAddress:
    'Use a fresh address each time and spend from it with a separate wallet.',
  /** Hosted web apps that work in Tor Browser. */
  torBrowser: `Open the app in ${toolLink('torBrowser')}.`,
  /** Native apps and anything else Tor Browser cannot run. */
  ipHidingRoute: (app: string) =>
    `Run ${app} with all traffic through an ${adviceLink('IP-hiding route', 'routes')}.`,
} as const

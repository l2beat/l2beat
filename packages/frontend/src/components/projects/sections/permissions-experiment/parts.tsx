import { createContext, Fragment, type ReactNode, useContext } from 'react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { linkVariants } from '~/components/link/CustomLink'
import { HighlightableLink } from '~/components/link/highlightable/HighlightableLink'
import { Markdown } from '~/components/markdown/Markdown'
import { ShieldIcon } from '~/icons/Shield'
import { UnverifiedIcon } from '~/icons/Unverified'
import { cn } from '~/utils/cn'
import type { TechnologyContract } from '../ContractEntry'
import { PastUpgradesDialog } from '../PastUpgradesDialog'
import { splitUsedInProjects } from '../permissions/splitUsedInProjects'
import { UpgradeConsiderations } from '../permissions/UpgradeConsiderations'
import { UsedInProjectEntry } from '../permissions/UsedInProject'
import { ReferenceList } from '../ReferenceList'
import { ESCROW_ALL_TOKENS_INCLUDED } from '../sectionCopy'
import { useEntityHref } from './linkIndex'
import {
  delaySeconds,
  type ParsedDescription,
  parseDiscoveryDescription,
  shortDelay,
} from './parseDiscoveryDescription'

export type EntryKind = 'permission' | 'contract'

export interface ChainLinkData {
  href?: string
  icon: string
}

/* ---------- small atoms ---------- */

/** The entry whose details are rendered, to catch links to itself. */
export const SelfEntryContext = createContext<
  { id: string; href?: string } | undefined
>(undefined)

/** Names up to this long never wrap; longer ones break between words. */
const UNBREAKABLE_NAME_LENGTH = 24

export function EntityLink({
  name,
  prefer,
  className,
  breakable,
}: {
  name: string
  prefer: 'contract' | 'actor'
  className?: string
  /** Offer word breaks even for a short name (e.g. before a "+N" count). */
  breakable?: boolean
}) {
  const resolved = useEntityHref(name, prefer)
  const self = useContext(SelfEntryContext)
  // A target that resolves to the row it's shown in ("can upgrade itself")
  // links to its explorer page instead of looping back.
  const href = self && resolved === `#${self.id}` ? self.href : resolved
  // Chrome breaks at an explicit <wbr> even under `nowrap`, so a short name
  // gets no break points at all: "Relayer / Registry" reads as two names.
  const short = !breakable && name.length <= UNBREAKABLE_NAME_LENGTH
  const text = short ? name : <BreakableName name={name} />
  const classes = cn(short && 'whitespace-nowrap', className)
  if (!href) return <span className={classes}>{text}</span>
  return (
    <a href={href} className={cn(linkVariants(), classes)}>
      {text}
    </a>
  )
}

/**
 * Contract names are long CamelCase words ("SecurityCouncilMemberElection
 * Governor"). Offer line breaks at word boundaries so a narrow cell wraps
 * between words, not mid-word.
 */
export function BreakableName({ name }: { name: string }) {
  // A part of two letters or fewer stays with its neighbour: a tail like
  // "…ProverHost / Io" with the word before, a prefix like "L2 / Timelock"
  // with the word after.
  const parts = name
    // Also after spaces: under `nowrap` only an explicit <wbr> breaks, so a
    // multi-word name ("Arbitrum Security Council") needs one there too.
    .split(/(?<=[a-z0-9])(?=[A-Z])|(?<=_)|(?<= )/)
    .reduce<string[]>((acc, part) => {
      const previous = acc.at(-1)
      if (
        previous !== undefined &&
        (part.length <= 2 || (acc.length === 1 && previous.length <= 2))
      ) {
        acc[acc.length - 1] = previous + part
      } else {
        acc.push(part)
      }
      return acc
    }, [])
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <wbr />}
          {part}
        </Fragment>
      ))}
    </>
  )
}

export function LinkedNames({
  names,
  prefer,
}: {
  names: string[]
  prefer: 'contract' | 'actor'
}) {
  return (
    <>
      {names.map((name, i) => (
        <Fragment key={`${name}-${i}`}>
          {/* Each name moves to the next line whole, with its comma; it
              breaks between its words only when wider than the line. */}
          <span className="inline-block max-w-full">
            <EntityLink name={name} prefer={prefer} />
            {i < names.length - 1 && ','}
          </span>
          {i < names.length - 1 && ' '}
        </Fragment>
      ))}
    </>
  )
}

/** "no delay" reads as a warning only by the words; no sentiment colour. */
export function DelayTag({ delay }: { delay: string }) {
  const text = shortDelay(delay)
  return (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded bg-surface-secondary px-1.5 py-px font-semibold text-label-value-12 text-primary uppercase">
      {text}
    </span>
  )
}

/** "UpgradeExecutor → ArbitrumProxyAdmin with 3d delay" with linked hops. */
export function ViaPath({
  via,
  prefix = 'via',
}: {
  via: string
  prefix?: string
}) {
  const hops = via.split(' → ')
  // An arrow leads the hop it points to (no-break space after it), so a
  // wrapped route never ends a line with "→". "via … →" keeps its pieces.
  const leadingArrow = prefix.endsWith('→')
  const words = (leadingArrow ? prefix.slice(0, -1).trim() : prefix)
    .split(' ')
    .join('\u00a0')
  return (
    <span className="text-paragraph-13 text-secondary">
      {words}
      {/* "via" never ends a line: it's bound to the first hop. */}
      {leadingArrow ? '\u00a0→\u00a0' : '\u00a0'}
      {hops.map((hop, i) => {
        if (hop.startsWith('- acting directly')) {
          return <span key={i}>{hop.slice(2)}</span>
        }
        const match = hop.match(/^(.*?)( with .*)?$/)
        const name = match?.[1] ?? hop
        const rest = match?.[2]
        return (
          <Fragment key={i}>
            {/* A hop and its "with 3d delay" move as one unit. */}
            <span className="whitespace-nowrap">
              <EntityLink name={name} prefer="actor" />
              {rest && <span>{rest}</span>}
            </span>
            {i < hops.length - 1 && ' →\u00a0'}
          </Fragment>
        )
      })}
    </span>
  )
}

export function KindBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded border border-divider px-1.5 py-px font-semibold text-label-value-12 text-primary uppercase">
      {children}
    </span>
  )
}

export function accountKind(
  entry: TechnologyContract,
  parsed: ParsedDescription,
): string {
  if (parsed.threshold) return `Multisig ${parsed.threshold}`
  const types = entry.accountTypes ?? []
  if (types.length > 1) {
    // Same "×N" form as the grouped-contract badge; "5 EOAS" in caps reads
    // as a word.
    return types.every((t) => t === 'EOA')
      ? `EOA ×${types.length}`
      : `Account ×${types.length}`
  }
  if (types[0] === 'EOA') return 'EOA'
  if (entry.participants && entry.participants.length > 0) return 'Multisig'
  // Custom multisigs ("a custom multisig with n/2+1 threshold") have no Safe
  // threshold to read, but are still not plain contracts.
  if (/multisig/i.test(`${entry.name} ${parsed.prose}`)) return 'Multisig'
  return 'Contract'
}

export function StatusMarks({ entry }: { entry: TechnologyContract }) {
  const unverified = entry.addresses.some(
    (a) => a.verificationStatus === 'unverified',
  )
  return (
    <>
      {unverified && (
        <span className="inline-flex items-center gap-1 rounded bg-negative/15 px-1.5 py-px font-semibold text-label-value-12 text-negative uppercase">
          <UnverifiedIcon className="size-3.5 fill-current" />
          Unverified
        </span>
      )}
      {entry.impactfulChange && (
        <Tooltip>
          <TooltipTrigger className="inline-flex items-center gap-1 rounded bg-yellow-700/20 px-1.5 py-px font-semibold text-label-value-12 text-primary uppercase">
            <ShieldIcon className="size-3.5 fill-icon-warning" />
            Changed
          </TooltipTrigger>
          <TooltipContent>
            Changed since our last review. We are reviewing it.
          </TooltipContent>
        </Tooltip>
      )}
    </>
  )
}

export function ChainHeader({
  chain,
  link,
  count,
}: {
  chain: string
  link?: ChainLinkData
  count: string
}) {
  const label = (
    <span className="flex items-center gap-2">
      {link && (
        <img
          src={link.icon}
          alt=""
          className="size-5 rounded-full"
          width={20}
          height={20}
        />
      )}
      {chain}
    </span>
  )
  return (
    <div className="flex items-center gap-3">
      <h3 className="shrink-0 whitespace-pre font-semibold text-heading-16 md:text-heading-18">
        {link?.href ? (
          <a href={link.href} className={linkVariants()}>
            {label}
          </a>
        ) : (
          label
        )}
      </h3>
      <span className="shrink-0 whitespace-nowrap font-medium text-label-value-13 text-primary uppercase">
        {count}
      </span>
      <div className="w-full border-divider border-b" />
    </div>
  )
}

/* ---------- entry header ---------- */

export function EntryName({ entry }: { entry: TechnologyContract }) {
  return (
    <strong
      id={entry.id}
      // The 100% line height of text-label-value-16 stacks wrapped names
      // with no leading; names wrap on most phone rows.
      className="word-break-word relative scroll-mt-section-nav font-semibold text-label-value-16 leading-[1.2]"
    >
      {entry.additionalAnchorIds?.map((anchorId) => (
        <span
          key={anchorId}
          id={anchorId}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 size-px scroll-mt-section-nav"
        />
      ))}
      <BreakableName name={entry.name} />
    </strong>
  )
}

export function AddressLinks({ entry }: { entry: TechnologyContract }) {
  const all = [...entry.addresses, ...entry.admins]
  return (
    <>
      {all.map((address, i) => (
        <HighlightableLink
          key={i}
          id={address.anchorId}
          variant={
            address.verificationStatus === 'unverified' ? 'danger' : undefined
          }
          href={address.href}
          address={address.address}
          className="scroll-mt-section-nav text-label-value-14"
        >
          {address.name}
        </HighlightableLink>
      ))}
    </>
  )
}

export function EntryHeader({
  entry,
  kind,
  parsed,
}: {
  entry: TechnologyContract
  kind: EntryKind
  parsed: ParsedDescription
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
      <EntryName entry={entry} />
      {kind === 'permission' && (
        <KindBadge>{accountKind(entry, parsed)}</KindBadge>
      )}
      {entry.escrow && (
        <span className="rounded bg-brand px-1.5 py-px font-semibold text-label-value-12 text-white uppercase">
          {entry.escrow.isCustom ? 'Custom escrow' : 'Escrow'}
        </span>
      )}
      {entry.groupCount && entry.groupCount > 1 ? (
        <KindBadge>{entry.groupCount} instances</KindBadge>
      ) : null}
      <StatusMarks entry={entry} />
      <span className="flex flex-wrap items-center gap-x-2">
        <AddressLinks entry={entry} />
      </span>
    </div>
  )
}

/* ---------- entry body ---------- */

function Row({
  label,
  children,
  className,
}: {
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'grid gap-x-4 gap-y-1 border-divider border-t py-2.5 first:border-t-0 md:grid-cols-[140px_minmax(0,1fr)]',
        className,
      )}
    >
      <div className="pt-0.5 font-semibold text-label-value-12 text-primary uppercase max-md:mb-1.5">
        {label}
      </div>
      <div className="min-w-0 text-paragraph-15">{children}</div>
    </div>
  )
}

/** Groups the targets of one "Can upgrade" delay by the path they go through. */
function groupByVia(targets: { name: string; via?: string }[]) {
  const groups = new Map<string, string[]>()
  for (const t of targets) {
    const key = t.via ?? ''
    groups.set(key, [...(groups.get(key) ?? []), t.name])
  }
  return [...groups.entries()]
}

/**
 * The hops every path of a group starts with. Long governance chains repeat
 * the same five hops for each target group, so they are shown once.
 */
function sharedHops(vias: string[]): string[] {
  const split = vias.map((v) => v.split(' → '))
  const first = split[0] ?? []
  let n = 0
  while (n < first.length && split.every((hops) => hops[n] === first[n])) n++
  // Keep at least one hop per group, so each group still says where it goes.
  return first.slice(
    0,
    Math.min(n, Math.min(...split.map((h) => h.length)) - 1),
  )
}

export function UpgradeRows({ parsed }: { parsed: ParsedDescription }) {
  if (parsed.upgrades.length === 0) return null
  return (
    <Row label="Can upgrade">
      <div className="space-y-3">
        {parsed.upgrades.map((group, i) => {
          const byVia = groupByVia(group.targets)
          const vias = byVia.map(([via]) => via).filter((v) => v !== '')
          const shared =
            byVia.length > 1 && vias.length === byVia.length
              ? sharedHops(vias)
              : []
          return (
            <div key={i} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <DelayTag delay={group.delay} />
                {shared.length > 0 && (
                  <ViaPath via={shared.join(' → ')} prefix="Via" />
                )}
              </div>
              <ul className="space-y-1.5">
                {byVia.map(([via, names]) => {
                  const rest = via.split(' → ').slice(shared.length).join(' → ')
                  return (
                    <li key={via}>
                      <LinkedNames names={names} prefer="contract" />
                      {rest && (
                        <>
                          {' '}
                          <ViaPath
                            via={rest}
                            prefix={shared.length > 0 ? 'via … →' : 'via'}
                          />
                        </>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>
    </Row>
  )
}

/** The hops every path starts with; may be the whole path. */
function commonHops(vias: string[]): string[] {
  const split = vias.map((v) => v.split(' → '))
  const first = split[0] ?? []
  let n = 0
  while (n < first.length && split.every((hops) => hops[n] === first[n])) n++
  return first.slice(0, n)
}

export function InteractRows({ parsed }: { parsed: ParsedDescription }) {
  if (parsed.interacts.length === 0) return null
  const vias = parsed.interacts.flatMap((g) => g.actions.map((a) => a.via))
  const routed = vias.filter((v): v is string => v !== undefined)
  // One governance path usually gates most actions: say it once. Actions
  // that don't go through it say "directly".
  const shared = routed.length > 1 ? commonHops(routed) : []
  const sharedPath = shared.join(' → ')
  const everyRouted = routed.length === vias.length
  const allSame = shared.length > 0 && vias.every((v) => v === sharedPath)
  const restOf = (via: string | undefined) =>
    via?.split(' → ').slice(shared.length).join(' → ') ?? ''
  return (
    <Row label="Can act on">
      {shared.length > 0 && (
        <p className="mb-1.5">
          <ViaPath via={sharedPath} prefix={everyRouted ? 'All via' : 'Via'} />
        </p>
      )}
      <div className="space-y-2">
        {parsed.interacts.map((group) => (
          <div key={group.target}>
            <EntityLink
              name={group.target}
              prefer="contract"
              className="font-semibold"
            />
            <ul className="mt-0.5 space-y-0.5">
              {group.actions.map((action, i) => (
                <li key={i} className="relative pl-3.5">
                  <span className="absolute top-[0.6em] left-0.5 size-1 rounded-full bg-current" />
                  {/* ::first-letter needs a block, so capitalise here. */}
                  {/* Markdown runs the glossary linker, as main does. */}
                  <Markdown inline>
                    {action.text.charAt(0).toUpperCase() + action.text.slice(1)}
                  </Markdown>
                  {action.delay && (
                    <>
                      {' '}
                      <DelayTag delay={action.delay} />
                    </>
                  )}
                  {shared.length > 0 && action.via === undefined && (
                    <span className="text-label-value-13 text-secondary">
                      {' '}
                      directly
                    </span>
                  )}
                  {shared.length > 0 &&
                    !allSame &&
                    action.via === sharedPath && (
                      <span className="text-label-value-13 text-secondary">
                        {' '}
                        via the route above
                      </span>
                    )}
                  {restOf(action.via) !== '' && (
                    <>
                      {' '}
                      <ViaPath
                        via={restOf(action.via)}
                        prefix={shared.length > 0 ? 'via … →' : 'via'}
                      />
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Row>
  )
}

export function RolesTable({
  parsed,
  entry,
}: {
  parsed: ParsedDescription
  entry: TechnologyContract
}) {
  if (parsed.roles.length === 0) return null
  const hasUltimate = parsed.roles.some((r) => r.ultimately.length > 0)
  return (
    <Row label="Roles">
      {/* On phones "Ultimately" becomes a second line under Held by, so
          the sub-table never needs its own sideways scroll. */}
      <div>
        <table
          aria-label={`Roles of ${entry.name}`}
          className="w-full text-left text-paragraph-15"
        >
          <thead>
            <tr className="border-divider border-b">
              <th className="w-2/5 pr-3 pb-1 font-semibold text-label-value-12 uppercase md:w-1/4">
                Role
              </th>
              <th
                className={cn(
                  'pr-3 pb-1 font-semibold text-label-value-12 uppercase max-md:pr-0',
                  hasUltimate && 'md:min-w-[168px]',
                )}
              >
                Held by
              </th>
              {hasUltimate && (
                <th className="pb-1 font-semibold text-label-value-12 uppercase max-md:hidden">
                  Ultimately
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {parsed.roles.map((role) => (
              <tr
                key={role.role}
                className="border-divider border-b last:border-0"
              >
                {/* Top-aligned: the name units are inline-blocks, whose
                    baseline is their last line. */}
                <td className="py-1 pr-3 align-top font-mono text-label-value-14 leading-snug">
                  {role.role.length > 24 ? (
                    <BreakableName name={role.role} />
                  ) : (
                    role.role
                  )}
                </td>
                {/* Held by is the last visible column on phones. */}
                <td className="py-1 pr-3 align-top leading-snug max-md:pr-0">
                  <LinkedNames names={role.holders} prefer="actor" />
                  {role.ultimately.length > 0 && (
                    <span className="block text-paragraph-14 md:hidden">
                      ultimately{' '}
                      <LinkedNames names={role.ultimately} prefer="actor" />
                    </span>
                  )}
                </td>
                {hasUltimate && (
                  <td className="py-1 align-top leading-snug max-md:hidden">
                    <LinkedNames names={role.ultimately} prefer="actor" />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Row>
  )
}

export function UpgradeableByRow({ entry }: { entry: TechnologyContract }) {
  // One upgrader is said in full by the row's own cell; the panel lists
  // them only when the cell had to count some ("+2").
  if (entry.upgradeableBy?.length === 1) return null
  if (!entry.upgradeableBy || entry.upgradeableBy.length === 0) {
    if (!entry.proxy) return null
    // Opening the row is how a reader asks "who can upgrade this?": say
    // what we know instead of leaving the question out.
    // State what discovery recorded, never what it implies.
    const admin = entry.admins.find((a) => !/^0x0+$/i.test(a.address))
    const emptySlot =
      !admin && entry.admins.some((a) => /^0x0+$/i.test(a.address))
    return (
      <Row label="Upgradeable by">
        Upgradeable. Discovery did not identify who can upgrade it.
        {admin && (
          <>
            {' '}
            Admin:{' '}
            <HighlightableLink href={admin.href} address={admin.address}>
              {admin.address.slice(0, 6)}…{admin.address.slice(-4)}
            </HighlightableLink>
          </>
        )}
        {emptySlot && ' Discovery recorded a zero admin address.'}
      </Row>
    )
  }
  return (
    <Row label="Upgradeable by">
      <ul className="space-y-1">
        {[...entry.upgradeableBy]
          .sort((a, b) => delaySeconds(a.delay) - delaySeconds(b.delay))
          .map((u) => (
            <li key={u.name} className="flex flex-wrap items-baseline gap-x-2">
              {/* A shared track, so the names line up after mixed tags. */}
              <span className="min-w-[72px]">
                <DelayTag delay={u.delay} />
              </span>
              {u.unreachable ? (
                <span>{u.name}</span>
              ) : (
                <EntityLink name={u.name} prefer="actor" />
              )}
            </li>
          ))}
      </ul>
    </Row>
  )
}

export function EntryBody({
  entry,
  kind,
  parsed,
  showProse = true,
}: {
  entry: TechnologyContract
  kind: EntryKind
  parsed: ParsedDescription
  showProse?: boolean
}) {
  const { proxies, implementations, permissions } = splitUsedInProjects(
    entry.usedInProjects ?? [],
  )
  return (
    <SelfEntryContext.Provider
      value={{ id: entry.id, href: entry.addresses[0]?.href }}
    >
      <div>
        {showProse && parsed.prose && (
          <Markdown className="word-break-word mb-1 text-paragraph-15 md:text-paragraph-16 [&>ul>li+li]:mt-1">
            {parsed.prose}
          </Markdown>
        )}
        <div>
          {kind === 'contract' && <UpgradeableByRow entry={entry} />}
          {entry.upgradeDelay && (
            <Row label="Upgrade delay">{entry.upgradeDelay}</Row>
          )}
          {kind === 'contract' && <RolesTable parsed={parsed} entry={entry} />}
          {entry.escrow && <EscrowRow entry={entry} />}
          <UpgradeRows parsed={parsed} />
          <InteractRows parsed={parsed} />
          {kind === 'permission' && (
            <RolesTable parsed={parsed} entry={entry} />
          )}
          {parsed.memberOf.length > 0 && (
            <Row label="Member of">
              <LinkedNames names={parsed.memberOf} prefer="actor" />
            </Row>
          )}
          {entry.participants && entry.participants.length > 0 && (
            <Row label={`Signers (${entry.participants.length})`}>
              <span className="flex flex-wrap gap-x-2 gap-y-0.5">
                {entry.participants.map((p, i, all) => (
                  <SignerLink
                    key={i}
                    name={p.name}
                    address={p.address}
                    explorerHref={p.href}
                    separator={i < all.length - 1}
                  >
                    <HighlightableLink
                      key={i}
                      href={p.href}
                      address={p.address}
                      className="text-label-value-14"
                    >
                      {p.name}
                    </HighlightableLink>
                  </SignerLink>
                ))}
              </span>
            </Row>
          )}
          {(proxies.length > 0 ||
            implementations.length > 0 ||
            permissions.length > 0) && (
            <Row label="Also used in">
              <div className="[&>div]:mt-0 [&>div]:text-paragraph-15">
                {proxies.length > 0 && (
                  <UsedInProjectEntry label="Proxy" implementations={proxies} />
                )}
                {implementations.length > 0 && (
                  <UsedInProjectEntry
                    label="Implementation"
                    implementations={implementations}
                  />
                )}
                {permissions.length > 0 && (
                  <UsedInProjectEntry
                    label="As"
                    implementations={permissions}
                  />
                )}
              </div>
            </Row>
          )}
        </div>
        {entry.pastUpgrades?.upgrades &&
          entry.pastUpgrades.upgrades.length > 0 && (
            <PastUpgradesDialog pastUpgrades={entry.pastUpgrades} />
          )}
        {entry.upgradeConsiderations && (
          <UpgradeConsiderations>
            {entry.upgradeConsiderations}
          </UpgradeConsiderations>
        )}
        {entry.references.length > 0 && (
          <ReferenceList references={entry.references} tight />
        )}
      </div>
    </SelfEntryContext.Provider>
  )
}

/** A signer listed in Permissions links there; others go to the explorer. */
function SignerLink({
  name,
  address,
  explorerHref,
  separator,
  children,
}: {
  name: string
  address: string
  explorerHref: string
  separator: boolean
  children: ReactNode
}) {
  const href = useEntityHref(name, 'actor')
  return (
    // Name and address wrap independently; each stays whole.
    <span className="inline-block min-w-0 max-w-full">
      {href ? (
        <>
          <a href={href} className={cn(linkVariants(), 'text-label-value-14')}>
            <BreakableName name={name} />
          </a>{' '}
          {/* The row already names the signer; the panel adds where it is. */}
          <span className="whitespace-nowrap">
            (
            <HighlightableLink
              href={explorerHref}
              address={address}
              className="text-label-value-14"
            >
              {address.slice(0, 6)}…{address.slice(-4)}
            </HighlightableLink>
            ){separator && ','}
          </span>
        </>
      ) : (
        <span className="whitespace-nowrap">
          {children}
          {separator && ','}
        </span>
      )}
    </span>
  )
}

function EscrowRow({ entry }: { entry: TechnologyContract }) {
  const escrow = entry.escrow
  if (!escrow) return null
  const wildcard = escrow.tokens === '*'
  // When the row's Tokens cell already shows every token, the panel only
  // repeats it, except where that cell is scrolled off screen.
  // The cell writes symbols only up to two tokens; above that it's icons.
  const cellShowsAll = !wildcard && escrow.tokenIcons.length <= 2
  return (
    <Row
      label="Tokens"
      className={cellShowsAll ? '@min-[828px]/table:hidden' : undefined}
    >
      {/* '*' is a TVS setting: every supported token in the escrow counts.
          The pills are the ones tracked today. */}
      {wildcard && escrow.tokenIcons.length > 0 && (
        <p className="mb-1.5 text-paragraph-14">
          {ESCROW_ALL_TOKENS_INCLUDED} ({escrow.tokenIcons.length} tracked now)
        </p>
      )}
      {escrow.tokenIcons.length === 0 ? (
        escrow.tokens === '*' ? (
          'All supported; none tracked'
        ) : (
          'None tracked'
        )
      ) : (
        <span className="flex flex-wrap gap-1.5">
          {escrow.tokenIcons.map((token) => {
            const content = (
              <>
                <img
                  src={token.iconUrl}
                  alt=""
                  className="size-4 rounded-full"
                  width={16}
                  height={16}
                />
                {token.symbol}
              </>
            )
            const pill =
              'inline-flex items-center gap-1 rounded-full border border-divider py-0.5 pr-2 pl-0.5 font-medium text-label-value-13'
            return token.href ? (
              <a
                key={token.symbol}
                href={token.href}
                className={cn(pill, 'text-link hover:border-link')}
              >
                {content}
              </a>
            ) : (
              <span key={token.symbol} className={pill}>
                {content}
              </span>
            )
          })}
        </span>
      )}
    </Row>
  )
}

export function useParsed(entry: TechnologyContract) {
  return parseDiscoveryDescription(entry.description)
}

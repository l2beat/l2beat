import { type CSSProperties, Fragment, type ReactNode } from 'react'
import { HighlightableLink } from '~/components/link/highlightable/HighlightableLink'
import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import type {
  TechnologyContract,
  TechnologyContractAddress,
} from '../ContractEntry'
import { useEntityHref } from './linkIndex'
import {
  delaySeconds,
  type ParsedDescription,
  parseDiscoveryDescription,
} from './parseDiscoveryDescription'
import {
  accountKind,
  BreakableName,
  DelayTag,
  EntityLink,
  EntryBody,
  EntryName,
  KindBadge,
  StatusMarks,
} from './parts'

interface Parsed {
  entry: TechnologyContract
  parsed: ParsedDescription
}

interface Cell {
  node: ReactNode
  /** Columns this cell spans. */
  span?: number
  /** Screen-reader label, when the column headers don't describe it. */
  label?: string
  className?: string
}

const MAX_INLINE = 3

/* ---------- Permissions ---------- */

// Phones get a narrower first column, with the type badge under the name,
// so Can upgrade starts on screen.
const PERMISSION_COLUMNS = {
  sm: '160px 160px minmax(190px,1fr) 12px',
  minSm: 562,
  md: 'minmax(220px,1.1fr) minmax(240px,1.6fr) minmax(200px,1.25fr) 12px',
}
const PERMISSION_HEADERS: Header[] = ['Name', 'Can upgrade', 'Can act on']

export function PermissionsTable({
  chain,
  roles,
  actors,
}: {
  chain: string
  roles: TechnologyContract[]
  actors: TechnologyContract[]
}) {
  const groups = [
    { label: 'Roles', entries: withParsed(roles) },
    { label: 'Actors', entries: withParsed(actors) },
  ].filter((g) => g.entries.length > 0)
  const showGroupLabels = groups.length > 1

  return (
    <TableShell
      label={`Permissions on ${chain}`}
      columns={PERMISSION_COLUMNS}
      headers={PERMISSION_HEADERS}
    >
      {groups.map((group) => (
        <Fragment key={group.label}>
          {showGroupLabels && <GroupRow>{group.label}</GroupRow>}
          {group.entries.map(({ entry, parsed }) => (
            <TableRow
              key={entry.id}
              columns={PERMISSION_COLUMNS}
              headers={PERMISSION_HEADERS}
              cells={[
                {
                  node: (
                    <NameCell entry={entry} kind={accountKind(entry, parsed)} />
                  ),
                },
                ...powerCells(entry, parsed),
              ]}
              body={
                <RowDetails entry={entry} kind="permission" parsed={parsed} />
              }
            />
          ))}
        </Fragment>
      ))}
    </TableShell>
  )
}

/**
 * Can upgrade + Can act on. A permission whose power discovery doesn't
 * model (a validator set, a custom multisig) would read "– –", as if it could
 * do nothing; its description's first sentence says what it does instead.
 */
function powerCells(
  entry: TechnologyContract,
  parsed: ParsedDescription,
): Cell[] {
  const hasModelled =
    parsed.upgrades.length > 0 ||
    parsed.interacts.length > 0 ||
    parsed.memberOf.length > 0
  const summary = firstSentence(parsed.prose)
  if (!hasModelled && summary) {
    return [
      {
        span: 2,
        // Labelled, so it isn't read as a Can upgrade value.
        label: 'Purpose',
        node: (
          // On phones the cell spans past the screen edge: keep the text
          // to the visible width after Name.
          // Hidden once the row is open: the panel starts with the full text.
          <p className="line-clamp-2 text-label-value-14 leading-snug group-open:hidden max-md:line-clamp-3 max-md:w-[calc(100vw-13rem)]">
            <SpanLabel>Purpose</SpanLabel>
            {summary}
          </p>
        ),
      },
    ]
  }
  // A multisig with no powers of its own is still controlled by someone:
  // name its signers instead of two dashes.
  const signers = entry.participants ?? []
  if (!hasModelled && signers.length > 0) {
    return [
      {
        span: 2,
        label: 'Signers',
        node: (
          <p className="text-label-value-14 leading-snug max-md:w-[calc(100vw-13rem)]">
            <SpanLabel>Signers</SpanLabel>
            <SignerLinks signers={signers} />
          </p>
        ),
      },
    ]
  }
  return [
    { node: <UpgradesCell parsed={parsed} /> },
    { node: <ActsOnCell parsed={parsed} /> },
  ]
}

function UpgradesCell({ parsed }: { parsed: ParsedDescription }) {
  if (parsed.upgrades.length === 0) return <Empty />
  return (
    <div className="space-y-1">
      {parsed.upgrades.map((g, i) => (
        <div
          key={i}
          className="flex @max-[828px]/table:flex-col items-start @min-[828px]/table:items-baseline @min-[828px]/table:gap-1.5 gap-1"
        >
          <DelayTag delay={g.delay} />
          <span className="min-w-0 leading-snug">
            <TruncatedLinks
              names={g.targets.map((t) => t.name)}
              prefer="contract"
            />
          </span>
        </div>
      ))}
    </div>
  )
}

function ActsOnCell({ parsed }: { parsed: ParsedDescription }) {
  if (parsed.interacts.length > 0) {
    return (
      <span className="leading-snug">
        <TruncatedLinks
          names={parsed.interacts.map((g) => g.target)}
          prefer="contract"
        />
      </span>
    )
  }
  if (parsed.memberOf.length > 0) {
    return (
      <span className="leading-snug">
        Signer of <TruncatedLinks names={parsed.memberOf} prefer="actor" />
      </span>
    )
  }
  return <Empty />
}

/* ---------- Contracts ---------- */

export function ContractsTable({
  chain,
  contracts,
}: {
  chain: string
  contracts: TechnologyContract[]
}) {
  const entries = withParsed(contracts)
  const hasTokens = contracts.some((c) => c.escrow)
  // From md up every contract table uses one template, so the chain tables
  // of a section line up; without escrows Roles spans the Tokens track.
  // Tokens needs ~142px for four icons and a "+N" chip on one line.
  const md =
    'minmax(210px,240px) minmax(230px,320px) minmax(150px,1fr) minmax(146px,0.8fr) 12px'
  const columns = hasTokens
    ? {
        sm: '160px 160px minmax(120px,0.8fr) minmax(168px,0.8fr) 12px',
        md,
        minSm: 668,
      }
    : { sm: '160px 160px minmax(150px,1fr) 12px', md, minSm: 522 }
  const rolesSpan = hasTokens ? undefined : '@min-[828px]/table:col-span-2'
  const headers: Header[] = hasTokens
    ? ['Contract', 'Upgradeable by', 'Roles', 'Tokens']
    : ['Contract', 'Upgradeable by', { label: 'Roles', className: rolesSpan }]

  return (
    <TableShell
      label={`Smart contracts on ${chain}`}
      columns={columns}
      headers={headers}
    >
      {entries.map(({ entry, parsed }) => (
        <TableRow
          key={entry.id}
          columns={columns}
          headers={headers}
          cells={[
            { node: <NameCell entry={entry} /> },
            { node: <UpgradeableByCell entry={entry} /> },
            { node: <RolesCell parsed={parsed} />, className: rolesSpan },
            ...(hasTokens ? [{ node: <TokensCell entry={entry} /> }] : []),
          ]}
          body={<RowDetails entry={entry} kind="contract" parsed={parsed} />}
        />
      ))}
    </TableShell>
  )
}

/**
 * The fastest upgrader only: it is the one a user has least time to react to,
 * and the slower governance path is usually the same on every row. The rest
 * are counted and listed in the opened row.
 */
function UpgradeableByCell({ entry }: { entry: TechnologyContract }) {
  const upgraders = entry.upgradeableBy ?? []
  if (upgraders.length === 0) {
    if (entry.immutable) return <span>Immutable</span>
    if (entry.proxy) {
      // A proxy whose upgrader discovery didn't resolve is still
      // upgradeable: never show it like an empty, harmless cell.
      // A zero admin slot names no admin; showing 0x0 would read "nobody".
      const admin = entry.admins.find((a) => !isZeroAddress(a.address))
      return (
        <span className="leading-snug">
          Upgradeable, upgrader not listed
          {admin && (
            <>
              {' '}
              {/* The opened row says this in full, with the admin link. */}
              <span className="whitespace-nowrap group-open:hidden">
                (admin{' '}
                <HighlightableLink
                  href={admin.href}
                  address={admin.address}
                  className="text-label-value-13"
                >
                  {shortAddress(admin.address)}
                </HighlightableLink>
                )
              </span>
            </>
          )}
        </span>
      )
    }
    return <Empty label="No upgrade data" />
  }
  const sorted = [...upgraders].sort(
    (a, b) => delaySeconds(a.delay) - delaySeconds(b.delay),
  )
  const fastestDelay = sorted[0]?.delay ?? ''
  const fastest = sorted.filter((u) => u.delay === fastestDelay)
  const rest = sorted.length - fastest.length
  return (
    <div className="flex @max-[828px]/table:flex-col items-start @min-[828px]/table:items-baseline @min-[828px]/table:gap-1.5 gap-1">
      <DelayTag delay={fastestDelay} />
      <span className="min-w-0 leading-snug">
        {fastest.map((u, i) => {
          const withCount = i === fastest.length - 1 && rest > 0
          const name = u.unreachable ? (
            <span>{u.name}</span>
          ) : (
            <EntityLink name={u.name} prefer="actor" breakable={withCount} />
          )
          return (
            <Fragment key={u.name}>
              {withCount ? (
                // Name and count move as one unit (see TruncatedLinks).
                <span className="inline-block max-w-full whitespace-nowrap">
                  {name}{' '}
                  <MoreCount n={rest} label={`${rest} slower upgraders`} />
                </span>
              ) : (
                name
              )}
              {i < fastest.length - 1 && ', '}
            </Fragment>
          )
        })}
      </span>
    </div>
  )
}

function RolesCell({ parsed }: { parsed: ParsedDescription }) {
  if (parsed.roles.length === 0) return <Empty />
  return (
    // Role identifiers break between their words, like contract names.
    <span className="font-mono text-label-value-13 leading-snug">
      {parsed.roles.map((r, i) => (
        <Fragment key={r.role}>
          {/* A role moves to the next line whole, with its comma, and breaks
              between its words only when it's wider than the cell. */}
          <span className="inline-block max-w-full">
            <BreakableName name={r.role} />
            {i < parsed.roles.length - 1 && (
              // A mono ", " reads as a double space; the comma is in sans.
              <span className="font-roboto">,</span>
            )}
          </span>
          {i < parsed.roles.length - 1 && (
            <span className="font-roboto"> </span>
          )}
        </Fragment>
      ))}
    </span>
  )
}

const MAX_TOKENS = 5
/** Up to this many tokens, the symbol is written next to the icon. */
const MAX_LABELLED_TOKENS = 2

function TokensCell({ entry }: { entry: TechnologyContract }) {
  const escrow = entry.escrow
  if (!escrow) return <Empty />
  if (escrow.tokenIcons.length === 0) {
    return (
      <span>{escrow.tokens === '*' ? 'All supported' : 'None tracked'}</span>
    )
  }
  // With a "+N" chip, one icon fewer keeps the chip on the icons' line.
  const max =
    escrow.tokenIcons.length > MAX_TOKENS ? MAX_TOKENS - 1 : MAX_TOKENS
  const shown = escrow.tokenIcons.slice(0, max)
  const rest = escrow.tokenIcons.length - shown.length
  const labelled = escrow.tokenIcons.length <= MAX_LABELLED_TOKENS
  return (
    <span className="flex flex-col items-start gap-1">
      <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {shown.map((token) => {
          const content = (
            <>
              <img
                src={token.iconUrl}
                alt={labelled ? '' : token.symbol}
                title={token.symbol}
                className="size-5 rounded-full"
                width={20}
                height={20}
              />
              {labelled && (
                <span className="font-medium text-label-value-13">
                  {token.symbol}
                </span>
              )}
            </>
          )
          return token.href ? (
            <a
              key={token.symbol}
              href={token.href}
              className={cn(
                'inline-flex items-center gap-1',
                labelled && 'text-link underline',
              )}
            >
              {content}
            </a>
          ) : (
            <span key={token.symbol} className="inline-flex items-center gap-1">
              {content}
            </span>
          )
        })}
        {rest > 0 && <MoreCount n={rest} label={`${rest} more tokens`} />}
      </span>
      {escrow.tokens === '*' && (
        // '*' is a TVS setting: every supported token in the escrow counts.
        // The icons are the ones tracked today, not a full list of balances.
        <span className="text-label-value-12 leading-snug">
          All supported{DOT_SEPARATOR}
          <span className="whitespace-nowrap">
            {escrow.tokenIcons.length} tracked
          </span>
        </span>
      )}
    </span>
  )
}

/* ---------- shared cells ---------- */

/** A contract's first address is its proxy (or the contract itself). */
function rowAddress(entry: TechnologyContract) {
  // A grouped entry has several equal addresses, so none stands for it.
  const isGroup =
    (entry.groupCount ?? 0) > 1 || (entry.accountTypes?.length ?? 0) > 1
  return isGroup ? undefined : entry.addresses[0]
}

function NameCell({
  entry,
  kind,
}: {
  entry: TechnologyContract
  /** The permission's account type (MULTISIG 9/12, EOA…). */
  kind?: string
}) {
  const address = rowAddress(entry)
  const showKind =
    kind !== undefined &&
    !entry.name.toLowerCase().includes(kind.toLowerCase().replace(/ ×\d+$/, ''))
  return (
    <div className="flex items-start gap-1.5">
      {/* On phones the row's chevron would sit off screen in the last
          column, so it leads the name instead. */}
      <ChevronIcon className="mt-1.5 @min-[828px]/table:hidden size-2.5 shrink-0 fill-current transition-transform group-open:rotate-180" />
      <div className="flex min-w-0 flex-col items-start gap-0.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <EntryName entry={entry} />
          {/* Left out when the name says it ("wstETHEscrow"), like the
              type badge; "Custom escrow" always shows. */}
          {entry.escrow &&
            (entry.escrow.isCustom ||
              !entry.name.toLowerCase().includes('escrow')) && (
              <span className="rounded bg-brand px-1.5 py-px font-semibold text-label-value-12 text-white uppercase">
                {entry.escrow.isCustom ? 'Custom escrow' : 'Escrow'}
              </span>
            )}
          {entry.groupCount && entry.groupCount > 1 ? (
            <KindBadge>×{entry.groupCount}</KindBadge>
          ) : null}
        </div>
        {/* The type badge always sits on the address line, so every row
            has the same shape; it's left out when the name already says it
            ("3 EOAs"). */}
        {(address || showKind) && (
          <div className="flex flex-wrap items-center gap-1.5">
            {showKind && <KindBadge>{kind}</KindBadge>}
            {address && (
              <AddressLink address={address} className="text-label-value-13" />
            )}
          </div>
        )}
        <div className="flex flex-wrap gap-1">
          <StatusMarks entry={entry} />
        </div>
      </div>
    </div>
  )
}

function AddressLink({
  address,
  className,
  label,
}: {
  address: TechnologyContractAddress
  className?: string
  label?: string
}) {
  return (
    <HighlightableLink
      id={address.anchorId}
      href={address.href}
      address={address.address}
      variant={
        address.verificationStatus === 'unverified' ? 'danger' : undefined
      }
      className={cn('scroll-mt-section-nav', className)}
    >
      {label ??
        (address.name.startsWith('0x')
          ? address.name
          : shortAddress(address.address))}
    </HighlightableLink>
  )
}

/**
 * The opened row: the addresses the row doesn't show yet (implementations,
 * admins, every account of a group), then the details.
 */
function RowDetails({
  entry,
  kind,
  parsed,
}: {
  entry: TechnologyContract
  kind: 'permission' | 'contract'
  parsed: ParsedDescription
}) {
  const shown = rowAddress(entry)
  // A zero admin is not an admin (see UpgradeableByCell); an unresolved
  // proxy's admin is linked in its UPGRADEABLE BY line, so not twice.
  const statedAdmin =
    entry.proxy && (entry.upgradeableBy ?? []).length === 0
      ? entry.admins.find((a) => !isZeroAddress(a.address))
      : undefined
  const others = [
    ...entry.addresses,
    ...entry.admins.filter(
      (a) => !isZeroAddress(a.address) && a !== statedAdmin,
    ),
  ].filter((a) => a !== shown)
  return (
    <>
      {others.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-x-3 gap-y-0.5">
          {others.map((address, i) => (
            <AddressLink
              key={i}
              address={address}
              // UPGRADEABLE BY states upgradeability; the label needn't.
              label={address.name.replace(/ \(Upgradable\)$/, '')}
              // A 24px tap target on phones, where these links wrap.
              className="inline-flex items-center text-label-value-14 max-md:min-h-6"
            />
          ))}
        </div>
      )}
      <EntryBody entry={entry} kind={kind} parsed={parsed} />
    </>
  )
}

function TruncatedLinks({
  names,
  prefer,
}: {
  names: string[]
  prefer: 'contract' | 'actor'
}) {
  const shown = names.slice(0, MAX_INLINE)
  return (
    <>
      {shown.map((name, i) => {
        const last = i === shown.length - 1
        const withCount = last && names.length > MAX_INLINE
        // Before a count, the name may break at its words (<wbr> still
        // breaks under nowrap), so only its last word stays with the count.
        const link = (
          <EntityLink name={name} prefer={prefer} breakable={withCount} />
        )
        return (
          <Fragment key={name}>
            {withCount ? (
              // One unit: it moves to the next line whole when it fits there,
              // and breaks at the name's words only when it can't.
              <span className="inline-block max-w-full whitespace-nowrap">
                {link}{' '}
                <MoreCount
                  n={names.length - MAX_INLINE}
                  label={`${names.length - MAX_INLINE} more`}
                />
              </span>
            ) : (
              link
            )}
            {!last && ', '}
          </Fragment>
        )
      })}
    </>
  )
}

/** Not a link: the whole row opens, so this only says there is more. */
function MoreCount({ n, label }: { n: number; label: string }) {
  return (
    <span
      title={`${label}; open the row to see all`}
      className="whitespace-nowrap rounded bg-surface-secondary px-1 font-medium text-label-value-12"
    >
      +{n}
    </span>
  )
}

function Empty({ label = 'None' }: { label?: string }) {
  return (
    <span title={label}>
      <span aria-hidden>–</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

/* ---------- table frame ---------- */

type Columns = {
  sm: string
  md: string
  /** Phone min width: the tracks' minimums, so no empty sideways travel. */
  minSm: number
}
type Header = string | { label: string; className?: string }

function gridStyle(columns: Columns) {
  return {
    '--cols-sm': columns.sm,
    '--cols-md': columns.md,
  } as CSSProperties
}

const GRID =
  // Wide layout once the table itself has room for every column (contract
  // tracks need 828px), not at a viewport breakpoint.
  'grid gap-x-2 @min-[828px]/table:gap-x-4 [grid-template-columns:var(--cols-sm)] @min-[828px]/table:[grid-template-columns:var(--cols-md)]'

function TableShell({
  label,
  columns,
  headers,
  children,
}: {
  label: string
  columns: Columns
  headers: Header[]
  children: ReactNode
}) {
  return (
    <div className="@container/table">
      <p className="mt-3 @min-[828px]/table:hidden text-label-value-13 text-secondary">
        Scroll sideways to see all columns. Tap a row for details.
      </p>
      {/* Runs to the screen edge on phones, like the scrolling diagrams. */}
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="max-md:-mx-4 mt-2 overflow-x-auto focus-visible:outline-2 focus-visible:outline-link max-md:px-4 md:mt-3"
      >
        <div
          className="@min-[828px]/table:min-w-0 min-w-[var(--min-sm)]"
          style={{ '--min-sm': `${columns.minSm}px` } as CSSProperties}
        >
          <div
            aria-hidden
            className={cn(GRID, 'border-divider border-b-2 px-2 pb-2')}
            style={gridStyle(columns)}
          >
            {[...headers, ''].map((h, i) => (
              <div
                key={i}
                className={cn(
                  'font-medium text-[13px] uppercase leading-none',
                  typeof h === 'string' ? undefined : h.className,
                )}
              >
                {typeof h === 'string' ? h : h.label}
              </div>
            ))}
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}

function GroupRow({ children }: { children: ReactNode }) {
  return (
    <div className="border-divider border-b bg-surface-secondary/60 px-2 py-1.5 font-semibold text-label-value-12 uppercase">
      {children}
    </div>
  )
}

function TableRow({
  columns,
  headers,
  cells,
  body,
}: {
  columns: Columns
  headers: Header[]
  cells: Cell[]
  body: ReactNode
}) {
  let column = 0
  return (
    <details className="group border-divider border-b">
      <summary
        className={cn(
          GRID,
          'cursor-pointer list-none items-start px-2 py-2.5 text-label-value-14 [&::-webkit-details-marker]:hidden',
          'hover:bg-surface-secondary/50 group-open:bg-surface-secondary/50',
        )}
        style={gridStyle(columns)}
      >
        {cells.map((cell, i) => {
          // The header row is hidden from screen readers; each cell names
          // its column instead, so reading a value says what it is.
          const names = cell.label
            ? [cell.label]
            : headers
                .slice(column, column + (cell.span ?? 1))
                .map((h) => (typeof h === 'string' ? h : h.label))
          column += cell.span ?? 1
          return (
            <div
              key={i}
              className={cn('min-w-0', cell.className)}
              style={
                cell.span ? { gridColumn: `span ${cell.span}` } : undefined
              }
            >
              {i > 0 && <span className="sr-only">{names.join(', ')}: </span>}
              {cell.node}
            </div>
          )
        })}
        <ChevronIcon className="mt-1 @max-[828px]/table:hidden size-3 fill-current transition-transform group-open:rotate-180" />
      </summary>
      {/* Sticks to the left edge while the table scrolls sideways on phones,
          so the details stay readable at the viewport's width. */}
      {/* Text starts on the row name's left edge: after the leading
          chevron on phones, at the summary's padding when wide. */}
      <div className="sticky left-0 max-w-[calc(100vw-1rem)] bg-surface-secondary/50 pt-1 pr-4 pb-4 @min-[828px]/table:pl-2 pl-6 md:max-w-none">
        {body}
      </div>
    </details>
  )
}

/* ---------- helpers ---------- */

function withParsed(entries: TechnologyContract[]): Parsed[] {
  return entries.map((entry) => ({
    entry,
    parsed: parseDiscoveryDescription(entry.description),
  }))
}

function firstSentence(prose: string): string | undefined {
  const text = prose
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim()
  if (!text) return undefined
  const match = text.match(/^.*?[.!?](?=\s|$)/s)
  return (match?.[0] ?? text).trim()
}

/**
 * Signers listed in Permissions link there; the rest (usually bare
 * addresses) link to the explorer, like the opened row does.
 */
function SignerLinks({
  signers,
}: {
  signers: NonNullable<TechnologyContract['participants']>
}) {
  const shown = signers.slice(0, MAX_INLINE)
  return (
    <>
      {shown.map((p, i) => {
        const last = i === shown.length - 1
        return (
          <Fragment key={p.address}>
            {last && signers.length > MAX_INLINE ? (
              // The count stays on the line of the last signer.
              <span className="inline-block max-w-full whitespace-nowrap">
                <SignerLink signer={p} breakable />{' '}
                <MoreCount
                  n={signers.length - MAX_INLINE}
                  label={`${signers.length - MAX_INLINE} more signers`}
                />
              </span>
            ) : (
              <SignerLink signer={p} />
            )}
            {!last && ', '}
          </Fragment>
        )
      })}
    </>
  )
}

function SignerLink({
  signer,
  breakable,
}: {
  signer: NonNullable<TechnologyContract['participants']>[number]
  breakable?: boolean
}) {
  const href = useEntityHref(signer.name, 'actor')
  if (href)
    return (
      <EntityLink name={signer.name} prefer="actor" breakable={breakable} />
    )
  return (
    <HighlightableLink
      href={signer.href}
      address={signer.address}
      className="whitespace-nowrap"
    >
      {signer.name}
    </HighlightableLink>
  )
}

/** A micro label leading a spanning cell; the cell prefix announces it. */
function SpanLabel({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="mr-1.5 font-semibold text-label-value-12 uppercase"
    >
      {children}
    </span>
  )
}

function isZeroAddress(address: string) {
  return /^0x0+$/i.test(address)
}

function shortAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`
}

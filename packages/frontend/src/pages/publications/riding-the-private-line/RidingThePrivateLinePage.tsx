import type { ReactNode } from 'react'
import { Callout } from '~/components/Callout'
import { CustomLink } from '~/components/link/CustomLink'
import { Article } from '~/components/markdown/Article'
import { InfoIcon } from '~/icons/Info'
import type { AppLayoutProps } from '~/layouts/AppLayout'
import { PublicationLayout } from '../components/PublicationLayout'
import type { OtherPublicationEntry } from '../other-publications/utils/getOtherPublicationEntry'
import { HowToReadFigure } from './components/HowToReadFigure'
import { LineMapFigure, type MapView } from './components/LineMapFigure'
import {
  FutureAdversaryFigure,
  ScoreboardFigure,
  ScreeningFigure,
  WhoGetsWhatFigure,
} from './components/smallFigures'
import type { ArticlePart, FigureId } from './splitArticle'
import {
  ADVISED_TRIP,
  DEFAULT_TRIP,
  IDEAL_TRIP,
  RIDDEN_ON,
} from './trips/trips'

interface Props extends AppLayoutProps {
  publication: OtherPublicationEntry
  parts: ArticlePart[]
}

/** Each protocol's map, once. The article links to these views by their ids. */
const PRIVACY_POOLS_VIEWS: [MapView, ...MapView[]] = [
  { id: 'privacy-pools-map', trip: DEFAULT_TRIP },
  { id: 'privacy-pools-advised', trip: ADVISED_TRIP, comparison: DEFAULT_TRIP },
  { id: 'privacy-pools-ideal', trip: IDEAL_TRIP, comparison: DEFAULT_TRIP },
]

const PRIVACY_POOLS_GUIDES: Record<number, string> = {
  [DEFAULT_TRIP]:
    'The Your IP line runs across the whole map. The pink Deposit address line starts again after the pool. Select stop 13, the first one that gets both again.',
  [ADVISED_TRIP]:
    'The Your IP line now stops at the VPN on both sides. A dotted Exit IP line takes its place. Compare with the default trip: faint stops are the ones the advice takes away, shaded ones are new.',
  [IDEAL_TRIP]:
    'This one is a design and not a ride. The Deposit address line ends before the pool. All five watchers turn green, by our projection.',
}

const RAILGUN_VIEWS: [MapView, ...MapView[]] = [
  { id: 'railgun-map', trip: DEFAULT_TRIP },
  { id: 'railgun-advised', trip: ADVISED_TRIP, comparison: DEFAULT_TRIP },
]

const RAILGUN_GUIDES: Record<number, string> = {
  [DEFAULT_TRIP]:
    'On Railgun a deposit is called a shield and a withdrawal an unshield. Your IP reaches only the GitHub download and Tor itself. Every other stop that sees your connection gets a Tor exit instead. Look for the six public RPCs, which get the reads that name you.',
  [ADVISED_TRIP]:
    'Your own node replaces the six public Ethereum RPCs. Compare with the default trip to see them go.',
  [IDEAL_TRIP]:
    "This one is a design and not a ride. The stops are the advised trip's. Upgrades wait 30 days and notes are encrypted with a post-quantum scheme. All five watchers turn green, by our projection.",
}

/** Where the article places each figure. */
const FIGURES: Record<FigureId, ReactNode> = {
  'how-to-read': <HowToReadFigure />,
  'privacy-pools': (
    <LineMapFigure
      protocol="privacyPools"
      views={PRIVACY_POOLS_VIEWS}
      guides={PRIVACY_POOLS_GUIDES}
    />
  ),
  'who-gets-what': <WhoGetsWhatFigure />,
  railgun: (
    <LineMapFigure
      protocol="railgun"
      views={RAILGUN_VIEWS}
      guides={RAILGUN_GUIDES}
    />
  ),
  screening: <ScreeningFigure />,
  'future-adversary': <FutureAdversaryFigure />,
  scoreboard: <ScoreboardFigure />,
}

/** Laid out like any publication, with interactive maps between paragraphs. */
export function RidingThePrivateLinePage({
  publication,
  parts,
  ...props
}: Props) {
  return (
    // Text keeps the article column; the maps span the card.
    <PublicationLayout publication={publication} wide {...props}>
      <Callout
        color="gray"
        className="mx-auto mb-8 max-w-[720px] p-4 text-paragraph-15"
        icon={<InfoIcon className="size-5 fill-link" />}
        body={
          <>
            <strong>This is a snapshot.</strong> The maps show rides taken on{' '}
            {RIDDEN_ON} and do not update. For the current ratings, see{' '}
            <CustomLink href="/privacy">the privacy page</CustomLink>.
          </>
        }
      />
      {parts.map((part, i) =>
        part.type === 'text' ? (
          <Article
            key={i}
            className="mx-auto max-w-[720px] [&>*:last-child]:mb-0 [&>h2:first-child]:mt-14"
          >
            {part.content}
          </Article>
        ) : (
          <div key={i}>{FIGURES[part.id]}</div>
        ),
      )}
    </PublicationLayout>
  )
}

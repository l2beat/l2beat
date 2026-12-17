import type { ReactNode } from 'react'
import { Callout } from '~/components/Callout'
import { CustomLink } from '~/components/link/CustomLink'
import { Article } from '~/components/markdown/Article'
import { InfoIcon } from '~/icons/Info'
import type { AppLayoutProps } from '~/layouts/AppLayout'
import { PublicationLayout } from '../components/PublicationLayout'
import type { OtherPublicationEntry } from '../other-publications/utils/getOtherPublicationEntry'
import { HowToReadFigure } from './components/HowToReadFigure'
import { LineMapFigure } from './components/LineMapFigure'
import {
  FutureAdversaryFigure,
  ScoreboardFigure,
  ScreeningFigure,
  StopFigure,
  WatchersFigure,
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

/** The last section links the maps by these ids. */
const FIGURES: Record<FigureId, ReactNode> = {
  'how-to-read': <HowToReadFigure />,
  'privacy-pools-default': (
    <LineMapFigure
      id="privacy-pools-map"
      guide="The Your IP line runs across the whole map, and the pink Deposit address line starts again after the pool. A line on both sides is what ties your exit to your entry. Stop 13 is already open, the first one that gets both again."
      protocol="privacyPools"
      initialTrip={DEFAULT_TRIP}
    />
  ),
  watchers: <WatchersFigure />,
  'who-gets-what': <WhoGetsWhatFigure />,
  'stop-13': <StopFigure stopId="rpc2" />,
  'privacy-pools-advised': (
    <LineMapFigure
      guide="This is the advised trip, with the default trip showing through. The faint stops are the ones the advice takes away, and the shaded ones are new. The Your IP line now stops at the VPN on both sides, and a dotted Exit IP line takes its place."
      protocol="privacyPools"
      initialTrip={ADVISED_TRIP}
      initialComparison={DEFAULT_TRIP}
    />
  ),
  'railgun-advised': (
    <LineMapFigure
      id="railgun-map"
      guide="On Railgun a deposit is called a shield and a withdrawal an unshield. This is the advised trip, with the default trip showing through. The faint stops are the six public Ethereum RPCs, which your own node replaces."
      protocol="railgun"
      initialTrip={ADVISED_TRIP}
      initialComparison={DEFAULT_TRIP}
    />
  ),
  screening: <ScreeningFigure />,
  'future-adversary': <FutureAdversaryFigure />,
  'privacy-pools-ideal': (
    <LineMapFigure
      guide="This one is a design and not a ride, with the default trip showing through. The Deposit address line ends before the pool, and all five watchers turn green. Those verdicts are our projection."
      protocol="privacyPools"
      initialTrip={IDEAL_TRIP}
      initialComparison={DEFAULT_TRIP}
    />
  ),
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
        icon={<InfoIcon className="size-5 fill-primary" />}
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

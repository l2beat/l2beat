import { formatAddress } from '@l2beat/shared-pure'
import {
  type ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useChainClock } from '~/components/chain-clock/chainClock'
import { NextBlock } from '~/components/chain-clock/NextBlock'
import { TooltipFootnote } from '~/components/core/tooltip/TooltipParts'
import { useElementSize } from '~/hooks/useElementSize'
import { useIsOnScreen } from '~/hooks/useIsOnScreen'
import { usePrefersReducedMotion } from '~/hooks/usePrefersReducedMotion'
import { useThemeTokens } from '~/hooks/useThemeTokens'
import { CustomLinkIcon } from '~/icons/Outlink'
import type { LiveBlobs } from '~/server/features/data-availability/live-blobs/LiveBlobsFeed'
import { cn } from '~/utils/cn'
import { useImages } from '../hooks'
import { LivePulse } from '../LivePulse'
import { LandingsContext } from '../landings'
import { clampView, earliestView } from '../lookBack'
import { type BlockLimits, type LivePoster, UNKNOWN_ID } from '../model'
import { PointerTooltip } from '../PointerTooltip'
import type { LiveStatus } from '../useLiveBlobs'
import { BELT_HEIGHT, BeltLegend } from './BeltFrame'
import { BlobCost } from './BlobCost'
import type {
  BlobBatch,
  ChainBlock,
  PosterIndexOf,
  ProposedBlock,
} from './beaconChain'
import { paintLayers } from './beltLayers'
import { type BeltLayout, layoutBelt, racksAroundBay } from './beltLayout'
import { paletteFor } from './beltPalette'
import { type BeltScene, findBatch } from './beltScene'
import {
  formatAverage,
  formatBlobCount,
  formatEthValue,
  formatWhole,
} from './format'
import { BATCH_STAGGER, LAND_AFTER } from './motion'
import { roundIcons } from './roundIcons'
import { RECENT_BLOCKS, useBeaconChain } from './useBeaconChain'
import { type BeltHover, useBelt } from './useBelt'
import { useBeltScroll } from './useBeltScroll'
import { usePastBlocks, withPast } from './usePastBlocks'

/** From the caption's baseline to the top of the ring, centring the two */
const NEXT_BLOCK_ABOVE_BASELINE = 12

interface Props {
  live: LiveBlobs | undefined
  status: LiveStatus
  /** Every project that may post, with the stand-in for unknown senders last */
  posters: LivePoster[]
  limits: BlockLimits
}

/**
 * Ethereum's blob market, live, as a conveyor of 12-second blocks. Each
 * block's blobs drop into the loading bay as Ethereum makes it, sorted by the
 * rollup that sent them, and every block shows the room it left against the
 * target and the maximum. Under it, the day behind it takes the belt back
 * to any of its blocks.
 */
export function LiveBlocks({ live, status, posters, limits }: Props) {
  const beltRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const size = useElementSize(beltRef)
  const clock = useChainClock()
  const tokens = useThemeTokens()
  const onScreen = useIsOnScreen(beltRef)
  const reducedMotion = usePrefersReducedMotion()
  const { maxBlobsPerBlock, targetBlobsPerBlock } = limits
  const ethPriceUsd = live?.ethPriceUsd

  const posterIndexOf = useMemo(() => createPosterIndexOf(posters), [posters])
  // the belt drops what the chain brings in, and the belt needs the chain's
  // blocks to be made: a ref breaks the circle
  const dropBlock = useRef<(block: ChainBlock) => void>(() => {})
  const announceLandings = useAnnounceLandings(posters, reducedMotion)
  const chainBlocks = useBeaconChain({
    live,
    posterIndexOf,
    onFreshBlock: (block) => {
      dropBlock.current(block)
      announceLandings(block)
    },
  })

  const layout = useMemo(
    () =>
      size.width > 0 && size.height > 0
        ? layoutBelt(
            size.width,
            size.height,
            maxBlobsPerBlock,
            targetBlobsPerBlock,
          )
        : undefined,
    [size, maxBlobsPerBlock, targetBlobsPerBlock],
  )
  const look = useLookBack(layout, live)
  const past = usePastBlocks({
    view: look.view,
    head: look.head,
    before: look.before,
    after: look.after,
    oldest: look.oldest,
    posterIndexOf,
  })
  const beltView = useViewOnceLoaded(look.view, past.loaded)
  const blocks = useMemo(
    () => withPast(chainBlocks, past.blocks, look.head),
    [chainBlocks, past.blocks, look.head],
  )

  const palette = useMemo(() => paletteFor(tokens, posters), [tokens, posters])
  const layers = useMemo(
    () => layout && paintLayers(layout, palette, targetBlobsPerBlock),
    [layout, palette, targetBlobsPerBlock],
  )
  const images = useImages(posters.map((poster) => poster.iconUrl))
  const iconSize = layout?.iconSize ?? 0
  const icons = useMemo(
    () => roundIcons(posters, images, iconSize),
    [posters, images, iconSize],
  )

  const scene = useMemo<BeltScene | undefined>(
    () =>
      layout &&
      layers && {
        layout,
        palette,
        layers,
        posters,
        blocks,
        icons,
        targetBlobs: targetBlobsPerBlock,
        maxBlobs: maxBlobsPerBlock,
      },
    [
      layout,
      palette,
      layers,
      posters,
      blocks,
      icons,
      targetBlobsPerBlock,
      maxBlobsPerBlock,
    ],
  )

  const belt = useBelt({
    canvasRef,
    scene,
    progressNow: clock.progressNow,
    liveHead: status === 'live' ? live?.head : undefined,
    still: reducedMotion,
    view: beltView,
    onScreen,
    onClickBatch: (key) => {
      const found = findBatch(blocks, key)
      if (found) openOnEtherscan(found.batch.txHash)
    },
  })
  dropBlock.current = belt.dropBlock
  const swipe = useBeltScroll(beltRef, {
    position: belt.position,
    live: belt.live,
    blockPitch: layout?.blockPitch,
    earliest: look.earliest,
    onView: look.onView,
    onHold: belt.hold,
  })
  const hovered = belt.hover && findBatch(blocks, belt.hover.key)
  const hoveredPoster = hovered && posters[hovered.batch.posterIndex]

  const recent = useMemo(() => recentProposed(chainBlocks), [chainBlocks])
  const average = useMemo(() => averageBlobs(recent), [recent])
  const newestCostEth = recent[0]?.blobCostEth

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={beltRef}
        // sideways swipes are the belt's; up and down still scroll the page
        className={cn('relative touch-pan-y', BELT_HEIGHT)}
        onPointerDown={(event) => {
          swipe.handlers.onPointerDown(event)
          belt.handlers.onPointerDown(event)
        }}
        onPointerMove={(event) => {
          swipe.handlers.onPointerMove(event)
          belt.handlers.onPointerMove(event)
        }}
        onPointerUp={swipe.handlers.onPointerUp}
        onPointerCancel={swipe.handlers.onPointerCancel}
        onPointerLeave={belt.handlers.onPointerLeave}
        onClick={(event) => {
          if (!swipe.isSwipeEnd()) belt.handlers.onClick(event)
        }}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={describeForScreenReaders(limits, average)}
          // fades in where the skeleton was, rather than swapping for it
          className="absolute inset-0 size-full starting:opacity-0 transition-opacity duration-300 ease-out"
        />
        {layout && newestCostEth != null && (
          // level with the bay's caption, at the belt's free left end
          <BlobCost
            costEth={newestCostEth}
            ethPriceUsd={ethPriceUsd}
            hidden={look.view !== undefined}
            className="pointer-events-none absolute left-0"
            style={{ top: layout.bayCaptionY - NEXT_BLOCK_ABOVE_BASELINE }}
          />
        )}
        {layout && !layout.compact && (
          // level with the bay's caption, at the belt's free right end
          <NextBlock
            hidden={status !== 'live'}
            className="pointer-events-none absolute right-0 @max-2xl/live:hidden"
            style={{ top: layout.bayCaptionY - NEXT_BLOCK_ABOVE_BASELINE }}
          />
        )}
        {belt.hover && hovered && hoveredPoster && (
          <BatchTooltip
            hover={belt.hover}
            containerWidth={size.width}
            containerHeight={size.height}
          >
            <BatchTooltipContent
              poster={hoveredPoster}
              batch={hovered.batch}
              block={hovered.block}
              ethPriceUsd={ethPriceUsd}
              pinned={belt.hover.pinned}
            />
          </BatchTooltip>
        )}
      </div>

      <LivePulse live={live} limits={limits} brush={look} />

      <BeltLegend />
    </div>
  )
}

/**
 * Where on the day the belt is taken, if anywhere: undefined while live. Held
 * as asked and kept within the day on every render, as the day moves on
 */
function useLookBack(
  layout: BeltLayout | undefined,
  data: LiveBlobs | undefined,
) {
  const [asked, setAsked] = useState<number>()
  const { before, after } = layout
    ? racksAroundBay(layout)
    : { before: 0, after: 0 }
  const day = data && { head: data.head, slots: data.window.slots }
  return {
    view: clampView(asked, day, before),
    head: day?.head,
    oldest: day && day.head - day.slots + 1,
    earliest: day && earliestView(day, before),
    before,
    after,
    onView: (slot: number | undefined) =>
      setAsked(clampView(slot, day, before)),
  }
}

/**
 * The view for the belt to go to, held where it was until the pages it needs
 * are in: gliding off at once, it would pass racks still to be filled
 */
function useViewOnceLoaded(view: number | undefined, loaded: boolean) {
  const shown = useRef(view)
  if (view === undefined || loaded) shown.current = view
  return shown.current
}

/**
 * Tells the numbers around the belt when each batch of a new block comes to
 * rest, so they count up with it rather than ahead of it
 */
function useAnnounceLandings(posters: LivePoster[], still: boolean) {
  const landings = useContext(LandingsContext)
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>())
  useEffect(() => {
    const pending = timers.current
    return () => {
      for (const timer of pending) clearTimeout(timer)
    }
  }, [])
  return (block: ChainBlock) => {
    if (!landings || block.status !== 'proposed') return
    block.batches.forEach((batch, index) => {
      const poster = posters[batch.posterIndex]
      if (!poster) return
      const landsIn = still ? 0 : index * BATCH_STAGGER + LAND_AFTER
      const timer = setTimeout(() => {
        timers.current.delete(timer)
        landings.emit({
          posterId: poster.id,
          blobs: batch.blobs,
          slot: block.slot,
        })
      }, landsIn * 1000)
      timers.current.add(timer)
    })
  }
}

/** Batches point into the posters; ones no project claims, to the stand-in */
function createPosterIndexOf(posters: LivePoster[]): PosterIndexOf {
  const indexById = new Map(posters.map((poster, i) => [poster.id, i]))
  const unknown = indexById.get(UNKNOWN_ID) ?? posters.length - 1
  return (projectId) => indexById.get(projectId ?? UNKNOWN_ID) ?? unknown
}

/** The last `RECENT_BLOCKS` proposed blocks known, newest first */
function recentProposed(blocks: ReadonlyMap<number, ChainBlock>) {
  return [...blocks.values()]
    .filter((block) => block.status === 'proposed')
    .sort((a, b) => b.slot - a.slot)
    .slice(0, RECENT_BLOCKS)
}

/** Blobs per block over the given blocks */
function averageBlobs(proposed: ProposedBlock[]) {
  if (proposed.length === 0) return undefined
  const blobs = proposed
    .flatMap((block) => block.batches)
    .reduce((sum, batch) => sum + batch.blobs, 0)
  return { blobsPerBlock: blobs / proposed.length, blocks: proposed.length }
}

type Average = ReturnType<typeof averageBlobs>

/** PointerTooltip's distance from the pointer, which it keeps to itself */
const TOOLTIP_GAP = 14

/**
 * PointerTooltip, moved above the pointer where below it would run off the
 * belt. Tiles sit low in their racks, so that is where most hovers are.
 * Pinned by a tap, it goes above its batch where there is room, clear of the
 * finger, and keeps its taps from reaching the belt under it.
 */
function BatchTooltip({
  hover: { x, y, pinned },
  containerWidth,
  containerHeight,
  children,
}: {
  hover: BeltHover
  containerWidth: number
  containerHeight: number
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)
  // measured before paint, so it never shows in the wrong place first
  useLayoutEffect(() => {
    const tooltip = ref.current?.firstElementChild
    if (tooltip instanceof HTMLElement) setHeight(tooltip.offsetHeight)
  })
  const above = y - height - 2 * TOOLTIP_GAP
  const fitsBelow = y + TOOLTIP_GAP + height <= containerHeight
  const goesAbove = pinned ? above + TOOLTIP_GAP >= 0 : !fitsBelow
  return (
    <div ref={ref} onClick={(event) => event.stopPropagation()}>
      <PointerTooltip
        x={x}
        y={goesAbove ? above : y}
        containerWidth={containerWidth}
        interactive={pinned}
      >
        {children}
      </PointerTooltip>
    </div>
  )
}

function BatchTooltipContent({
  poster,
  batch,
  block,
  ethPriceUsd,
  pinned,
}: {
  poster: LivePoster
  batch: BlobBatch
  block: ProposedBlock
  ethPriceUsd: number | undefined
  pinned: boolean
}) {
  const rows: [string, string][] = [
    ['Batch', formatBlobCount(batch.blobs)],
    ['Slot', formatWhole(block.slot)],
    ['Block', formatWhole(block.blockNumber)],
  ]
  if (block.blobCostEth !== null) {
    rows.push(['Blob cost', formatEthValue(block.blobCostEth, ethPriceUsd)])
  }
  // an inbox nobody claims is the one clue to who sent it
  if (poster.id === UNKNOWN_ID) rows.push(['Sent to', formatAddress(batch.to)])
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1.5 font-semibold text-label-value-14">
        {poster.iconUrl && (
          <img src={poster.iconUrl} alt="" className="size-4 rounded-full" />
        )}
        {poster.name}
      </div>
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="flex justify-between gap-4 text-label-value-13"
        >
          <span>{label}</span>
          <span className="font-medium tabular-nums">{value}</span>
        </div>
      ))}
      {pinned ? (
        <a
          href={etherscanTxUrl(batch.txHash)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-max items-center gap-1 pt-1 font-medium text-brand-deep text-label-value-13 underline-offset-[0.3em] hover:underline"
        >
          Open on Etherscan
          <CustomLinkIcon className="size-3.5 fill-current" />
        </a>
      ) : (
        <TooltipFootnote>Click to open on Etherscan</TooltipFootnote>
      )}
    </div>
  )
}

/** In a new tab, so the belt keeps running where it was left */
function openOnEtherscan(txHash: string) {
  window.open(etherscanTxUrl(txHash), '_blank', 'noopener')
}

function etherscanTxUrl(txHash: string) {
  return `https://etherscan.io/tx/${txHash}`
}

function describeForScreenReaders(limits: BlockLimits, average: Average) {
  const sentences = [
    `Ethereum blocks as they are made, live, each with room for ${limits.maxBlobsPerBlock} blobs.`,
  ]
  if (average) {
    sentences.push(
      `The last ${average.blocks} carried ${formatAverage(average.blobsPerBlock)} blobs on average, against a target of ${limits.targetBlobsPerBlock}.`,
    )
  }
  return sentences.join(' ')
}

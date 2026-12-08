import { UnixTime } from '@l2beat/shared-pure'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import type { ThemeTokens } from '~/hooks/useThemeTokens'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { parseTimestamp } from '~/utils/dates'
import { FlowArrivals } from './FlowArrivals'
import { type FlowColumn, type FlowFilter, getFlowKey } from './flowMinutes'
import { clamp01, ease, Glide } from './Glide'
import { type Box, FONT, ScaleGrid } from './ScaleGrid'
import { drawTileLabel, type TileLabel } from './tileLabel'

const FADE_SECONDS = 0.2
/** Between the tallest column and the edge */
const EDGE = 10
/** The zero line both directions start from */
const LINE = 1
/** Under the plot, for the times */
const TIMES = 22
const LABEL_EVERY_MINUTES = 5
/** A minute lower than this is an outline, as filling it taller would overstate it */
const LOWEST_FILLED = 3
/** No taller than a filled one, so the order by height holds */
const OUTLINE = LOWEST_FILLED
/** The minute that is running ends after the present, and needs room to */
const ROOM_SECONDS = 40

export interface RecentFlowsFrame {
  width: number
  height: number
  /** A clock in seconds, for what moves */
  t: number
  /** Unix time */
  now: number
  head: number
  listedFrom: number
  minutes: number
  columns: FlowColumn[]
  filter: FlowFilter
  /** The minute pointed at */
  pointed: number | undefined
  reducedMotion: boolean
  theme: ThemeTokens
  getIcon: (protocolId: string) => HTMLImageElement | undefined
}

/** Where each moment is, shared with the pointer */
export function getTimeScale(width: number, minutes: number, now: number) {
  const pxPerSecond = width / (minutes * UnixTime.MINUTE + ROOM_SECONDS)
  const nowX = minutes * UnixTime.MINUTE * pxPerSecond
  return {
    minuteWidth: UnixTime.MINUTE * pxPerSecond,
    toX: (time: number) => nowX + (time - now) * pxPerSecond,
    toTime: (x: number) => now + (x - nowX) / pxPerSecond,
  }
}

type TimeScale = ReturnType<typeof getTimeScale>

/**
 * A column a minute, deposits up and withdrawals down from the zero line. A
 * tile is a flow, and since all are equally wide, its area is its value.
 */
export class RecentFlowsScene {
  private readonly arrivals = new FlowArrivals()
  /** The USD each side has room for */
  private readonly room = { deposit: new Glide(), withdrawal: new Glide() }
  private readonly grid = new ScaleGrid()
  /** How far the icon and the value of each flow have faded in */
  private labels = new Map<string, TileLabel>()
  /** The time of the newest block */
  private readonly head = new Glide()
  private lastT = 0
  private filter: FlowFilter | undefined

  /** All flows, newest first, also those a filter hides: they are not new when it shows them */
  setFlows(flows: RecentBn254Flow[], t: number) {
    this.arrivals.update(flows.map(getFlowKey).reverse(), t)
  }

  /** Returns whether anything is still moving, other than time */
  draw(ctx: CanvasRenderingContext2D, frame: RecentFlowsFrame): boolean {
    const { width, height, columns, theme, pointed, t } = frame
    const time = getTimeScale(width, frame.minutes, frame.now)
    // Another filter is another chart, there at once
    const isAtOnce = frame.filter !== this.filter || frame.reducedMotion
    this.filter = frame.filter
    const step = this.fitRoom(frame, isAtOnce)
    this.head.aim(frame.head, t, frame.reducedMotion)
    const deposit = this.room.deposit.at(t)
    const withdrawal = this.room.withdrawal.at(t)
    const plotHeight = height - TIMES
    const pxPerUsd = (plotHeight - LINE - 2 * EDGE) / (deposit + withdrawal)
    const lineTop = Math.round(EDGE + deposit * pxPerUsd)
    const lineBottom = lineTop + LINE

    ctx.clearRect(0, 0, width, height)
    if (pointed !== undefined) {
      ctx.fillStyle = theme.surfaceSecondary
      ctx.fillRect(time.toX(pointed), 0, time.minuteWidth, plotHeight)
    }

    // The last frame can be a while ago, which is no part of a fade
    const fade = isAtOnce ? 1 : Math.min(t - this.lastT, 1 / 30) / FADE_SECONDS
    this.lastT = t
    this.grid.update({
      step,
      // Lines that are about to leave do not come in first
      end: {
        deposit: Math.min(deposit, this.room.deposit.to),
        withdrawal: Math.min(withdrawal, this.room.withdrawal.to),
      },
      toY: (direction, usd) =>
        Math.round(
          direction === 'deposit'
            ? lineTop - usd * pxPerUsd
            : lineBottom + usd * pxPerUsd,
        ),
      fade,
    })
    this.grid.drawLines(ctx, width, theme.divider)

    let isGrowing = false
    const labels = new Map<string, TileLabel>()
    const filled: Record<FlowColumn['direction'], Box[]> = {
      deposit: [],
      withdrawal: [],
    }
    for (const column of columns) {
      // Hides what has not grown out of the line yet
      ctx.save()
      ctx.beginPath()
      if (column.direction === 'deposit') ctx.rect(0, 0, width, lineTop)
      else ctx.rect(0, lineBottom, width, height - lineBottom)
      ctx.clip()
      const isWhole = this.drawColumn(ctx, frame, column, {
        x: time.toX(column.minute) + 1,
        width: time.minuteWidth - 2,
        pxPerUsd,
        base: column.direction === 'deposit' ? lineTop : lineBottom,
        fade,
        labels,
        filled: filled[column.direction],
      })
      isGrowing ||= !isWhole
      ctx.restore()
    }

    this.labels = labels

    this.grid.drawFigures(ctx, frame, filled)
    drawZeroLine(ctx, frame, time, lineTop, this.head.at(t))
    drawTimes(ctx, frame, time)
    const isFading = [
      ...this.grid.lines.map((line) => line.alpha),
      ...[...labels.values()].flatMap(({ icon, text }) => [icon, text]),
    ].some((alpha) => alpha > 0 && alpha < 1)
    return (
      isGrowing ||
      isFading ||
      [this.room.deposit, this.room.withdrawal, this.head].some((glide) =>
        glide.isMoving(t),
      )
    )
  }

  /**
   * Both sides share one scale, and split the height by what each has to show.
   * Returns the USD between two of its lines.
   */
  private fitRoom({ columns, filter, t }: RecentFlowsFrame, isAtOnce: boolean) {
    const tallest = (direction: RecentBn254Flow['direction']) =>
      Math.max(
        0,
        ...columns.filter((c) => c.direction === direction).map((c) => c.usd),
      )
    const usd = {
      deposit: tallest('deposit'),
      withdrawal: tallest('withdrawal'),
    }
    const [, step = 1] = scaleLinear()
      .domain([0, Math.max(100, usd.deposit + usd.withdrawal)])
      .ticks(4)
    const aim = (direction: RecentBn254Flow['direction']) =>
      this.room[direction].aim(
        filter === 'all' || filter === direction
          ? Math.max(step / 2, usd[direction])
          : 0,
        t,
        isAtOnce,
      )
    aim('deposit')
    aim('withdrawal')
    return step
  }

  /** Returns whether all of it has grown out */
  private drawColumn(
    ctx: CanvasRenderingContext2D,
    frame: RecentFlowsFrame,
    { direction, flows, usd }: FlowColumn,
    place: {
      x: number
      width: number
      pxPerUsd: number
      base: number
      fade: number
      /** Those of this frame */
      labels: Map<string, TileLabel>
      /** The filled columns of this direction in this frame */
      filled: Box[]
    },
  ): boolean {
    const { x, width, base } = place
    const isDeposit = direction === 'deposit'
    const color = isDeposit
      ? frame.theme.chartDeposits
      : frame.theme.chartWithdrawals
    const progress = flows.map((flow) =>
      frame.reducedMotion
        ? 1
        : ease(this.arrivals.age(getFlowKey(flow), frame.t)),
    )
    const isWhole = progress.every((p) => p === 1)
    if (usd * place.pxPerUsd < LOWEST_FILLED) {
      const out = OUTLINE * Math.max(...progress)
      ctx.strokeStyle = color
      ctx.lineWidth = 1
      ctx.strokeRect(
        x + 0.5,
        (isDeposit ? base - out : base + out - OUTLINE) + 0.5,
        width - 1,
        OUTLINE - 1,
      )
      return isWhole
    }
    // Whole pixels, as two edges that share one leave a light line between tiles
    const scale = ctx.getTransform().d
    const snap = (y: number) => Math.round(y * scale) / scale
    const tiles = flows.map((flow, i) => {
      const height = flow.valueUsd * place.pxPerUsd
      return { flow, height, shown: height * (progress[i] ?? 1) }
    })
    const end = tiles.reduce((sum, tile) => sum + tile.shown, 0)
    let reach = 0
    // Of the tiles since the last gap, which are too low for one
    let joined = 0
    // The newest is next to the line and pushes the earlier ones outwards
    for (const { flow, height, shown } of tiles) {
      if (shown === 0) continue
      const before = reach
      reach += shown
      // Between two tiles, off the end away from the line, or off the next one if this is too low
      const isTall = height >= 4 && shown >= 3
      // What is under a pixel would be a loose line after a gap
      const hasGap = isTall && end - reach >= 1
      const gap = !hasGap ? 0 : (shown > 10 ? Math.round(scale) : 1) / scale
      const gapBefore = isTall && joined >= 1 ? 1 / scale : 0
      joined = hasGap ? 0 : joined + shown
      const top = isDeposit
        ? snap(base - reach) + gap
        : snap(base + before) + gapBefore
      const bottom = isDeposit
        ? snap(base - before) - gapBefore
        : snap(base + reach) - gap
      ctx.fillStyle = color
      ctx.fillRect(x, top, width, bottom - top)
      const key = getFlowKey(flow)
      const label = drawTileLabel(
        ctx,
        frame,
        flow,
        { x, y: top, width, height: bottom - top },
        this.labels.get(key),
        place.fade,
        this.grid.lines,
      )
      if (label) place.labels.set(key, label)
    }
    place.filled.push({
      x,
      y: isDeposit ? base - reach : base,
      width,
      height: reach,
    })
    return isWhole
  }
}

/** Solid as far as the blocks go, and dashed where they have not come yet */
function drawZeroLine(
  ctx: CanvasRenderingContext2D,
  { width, theme, listedFrom }: RecentFlowsFrame,
  { toX }: TimeScale,
  top: number,
  head: number,
) {
  const startX = Math.max(0, toX(listedFrom))
  const headX = toX(head)
  const y = top + LINE / 2
  ctx.fillStyle = theme.primary
  ctx.fillRect(startX, top, headX - startX, LINE)
  ctx.strokeStyle = theme.secondary
  ctx.lineWidth = LINE
  ctx.setLineDash([3, 3])
  ctx.beginPath()
  ctx.moveTo(headX, y)
  ctx.lineTo(width, y)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.fillStyle = theme.primary
  ctx.beginPath()
  ctx.arc(headX, y, 3.5, 0, Math.PI * 2)
  ctx.fill()
}

/** Each under the column of its minute */
function drawTimes(
  ctx: CanvasRenderingContext2D,
  { width, height, theme }: RecentFlowsFrame,
  { toX, toTime, minuteWidth }: TimeScale,
) {
  ctx.fillStyle = theme.primary
  ctx.font = `500 12px ${FONT}`
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'left'
  ctx.fillText('UTC', 4, height - 4)
  const start = 4 + ctx.measureText('UTC').width + 8
  ctx.textAlign = 'center'
  const every = LABEL_EVERY_MINUTES * UnixTime.MINUTE
  const first = Math.ceil(toTime(0) / every) * every
  for (let minute = first; toX(minute) < width; minute += every) {
    const { time } = parseTimestamp(minute)
    const x = toX(minute) + minuteWidth / 2
    const half = ctx.measureText(time).width / 2
    if (x + half > width) continue
    ctx.globalAlpha = clamp01((x - half - start) / 8)
    ctx.fillText(time, x, height - 4)
  }
  ctx.globalAlpha = 1
}

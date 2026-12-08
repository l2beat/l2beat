import { clamp, UnixTime } from '@l2beat/shared-pure'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import type { ThemeTokens } from '~/hooks/useThemeTokens'
import {
  labelPresence,
  smoothstep,
} from '~/pages/blobs/components/live-blobs/blocks/motion'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { toRgba } from '~/utils/color'
import { parseTimestamp } from '~/utils/dates'
import { formatRoundUsd } from '../../formatFigures'
import { FlowArrivals } from './FlowArrivals'
import {
  type FlowColumn,
  type FlowFilter,
  type FlowMinutes,
  formatPlace,
  getFlowKey,
  getTotals,
} from './flowMinutes'
import { type FlowsLayout, rackLeft } from './flowsLayout'
import { clamp01, ease, Glide } from './Glide'
import { type Box, FIGURE_HEIGHT, FONT, ScaleGrid } from './ScaleGrid'

const FADE_SECONDS = 0.2
/** Between the tallest column and the end of its rack */
const EDGE = 8
/** The zero line both directions start from */
const LINE = 1
const LABEL_EVERY = 5
/** A column that would be lower than this is this high, as it could not be seen */
const LOWEST = 3
/** Seconds to cover most of the way to where the chart is taken */
const TRAVEL_TIME = 0.12
/** A longer jump starts this many places off */
const TRAVEL_PLACES = 30
const ARRIVED_WITHIN = 0.002
/** How far the scale's figures reach, which no icon is drawn over */
const SCALE_LABELS = 44

export interface RecentFlowsFrame extends FlowMinutes {
  layout: FlowsLayout
  /** A clock in seconds, for what moves */
  t: number
  /** The place the chart is taken to */
  target: number
  /** Where a finger or a trackpad has it, which can be between two */
  held: number | undefined
  /** The place of the newest block */
  newest: number
  filter: FlowFilter
  /** The place pointed at */
  pointed: number | undefined
  reducedMotion: boolean
  theme: ThemeTokens
  getIcon: (protocolId: string) => HTMLImageElement | undefined
  getName: (protocolId: string) => string | undefined
}

/** What the steps of one drawing share */
interface Drawing extends RecentFlowsFrame {
  ctx: CanvasRenderingContext2D
  position: number
  fade: number
  pxPerUsd: number
  lineTop: number
  shown: FlowColumn[]
}

/**
 * Columns of a minute or two, with deposits up and withdrawals down from the zero line. A
 * tile is a flow, and since all are equally wide, its area is its value.
 */
export class RecentFlowsScene {
  /** The place in the bay, or between two on the way to one */
  position = Number.NaN
  /** Where the last drawing had its zero line, and its scale */
  private drawn = { lineTop: 0, pxPerUsd: 0 }
  private readonly arrivals = new FlowArrivals()
  /** The USD each side has room for */
  private readonly room = { deposit: new Glide(), withdrawal: new Glide() }
  private readonly grid = new ScaleGrid()
  /** How far the icon of each flow has faded in */
  private icons = new Map<string, number>()
  private lastT = 0
  private filter: FlowFilter | undefined
  private minutes: number | undefined

  /** The live flows, newest first, also those a filter hides: they are not new when it shows them */
  setFlows(flows: RecentBn254Flow[], t: number) {
    this.arrivals.update(flows.map(getFlowKey).reverse(), t)
  }

  /** Whether more of the height is free under columns of one place than over them */
  hasMoreRoomUnder(columns: FlowColumn[], layout: FlowsLayout) {
    const { lineTop, pxPerUsd } = this.drawn
    const { deposit, withdrawal } = getTotals(columns)
    const over = lineTop - deposit.usd * pxPerUsd - layout.rackTop
    const under = layout.rackBottom - lineTop - withdrawal.usd * pxPerUsd
    return under > over
  }

  /** Returns whether anything is still moving */
  draw(ctx: CanvasRenderingContext2D, frame: RecentFlowsFrame): boolean {
    const { layout, theme, t } = frame
    // Another filter or size of column is another chart, there at once
    const isResized = layout.minutes !== this.minutes
    const isAtOnce =
      isResized || frame.filter !== this.filter || frame.reducedMotion
    this.filter = frame.filter
    this.minutes = layout.minutes
    if (isResized) this.position = frame.target
    // The last frame can be a while ago, which is no part of a motion
    const dt = Math.min(t - this.lastT, 1 / 30)
    this.lastT = t
    const fade = isAtOnce ? 1 : dt / FADE_SECONDS
    this.travel(frame, dt)

    const first = this.position - Math.ceil(layout.bayLeft / layout.pitch) - 1
    const last = this.position + layout.after + 1
    const shown = frame.columns.filter(
      (c) => c.place >= first && c.place <= last,
    )
    const step = this.fitRoom(frame, isAtOnce)
    const deposit = this.room.deposit.at(t)
    const withdrawal = this.room.withdrawal.at(t)
    const height = layout.rackBottom - layout.rackTop - LINE - 2 * EDGE
    const pxPerUsd = height / (deposit + withdrawal)
    const lineTop = Math.round(layout.rackTop + EDGE + deposit * pxPerUsd)
    this.drawn = { lineTop, pxPerUsd }
    const drawing: Drawing = {
      ...frame,
      ctx,
      position: this.position,
      fade,
      pxPerUsd,
      lineTop,
      shown,
    }

    ctx.clearRect(0, 0, layout.width, layout.height)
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
            : lineTop + LINE + usd * pxPerUsd,
        ),
      fade,
      top: layout.rackTop + FIGURE_HEIGHT,
    })
    this.grid.drawLines(ctx, layout.width, theme.divider)
    drawBay(drawing)
    drawZeroLine(drawing)

    let isGrowing = false
    const icons = new Map<string, number>()
    const filled: Record<FlowColumn['direction'], Box[]> = {
      deposit: [],
      withdrawal: [],
    }
    for (const column of shown) {
      const box = this.drawColumn(drawing, column, icons)
      if (box.presence === 1) filled[column.direction].push(box)
      isGrowing ||= !box.isWhole
    }
    this.icons = icons

    drawOutlines(drawing)
    this.grid.drawFigures(ctx, { ...layout, theme }, filled)
    drawNumbers(drawing)
    drawCaption(drawing)
    const isNaming = this.drawArrivals(drawing)
    const isFading = [
      ...this.grid.lines.map((line) => line.alpha),
      ...icons.values(),
    ].some((alpha) => alpha > 0 && alpha < 1)
    return (
      isGrowing ||
      isFading ||
      isNaming ||
      this.position !== (frame.held ?? frame.target) ||
      [this.room.deposit, this.room.withdrawal].some((g) => g.isMoving(t))
    )
  }

  /** Eases to where it is taken, so a jump reads as a move along the minutes */
  private travel(
    { held, target, reducedMotion }: RecentFlowsFrame,
    dt: number,
  ) {
    if (held !== undefined || reducedMotion) {
      this.position = held ?? target
      return
    }
    const from = clamp(
      this.position,
      target - TRAVEL_PLACES,
      target + TRAVEL_PLACES,
    )
    const next = from + (target - from) * (1 - Math.exp(-dt / TRAVEL_TIME))
    this.position = Math.abs(target - next) > ARRIVED_WITHIN ? next : target
  }

  /**
   * Both sides share one scale, and split the height by what each has to show.
   * Returns the USD between two of its lines.
   */
  private fitRoom(
    { columns, filter, layout, target, t }: RecentFlowsFrame,
    isAtOnce: boolean,
  ) {
    const usd = { deposit: 0, withdrawal: 0 }
    for (const column of columns) {
      if (
        column.place >= target - layout.before &&
        column.place <= target + layout.after
      ) {
        usd[column.direction] = Math.max(usd[column.direction], column.usd)
      }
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

  private drawColumn(
    drawing: Drawing,
    { place, direction, flows, usd }: FlowColumn,
    icons: Map<string, number>,
  ) {
    const { ctx, layout, theme, pxPerUsd, lineTop, t } = drawing
    const isDeposit = direction === 'deposit'
    const base = isDeposit ? lineTop : lineTop + LINE
    const x =
      snap(ctx, rackLeft(layout, drawing.position, place)) + layout.tileInset
    const width = layout.tileWidth
    const presence = presenceAtEnds(layout, x, x + width)
    const progress = flows.map((flow) =>
      drawing.reducedMotion ? 1 : ease(this.arrivals.age(getFlowKey(flow), t)),
    )
    const isWhole = progress.every((p) => p === 1)
    const color = isDeposit ? theme.chartDeposits : theme.chartWithdrawals
    const toBox = (reach: number) => ({
      x,
      y: isDeposit ? base - reach : base,
      width,
      height: reach,
      presence,
      isWhole,
    })

    ctx.save()
    // Hides what has not grown out of the line yet, and what is too tall on the way in
    ctx.beginPath()
    if (isDeposit) {
      ctx.rect(0, layout.rackTop, layout.width, lineTop - layout.rackTop)
    } else ctx.rect(0, base, layout.width, layout.rackBottom - base)
    ctx.clip()
    ctx.globalAlpha = presence
    ctx.fillStyle = color
    if (usd * pxPerUsd < LOWEST) {
      const box = toBox(LOWEST * Math.max(...progress))
      ctx.fillRect(box.x, box.y, box.width, box.height)
      ctx.restore()
      return box
    }

    const scale = ctx.getTransform().d
    const tiles = flows.map((flow, i) => {
      const height = flow.valueUsd * pxPerUsd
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
        ? snap(ctx, base - reach) + gap
        : snap(ctx, base + before) + gapBefore
      const bottom = isDeposit
        ? snap(ctx, base - before) - gapBefore
        : snap(ctx, base + reach) - gap
      const tile = { x, y: top, width, height: bottom - top }
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.roundRect(
        x,
        top,
        width,
        Math.max(0, tile.height),
        // So low that corners would take most of it, it has none
        tile.height >= 6 ? Math.min(3, width / 5) : 0,
      )
      ctx.fill()
      this.drawIcon(drawing, flow, tile, presence, icons)
    }
    ctx.restore()
    return toBox(reach)
  }

  /** The protocol's, where the tile has room for it */
  private drawIcon(
    { ctx, layout, getIcon, fade }: Drawing,
    flow: RecentBn254Flow,
    tile: Box,
    presence: number,
    icons: Map<string, number>,
  ) {
    const icon = getIcon(flow.protocolId)
    if (!icon) return
    const size = layout.iconSize
    const middle = tile.y + tile.height / 2
    const isClear =
      tile.x >= SCALE_LABELS ||
      this.grid.lines.every(
        ({ y }) =>
          y <= middle - size / 2 || y - FIGURE_HEIGHT >= middle + size / 2,
      )
    const hasRoom = tile.height >= size + 2 && isClear
    const key = getFlowKey(flow)
    const before = this.icons.get(key) ?? 0
    const alpha = clamp01(before + (hasRoom ? fade : -fade))
    if (alpha === 0) return
    icons.set(key, alpha)
    const x = tile.x + tile.width / 2
    ctx.save()
    // One that fades out of a tile that shrinks does not leave it
    ctx.beginPath()
    ctx.rect(tile.x, tile.y, tile.width, tile.height)
    ctx.clip()
    ctx.globalAlpha = alpha * presence
    ctx.beginPath()
    ctx.arc(x, middle, size / 2, 0, Math.PI * 2)
    ctx.clip()
    ctx.drawImage(icon, x - size / 2, middle - size / 2, size, size)
    ctx.restore()
  }

  /**
   * "+$148K Tornado Cash" beside a new flow in the newest column, where others
   * are still to come. Returns whether any shows
   */
  private drawArrivals(drawing: Drawing) {
    const { ctx, layout, newest, position, pxPerUsd, lineTop, t } = drawing
    // With reduced motion no later frame would take them away
    if (layout.compact || position !== newest || drawing.reducedMotion) {
      return false
    }
    const x = layout.bayLeft + layout.rackWidth + 6
    const placed: { y: number; alpha: number }[] = []
    ctx.save()
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = drawing.theme.primary
    let isShowing = false
    for (const { direction, flows, place } of drawing.shown) {
      if (place !== newest) continue
      let reach = 0
      for (const flow of flows) {
        const height = flow.valueUsd * pxPerUsd
        const offset = reach + height / 2
        reach += height
        const { alpha } = labelPresence(this.arrivals.age(getFlowKey(flow), t))
        if (alpha === 0) continue
        isShowing = true
        // Clear of the line, where most are
        const away = Math.max(offset, 9)
        const y =
          direction === 'deposit' ? lineTop - away : lineTop + LINE + away
        // Newest first, and the others step aside
        const isFree = placed.every((other) => Math.abs(other.y - y) >= 15)
        if (!isFree) continue
        placed.push({ y, alpha })
        ctx.globalAlpha = alpha
        const value = formatRoundUsd(flow.valueUsd)
        ctx.font = `600 12px ${FONT}`
        ctx.fillText(value, x, y)
        const nameX = x + ctx.measureText(value).width + 4
        ctx.font = `500 12px ${FONT}`
        const name = drawing.getName(flow.protocolId) ?? ''
        if (nameX + ctx.measureText(name).width <= layout.width) {
          ctx.fillText(name, nameX, y)
        }
      }
    }
    ctx.restore()
    return isShowing
  }
}

/** On whole device pixels, so edges stay crisp */
function snap(ctx: CanvasRenderingContext2D, px: number) {
  const scale = ctx.getTransform().d
  return Math.round(px * scale) / scale
}

function presenceAtEnds(layout: FlowsLayout, left: number, right: number) {
  return Math.min(
    // At rest, none is left of those the totals count
    smoothstep((left - layout.goneLeft) / layout.pitch),
    smoothstep((layout.width - right) / layout.fadeRight + 0.2),
  )
}

/** Each place at least partly in view */
function forEachRack(
  { ctx, layout, position }: Drawing,
  draw: (place: number, left: number, presence: number) => void,
) {
  const first = Math.floor(position - layout.bayLeft / layout.pitch) - 1
  const last = Math.ceil(position) + layout.after + 1
  for (let place = first; place <= last; place++) {
    const left = rackLeft(layout, position, place)
    const right = left + layout.rackWidth
    const presence = presenceAtEnds(layout, left, right)
    if (presence > 0) draw(place, snap(ctx, left), presence)
  }
}

function traceRack({ ctx, layout }: Drawing, left: number, inset: number) {
  ctx.beginPath()
  ctx.roundRect(
    left + inset,
    layout.rackTop + inset,
    layout.rackWidth - 2 * inset,
    layout.rackBottom - layout.rackTop - 2 * inset,
    layout.rackRadius,
  )
}

/** Dashed for minutes to come, and with a gap at those that miss flows */
function drawZeroLine(drawing: Drawing) {
  const { ctx, layout, theme, position, lineTop, newest, isKnown } = drawing
  const startOf = (place: number) =>
    snap(
      ctx,
      rackLeft(layout, position, place) - (layout.pitch - layout.rackWidth) / 2,
    )
  ctx.fillStyle = theme.primary
  const first = Math.floor(position - layout.bayLeft / layout.pitch) - 1
  for (let place = first; place <= newest; place++) {
    const left = startOf(place)
    if (left > layout.width) break
    if (!isKnown(place)) continue
    ctx.fillRect(left, lineTop, startOf(place + 1) - left, LINE)
  }
  ctx.save()
  ctx.setLineDash([3, 3])
  ctx.strokeStyle = theme.secondary
  ctx.lineWidth = LINE
  ctx.beginPath()
  ctx.moveTo(startOf(newest + 1), lineTop + LINE / 2)
  ctx.lineTo(Math.max(layout.width, startOf(newest + 1)), lineTop + LINE / 2)
  ctx.stroke()
  ctx.restore()
}

/** The bay is a place: it stays under the caption as racks slide through it */
function drawBay(drawing: Drawing) {
  const { ctx, layout, theme } = drawing
  traceRack(drawing, layout.bayLeft, 0)
  ctx.fillStyle = toRgba(theme.brand, theme.isDark ? 0.1 : 0.07)
  ctx.fill()
  // Ties the caption to its rack
  ctx.fillRect(
    layout.bayLeft + layout.tileInset,
    layout.captionY + 5,
    layout.tileWidth,
    layout.rackTop - layout.captionY - 5,
  )
}

/** Of the bay and the place pointed at, over the tiles, which would cover them */
function drawOutlines(drawing: Drawing) {
  const { ctx, layout, theme, pointed, position } = drawing
  ctx.lineWidth = 1.5
  traceRack(drawing, snap(ctx, layout.bayLeft), 0.75)
  ctx.strokeStyle = theme.brand
  ctx.stroke()
  if (pointed === undefined) return
  traceRack(drawing, snap(ctx, rackLeft(layout, position, pointed)), 0.75)
  ctx.strokeStyle = theme.primary
  ctx.stroke()
}

/** Under each column how many flows it has, and under some its time */
function drawNumbers(drawing: Drawing) {
  const { ctx, layout, theme, newest, isKnown, shown } = drawing
  const bay = Math.round(drawing.position)
  ctx.save()
  ctx.font = `500 12px ${FONT}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  forEachRack(drawing, (place, left, presence) => {
    const middle = left + layout.rackWidth / 2
    if (place <= newest) {
      const count = shown
        .filter((c) => c.place === place)
        .reduce((sum, c) => sum + c.count, 0)
      ctx.globalAlpha = presence
      ctx.fillStyle = place === bay ? theme.primary : theme.secondary
      ctx.fillText(isKnown(place) ? String(count) : '–', middle, layout.countY)
    }
    if (place % LABEL_EVERY !== 0) return
    const { time } = parseTimestamp(place * layout.minutes * UnixTime.MINUTE)
    const half = ctx.measureText(time).width / 2
    // Whole, by its outer edge: a time with its last digits cut off would be another
    ctx.globalAlpha = Math.min(
      clamp01((middle - half) / 8),
      clamp01((layout.width - middle - half) / 8),
    )
    ctx.fillStyle = theme.secondary
    ctx.fillText(time, middle, layout.timeY)
  })
  ctx.restore()
}

function drawCaption({ ctx, layout, theme, position, newest }: Drawing) {
  const place = Math.round(position)
  const word =
    place !== newest ? '' : layout.compact ? 'Newest ' : 'Newest minute '
  const value = formatPlace(place, layout.minutes)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = theme.primary
  ctx.font = `600 12px ${FONT}`
  const valueWidth = ctx.measureText(value).width
  ctx.font = `500 12px ${FONT}`
  const wordWidth = ctx.measureText(word).width
  const x = Math.min(
    layout.bayLeft + (layout.rackWidth - wordWidth - valueWidth) / 2,
    layout.width - wordWidth - valueWidth,
  )
  ctx.fillText(word, Math.round(x), layout.captionY)
  ctx.font = `600 12px ${FONT}`
  ctx.fillText(value, Math.round(x) + wordWidth, layout.captionY)
}

import { UnixTime } from '@l2beat/shared-pure'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import type { ThemeTokens } from '~/hooks/useThemeTokens'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { parseTimestamp } from '~/utils/dates'
import { formatRoundUsd } from '../../formatFigures'
import { FlowArrivals } from './FlowArrivals'
import { type FlowColumn, type FlowFilter, getFlowKey } from './flowMinutes'

const FONT = 'Roboto, sans-serif'
const GROW_SECONDS = 0.9
/** Between the tallest column and the edge */
const EDGE = 10
/** The zero line both directions start from */
const LINE = 1
/** Under the plot, for the times */
const TIMES = 22
const LABEL_EVERY_MINUTES = 5
/** A minute lower than this is an outline, as filling it taller would overstate it */
const LOWEST_FILLED = 1.5
const OUTLINE = 4
/** The minute that is running ends after the present, and needs room to */
const ROOM_SECONDS = 40
/** The scale's own figures are here, so no tile writes over them */
const SCALE_LABELS = 44

export interface RecentFlowsFrame {
  width: number
  height: number
  /** Seconds since the last frame, and a clock for what moves */
  dt: number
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
  /** The USD each side has room for, on its way to that of the tallest column */
  private room: { deposit: number; withdrawal: number } | undefined
  private filter: FlowFilter | undefined

  /** All flows, newest first, also those a filter hides: they are not new when it shows them */
  setFlows(flows: RecentBn254Flow[], t: number) {
    this.arrivals.update(flows.map(getFlowKey).reverse(), t)
  }

  /** Returns whether anything is still moving, other than time */
  draw(ctx: CanvasRenderingContext2D, frame: RecentFlowsFrame): boolean {
    const { width, height, columns, theme, pointed } = frame
    const time = getTimeScale(width, frame.minutes, frame.now)
    const { step, isMoving } = this.fitRoom(frame)
    const room = this.room ?? { deposit: 1, withdrawal: 1 }
    const plotHeight = height - TIMES
    const pxPerUsd =
      (plotHeight - LINE - 2 * EDGE) / (room.deposit + room.withdrawal)
    const lineTop = Math.round(EDGE + room.deposit * pxPerUsd)
    const lineBottom = lineTop + LINE

    ctx.clearRect(0, 0, width, height)
    if (pointed !== undefined) {
      ctx.fillStyle = theme.surfaceSecondary
      ctx.fillRect(time.toX(pointed), 0, time.minuteWidth, plotHeight)
    }

    const grid: { y: number; usd: number }[] = []
    for (let usd = step; usd <= room.deposit; usd += step) {
      grid.push({ y: Math.round(lineTop - usd * pxPerUsd), usd })
    }
    for (let usd = step; usd <= room.withdrawal; usd += step) {
      grid.push({ y: Math.round(lineBottom + usd * pxPerUsd), usd })
    }
    ctx.fillStyle = theme.divider
    for (const { y } of grid) ctx.fillRect(0, y, width, 1)

    let isGrowing = false
    for (const column of columns) {
      // Hides what has not grown out of the line yet
      ctx.save()
      ctx.beginPath()
      if (column.direction === 'deposit') ctx.rect(0, 0, width, lineTop)
      else ctx.rect(0, lineBottom, width, height - lineBottom)
      ctx.clip()
      const isWhole = this.drawColumn(ctx, frame, column, {
        x: time.toX(column.minute) + 2,
        width: Math.max(4, time.minuteWidth - 4),
        pxPerUsd,
        base: column.direction === 'deposit' ? lineTop : lineBottom,
      })
      isGrowing ||= !isWhole
      ctx.restore()
    }

    ctx.fillStyle = theme.primary
    ctx.font = `500 12px ${FONT}`
    ctx.textAlign = 'left'
    ctx.textBaseline = 'alphabetic'
    for (const { y, usd } of grid) {
      // The top line can be too near the edge for its label
      if (y > 16) ctx.fillText(formatRoundUsd(usd), 4, y - 5)
    }
    drawZeroLine(ctx, frame, time, lineTop)
    drawTimes(ctx, frame, time)
    return isMoving || isGrowing
  }

  /** Both sides share one scale, and split the height by what each has to show */
  private fitRoom({ columns, filter, dt, reducedMotion }: RecentFlowsFrame) {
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
    const target = {
      deposit: filter === 'withdrawal' ? 0 : Math.max(step / 2, usd.deposit),
      withdrawal: filter === 'deposit' ? 0 : Math.max(step / 2, usd.withdrawal),
    }
    // Another filter is another chart, there at once
    const isSameChart = filter === this.filter
    this.filter = filter
    const from = this.room && isSameChart && !reducedMotion ? this.room : target
    const closeEnough = (target.deposit + target.withdrawal) / 1000
    this.room = {
      deposit: approach(from.deposit, target.deposit, dt, closeEnough),
      withdrawal: approach(from.withdrawal, target.withdrawal, dt, closeEnough),
    }
    return {
      step,
      isMoving:
        this.room.deposit !== target.deposit ||
        this.room.withdrawal !== target.withdrawal,
    }
  }

  /** Returns whether all of it has grown out */
  private drawColumn(
    ctx: CanvasRenderingContext2D,
    frame: RecentFlowsFrame,
    { direction, flows }: FlowColumn,
    place: { x: number; width: number; pxPerUsd: number; base: number },
  ): boolean {
    const { x, width, base } = place
    const isDeposit = direction === 'deposit'
    const color = isDeposit ? frame.theme.chartEmerald : frame.theme.chartPink
    let reach = 0
    let isWhole = true
    // The newest is next to the line and pushes the earlier ones outwards
    for (const flow of flows) {
      const age = frame.reducedMotion
        ? GROW_SECONDS
        : this.arrivals.age(getFlowKey(flow), frame.t)
      if (age < GROW_SECONDS) isWhole = false
      if (age < 0) continue
      const height = flow.valueUsd * place.pxPerUsd
      reach += height * easeOutQuint(Math.min(1, age / GROW_SECONDS))
      const y = isDeposit ? base - reach : base + reach - height
      // The line between two tiles comes off the taller ones only
      const tile = { x, y, width, height: height > 10 ? height - 1 : height }
      ctx.fillStyle = color
      ctx.fillRect(tile.x, tile.y, tile.width, tile.height)
      drawTileLabel(ctx, frame, flow, tile)
    }
    if (isWhole && reach < LOWEST_FILLED) {
      ctx.strokeStyle = color
      ctx.lineWidth = 1
      ctx.strokeRect(
        x + 0.5,
        (isDeposit ? base - OUTLINE : base) + 0.5,
        width - 1,
        OUTLINE - 1,
      )
    }
    return isWhole
  }
}

/** The protocol's icon and the value, where the tile has room for them */
function drawTileLabel(
  ctx: CanvasRenderingContext2D,
  { getIcon }: RecentFlowsFrame,
  flow: RecentBn254Flow,
  tile: { x: number; y: number; width: number; height: number },
) {
  const icon = getIcon(flow.protocolId)
  const size = Math.min(18, tile.width - 6)
  if (!icon || tile.height < size + 6) return
  const hasText =
    tile.height >= size + 22 && tile.width >= 32 && tile.x > SCALE_LABELS
  const x = tile.x + tile.width / 2
  const y = tile.y + tile.height / 2 - (hasText ? 8 : 0)
  ctx.save()
  ctx.beginPath()
  ctx.arc(x, y, size / 2, 0, Math.PI * 2)
  ctx.clip()
  ctx.drawImage(icon, x - size / 2, y - size / 2, size, size)
  ctx.restore()
  if (!hasText) return
  // Dark on the green in both themes
  ctx.fillStyle = flow.direction === 'deposit' ? '#131215' : '#ffffff'
  ctx.font = `700 11px ${FONT}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(formatRoundUsd(flow.valueUsd), x, y + size / 2 + 8)
}

/** Solid as far as the blocks go, and dashed where they have not come yet */
function drawZeroLine(
  ctx: CanvasRenderingContext2D,
  { width, theme, head, listedFrom }: RecentFlowsFrame,
  { toX }: TimeScale,
  top: number,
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
  ctx.fillStyle = theme.secondary
  ctx.font = `500 12px ${FONT}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  const every = LABEL_EVERY_MINUTES * UnixTime.MINUTE
  const first = Math.ceil(toTime(0) / every) * every
  for (let minute = first; toX(minute) < width; minute += every) {
    const { time } = parseTimestamp(minute)
    const x = toX(minute) + minuteWidth / 2
    const half = ctx.measureText(time).width / 2
    if (x >= half && x <= width - half) ctx.fillText(time, x, height - 4)
  }
}

function easeOutQuint(t: number) {
  return 1 - (1 - t) ** 5
}

/** The same share of the way in the same time, at any frame rate */
function approach(from: number, to: number, dt: number, closeEnough: number) {
  const next = to + (from - to) * Math.exp(-4 * dt)
  return Math.abs(next - to) < closeEnough ? to : next
}

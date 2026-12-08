import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { formatRoundUsd } from '../../formatFigures'
import { clamp01 } from './Glide'
import type { RecentFlowsFrame } from './recentFlowsScene'
import {
  type Box,
  FIGURE_HEIGHT,
  FONT,
  type GridLine,
  getTileText,
} from './ScaleGrid'

/** How far the scale's figures reach, which no tile writes over */
const SCALE_LABELS = 44

/** How far each has faded in */
export interface TileLabel {
  icon: number
  text: number
}

/** The protocol's icon and the value, where what shows of the tile has room for them */
export function drawTileLabel(
  ctx: CanvasRenderingContext2D,
  { getIcon, theme }: Pick<RecentFlowsFrame, 'getIcon' | 'theme'>,
  flow: RecentBn254Flow,
  tile: Box,
  before: TileLabel | undefined,
  fade: number,
  grid: GridLine[],
): TileLabel | undefined {
  const icon = getIcon(flow.protocolId)
  const size = Math.min(18, tile.width - 6)
  if (!icon) return
  const value = formatRoundUsd(flow.valueUsd)
  ctx.font = `700 11px ${FONT}`
  const middle = tile.y + tile.height / 2
  const reach = size / 2 + 10
  const isClear =
    tile.x >= SCALE_LABELS ||
    (tile.x >= 0 &&
      grid.every(
        ({ y }) => y <= middle - reach || y - FIGURE_HEIGHT >= middle + reach,
      ))
  const hasIcon = tile.height >= size + 6 && isClear
  const iconAlpha = clamp01((before?.icon ?? 0) + (hasIcon ? fade : -fade))
  // After the icon, which else moves for a value that a shrinking tile has no time to show
  const hasText =
    hasIcon &&
    iconAlpha >= 0.5 &&
    tile.height >= size + 22 &&
    // As wide as most, so it is not just the small ones that show theirs
    Math.max(ctx.measureText(value).width, ctx.measureText('$888K').width) +
      3 <=
      tile.width
  if (iconAlpha === 0) return
  const text = clamp01((before?.text ?? 0) + (hasText ? fade : -fade))
  const x = tile.x + tile.width / 2
  // A tile can shrink faster than they fade
  const textAlpha = Math.min(text, clamp01((tile.height - size - 14) / 8))
  // Out of the value's way before that shows
  const y = middle - 8 * clamp01(2 * textAlpha)
  ctx.save()
  // One that fades out of a tile that shrinks does not leave it
  ctx.beginPath()
  ctx.rect(tile.x, tile.y, tile.width, tile.height)
  ctx.clip()
  ctx.globalAlpha = clamp01(2 * textAlpha - 1)
  ctx.fillStyle = getTileText(flow.direction, theme)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(value, x, middle + size / 2)
  ctx.globalAlpha = Math.min(iconAlpha, clamp01((tile.height - size) / 6))
  ctx.beginPath()
  ctx.arc(x, y, size / 2, 0, Math.PI * 2)
  ctx.clip()
  ctx.drawImage(icon, x - size / 2, y - size / 2, size, size)
  ctx.restore()
  return { icon: iconAlpha, text }
}

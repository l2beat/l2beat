import type { ThemeTokens } from '~/hooks/useThemeTokens'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { formatRoundUsd } from '../../formatFigures'

export const FONT = 'Roboto, sans-serif'
/** Over its line, for a figure of the scale */
export const FIGURE_HEIGHT = 17

/** Over a tile. White only on the blue of the light theme, which is too dark for dark text */
function getFigureColor(
  direction: RecentBn254Flow['direction'],
  { isDark }: ThemeTokens,
) {
  return direction === 'deposit' && !isDark ? '#ffffff' : '#131215'
}

export interface Box {
  x: number
  y: number
  width: number
  height: number
}

export interface GridLine {
  direction: RecentBn254Flow['direction']
  usd: number
  y: number
  alpha: number
}

/** The lines and figures of the USD scale, which fade as they come and go */
export class ScaleGrid {
  /** Including those that fade out */
  lines: GridLine[] = []

  /** A line at each step */
  update({
    step,
    end,
    toY,
    fade,
    top,
  }: {
    step: number
    /** The USD each side goes up to */
    end: Record<GridLine['direction'], number>
    toY: (direction: GridLine['direction'], usd: number) => number
    fade: number
    /** The highest a line can be and have room for its figure */
    top: number
  }) {
    const wanted = (['deposit', 'withdrawal'] as const).flatMap((direction) =>
      Array.from({ length: Math.floor(end[direction] / step) }, (_, i) => {
        const usd = (i + 1) * step
        return { direction, usd, y: toY(direction, usd) }
      }).filter(({ y }) => y >= top),
    )
    const isSame = (a: Omit<GridLine, 'alpha'>, b: Omit<GridLine, 'alpha'>) =>
      a.direction === b.direction && a.usd === b.usd
    const leaving = this.lines.flatMap((line) => {
      const y = toY(line.direction, line.usd)
      // The scale can take it to the zero line faster than it fades
      const clear = Math.abs(y - toY(line.direction, 0)) - FIGURE_HEIGHT
      const alpha = Math.min(line.alpha - fade, clear / (1.5 * FIGURE_HEIGHT))
      const isOver = wanted.some(
        (w) => isSame(w, line) || Math.abs(w.y - y) < FIGURE_HEIGHT,
      )
      return alpha <= 0 || isOver ? [] : { ...line, y, alpha }
    })
    this.lines = [
      ...wanted.map((line) => {
        const before = this.lines.find((l) => isSame(l, line))?.alpha ?? 0
        return { ...line, alpha: Math.min(1, before + fade) }
      }),
      // Nearest to zero first, so one pushed into another is the one to go
      ...leaving.flatMap((line, i) => {
        const clear =
          Math.min(
            ...leaving
              .slice(0, i)
              .filter((l) => l.direction === line.direction)
              .map((l) => Math.abs(l.y - line.y)),
          ) - FIGURE_HEIGHT
        const alpha = Math.min(line.alpha, clear / (1.5 * FIGURE_HEIGHT))
        return alpha <= 0 ? [] : { ...line, alpha }
      }),
    ]
  }

  drawLines(ctx: CanvasRenderingContext2D, width: number, color: string) {
    ctx.fillStyle = color
    for (const { y, alpha } of this.lines) {
      ctx.globalAlpha = alpha
      ctx.fillRect(0, y, width, 1)
    }
    ctx.globalAlpha = 1
  }

  /** In another colour where they are over a tile */
  drawFigures(
    ctx: CanvasRenderingContext2D,
    {
      width,
      height,
      theme,
    }: { width: number; height: number; theme: ThemeTokens },
    filled: Record<GridLine['direction'], Box[]>,
  ) {
    const toPath = (boxes: Box[]) => {
      const path = new Path2D()
      for (const box of boxes) path.rect(box.x, box.y, box.width, box.height)
      return path
    }
    const deposits = toPath(filled.deposit)
    const withdrawals = toPath(filled.withdrawal)
    const around = toPath([...filled.deposit, ...filled.withdrawal])
    around.rect(-width, 0, 3 * width, height)
    ctx.font = `500 12px ${FONT}`
    ctx.textAlign = 'left'
    ctx.textBaseline = 'alphabetic'
    for (const [area, color] of [
      [around, theme.primary],
      [deposits, getFigureColor('deposit', theme)],
      [withdrawals, getFigureColor('withdrawal', theme)],
    ] as const) {
      ctx.save()
      ctx.clip(area, 'evenodd')
      ctx.fillStyle = color
      for (const { y, usd, alpha } of this.lines) {
        ctx.globalAlpha = alpha
        ctx.fillText(formatRoundUsd(usd), 4, y - 5)
      }
      ctx.restore()
    }
  }
}

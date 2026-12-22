import { formatCurrency } from '@l2beat/shared-pure'
import { useRef, useState } from 'react'
import type { FlowsGraphChainData } from '~/server/features/layer2s/interop/getInteropFlowsOverview'
import { cn } from '~/utils/cn'
import type { InteropChainWithIcon } from '../../chain-selector/types'
import { useInteropFlows } from '../utils/InteropFlowsContext'
import type {
  ChainNodeLayout,
  FlowsGraphLayout,
} from './utils/computeGraphLayout'
import {
  type DenseGeometry,
  getSideLabels,
  type SideLabel,
} from './utils/denseLayout'
import { getChainColor } from './utils/getChainColor'

interface ChainBubblesLayerProps {
  interopChains: InteropChainWithIcon[]
  layout: FlowsGraphLayout
  chainData: FlowsGraphChainData[]
  isSmallScreen: boolean
  /** Center of the graph, on both axes. */
  center: number
  dense: DenseGeometry | undefined
  linkChains?: boolean
}

export function ChainBubblesLayer({
  interopChains,
  layout,
  chainData,
  isSmallScreen,
  center,
  dense,
  linkChains,
}: ChainBubblesLayerProps) {
  const { highlightedChains, pinnedChainId, toggleHighlightedChain } =
    useInteropFlows()
  const sideLabels = dense?.hasLabels
    ? getSideLabels(layout, center)
    : undefined
  // At most half the gap between neighbours, so tap areas never overlap
  const tapRadius = dense
    ? Math.min(MAX_TAP_RADIUS, (Math.PI * dense.circleRadius) / layout.size)
    : MAX_TAP_RADIUS

  return interopChains.map((chain) => {
    const nodeLayout = layout.get(chain.id)
    if (!chain || !nodeLayout) return null

    const sideLabel = sideLabels?.get(chain.id)
    const label = !dense
      ? getStackedLabel(nodeLayout, chain.name, isSmallScreen)
      : sideLabel && getSideLabel(sideLabel, chain.name)

    const netFlow = chainData.find((f) => f.chainId === chain.id)?.netFlow ?? 0

    return (
      <ChainBubble
        key={chain.id}
        chain={chain}
        layout={nodeLayout}
        highlightedChains={highlightedChains}
        color={getChainColor(interopChains, chain.id)}
        netFlow={netFlow}
        label={label}
        tapRadius={tapRadius}
        {...(linkChains
          ? { href: chain.href }
          : chain.id !== pinnedChainId && {
              onClick: () => toggleHighlightedChain(chain.id),
            })}
      />
    )
  })
}

interface ChainBubbleProps {
  chain: InteropChainWithIcon
  layout: ChainNodeLayout
  highlightedChains: string[]
  color: string
  netFlow: number
  /** Missing when names don't fit; ChainsLegend lists them instead. */
  label: BubbleLabel | undefined
  tapRadius: number
  href?: string
  onClick?: () => void
}

function ChainBubble({
  chain,
  layout,
  highlightedChains,
  color,
  netFlow,
  label,
  tapRadius,
  href,
  onClick,
}: ChainBubbleProps) {
  const { x, y, radius } = layout
  const iconSize = radius * 1.1
  const netFlowText = `${netFlow > 0 ? '+' : ''}${formatCurrency(netFlow, 'usd')}`

  const highlighted = highlightedChains.includes(chain.id)

  // Chromium ignores text-underline-offset and skip-ink on SVG text, so a CSS
  // underline cuts through the descenders. Draw it below them instead, sized
  // from each line's rendered width.
  const nameRef = useRef<SVGTextElement>(null)
  const [underlineWidths, setUnderlineWidths] = useState<number[]>()
  const measureUnderlines = () => {
    const lines = nameRef.current?.querySelectorAll('tspan')
    if (lines) {
      setUnderlineWidths(
        Array.from(lines, (line) => line.getComputedTextLength()),
      )
    }
  }

  const { fillOpacity, strokeWidth, strokeOpacity } = getBubbleStyle(
    highlighted,
    highlightedChains.length,
  )

  const content = (
    <>
      {/* Cover roads and parked particles under transparent icons. Clipping
          the animated layer instead makes WebKit repaint the clip each frame. */}
      <circle cx={x} cy={y} r={4} className="fill-surface-primary" />
      <circle
        cx={x}
        cy={y}
        r={radius}
        fill={color}
        stroke={color}
        fillOpacity={fillOpacity}
        strokeWidth={strokeWidth}
        strokeOpacity={strokeOpacity}
      />
      <image
        href={chain.iconUrl}
        x={x - iconSize / 2}
        y={y - iconSize / 2}
        width={iconSize}
        height={iconSize}
      />
      {label ? (
        <>
          <text
            ref={nameRef}
            x={label.x}
            y={label.nameY}
            textAnchor={label.textAnchor}
            className={cn('fill-primary font-medium', label.nameClassName)}
          >
            {label.nameLines.map((line, index) => (
              <tspan
                key={line}
                x={label.x}
                dy={index === 0 ? 0 : label.nameLineHeight}
              >
                {line}
              </tspan>
            ))}
          </text>
          {href &&
            underlineWidths?.map((width, index) => {
              const lineY =
                label.nameY + index * label.nameLineHeight + UNDERLINE_GAP
              const x1 =
                label.textAnchor === 'start'
                  ? label.x
                  : label.textAnchor === 'end'
                    ? label.x - width
                    : label.x - width / 2
              return (
                <line
                  key={index}
                  x1={x1}
                  x2={x1 + width}
                  y1={lineY}
                  y2={lineY}
                  strokeWidth={1}
                  className="pointer-events-none stroke-primary opacity-0 group-hover/chain:opacity-100"
                />
              )
            })}
          <text
            x={label.x}
            y={label.netFlowY}
            textAnchor={label.textAnchor}
            className={cn(
              'font-medium text-label-value-12',
              netFlow > 0 ? 'fill-positive' : 'fill-negative',
            )}
          >
            {netFlowText}
          </text>
        </>
      ) : (
        <>
          <title>{chain.name}</title>
          {/* Small bubbles are hard to tap */}
          <circle cx={x} cy={y} r={tapRadius} fill="transparent" />
        </>
      )}
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        aria-label={chain.name}
        className="group/chain"
        onMouseEnter={measureUnderlines}
      >
        {content}
      </a>
    )
  }
  // The pinned chain can't be toggled
  if (!onClick) return <g>{content}</g>

  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={highlighted}
      aria-label={`${chain.name}, net flow ${netFlowText}`}
      className="group/chain cursor-pointer outline-none"
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return
        // Space would scroll the page
        e.preventDefault()
        if (!e.repeat) onClick()
      }}
    >
      {content}
      <circle
        cx={x}
        cy={y}
        r={radius + FOCUS_RING_GAP}
        fill="none"
        strokeWidth={2}
        className="pointer-events-none stroke-brand opacity-0 group-focus-visible/chain:opacity-100"
      />
    </g>
  )
}

/** Distance from a name line's baseline to its underline, below descenders. */
const UNDERLINE_GAP = 4

const MAX_TAP_RADIUS = 16
const FOCUS_RING_GAP = 4

interface BubbleLabel {
  x: number
  nameY: number
  nameLines: string[]
  nameLineHeight: number
  nameClassName: string
  netFlowY: number
  textAnchor: 'start' | 'middle' | 'end'
}

/** Name and net flow stacked under the bubble. */
function getStackedLabel(
  { x, y, radius }: ChainNodeLayout,
  name: string,
  isSmallScreen: boolean,
): BubbleLabel {
  const nameLines = getChainNameLines(name, isSmallScreen)
  const nameLineHeight = isSmallScreen ? 11 : 12
  const nameY = y + radius + 16
  return {
    x,
    nameY,
    nameLines,
    nameLineHeight,
    nameClassName: isSmallScreen
      ? 'text-label-value-13'
      : 'text-label-value-14',
    netFlowY: nameY + (nameLines.length - 1) * nameLineHeight + 17,
    textAnchor: 'middle',
  }
}

/** Name and net flow beside the bubble, outside the circle. */
function getSideLabel(
  { x, y, textAnchor }: SideLabel,
  name: string,
): BubbleLabel {
  return {
    x,
    nameY: y - 2,
    nameLines: [name],
    nameLineHeight: 12,
    nameClassName: 'text-label-value-13',
    netFlowY: y + 11,
    textAnchor,
  }
}

function getBubbleStyle(highlighted: boolean, highlightedCount: number) {
  if (highlighted) {
    return { fillOpacity: 0.3, strokeWidth: 4, strokeOpacity: 1 }
  }
  if (highlightedCount === 2) {
    return { fillOpacity: 0.1125, strokeWidth: 0, strokeOpacity: 0 }
  }
  return { fillOpacity: 0.15, strokeWidth: 1.5, strokeOpacity: 0.5 }
}

const MOBILE_LABEL_MAX_LINE_LENGTH = 13

function getChainNameLines(name: string, isSmallScreen: boolean): string[] {
  if (!isSmallScreen) return [name]

  const words = name.trim().split(/\s+/)
  if (words.length <= 1) return [name]

  const lines: string[] = []
  let currentLine = words[0] ?? ''

  for (const word of words.slice(1)) {
    const nextLine = `${currentLine} ${word}`
    if (nextLine.length <= MOBILE_LABEL_MAX_LINE_LENGTH || lines.length === 1) {
      currentLine = nextLine
      continue
    }

    lines.push(currentLine)
    currentLine = word
  }

  lines.push(currentLine)
  return lines
}

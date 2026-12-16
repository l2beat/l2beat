import { useRef, useState } from 'react'
import { useResizeObserver } from '~/hooks/useResizeObserver'
import { cn } from '~/utils/cn'
import { N } from '../../crypto/constants'
import { pathSiblings } from '../../examples'
import { WidgetFrame } from './ui'

const HEIGHT = 4
const LEAVES = 2 ** HEIGHT
const ROW = 46
const RADIUS = 11
/** Free space kept between two neighbouring leaves. */
const LEAF_GAP = 2

type Role = 'path' | 'sibling' | 'other'

/** A small Merkle tree: pick a leaf and see what a signature carries for it. */
export function MerklePath() {
  const [leaf, setLeaf] = useState(6)
  const ref = useRef<HTMLDivElement>(null)
  // Zero while the level is hidden, and unknown before the first layout.
  const width = useResizeObserver({ ref }).width || 640
  const spacing = width / LEAVES
  // On a phone the leaves sit closer than two full circles, so nodes shrink.
  const radius = Math.min(RADIUS, (spacing - LEAF_GAP) / 2)
  const fontSize = Math.min(10, radius * 1.2)
  const x = (z: number, j: number) => (j + 0.5) * 2 ** z * spacing
  const y = (z: number) => RADIUS + 4 + (HEIGHT - z) * ROW
  const role = (z: number, j: number): Role => {
    const onPath = Math.floor(leaf / 2 ** z)
    if (j === onPath) return 'path'
    if (z < HEIGHT && j === (onPath ^ 1)) return 'sibling'
    return 'other'
  }

  const nodes: { z: number; j: number }[] = []
  for (let z = 0; z <= HEIGHT; z++) {
    for (let j = 0; j < 2 ** (HEIGHT - z); j++) nodes.push({ z, j })
  }

  return (
    <WidgetFrame
      title="Explore a Merkle path"
      hint="Click any leaf (one-time key) along the bottom. The signature supplies one sibling hash per level so the verifier can hash its way up to the root."
    >
      <div ref={ref} className="w-full">
        <svg
          width={width}
          height={y(0) + RADIUS + 4}
          role="group"
          aria-label={`Merkle tree of ${LEAVES} leaves with the path of leaf ${leaf}`}
        >
          {nodes
            .filter((n) => n.z < HEIGHT)
            .map(({ z, j }) => (
              <line
                key={`e${z}-${j}`}
                x1={x(z, j)}
                y1={y(z)}
                x2={x(z + 1, j >> 1)}
                y2={y(z + 1)}
                className={cn(
                  'stroke-2',
                  role(z, j) === 'path' ? 'stroke-brand' : 'stroke-divider',
                )}
              />
            ))}
          {nodes.map(({ z, j }) => {
            const r = role(z, j)
            const isLeaf = z === 0
            return (
              <g
                key={`n${z}-${j}`}
                {...(isLeaf && {
                  role: 'button',
                  tabIndex: 0,
                  'aria-label': `Leaf ${j}`,
                  'aria-pressed': j === leaf,
                  onClick: () => setLeaf(j),
                  onKeyDown: (e: React.KeyboardEvent) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setLeaf(j)
                    }
                  },
                  // An SVG group has no reliable outline, so focus rings the circle.
                  className: 'group/leaf cursor-pointer focus:outline-none',
                })}
              >
                {isLeaf && (
                  // Keeps the whole slot clickable when the circle is small.
                  <rect
                    x={x(z, j) - spacing / 2}
                    y={y(z) - RADIUS - 4}
                    width={spacing}
                    height={2 * RADIUS + 8}
                    fill="transparent"
                  />
                )}
                <circle
                  cx={x(z, j)}
                  cy={y(z)}
                  r={radius}
                  className={cn(
                    r === 'path' && 'fill-brand',
                    r === 'sibling' && 'fill-primary',
                    r === 'other' && 'fill-surface-tertiary',
                    isLeaf && r === 'other' && 'group-hover/leaf:fill-divider',
                    isLeaf &&
                      'group-focus-visible/leaf:stroke-2 group-focus-visible/leaf:stroke-primary',
                  )}
                />
                <text
                  x={x(z, j)}
                  y={y(z)}
                  dy="0.35em"
                  textAnchor="middle"
                  fontSize={fontSize}
                  className={cn(
                    'pointer-events-none select-none font-medium',
                    r === 'path' && 'fill-white',
                    r === 'sibling' && 'fill-primary-invert',
                    r === 'other' && 'fill-primary',
                  )}
                >
                  {isLeaf || r === 'sibling' ? j : z === HEIGHT ? 'R' : ''}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-label-value-13">
        <Legend className="bg-brand">Computed by the verifier</Legend>
        <Legend className="bg-primary">Carried in the signature</Legend>
        <Legend className="bg-surface-tertiary">Not needed</Legend>
      </ul>
      <p className="text-paragraph-14 md:text-paragraph-15">
        For leaf {leaf}, the signature carries {HEIGHT} sibling hashes (
        {HEIGHT * N} bytes), and the verifier runs {HEIGHT} hashes to reach root
        R. Numbering nodes from 0 left to right at each level, those siblings
        are nodes {pathSiblings(leaf, HEIGHT).join(', ')} from the bottom up: at
        each step, the verifier pairs its current node with its neighbor and
        moves to the parent above. leanSPHINCS’s real trees have heights 5 and
        18 (plus 10 in FORS), so their paths carry 5, 10, or 18 siblings.
      </p>
    </WidgetFrame>
  )
}

function Legend({
  className,
  children,
}: {
  className: string
  children: string
}) {
  return (
    <li className="flex items-center gap-1.5">
      <span aria-hidden className={cn('size-3 rounded-full', className)} />
      {children}
    </li>
  )
}

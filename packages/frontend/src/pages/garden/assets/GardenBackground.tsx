import {
  type CSSProperties,
  type RefObject,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import { PageBackdrop, PageBackdropScenery } from '~/layouts/PageBackdrop'
import { cn } from '~/utils/cn'

type MoonPhase = 0 | 1 | 2 | 3

interface MoonBurst {
  id: number
  phase: MoonPhase
}

const MOON_PHASES = 4
const MAX_ACTIVE_BURSTS = 4
const BURST_LIFETIME_MS = 1800

const BLOCKING_SELECTOR =
  'a, button, input, select, textarea, summary, label, img, svg, canvas, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"])'

const PHASE_LABELS: Record<MoonPhase, string> = {
  0: 'crescent',
  1: 'waxing gibbous',
  2: 'full moon',
  3: 'lunar eclipse',
}

/** A sky wash, a sun and two hills. In dark mode the day turns into night. */
export function GardenBackground() {
  const moonRef = useRef<SVGSVGElement>(null)
  const [focused, setFocused] = useState(false)
  const { clickCount, phase, hovered, bursts, advancePhase } =
    useMoonEasterEgg(moonRef)

  return (
    <>
      <PageBackdrop
        name="garden"
        ground={['var(--garden-hill-far)', 'var(--garden-hill-near)']}
      >
        <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-garden-sky to-transparent" />
        <PageBackdropScenery>
          <Stars twinkleCount={clickCount} />
          <ShootingStars bursts={bursts} />
          <Sun className="absolute top-10 right-14 max-md:top-6 max-md:right-6 max-md:scale-75 max-md:opacity-60 dark:hidden" />
          <InteractiveMoon
            svgRef={moonRef}
            clickCount={clickCount}
            phase={phase}
            hovered={hovered}
            focused={focused}
            bursts={bursts}
            className="absolute top-10 right-14 hidden max-md:top-6 max-md:right-6 max-md:scale-75 max-md:opacity-60 dark:block"
          />
          <svg
            className="absolute bottom-0 left-0 h-36 w-full"
            viewBox="0 0 1200 160"
            preserveAspectRatio="none"
          >
            <path
              d="M0 90 C200 40 380 120 600 80 C820 40 1000 110 1200 70 L1200 160 L0 160 Z"
              className="fill-(--garden-hill-far)"
            />
            <path
              d="M0 130 C260 90 460 150 720 115 C940 85 1080 140 1200 115 L1200 160 L0 160 Z"
              className="fill-(--garden-hill-near)"
            />
          </svg>
        </PageBackdropScenery>
      </PageBackdrop>
      {/* Hidden until keyboard-focused so pointer clicks stay on foreground UI; shows the live phase when the moon is scrolled behind content. */}
      <button
        type="button"
        onClick={advancePhase}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-label={`Moon: ${PHASE_LABELS[phase]}, cycle phase`}
        className="sr-only pointer-events-none hidden focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:right-3 focus-visible:z-50 focus-visible:rounded-md focus-visible:bg-surface-primary focus-visible:px-2.5 focus-visible:py-1 focus-visible:font-medium focus-visible:text-label-value-12 focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:block"
      >
        Moon: {PHASE_LABELS[phase]}
      </button>
    </>
  )
}

export function Sun({ className }: { className?: string }) {
  const rays = Array.from({ length: 8 }, (_, i) => i * 45)
  return (
    <svg
      width={112}
      height={112}
      viewBox="0 0 112 112"
      className={cn('overflow-visible text-garden-sun', className)}
    >
      <circle cx="56" cy="56" r="52" className="fill-garden-sun/25" />
      <g
        style={{
          transformBox: 'fill-box',
          transformOrigin: '50% 50%',
          animation: 'garden-spin 90s linear infinite',
        }}
      >
        {rays.map((angle) => (
          <line
            key={angle}
            x1="56"
            y1="14"
            x2="56"
            y2="24"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            transform={`rotate(${angle} 56 56)`}
          />
        ))}
      </g>
      <circle cx="56" cy="56" r="22" fill="currentColor" />
      <circle cx="56" cy="56" r="22" className="fill-white/25" />
    </svg>
  )
}

export function Moon({ className }: { className?: string }) {
  return (
    <svg
      width={112}
      height={112}
      viewBox="0 0 112 112"
      className={cn('overflow-visible text-garden-moon', className)}
    >
      <circle cx="56" cy="56" r="52" className="fill-garden-moon/5" />
      <path
        d="M52.93 34.22 A22 22 0 1 0 76.58 63.78 A19 19 0 1 1 52.93 34.22 Z"
        fill="currentColor"
      />
    </svg>
  )
}

/**
 * The backdrop sits behind the page (`-z-10 pointer-events-none`) so the moon's
 * halo stays under the search bar and table card. Listen on the layout root
 * instead, firing only when a pointer lands on the exposed part of the moon.
 */
function useMoonEasterEgg(moonRef: RefObject<SVGSVGElement | null>) {
  const [clickCount, setClickCount] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [bursts, setBursts] = useState<MoonBurst[]>([])
  const hoveredRef = useRef(false)
  const clickCountRef = useRef(0)
  const timersRef = useRef<Set<number>>(new Set())

  const advancePhase = useCallback(() => {
    const nextCount = clickCountRef.current + 1
    clickCountRef.current = nextCount
    const nextPhase = (nextCount % MOON_PHASES) as MoonPhase

    setClickCount(nextCount)
    setBursts((prev) =>
      [...prev, { id: nextCount, phase: nextPhase }].slice(-MAX_ACTIVE_BURSTS),
    )

    const timer = window.setTimeout(() => {
      timersRef.current.delete(timer)
      setBursts((prev) => prev.filter((burst) => burst.id !== nextCount))
    }, BURST_LIFETIME_MS)
    timersRef.current.add(timer)
  }, [])

  useEffect(() => {
    const moonEl = moonRef.current
    const root = moonEl?.closest<HTMLElement>('[data-with-backdrop]')
    if (!moonEl || !root) return

    const updateHover = (next: boolean) => {
      if (hoveredRef.current === next) return
      hoveredRef.current = next
      root.style.cursor = next ? 'pointer' : ''
      setHovered(next)
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      updateHover(
        isExposedMoonHit(moonEl, root, e.target, e.clientX, e.clientY),
      )
    }

    const handlePointerLeave = () => {
      updateHover(false)
    }

    const handleMouseDown = (e: MouseEvent) => {
      if (
        e.detail > 1 &&
        isExposedMoonHit(moonEl, root, e.target, e.clientX, e.clientY)
      ) {
        e.preventDefault()
      }
    }

    const handleClick = (e: MouseEvent) => {
      if (e.button !== 0) return
      if (window.getSelection()?.toString()) return
      if (!isExposedMoonHit(moonEl, root, e.target, e.clientX, e.clientY)) {
        return
      }
      advancePhase()
    }

    root.addEventListener('pointermove', handlePointerMove)
    root.addEventListener('pointerleave', handlePointerLeave)
    root.addEventListener('mousedown', handleMouseDown)
    root.addEventListener('click', handleClick)

    return () => {
      root.removeEventListener('pointermove', handlePointerMove)
      root.removeEventListener('pointerleave', handlePointerLeave)
      root.removeEventListener('mousedown', handleMouseDown)
      root.removeEventListener('click', handleClick)
      updateHover(false)
      for (const timer of timersRef.current) {
        window.clearTimeout(timer)
      }
      timersRef.current.clear()
    }
  }, [moonRef, advancePhase])

  return {
    clickCount,
    phase: (clickCount % MOON_PHASES) as MoonPhase,
    hovered,
    bursts,
    advancePhase,
  }
}

function isTransparentBackground(bg: string): boolean {
  if (!bg || bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)') return true
  return /[,/]\s*0(?:\.0+)?\s*\)$/.test(bg)
}

function isExposedMoonHit(
  moonEl: SVGSVGElement,
  root: HTMLElement,
  target: EventTarget | null,
  clientX: number,
  clientY: number,
): boolean {
  const rect = moonEl.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return false

  const dx = clientX - (rect.left + rect.width / 2)
  const dy = clientY - (rect.top + rect.height / 2)
  const hitRadius = rect.width * 0.36
  if (dx * dx + dy * dy > hitRadius * hitRadius) return false

  if (!(target instanceof Element) || !root.contains(target)) return false

  let el: Element | null = target
  while (el && el !== root) {
    if (el.matches(BLOCKING_SELECTOR)) return false
    const style = window.getComputedStyle(el)
    if (
      !isTransparentBackground(style.backgroundColor) ||
      style.backgroundImage !== 'none'
    ) {
      return false
    }
    el = el.parentElement
  }

  return true
}

// Phase 0 matches the resting crescent cutout (r=19 at 66,48); later phases slide it off.
const MASK_SHADOW_TRANSFORM: Record<MoonPhase, string> = {
  0: 'translate(0px, 0px)',
  1: 'translate(13px, -10px)',
  2: 'translate(32px, -25px)',
  3: 'translate(32px, -25px)',
}

// Each consecutive click enters a distinct keyframe name, so rapid clicks re-trigger without remounting the mask.
const PHASE_ANIMATION: Record<MoonPhase, string> = {
  0: 'garden-moon-flip .7s ease-out',
  1: 'garden-moon-boing .55s ease-out',
  2: 'garden-moon-pop .5s ease-out',
  3: 'garden-moon-eclipse .65s ease-out',
}

const CRATERS = [
  { cx: 48, cy: 49, r: 4.5 },
  { cx: 63, cy: 45, r: 3 },
  { cx: 61, cy: 62, r: 5.5 },
  { cx: 45, cy: 63, r: 2.5 },
]

const SPARKLE_PATH = 'M0 -6 Q0 0 6 0 Q0 0 0 6 Q0 0 -6 0 Q0 0 0 -6 Z'

interface SparkleSpec {
  x: number
  y: number
  delay: number
  size: number
  gold?: boolean
}

const PHASE_SPARKLES: Record<MoonPhase, SparkleSpec[]> = {
  1: [
    { x: -30, y: -18, delay: 0, size: 0.85 },
    { x: 26, y: 24, delay: 80, size: 0.7 },
  ],
  2: [
    { x: -32, y: -16, delay: 0, size: 0.9 },
    { x: 30, y: -20, delay: 60, size: 0.75, gold: true },
    { x: -24, y: 28, delay: 110, size: 0.7 },
    { x: 30, y: 22, delay: 150, size: 0.85 },
  ],
  3: [
    { x: -34, y: -18, delay: 0, size: 0.95, gold: true },
    { x: 32, y: -24, delay: 50, size: 1, gold: true },
    { x: -30, y: 24, delay: 100, size: 0.8 },
    { x: 34, y: 18, delay: 140, size: 0.85, gold: true },
    { x: 2, y: -36, delay: 180, size: 0.75 },
  ],
  0: [
    { x: -34, y: -14, delay: 0, size: 0.9 },
    { x: 0, y: -36, delay: 40, size: 0.85, gold: true },
    { x: 34, y: -14, delay: 80, size: 0.9 },
    { x: 30, y: 24, delay: 110, size: 0.8, gold: true },
    { x: -6, y: 34, delay: 140, size: 0.75 },
    { x: -32, y: 22, delay: 170, size: 0.85, gold: true },
  ],
}

function InteractiveMoon({
  svgRef,
  clickCount,
  phase,
  hovered,
  focused,
  bursts,
  className,
}: {
  svgRef: RefObject<SVGSVGElement | null>
  clickCount: number
  phase: MoonPhase
  hovered: boolean
  focused: boolean
  bursts: MoonBurst[]
  className?: string
}) {
  const maskId = useId()
  const isEclipse = phase === 3

  return (
    <svg
      ref={svgRef}
      width={112}
      height={112}
      viewBox="0 0 112 112"
      className={cn('overflow-visible text-garden-moon', className)}
    >
      <defs>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="112"
          height="112"
        >
          <circle cx="56" cy="56" r="22" fill="white" />
          <circle
            cx="66"
            cy="48"
            r="19"
            fill="black"
            className="transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none"
            style={{ transform: MASK_SHADOW_TRANSFORM[phase] }}
          />
        </mask>
      </defs>

      <circle
        cx="56"
        cy="56"
        r="52"
        className={cn(
          'transition-colors duration-500 motion-reduce:transition-none',
          isEclipse ? 'fill-garden-eclipse/10' : 'fill-garden-moon/5',
        )}
      />

      {focused && (
        <circle
          cx="56"
          cy="56"
          r="30"
          fill="none"
          strokeWidth="2"
          className="stroke-brand"
        />
      )}

      <g
        className="transition-transform duration-200 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none"
        style={{
          transformOrigin: '56px 56px',
          transform:
            hovered || focused ? 'scale(1.06) rotate(-6deg)' : undefined,
        }}
      >
        <g
          style={{
            transformOrigin: '56px 56px',
            animation: clickCount > 0 ? PHASE_ANIMATION[phase] : undefined,
          }}
        >
          <g mask={`url(#${maskId})`}>
            <circle
              cx="56"
              cy="56"
              r="22"
              className={cn(
                'transition-colors duration-500 motion-reduce:transition-none',
                isEclipse ? 'fill-garden-eclipse' : 'fill-garden-moon',
              )}
            />
            <g
              className={cn(
                'fill-garden-sky/20 transition-opacity duration-400 motion-reduce:transition-none',
                phase === 0
                  ? 'opacity-0'
                  : phase === 1
                    ? 'opacity-55'
                    : phase === 2
                      ? 'opacity-100'
                      : 'opacity-65',
              )}
            >
              {CRATERS.map((crater) => (
                <circle
                  key={`${crater.cx}-${crater.cy}`}
                  cx={crater.cx}
                  cy={crater.cy}
                  r={crater.r}
                />
              ))}
            </g>
            <circle
              cx="54.5"
              cy="57.3"
              r="18.5"
              className={cn(
                'fill-garden-sky/80 transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none',
                isEclipse ? 'opacity-100' : 'opacity-0',
              )}
              style={{
                transform: isEclipse
                  ? 'translate(0px, 0px)'
                  : 'translate(-42px, 34px)',
              }}
            />
          </g>

          {isEclipse && (
            <g transform="translate(73 42)">
              <path
                d={SPARKLE_PATH}
                className="fill-garden-bloom"
                style={{
                  transformOrigin: '0 0',
                  animation: 'garden-moon-diamond 1.8s ease-in-out infinite',
                }}
              />
            </g>
          )}
        </g>
      </g>

      {bursts.map((burst) => (
        <g key={burst.id} transform="translate(56 56)">
          {PHASE_SPARKLES[burst.phase].map((sparkle) => (
            <g
              key={`${sparkle.x}-${sparkle.y}`}
              transform={`scale(${sparkle.size})`}
            >
              <path
                d={SPARKLE_PATH}
                className={
                  sparkle.gold ? 'fill-garden-bloom' : 'fill-garden-moon'
                }
                style={
                  {
                    '--sparkle-x': `${sparkle.x}px`,
                    '--sparkle-y': `${sparkle.y}px`,
                    transformOrigin: '0 0',
                    animation: `garden-moon-sparkle .65s ease-out ${sparkle.delay}ms both`,
                  } as CSSProperties
                }
              />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

interface ShootingStarSpec {
  right: string
  top: number
  angle: string
  travel: string
  delay: number
  duration: number
  gold?: boolean
}

const PHASE_SHOOTING_STARS: Record<MoonPhase, ShootingStarSpec[]> = {
  1: [
    {
      right: '11%',
      top: 72,
      angle: '-22deg',
      travel: '-290px',
      delay: 40,
      duration: 760,
    },
  ],
  2: [
    {
      right: '13%',
      top: 44,
      angle: '-20deg',
      travel: '-320px',
      delay: 0,
      duration: 780,
    },
    {
      right: '7%',
      top: 108,
      angle: '-24deg',
      travel: '-260px',
      delay: 140,
      duration: 720,
      gold: true,
    },
  ],
  3: [
    {
      right: '12%',
      top: 40,
      angle: '-21deg',
      travel: '-360px',
      delay: 0,
      duration: 840,
      gold: true,
    },
    {
      right: '26%',
      top: 26,
      angle: '-19deg',
      travel: '-320px',
      delay: 120,
      duration: 780,
    },
    {
      right: '6%',
      top: 96,
      angle: '-24deg',
      travel: '-300px',
      delay: 230,
      duration: 800,
      gold: true,
    },
    {
      right: '37%',
      top: 52,
      angle: '-18deg',
      travel: '-290px',
      delay: 340,
      duration: 760,
    },
    {
      right: '18%',
      top: 118,
      angle: '-23deg',
      travel: '-340px',
      delay: 460,
      duration: 820,
      gold: true,
    },
  ],
  0: [
    {
      right: '14%',
      top: 64,
      angle: '-20deg',
      travel: '-330px',
      delay: 90,
      duration: 760,
      gold: true,
    },
  ],
}

function ShootingStars({ bursts }: { bursts: MoonBurst[] }) {
  if (bursts.length === 0) return null
  return (
    <div className="absolute inset-x-0 top-0 hidden h-64 overflow-hidden dark:block">
      {bursts.map((burst) =>
        PHASE_SHOOTING_STARS[burst.phase].map((star) => (
          <svg
            key={`${burst.id}-${star.right}-${star.top}`}
            width={56}
            height={6}
            viewBox="0 0 56 6"
            className={cn(
              'absolute',
              star.gold ? 'text-garden-bloom' : 'text-garden-moon',
            )}
            style={
              {
                right: star.right,
                top: star.top,
                '--star-angle': star.angle,
                '--star-travel': star.travel,
                animation: `garden-shooting-star ${star.duration}ms ease-out ${star.delay}ms both`,
              } as CSSProperties
            }
          >
            <path
              d="M3 1.4 L56 3 L3 4.6 A1.6 1.6 0 0 1 3 1.4 Z"
              fill="currentColor"
            />
          </svg>
        )),
      )}
    </div>
  )
}

// Stars keep to the nav gutter and the moon's corner: over text a star reads as a stray dot.
// Without the nav there is no gutter, and on phones text runs under the moon's left star.
const STARS = [
  { left: '4%', top: 28, size: 2, className: 'max-lg:hidden' },
  { left: '11%', top: 96, size: 1.5, className: 'max-lg:hidden' },
  { left: '69%', top: 56, size: 2, className: 'max-md:hidden' },
  { left: '77%', top: 16, size: 1.5 },
  { left: '84%', top: 148, size: 1.5 },
  { left: '96%', top: 104, size: 2 },
]

function Stars({ twinkleCount }: { twinkleCount: number }) {
  const twinkleName =
    twinkleCount === 0
      ? undefined
      : twinkleCount % 2 === 1
        ? 'garden-star-twinkle-a'
        : 'garden-star-twinkle-b'

  return (
    <div className="absolute inset-x-0 top-0 hidden h-64 dark:block">
      {STARS.map((star, index) => (
        <span
          key={star.left}
          className={cn(
            'absolute rounded-full bg-garden-moon opacity-45',
            star.className,
          )}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animation: twinkleName
              ? `${twinkleName} 650ms ease-in-out ${index * 65}ms`
              : undefined,
          }}
        />
      ))}
    </div>
  )
}

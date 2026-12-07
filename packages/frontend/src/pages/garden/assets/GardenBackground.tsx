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

type CelestialPhase = 0 | 1 | 2 | 3
type CelestialBody = 'sun' | 'moon'

interface CelestialBurst {
  id: number
  phase: CelestialPhase
}

const PHASE_COUNT = 4
const MAX_ACTIVE_BURSTS = 4
const BURST_LIFETIME_MS = 1800

const BLOCKING_SELECTOR =
  'a, button, input, select, textarea, summary, label, img, svg, canvas, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"])'

const SUN_PHASE_LABELS: Record<CelestialPhase, string> = {
  0: 'sunny',
  1: 'radiant',
  2: 'golden hour',
  3: 'sunshower',
}

const MOON_PHASE_LABELS: Record<CelestialPhase, string> = {
  0: 'crescent',
  1: 'waxing gibbous',
  2: 'full moon',
  3: 'lunar eclipse',
}

/** A sky wash, a sun and two hills. In dark mode the day turns into night. */
export function GardenBackground() {
  const sunRef = useRef<SVGSVGElement>(null)
  const moonRef = useRef<SVGSVGElement>(null)
  const [focusedBody, setFocusedBody] = useState<CelestialBody | null>(null)
  const { sun, moon, hoveredBody, advanceSun, advanceMoon } =
    useCelestialEasterEgg(sunRef, moonRef)

  return (
    <>
      <PageBackdrop
        name="garden"
        ground={['var(--garden-hill-far)', 'var(--garden-hill-near)']}
      >
        <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-garden-sky to-transparent" />
        <PageBackdropScenery>
          <DaySkyEffects phase={sun.phase} bursts={sun.bursts} />
          <Stars twinkleCount={moon.clickCount} />
          <ShootingStars bursts={moon.bursts} />
          <InteractiveSun
            svgRef={sunRef}
            clickCount={sun.clickCount}
            phase={sun.phase}
            hovered={hoveredBody === 'sun'}
            focused={focusedBody === 'sun'}
            bursts={sun.bursts}
            className="absolute top-10 right-14 max-md:top-6 max-md:right-6 max-md:scale-75 max-md:opacity-60 dark:hidden"
          />
          <InteractiveMoon
            svgRef={moonRef}
            clickCount={moon.clickCount}
            phase={moon.phase}
            hovered={hoveredBody === 'moon'}
            focused={focusedBody === 'moon'}
            bursts={moon.bursts}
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
      {/* Hidden until keyboard-focused so pointer clicks stay on foreground UI; shows the live state when scrolled behind content. */}
      <button
        type="button"
        onClick={advanceSun}
        onFocus={() => setFocusedBody('sun')}
        onBlur={() => setFocusedBody((cur) => (cur === 'sun' ? null : cur))}
        aria-label={`Sun: ${SUN_PHASE_LABELS[sun.phase]}, cycle state`}
        className="sr-only pointer-events-none focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:right-3 focus-visible:z-50 focus-visible:rounded-md focus-visible:bg-surface-primary focus-visible:px-2.5 focus-visible:py-1 focus-visible:font-medium focus-visible:text-label-value-12 focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:hidden"
      >
        Sun: {SUN_PHASE_LABELS[sun.phase]}
      </button>
      <button
        type="button"
        onClick={advanceMoon}
        onFocus={() => setFocusedBody('moon')}
        onBlur={() => setFocusedBody((cur) => (cur === 'moon' ? null : cur))}
        aria-label={`Moon: ${MOON_PHASE_LABELS[moon.phase]}, cycle phase`}
        className="sr-only pointer-events-none hidden focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:right-3 focus-visible:z-50 focus-visible:rounded-md focus-visible:bg-surface-primary focus-visible:px-2.5 focus-visible:py-1 focus-visible:font-medium focus-visible:text-label-value-12 focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:block"
      >
        Moon: {MOON_PHASE_LABELS[moon.phase]}
      </button>
    </>
  )
}

/**
 * The backdrop sits behind the page (`-z-10 pointer-events-none`) so the sun
 * and moon halos stay under the search bar and table card. Listen on the
 * layout root instead, firing only when a pointer lands on the exposed body.
 */
function useCelestialEasterEgg(
  sunRef: RefObject<SVGSVGElement | null>,
  moonRef: RefObject<SVGSVGElement | null>,
) {
  const [sunCount, setSunCount] = useState(0)
  const [moonCount, setMoonCount] = useState(0)
  const [sunBursts, setSunBursts] = useState<CelestialBurst[]>([])
  const [moonBursts, setMoonBursts] = useState<CelestialBurst[]>([])
  const [hoveredBody, setHoveredBody] = useState<CelestialBody | null>(null)

  const hoveredRef = useRef<CelestialBody | null>(null)
  const sunCountRef = useRef(0)
  const moonCountRef = useRef(0)
  const timersRef = useRef<Set<number>>(new Set())

  const triggerBody = useCallback((body: CelestialBody) => {
    const countRef = body === 'sun' ? sunCountRef : moonCountRef
    const setCount = body === 'sun' ? setSunCount : setMoonCount
    const setBursts = body === 'sun' ? setSunBursts : setMoonBursts

    const nextCount = countRef.current + 1
    countRef.current = nextCount
    const nextPhase = (nextCount % PHASE_COUNT) as CelestialPhase

    setCount(nextCount)
    setBursts((prev) =>
      [...prev, { id: nextCount, phase: nextPhase }].slice(-MAX_ACTIVE_BURSTS),
    )

    const timer = window.setTimeout(() => {
      timersRef.current.delete(timer)
      setBursts((prev) => prev.filter((burst) => burst.id !== nextCount))
    }, BURST_LIFETIME_MS)
    timersRef.current.add(timer)
  }, [])

  const advanceSun = useCallback(() => triggerBody('sun'), [triggerBody])
  const advanceMoon = useCallback(() => triggerBody('moon'), [triggerBody])

  useEffect(() => {
    const anchor = sunRef.current ?? moonRef.current
    const root = anchor?.closest<HTMLElement>('[data-with-backdrop]')
    if (!root) return

    const hitBody = (
      target: EventTarget | null,
      clientX: number,
      clientY: number,
    ): CelestialBody | null => {
      if (
        sunRef.current &&
        isExposedHit(sunRef.current, root, target, clientX, clientY, 0.46)
      ) {
        return 'sun'
      }
      if (
        moonRef.current &&
        isExposedHit(moonRef.current, root, target, clientX, clientY, 0.36)
      ) {
        return 'moon'
      }
      return null
    }

    const updateHover = (next: CelestialBody | null) => {
      if (hoveredRef.current === next) return
      hoveredRef.current = next
      root.style.cursor = next ? 'pointer' : ''
      setHoveredBody(next)
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      updateHover(hitBody(e.target, e.clientX, e.clientY))
    }

    const handlePointerLeave = () => {
      updateHover(null)
    }

    const handleMouseDown = (e: MouseEvent) => {
      if (e.detail > 1 && hitBody(e.target, e.clientX, e.clientY)) {
        e.preventDefault()
      }
    }

    const handleClick = (e: MouseEvent) => {
      if (e.button !== 0) return
      if (window.getSelection()?.toString()) return
      const body = hitBody(e.target, e.clientX, e.clientY)
      if (!body) return
      triggerBody(body)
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
      updateHover(null)
      for (const timer of timersRef.current) {
        window.clearTimeout(timer)
      }
      timersRef.current.clear()
    }
  }, [sunRef, moonRef, triggerBody])

  return {
    sun: {
      clickCount: sunCount,
      phase: (sunCount % PHASE_COUNT) as CelestialPhase,
      bursts: sunBursts,
    },
    moon: {
      clickCount: moonCount,
      phase: (moonCount % PHASE_COUNT) as CelestialPhase,
      bursts: moonBursts,
    },
    hoveredBody,
    advanceSun,
    advanceMoon,
  }
}

function isTransparentBackground(bg: string): boolean {
  if (!bg || bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)') return true
  if (/\/\s*0(?:\.0+)?%?\s*\)$/.test(bg)) return true
  return /^(?:rgba|hsla)\([^,]+,[^,]+,[^,]+,\s*0(?:\.0+)?%?\s*\)$/.test(bg)
}

function isExposedHit(
  elRef: SVGSVGElement,
  root: HTMLElement,
  target: EventTarget | null,
  clientX: number,
  clientY: number,
  hitRadiusRatio: number,
): boolean {
  const rect = elRef.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return false

  const dx = clientX - (rect.left + rect.width / 2)
  const dy = clientY - (rect.top + rect.height / 2)
  const hitRadius = rect.width * hitRadiusRatio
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

const SPARKLE_PATH = 'M0 -6 Q0 0 6 0 Q0 0 0 6 Q0 0 -6 0 Q0 0 0 -6 Z'

interface SparkleSpec {
  x: number
  y: number
  delay: number
  size: number
  tone: string
}

// --- Light mode: Interactive Sun & Daytime Sky ---

const PRIMARY_SUN_RAYS = Array.from({ length: 8 }, (_, i) => i * 45)
const SECONDARY_SUN_RAYS = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5)

const SUN_PHASE_ANIMATION: Record<CelestialPhase, string> = {
  0: 'garden-sun-flip .75s ease-out',
  1: 'garden-sun-boing .55s ease-out',
  2: 'garden-sun-pop .55s ease-out',
  3: 'garden-sun-cloud .6s ease-out',
}

const SUN_SPARKLES: Record<CelestialPhase, SparkleSpec[]> = {
  1: [
    { x: -34, y: -18, delay: 0, size: 0.9, tone: 'fill-garden-sun' },
    { x: 32, y: -22, delay: 60, size: 0.75, tone: 'fill-garden-sunset' },
    { x: -24, y: 30, delay: 110, size: 0.8, tone: 'fill-garden-sun' },
  ],
  2: [
    { x: -36, y: -14, delay: 0, size: 0.95, tone: 'fill-garden-sunset' },
    { x: 32, y: -24, delay: 50, size: 0.85, tone: 'fill-garden-sun' },
    { x: -26, y: 28, delay: 100, size: 0.8, tone: 'fill-garden-sunset' },
    { x: 34, y: 20, delay: 140, size: 0.9, tone: 'fill-crop-bad' },
  ],
  3: [
    { x: -36, y: -20, delay: 0, size: 0.9, tone: 'fill-chart-sky' },
    { x: 32, y: -26, delay: 50, size: 0.95, tone: 'fill-garden-sun' },
    { x: 36, y: 14, delay: 100, size: 0.85, tone: 'fill-crop-good' },
    { x: -28, y: 28, delay: 140, size: 0.8, tone: 'fill-crop-bad' },
    { x: 2, y: -38, delay: 180, size: 0.8, tone: 'fill-garden-sunset' },
  ],
  0: [
    { x: -36, y: -14, delay: 0, size: 0.9, tone: 'fill-garden-sun' },
    { x: 0, y: -38, delay: 40, size: 0.9, tone: 'fill-garden-sunset' },
    { x: 36, y: -14, delay: 80, size: 0.9, tone: 'fill-garden-sun' },
    { x: 32, y: 24, delay: 110, size: 0.85, tone: 'fill-garden-sunset' },
    { x: -6, y: 36, delay: 140, size: 0.8, tone: 'fill-garden-sun' },
    { x: -34, y: 22, delay: 170, size: 0.85, tone: 'fill-garden-sunset' },
  ],
}

const SUN_CLOUD_PATH =
  'M27 81 C20 81 16 76 18 70 C20 65 25 64 29 66 C31 58 40 54 48 57 C53 52 63 53 66 61 C73 61 78 66 77 73 C76 78 71 81 64 81 Z'

function SparkleBursts({
  bursts,
  sparklesByPhase,
}: {
  bursts: CelestialBurst[]
  sparklesByPhase: Record<CelestialPhase, SparkleSpec[]>
}) {
  return (
    <>
      {bursts.map((burst) => (
        <g key={burst.id} transform="translate(56 56)">
          {sparklesByPhase[burst.phase].map((sparkle) => (
            <g
              key={`${sparkle.x}-${sparkle.y}`}
              transform={`scale(${sparkle.size})`}
            >
              <path
                d={SPARKLE_PATH}
                className={sparkle.tone}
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
    </>
  )
}

function SunRays({
  clickCount,
  phase,
}: {
  clickCount: number
  phase: CelestialPhase
}) {
  const isRadiant = phase >= 1
  return (
    <g
      className="motion-safe:[animation:garden-spin_90s_linear_infinite]"
      style={{ transformOrigin: '56px 56px' }}
    >
      <g
        className="transition-transform duration-700 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none"
        style={{
          transformOrigin: '56px 56px',
          transform: `rotate(${clickCount * 90}deg)`,
        }}
      >
        <g
          className="transition-transform duration-400 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none"
          style={{
            transformOrigin: '56px 56px',
            transform: phase === 1 || phase === 2 ? 'scale(1.07)' : 'scale(1)',
          }}
        >
          {PRIMARY_SUN_RAYS.map((angle) => (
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
        <g
          className={cn(
            'transition-[transform,opacity] duration-400 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none',
            isRadiant ? 'opacity-100' : 'opacity-0',
          )}
          style={{
            transformOrigin: '56px 56px',
            transform: isRadiant ? 'scale(1)' : 'scale(0.55)',
          }}
        >
          {SECONDARY_SUN_RAYS.map((angle) => (
            <line
              key={angle}
              x1="56"
              y1="17"
              x2="56"
              y2="24"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(${angle} 56 56)`}
            />
          ))}
        </g>
      </g>
    </g>
  )
}

function SunDisc({ phase }: { phase: CelestialPhase }) {
  const isGoldenHour = phase === 2
  const isSunshower = phase === 3
  return (
    <>
      <circle cx="56" cy="56" r="22" fill="currentColor" />
      <circle
        cx="56"
        cy="56"
        r="22"
        className={cn(
          'fill-white/25 transition-opacity duration-500 motion-reduce:transition-none',
          isGoldenHour ? 'opacity-0' : 'opacity-100',
        )}
      />
      <circle
        cx="56"
        cy="56"
        r="14"
        className={cn(
          'fill-garden-sun/55 transition-opacity duration-500 motion-reduce:transition-none',
          isGoldenHour ? 'opacity-100' : 'opacity-0',
        )}
      />
      <path
        d={SUN_CLOUD_PATH}
        className={cn(
          'fill-white transition-[transform,opacity] duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none',
          isSunshower ? 'opacity-100' : 'opacity-0',
        )}
        style={{
          transformOrigin: '48px 70px',
          transform: isSunshower
            ? 'translate(0px, 0px) scale(1)'
            : 'translate(-26px, 6px) scale(0.8)',
        }}
      />
    </>
  )
}

interface CelestialBodyProps {
  svgRef: RefObject<SVGSVGElement | null>
  clickCount: number
  phase: CelestialPhase
  hovered: boolean
  focused: boolean
  bursts: CelestialBurst[]
  className?: string
}

function InteractiveSun({
  svgRef,
  clickCount,
  phase,
  hovered,
  focused,
  bursts,
  className,
}: CelestialBodyProps) {
  const isGoldenHour = phase === 2

  return (
    <svg
      ref={svgRef}
      width={112}
      height={112}
      viewBox="0 0 112 112"
      className={cn(
        'overflow-visible transition-colors duration-500 motion-reduce:transition-none',
        isGoldenHour ? 'text-garden-sunset' : 'text-garden-sun',
        className,
      )}
    >
      <circle
        cx="56"
        cy="56"
        r="52"
        className={cn(
          'transition-colors duration-500 motion-reduce:transition-none',
          isGoldenHour ? 'fill-garden-sunset/20' : 'fill-garden-sun/25',
        )}
      />

      {focused && (
        <circle
          cx="56"
          cy="56"
          r="38"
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
            hovered || focused ? 'scale(1.06) rotate(8deg)' : undefined,
        }}
      >
        <g
          style={{
            transformOrigin: '56px 56px',
            animation: clickCount > 0 ? SUN_PHASE_ANIMATION[phase] : undefined,
          }}
        >
          <SunRays clickCount={clickCount} phase={phase} />
          <SunDisc phase={phase} />
        </g>
      </g>

      <SparkleBursts bursts={bursts} sparklesByPhase={SUN_SPARKLES} />
    </svg>
  )
}

// Four flat concentric bands sweeping left from behind the sun's cloud at (408, 96).
const RAINBOW_BANDS = [
  {
    d: 'M412.6 88.3 A256 256 0 0 0 83.7 99.8',
    className: 'stroke-crop-bad',
    delay: 0,
  },
  {
    d: 'M408.3 93.8 A249 249 0 0 0 88.4 105.0',
    className: 'stroke-garden-sun',
    delay: 55,
  },
  {
    d: 'M404.0 99.3 A242 242 0 0 0 93.1 110.2',
    className: 'stroke-crop-good',
    delay: 110,
  },
  {
    d: 'M399.7 104.8 A235 235 0 0 0 97.8 115.4',
    className: 'stroke-chart-sky',
    delay: 165,
  },
]

const BIRD_FLOCK = [
  { right: '11%', top: 56, delay: 0, duration: 1350, size: 22, driftY: -18 },
  { right: '8%', top: 74, delay: 140, duration: 1420, size: 18, driftY: -10 },
  { right: '14%', top: 82, delay: 230, duration: 1380, size: 16, driftY: -22 },
]

const SUNSHOWER_DROPS = [
  { right: '12%', top: 96, travel: '125px', delay: 40, duration: 640 },
  { right: '16%', top: 86, travel: '135px', delay: 150, duration: 680 },
  { right: '9%', top: 108, travel: '115px', delay: 250, duration: 620 },
  { right: '21%', top: 78, travel: '140px', delay: 340, duration: 700 },
  { right: '14%', top: 100, travel: '130px', delay: 450, duration: 660 },
]

const GARDEN_PETALS = [
  {
    right: '11%',
    top: 72,
    driftX: '-220px',
    driftY: '68px',
    delay: 80,
    duration: 1200,
    tone: 'text-crop-good',
  },
  {
    right: '15%',
    top: 56,
    driftX: '-270px',
    driftY: '54px',
    delay: 200,
    duration: 1280,
    tone: 'text-garden-sun',
  },
  {
    right: '9%',
    top: 94,
    driftX: '-200px',
    driftY: '76px',
    delay: 320,
    duration: 1180,
    tone: 'text-garden-sunset',
  },
]

function DayRainbow({ visible }: { visible: boolean }) {
  return (
    <svg
      viewBox="0 0 520 240"
      className="absolute top-0 right-0 h-60 w-[520px] overflow-visible max-md:right-[-16px] max-md:w-[340px]"
    >
      {RAINBOW_BANDS.map((band) => (
        <path
          key={band.d}
          d={band.d}
          pathLength={100}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          className={cn(
            band.className,
            'transition-[stroke-dashoffset,opacity] duration-700 ease-out motion-reduce:transition-none',
          )}
          style={{
            strokeDasharray: 100,
            strokeDashoffset: visible ? 0 : 100,
            opacity: visible ? 0.42 : 0,
            transitionDelay: visible ? `${band.delay}ms` : '0ms',
          }}
        />
      ))}
    </svg>
  )
}

function PetalDrift({ count, tone }: { count: number; tone?: string }) {
  return (
    <>
      {GARDEN_PETALS.slice(0, count).map((petal) => (
        <svg
          key={`${petal.right}-${petal.top}`}
          width={11}
          height={7}
          viewBox="0 0 11 7"
          className={cn('absolute', tone ?? petal.tone)}
          style={
            {
              right: petal.right,
              top: petal.top,
              '--drift-x': petal.driftX,
              '--drift-y': petal.driftY,
              animation: `garden-petal-drift ${petal.duration}ms ease-out ${petal.delay}ms both`,
            } as CSSProperties
          }
        >
          <path
            d="M1 3.5 C3 0.5 8 0.5 10 3.5 C8 6.5 3 6.5 1 3.5 Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </>
  )
}

function RadiantCloudBurst() {
  return (
    <div className="absolute inset-0">
      <svg
        width={76}
        height={32}
        viewBox="0 0 120 48"
        className="absolute text-white/90"
        style={
          {
            right: '13%',
            top: 52,
            '--drift-x': '-240px',
            '--drift-y': '12px',
            animation: 'garden-day-drift 1.45s ease-out both',
          } as CSSProperties
        }
      >
        <path
          d="M22 40 C10 40 4 33 8 26 C11 20 18 19 22 21 C24 11 34 6 43 9 C48 1 60 0 66 7 C74 3 84 7 86 16 C96 15 104 21 104 28 C104 35 98 40 88 40 Z"
          fill="currentColor"
        />
      </svg>
      <PetalDrift count={2} tone="text-garden-sun" />
    </div>
  )
}

function BirdFlockBurst() {
  return (
    <div className="absolute inset-0">
      {BIRD_FLOCK.map((bird) => (
        <svg
          key={`${bird.right}-${bird.top}`}
          width={bird.size}
          height={bird.size * 0.45}
          viewBox="0 0 22 10"
          className="absolute text-garden-accent/70"
          style={
            {
              right: bird.right,
              top: bird.top,
              '--drift-x': '-340px',
              '--drift-y': `${bird.driftY}px`,
              animation: `garden-day-drift ${bird.duration}ms ease-out ${bird.delay}ms both`,
            } as CSSProperties
          }
        >
          <path
            d="M1 7 Q6 1 11 6 Q16 1 21 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            style={{
              transformOrigin: '11px 6px',
              animation: 'garden-bird-flap 340ms ease-in-out infinite',
            }}
          />
        </svg>
      ))}
    </div>
  )
}

function SunshowerBurst() {
  return (
    <div className="absolute inset-0">
      {SUNSHOWER_DROPS.map((drop) => (
        <svg
          key={`${drop.right}-${drop.top}`}
          width={6}
          height={16}
          viewBox="0 0 6 16"
          className="absolute text-chart-sky/80"
          style={
            {
              right: drop.right,
              top: drop.top,
              '--drop-travel': drop.travel,
              animation: `garden-raindrop ${drop.duration}ms ease-in ${drop.delay}ms both`,
            } as CSSProperties
          }
        >
          <line
            x1="3"
            y1="2"
            x2="3"
            y2="14"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      ))}
      <PetalDrift count={3} />
    </div>
  )
}

function DayBurst({ phase }: { phase: CelestialPhase }) {
  if (phase === 1) return <RadiantCloudBurst />
  if (phase === 2) return <BirdFlockBurst />
  if (phase === 3) return <SunshowerBurst />
  return (
    <div className="absolute inset-0">
      <PetalDrift count={2} tone="text-garden-sunset/85" />
    </div>
  )
}

function DaySkyEffects({
  phase,
  bursts,
}: {
  phase: CelestialPhase
  bursts: CelestialBurst[]
}) {
  return (
    <div className="absolute inset-x-0 top-0 h-64 overflow-hidden dark:hidden">
      <DayRainbow visible={phase === 3} />
      {bursts.map((burst) => (
        <DayBurst key={burst.id} phase={burst.phase} />
      ))}
    </div>
  )
}

// --- Dark mode: Interactive Moon & Night Sky ---

// Phase 0 matches the resting crescent cutout (r=19 at 66,48); later phases slide it off.
const MASK_SHADOW_TRANSFORM: Record<CelestialPhase, string> = {
  0: 'translate(0px, 0px)',
  1: 'translate(13px, -10px)',
  2: 'translate(32px, -25px)',
  3: 'translate(32px, -25px)',
}

// Each consecutive click enters a distinct keyframe name, so rapid clicks re-trigger without remounting the mask.
const MOON_PHASE_ANIMATION: Record<CelestialPhase, string> = {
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

const MOON_SPARKLES: Record<CelestialPhase, SparkleSpec[]> = {
  1: [
    { x: -30, y: -18, delay: 0, size: 0.85, tone: 'fill-garden-moon' },
    { x: 26, y: 24, delay: 80, size: 0.7, tone: 'fill-garden-moon' },
  ],
  2: [
    { x: -32, y: -16, delay: 0, size: 0.9, tone: 'fill-garden-moon' },
    { x: 30, y: -20, delay: 60, size: 0.75, tone: 'fill-garden-bloom' },
    { x: -24, y: 28, delay: 110, size: 0.7, tone: 'fill-garden-moon' },
    { x: 30, y: 22, delay: 150, size: 0.85, tone: 'fill-garden-moon' },
  ],
  3: [
    { x: -34, y: -18, delay: 0, size: 0.95, tone: 'fill-garden-bloom' },
    { x: 32, y: -24, delay: 50, size: 1, tone: 'fill-garden-bloom' },
    { x: -30, y: 24, delay: 100, size: 0.8, tone: 'fill-garden-moon' },
    { x: 34, y: 18, delay: 140, size: 0.85, tone: 'fill-garden-bloom' },
    { x: 2, y: -36, delay: 180, size: 0.75, tone: 'fill-garden-moon' },
  ],
  0: [
    { x: -34, y: -14, delay: 0, size: 0.9, tone: 'fill-garden-moon' },
    { x: 0, y: -36, delay: 40, size: 0.85, tone: 'fill-garden-bloom' },
    { x: 34, y: -14, delay: 80, size: 0.9, tone: 'fill-garden-moon' },
    { x: 30, y: 24, delay: 110, size: 0.8, tone: 'fill-garden-bloom' },
    { x: -6, y: 34, delay: 140, size: 0.75, tone: 'fill-garden-moon' },
    { x: -32, y: 22, delay: 170, size: 0.85, tone: 'fill-garden-bloom' },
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
}: CelestialBodyProps) {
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
            animation: clickCount > 0 ? MOON_PHASE_ANIMATION[phase] : undefined,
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

      <SparkleBursts bursts={bursts} sparklesByPhase={MOON_SPARKLES} />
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

const PHASE_SHOOTING_STARS: Record<CelestialPhase, ShootingStarSpec[]> = {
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

function ShootingStars({ bursts }: { bursts: CelestialBurst[] }) {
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

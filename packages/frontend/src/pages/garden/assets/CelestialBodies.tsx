import { cn } from '~/utils/cn'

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

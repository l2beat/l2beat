import { cn } from '~/utils/cn'
import type { SvgIconProps } from './SvgIcon'

export function DisclosureMilestoneIcon({ className, ...props }: SvgIconProps) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      role="img"
      aria-label="Disclosure"
      className={cn('fill-yellow-800 stroke-yellow-200', className)}
      {...props}
    >
      <path
        d="M9 2.35a2 2 0 012 0l5.06 2.92a2 2 0 011 1.73v5.84a2 2 0 01-1 1.73L11 17.49a2 2 0 01-2 0l-5.06-2.92a2 2 0 01-1-1.73V7a2 2 0 011-1.73z"
        strokeWidth="2"
      />
    </svg>
  )
}

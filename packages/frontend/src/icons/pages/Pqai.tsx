import { cn } from '~/utils/cn'
import type { SvgIconProps } from '../SvgIcon'

/** An atom: post-quantum security. Drawn like the other page icons, all in
 *  stroke, so the nucleus takes the active color too. */
export function PqaiIcon({ className, ...props }: SvgIconProps) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      className={cn('stroke-primary', className)}
      fill="none"
      {...props}
    >
      <ellipse
        cx="10"
        cy="10"
        rx="8.3"
        ry="3.3"
        transform="rotate(45 10 10)"
        strokeWidth="1.7"
      />
      <ellipse
        cx="10"
        cy="10"
        rx="8.3"
        ry="3.3"
        transform="rotate(-45 10 10)"
        strokeWidth="1.7"
      />
      <circle cx="10" cy="10" r="0.6" strokeWidth="1.7" />
    </svg>
  )
}

import type { SvgIconProps } from '~/icons/SvgIcon'
import { SvgIcon } from '~/icons/SvgIcon'

export function LockIcon(props: SvgIconProps) {
  return (
    <SvgIcon width="16" height="16" viewBox="0 0 16 16" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5 6V4.5a3 3 0 1 1 6 0V6h.5A1.5 1.5 0 0 1 13 7.5v6a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 13.5v-6A1.5 1.5 0 0 1 4.5 6H5Zm1.5 0h3V4.5a1.5 1.5 0 0 0-3 0V6Z"
      />
    </SvgIcon>
  )
}

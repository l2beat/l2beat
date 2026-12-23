import type { SvgIconProps } from '../SvgIcon'
import { SvgIcon } from '../SvgIcon'

/** Also drawn before links in articles, see linkIconsPlugin. */
export const X_ICON_PATH =
  'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'

export function XIcon(props: SvgIconProps) {
  return (
    <SvgIcon
      aria-label="X logo"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      {...props}
    >
      <path d={X_ICON_PATH} />
    </SvgIcon>
  )
}

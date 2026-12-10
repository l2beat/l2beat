import { SvgIcon, type SvgIconProps } from './SvgIcon'

/** Two columns of three dots: a handle to drag a row by. */
export function GripIcon(props: SvgIconProps) {
  return (
    <SvgIcon width="16" height="16" viewBox="0 0 16 16" {...props}>
      <path d="M6 4.75a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5m4 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5m-4 4.5a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5m4 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5m-4 4.5a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5m4 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5" />
    </SvgIcon>
  )
}

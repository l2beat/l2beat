import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'
import type React from 'react'
import { getLinkSite } from '~/utils/getLinkSite'
import { isExternalUrl } from '~/utils/isExternalUrl'

export type CustomLinkProps = Omit<React.ComponentProps<'a'>, 'href'> &
  VariantProps<typeof linkVariants> & {
    children: React.ReactNode
    href: string
    className?: string
    /** For links whose text does not say where they lead, such as sources. */
    siteIcon?: boolean
  }

// Make sure this is compatible with markdown.css
export const linkVariants = cva(
  'font-medium transition-colors duration-300 ease-out',
  {
    variants: {
      variant: {
        primary: 'text-link hover:text-blue-550',
        danger: 'text-red-300 hover:text-red-700',
        plain: 'text-primary',
      },
      underline: {
        true: 'underline',
        false: 'no-underline',
      },
    },
    defaultVariants: {
      variant: 'primary',
      underline: true,
    },
  },
)

export function CustomLink({
  variant,
  underline,
  className,
  siteIcon,
  ...rest
}: CustomLinkProps) {
  if (isExternalUrl(rest.href)) {
    return (
      <a
        target="_blank"
        rel="noreferrer noopener"
        data-site={siteIcon ? getLinkSite(rest.href) : undefined}
        className={linkVariants({ variant, underline, className })}
        {...rest}
      />
    )
  }

  return (
    <a className={linkVariants({ variant, underline, className })} {...rest} />
  )
}

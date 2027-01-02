import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'
import type React from 'react'
import { cn } from '~/utils/cn'

type GovernanceCardProps = {
  children: React.ReactNode
  className?: string
  mobileFull?: boolean
} & VariantProps<typeof governanceCardVariants>

const governanceCardVariants = cva('rounded-lg', {
  variants: {
    type: {
      primary: 'bg-surface-primary',
      secondary: 'bg-surface-secondary',
      brand: 'bg-brand text-white',
    },
    size: {
      default: 'p-6',
      medium: 'p-6',
    },
  },
  defaultVariants: {
    type: 'primary',
    size: 'default',
  },
})

export function GovernanceCard({
  children,
  className,
  type,
  size,
  mobileFull,
  ...rest
}: GovernanceCardProps) {
  return (
    <section
      className={cn(
        governanceCardVariants({ type, size }),
        mobileFull &&
          'rounded-none px-4 py-16 max-md:short:py-8 md:rounded-lg md:p-6',
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  )
}

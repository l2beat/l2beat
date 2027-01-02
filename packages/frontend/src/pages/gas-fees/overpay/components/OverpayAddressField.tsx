import type { InputHTMLAttributes } from 'react'
import { cn } from '~/utils/cn'

export function OverpayAddressField({
  size,
  invalid,
  pending,
  ...input
}: {
  size: 'md' | 'lg'
  invalid?: boolean
  pending?: boolean
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>) {
  return (
    <div className="flex min-w-0 flex-1 gap-2">
      {/* No name: a form that submits before the page hydrates must not send the address to the server */}
      <input
        aria-invalid={invalid}
        placeholder="0x… or name.eth"
        spellCheck={false}
        autoComplete="off"
        className={cn(
          'min-w-0 flex-1 rounded-lg border border-divider bg-surface-primary px-3 font-mono text-primary outline-none placeholder:text-secondary focus:border-brand',
          // iOS zooms the page into a focused field whose text is under 16px
          size === 'lg'
            ? 'h-12 text-base'
            : 'h-10 pointer-coarse:text-base text-sm',
          invalid && 'border-negative focus:border-negative',
        )}
        {...input}
      />
      <button
        type="submit"
        disabled={pending}
        className={cn(
          'rounded-lg bg-brand font-bold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50',
          size === 'lg' ? 'h-12 px-6 text-base' : 'h-10 px-5 text-sm',
        )}
      >
        {pending ? 'Checking…' : 'Check'}
      </button>
    </div>
  )
}

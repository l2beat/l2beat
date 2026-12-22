import { CopyButton } from '~/components/CopyButton'
export function Address({ value }: { value: string }) {
  const raw = value.split(':').at(-1) ?? value
  return (
    <>
      <span className="font-mono" title={value}>
        {raw.slice(0, 7)}…{raw.slice(-5)}
      </span>
      <CopyButton
        iconClassName="size-3.5"
        toCopy={raw}
        copyText="Copy address"
      />
    </>
  )
}

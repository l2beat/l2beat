import type { ZkCatalogTag } from '@l2beat/config'
import { assertUnreachable } from '@l2beat/shared-pure'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { Markdown } from '~/components/markdown/Markdown'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import { cn } from '~/utils/cn'

export function TechStackTag({
  tag,
  withoutTooltip,
  displayType = 'name',
  className,
}: {
  tag: ZkCatalogTag
  withoutTooltip?: boolean
  displayType?: 'name' | 'type' | 'typeAndName'
  className?: string
}) {
  // A button takes keyboard focus, which opens the tooltip with the warning.
  const Tag = tag.warning && !withoutTooltip ? 'button' : 'div'
  return (
    // A warning links to its source, so the pointer must be able to reach it.
    <Tooltip disableHoverableContent={tag.warning ? false : undefined}>
      <TooltipTrigger asChild disabled={withoutTooltip}>
        <Tag
          className={cn(
            'select-none rounded-sm border px-1.5 py-1 font-medium text-[13px] leading-none',
            tag.warning && 'flex items-center gap-1',
            getClassNames(tag),
            className,
          )}
        >
          {tag.warning && (
            <RoundedWarningIcon
              sentiment="warning"
              className="size-3 shrink-0"
              aria-label="Warning"
            />
          )}
          {displayType === 'typeAndName'
            ? `${tag.type}: ${tag.name}`
            : tag[displayType]}
        </Tag>
      </TooltipTrigger>
      {/* Closer than the 4px between rows of tags, or a tag in the row above
          takes over the tooltip on the way to the link. */}
      <TooltipContent sideOffset={3}>
        <span className="mb-1 block font-medium text-label-value-14">
          {tag.type}: {tag.name}
        </span>
        <p>{tag.description}</p>
        {tag.warning && (
          <div className="mt-2 flex gap-1.5">
            <RoundedWarningIcon
              sentiment="warning"
              className="mt-0.5 size-4 shrink-0"
            />
            <Markdown inline ignoreGlossary>
              {tag.warning}
            </Markdown>
          </div>
        )}
      </TooltipContent>
    </Tooltip>
  )
}

function getClassNames(tag: ZkCatalogTag) {
  switch (tag.type) {
    case 'STARK':
      return 'text-[#9D19A4] bg-[#FD79FF] border-[#FC59FF]'
    case 'ISA':
      return 'text-[#6FF5FF] bg-[#2F2A61] border-[#1E194E]'
    case 'curve':
      return 'bg-pure-white text-pure-black border-[#1E194E]'
    case 'Field':
      return 'text-pure-black border-[#1E194E] bg-[#66FF64]'
    case 'PCS':
      return 'text-[#FDFF6D] border-[#9D6100] bg-[#7C0909]'
    case 'Arithmetization':
      return 'bg-[#60837A] text-white border-[#60837A]'
    case 'Other':
      return 'bg-[#CCD0DA] border-[#808CAA] text-[#272A2F]'
    case 'Fflonk':
      return 'text-[#007DAE] bg-[#93FFDB] border-[#29BD8C]'
    case 'Groth16':
      return 'text-[#0A2C64] bg-[#C9DDFF] border-[#879FFF]'
    case 'Plonk':
      return 'text-[#5A3216] bg-[#FFA91E] border-[#D78400]'
    default:
      assertUnreachable(tag.type)
  }
}

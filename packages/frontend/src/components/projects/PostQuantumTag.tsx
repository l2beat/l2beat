import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { PqaiIcon } from '~/icons/pages/Pqai'
import {
  POST_QUANTUM_TAG_LABEL,
  showsPostQuantumTags,
} from '~/pages/pqai/postQuantumTag'
import { POST_QUANTUM_PROGRESS_PATH } from '~/pages/pqai/pqaiPaths'

/** Marks a milestone or an update as a step off cryptography a quantum
 *  computer could break, and leads to every project's steps. "Related", as
 *  the step does not have to make the project quantum-safe. */
export function PostQuantumTag() {
  if (!showsPostQuantumTags()) return null
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <a
          href={POST_QUANTUM_PROGRESS_PATH}
          className="inline-flex h-5 shrink-0 items-center gap-1 whitespace-nowrap rounded border border-divider bg-surface-primary px-1.5 font-medium text-3xs text-primary uppercase leading-none hover:bg-surface-secondary"
        >
          <PqaiIcon className="size-3" aria-hidden />
          {POST_QUANTUM_TAG_LABEL}
        </a>
      </TooltipTrigger>
      <TooltipContent className="max-w-[280px]">
        A step off cryptography a quantum computer could break. It does not mean
        the project is quantum-safe. See every project’s steps on PQAI.
      </TooltipContent>
    </Tooltip>
  )
}

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { env } from '~/env'
import { PqaiIcon } from '~/icons/pages/Pqai'
import { POST_QUANTUM_PROGRESS_ID } from '~/pages/pqai/dashboard/postQuantumConstants'
import { PQAI_PATH } from '~/pages/pqai/pqaiPaths'

/** Marks a milestone or an update as about post-quantum readiness, and leads
 *  to the list of every project's steps. "Related", as the change it marks
 *  does not have to make the project post-quantum secure. */
export function PostQuantumTag() {
  // It would link to a page that is not there
  if (!env.CLIENT_SIDE_POST_QUANTUM_ENABLED) return null
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <a
          href={`${PQAI_PATH}#${POST_QUANTUM_PROGRESS_ID}`}
          className="inline-flex h-5 shrink-0 items-center gap-1 whitespace-nowrap rounded border border-divider bg-surface-primary px-1.5 font-medium text-3xs text-primary uppercase leading-none hover:bg-surface-secondary"
        >
          <PqaiIcon className="size-3" aria-hidden />
          PQ-related
        </a>
      </TooltipTrigger>
      <TooltipContent className="max-w-[280px]">
        A step off cryptography a quantum computer could break. It does not mean
        that the project is quantum-safe. See every project’s progress on PQAI.
      </TooltipContent>
    </Tooltip>
  )
}

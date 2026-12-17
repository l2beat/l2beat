import type { ApiChatProvider } from '../../../api/types'
import { IconDiamond } from '../../../icons/IconDiamond'
import { IconPrompt } from '../../../icons/IconPrompt'
import { IconSparkle } from '../../../icons/IconSparkle'
import { IconStarFull } from '../../../icons/IconStarFull'
import { cn } from '../../../utils/cn'

export const PROVIDER_NAMES: Record<ApiChatProvider, string> = {
  claude: 'Claude Code',
  codex: 'Codex',
  antigravity: 'Antigravity',
  gemini: 'Gemini CLI',
}

// Distinct icon and accent per agent, so the researcher sees at a glance
// which agent answers.
export function ProviderMark(props: {
  provider: ApiChatProvider
  className?: string
}) {
  switch (props.provider) {
    case 'codex':
      return <IconPrompt className={cn('text-aux-teal', props.className)} />
    case 'antigravity':
      return <IconStarFull className={cn('text-aux-purple', props.className)} />
    case 'gemini':
      return <IconDiamond className={cn('text-aux-cyan', props.className)} />
    case 'claude':
      return <IconSparkle className={cn('text-aux-orange', props.className)} />
  }
}

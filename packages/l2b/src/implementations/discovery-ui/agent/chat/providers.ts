import type { ApiChatProvider } from '@l2beat/discoui/api-types'
import path from 'path'

export const CHAT_PROVIDERS = [
  'claude',
  'codex',
  'antigravity',
  'gemini',
] as const

interface Provider {
  // Default command when no environment variable overrides it.
  command: string
  args: string[]
  adapterEnv: string
  // Arguments added when the env override points directly at the CLI binary
  // (matched by basename, e.g. `/path/to/agy` or `/path/to/gemini`) rather
  // than a dedicated ACP wrapper binary.
  cliArgs?: { binaryNames: string[]; args: string[] }
  signIn: string
  missing?: string
}

const PROVIDERS: Record<ApiChatProvider, Provider> = {
  claude: {
    command: 'npx',
    args: ['--yes', '@agentclientprotocol/claude-agent-acp@0.95.0'],
    adapterEnv: 'L2B_CLAUDE_ACP',
    signIn: 'Run `claude` in a terminal and log in, then start a new chat.',
  },
  codex: {
    command: 'npx',
    args: ['--yes', '@agentclientprotocol/codex-acp@2.2.2'],
    adapterEnv: 'L2B_CODEX_ACP',
    signIn: 'Run `codex login` in a terminal, then start a new chat.',
  },
  antigravity: {
    command: 'agy',
    args: ['acp'],
    adapterEnv: 'L2B_ANTIGRAVITY_ACP',
    cliArgs: { binaryNames: ['agy', 'agy.exe', 'agy.cmd'], args: ['acp'] },
    signIn:
      'Run `agy` (or `agy acp --login`) in a terminal and sign in, then start a new chat.',
    missing:
      'Install Antigravity CLI (`agy`) or set `L2B_ANTIGRAVITY_ACP` to your ACP binary.',
  },
  gemini: {
    command: 'npx',
    args: ['--yes', '@google/gemini-cli@0.74.0', '--acp'],
    adapterEnv: 'L2B_GEMINI_ACP',
    cliArgs: {
      binaryNames: ['gemini', 'gemini.exe', 'gemini.cmd'],
      args: ['--acp'],
    },
    signIn:
      'Run `gemini` in a terminal and sign in (or set `GEMINI_API_KEY`), then start a new chat.',
  },
}

export function adapterCommand(
  provider: ApiChatProvider,
  env: NodeJS.ProcessEnv = process.env,
): {
  command: string
  args: string[]
} {
  const entry = PROVIDERS[provider]
  const installed = env[entry.adapterEnv]
  if (installed !== undefined && installed.length > 0) {
    const base = path.basename(installed).toLowerCase()
    const args =
      entry.cliArgs !== undefined && entry.cliArgs.binaryNames.includes(base)
        ? [...entry.cliArgs.args]
        : []
    return { command: installed, args }
  }
  return { command: entry.command, args: [...entry.args] }
}

export function signInHint(provider: ApiChatProvider): string {
  return PROVIDERS[provider].signIn
}

export function missingHint(provider: ApiChatProvider): string | undefined {
  return PROVIDERS[provider].missing
}

import type {
  ApiChatConfigOption,
  ApiChatEvent,
  ApiChatProvider,
} from '@l2beat/discoui/api-types'
import { v as z } from '@l2beat/validate'
import { MCP_INSTRUCTIONS } from '../mcp'
import type { AgentTabs } from '../tabs'
import { ACP_PROTOCOL_VERSION, AcpConnection, AcpError } from './acp'
import { readConfigOptions } from './config'
import { appendToLog, clipEvent, toChatEvents } from './events'
import { missingHint, signInHint } from './providers'

const newSessionSchema = z.object({ sessionId: z.string() })
const promptResultSchema = z.object({ stopReason: z.string() })
const sessionUpdateSchema = z.object({ update: z.unknown() })
const initializeResultSchema = z.object({ protocolVersion: z.number() })
// What a tool call says it does, in any update: the protocol lets an agent
// send it earlier and ask permission with the call's id alone.
const toolCallSchema = z.object({
  toolCallId: z.string().optional(),
  title: z.union([z.string(), z.null()]).optional(),
  kind: z.union([z.string(), z.null()]).optional(),
  locations: z
    .union([z.array(z.object({ path: z.string() })), z.null()])
    .optional(),
  rawInput: z.unknown().optional(),
})
type ToolCall = z.infer<typeof toolCallSchema>
// Permission requests come for recent calls.
const TOOL_CALLS_KEPT_MAX = 200
// Standard ACP JSON-RPC error code when the agent needs credentials.
const ACP_AUTH_REQUIRED = -32000

const permissionRequestSchema = z.object({
  toolCall: toolCallSchema,
  options: z.array(
    z.object({ optionId: z.string(), name: z.string(), kind: z.string() }),
  ),
})

// A request the chat cannot take, like a prompt while the agent answers.
export class ChatError extends Error {}

export interface ChatOptions {
  // Where the agent works: the discovery root, so it finds the projects and
  // the repository's agent instructions.
  cwd: string
  mcpUrl: string
  launch: (provider: ApiChatProvider) => { command: string; args: string[] }
}

interface RunningChat {
  // Only this tab sees and drives the conversation.
  owner: string
  provider: ApiChatProvider
  connection: AcpConnection
  sessionId: string | undefined
  ready: Promise<void>
  isInTurn: boolean
  // A model switch in flight: a prompt sent meanwhile could reach the old
  // model, and two switches could land in either order.
  isSwitching: boolean
  // Stopped before the agent started, so the prompt must not go out.
  isCancelledBeforeSend: boolean
  hasFailed: boolean
  log: ApiChatEvent[]
  permissions: Map<string, (optionId: string | undefined) => void>
  toolCalls: Map<string, ToolCall>
  // What the agent last offered to switch, to refuse anything else.
  config: ApiChatConfigOption[]
}

// DiscoUI's one chat with a coding agent, run as an ACP adapter process.
export class ChatSession {
  private chat: RunningChat | undefined
  private permissionCount = 0

  constructor(
    private readonly tabs: AgentTabs,
    private readonly options: ChatOptions,
  ) {
    // Every tab learns its chat as it connects: the whole transcript after a
    // reload, or none, for a chat closed or taken over meanwhile.
    tabs.onConnect((id) => {
      const chat = this.chat
      const events = chat?.owner === id ? replayOf(chat) : []
      tabs.sendChat(id, { type: 'chat-replay', events })
    })
  }

  // A tab takes over a chat only from a tab that closed.
  start(tab: string, provider: ApiChatProvider) {
    const current = this.chat
    if (current !== undefined && current.owner !== tab) {
      if (this.tabs.isConnected(current.owner)) {
        throw new ChatError('The chat is open in another DiscoUI tab')
      }
    }
    this.close()
    const { command, args } = this.options.launch(provider)
    const chat: RunningChat = {
      owner: tab,
      provider,
      sessionId: undefined,
      ready: Promise.resolve(),
      isInTurn: false,
      isSwitching: false,
      isCancelledBeforeSend: false,
      hasFailed: false,
      log: [],
      permissions: new Map(),
      toolCalls: new Map(),
      config: [],
      connection: new AcpConnection(
        command,
        args,
        { cwd: this.options.cwd, env: process.env },
        {
          onNotification: (method, params) =>
            this.onNotification(chat, method, params),
          onRequest: (method, params) => this.onRequest(chat, method, params),
          onExit: (reason) => this.fail(chat, reason),
        },
      ),
    }
    this.chat = chat
    this.tabs.sendChat(tab, { type: 'chat-replay', events: [] })
    this.emit(chat, { type: 'status', status: 'starting', provider })
    chat.ready = this.open(chat)
  }

  // Answers at once: the turn streams to the tab as it goes.
  prompt(tab: string, text: string) {
    const chat = this.owned(tab)
    if (chat.hasFailed) {
      throw new ChatError('The agent stopped, start a new chat')
    }
    if (chat.isInTurn) {
      throw new ChatError('The agent is still answering')
    }
    if (chat.isSwitching) {
      throw new ChatError('The agent is switching, send after it finishes')
    }
    chat.isInTurn = true
    this.emit(chat, { type: 'user', text })
    void this.runTurn(chat, text)
  }

  cancel(tab: string) {
    const chat = this.owned(tab)
    if (chat.sessionId === undefined) {
      chat.isCancelledBeforeSend = chat.isInTurn
    } else {
      chat.connection.notify('session/cancel', { sessionId: chat.sessionId })
    }
    this.cancelPermissions(chat)
  }

  // Between answers only: an adapter applies a model to the next turn, and
  // switching mid-answer would leave it unclear which one answered.
  async setConfig(tab: string, configId: string, value: string) {
    const chat = this.owned(tab)
    if (chat.hasFailed) {
      throw new ChatError('The agent stopped, start a new chat')
    }
    if (chat.sessionId === undefined) {
      throw new ChatError('The agent is still starting')
    }
    if (chat.isInTurn) {
      throw new ChatError('The agent is answering, switch after it finishes')
    }
    if (chat.isSwitching) {
      throw new ChatError('The agent is still switching')
    }
    const option = chat.config.find((candidate) => candidate.id === configId)
    if (!option?.values.some((candidate) => candidate.value === value)) {
      throw new ChatError('The agent does not offer this')
    }
    chat.isSwitching = true
    try {
      const result = await chat.connection.request(
        'session/set_config_option',
        { sessionId: chat.sessionId, configId, value },
      )
      // The agent answers with every option, like effort levels for the
      // model. One that does not still switched, and the tab hears of it.
      const options =
        readConfigOptions(result) ?? withValue(chat.config, configId, value)
      this.emit(chat, { type: 'config', options })
    } finally {
      chat.isSwitching = false
    }
  }

  answerPermission(tab: string, id: string, optionId: string) {
    const resolve = this.owned(tab).permissions.get(id)
    if (resolve === undefined) {
      throw new ChatError('The agent no longer asks this')
    }
    resolve(optionId)
  }

  closeFor(tab: string) {
    this.owned(tab)
    this.close()
  }

  // On shutdown too: the adapter would outlive the server otherwise.
  close() {
    const chat = this.chat
    if (chat === undefined) {
      return
    }
    this.chat = undefined
    this.cancelPermissions(chat)
    chat.connection.close()
    const provider = chat.provider
    this.tabs.sendChat(chat.owner, {
      type: 'chat',
      event: { type: 'status', status: 'closed', provider },
    })
  }

  private owned(tab: string): RunningChat {
    const chat = this.chat
    if (chat === undefined || chat.owner !== tab) {
      throw new ChatError('This tab has no chat, start one')
    }
    return chat
  }

  private async open(chat: RunningChat) {
    try {
      const initialized = initializeResultSchema.parse(
        await chat.connection.request('initialize', {
          protocolVersion: ACP_PROTOCOL_VERSION,
          clientCapabilities: {
            fs: { readTextFile: false, writeTextFile: false },
            terminal: false,
          },
          clientInfo: { name: 'discoui', version: '1' },
        }),
      )
      // An adapter that answers with another version speaks a protocol this
      // client cannot read.
      if (initialized.protocolVersion !== ACP_PROTOCOL_VERSION) {
        throw new ChatError(
          'The agent speaks another ACP version, update DiscoUI or the adapter',
        )
      }
      const created = await chat.connection.request('session/new', {
        cwd: this.options.cwd,
        mcpServers: [
          {
            type: 'http',
            name: 'discoui',
            // Its show and context act in the chat's tab.
            url: `${this.options.mcpUrl}?tab=${encodeURIComponent(chat.owner)}`,
            headers: [],
          },
        ],
        _meta: sessionMeta(chat.provider),
      })
      chat.sessionId = newSessionSchema.parse(created).sessionId
      const options = readConfigOptions(created)
      if (options !== undefined) {
        this.emit(chat, { type: 'config', options })
      }
      this.setStatus(chat, 'ready')
    } catch (error) {
      this.fail(
        chat,
        messageOf(error),
        error instanceof AcpError ? error.code : undefined,
      )
      // A failed start leaves nothing to talk to, only a process to end.
      chat.connection.close()
    }
  }

  private async runTurn(chat: RunningChat, text: string) {
    await chat.ready
    try {
      if (chat.sessionId === undefined) {
        throw new ChatError('The agent did not start, the message was not sent')
      }
      if (chat.isCancelledBeforeSend) {
        chat.isCancelledBeforeSend = false
        this.emit(chat, { type: 'turn-end', stopReason: 'cancelled' })
        return
      }
      this.setStatus(chat, 'working')
      const result = await chat.connection.request('session/prompt', {
        sessionId: chat.sessionId,
        prompt: [{ type: 'text', text }],
      })
      const parsed = promptResultSchema.safeParse(result)
      const stopReason = parsed.success ? parsed.data.stopReason : 'end_turn'
      this.emit(chat, { type: 'turn-end', stopReason })
    } catch (error) {
      this.emit(chat, { type: 'error', message: messageOf(error) })
    } finally {
      chat.isInTurn = false
      if (!chat.hasFailed) {
        this.setStatus(chat, 'ready')
      }
    }
  }

  private onNotification(chat: RunningChat, method: string, params: unknown) {
    if (method !== 'session/update') {
      return
    }
    const parsed = sessionUpdateSchema.safeParse(params)
    if (parsed.success) {
      rememberToolCall(chat, parsed.data.update)
      for (const event of toChatEvents(parsed.data.update)) {
        this.emit(chat, event)
      }
    }
  }

  // The researcher answers in the panel, however long that takes; closing
  // or cancelling the chat answers for them.
  private async onRequest(
    chat: RunningChat,
    method: string,
    params: unknown,
  ): Promise<unknown> {
    if (method !== 'session/request_permission') {
      throw new Error('Not supported')
    }
    const request = permissionRequestSchema.parse(params)
    const known = request.toolCall.toolCallId
    const toolCall = mergeToolCall(
      known === undefined ? undefined : chat.toolCalls.get(known),
      request.toolCall,
    )
    this.permissionCount++
    const id = String(this.permissionCount)
    const optionId = await new Promise<string | undefined>((resolve) => {
      chat.permissions.set(id, resolve)
      this.emit(chat, {
        type: 'permission',
        id,
        title: toolCall.title ?? 'Use a tool',
        // The researcher approves what runs, not the agent's description of
        // it: the command or edit and the paths it touches.
        kind: toolCall.kind ?? undefined,
        paths: (toolCall.locations ?? []).map((location) => location.path),
        input:
          toolCall.rawInput === undefined
            ? undefined
            : JSON.stringify(toolCall.rawInput, null, 2),
        options: request.options.map((option) => ({
          id: option.optionId,
          name: option.name,
          kind: option.kind,
        })),
      })
    })
    chat.permissions.delete(id)
    this.emit(chat, { type: 'permission-done', id })
    return optionId === undefined
      ? { outcome: { outcome: 'cancelled' } }
      : { outcome: { outcome: 'selected', optionId } }
  }

  private fail(chat: RunningChat, reason: string, code?: number) {
    if (chat.hasFailed) {
      return
    }
    chat.hasFailed = true
    this.cancelPermissions(chat)
    const lower = reason.toLowerCase()
    const needsSignIn =
      code === ACP_AUTH_REQUIRED ||
      lower.includes('auth') ||
      lower.includes('login') ||
      lower.includes('api key')
    const isMissing =
      lower.includes('enoent') ||
      lower.includes('not recognized') ||
      lower.includes('command not found')
    const hint = needsSignIn
      ? signInHint(chat.provider)
      : isMissing
        ? missingHint(chat.provider)
        : undefined
    const error = hint !== undefined ? `${reason}\n${hint}` : reason
    this.emit(chat, {
      type: 'status',
      status: 'failed',
      provider: chat.provider,
      error,
    })
  }

  private setStatus(chat: RunningChat, status: 'ready' | 'working') {
    this.emit(chat, { type: 'status', status, provider: chat.provider })
  }

  private cancelPermissions(chat: RunningChat) {
    for (const resolve of [...chat.permissions.values()]) {
      resolve(undefined)
    }
  }

  // A chat that was replaced may still report on its way out; nobody shows
  // its conversation anymore.
  private emit(chat: RunningChat, event: ApiChatEvent) {
    if (chat !== this.chat) {
      return
    }
    const clipped = clipEvent(event)
    if (clipped.type === 'config') {
      chat.config = clipped.options
    }
    appendToLog(chat.log, clipped)
    this.tabs.sendChat(chat.owner, { type: 'chat', event: clipped })
  }
}

// The transcript drops its oldest events in a long chat, the options among
// them, so the replay starts with the latest ones.
function replayOf(chat: RunningChat): ApiChatEvent[] {
  const conversation = chat.log.filter((event) => event.type !== 'config')
  return chat.config.length === 0
    ? conversation
    : [{ type: 'config', options: chat.config }, ...conversation]
}

function withValue(
  options: ApiChatConfigOption[],
  configId: string,
  value: string,
): ApiChatConfigOption[] {
  return options.map((option) =>
    option.id === configId ? { ...option, currentValue: value } : option,
  )
}

function rememberToolCall(chat: RunningChat, update: unknown) {
  const parsed = toolCallSchema.safeParse(update)
  const id = parsed.success ? parsed.data.toolCallId : undefined
  if (!parsed.success || id === undefined) {
    return
  }
  const merged = mergeToolCall(chat.toolCalls.get(id), parsed.data)
  chat.toolCalls.delete(id)
  chat.toolCalls.set(id, merged)
  const oldest = chat.toolCalls.keys().next().value
  if (chat.toolCalls.size > TOOL_CALLS_KEPT_MAX && oldest !== undefined) {
    chat.toolCalls.delete(oldest)
  }
}

// A later update replaces only the fields it sends.
function mergeToolCall(
  earlier: ToolCall | undefined,
  later: ToolCall,
): ToolCall {
  return {
    toolCallId: later.toolCallId ?? earlier?.toolCallId,
    title: later.title ?? earlier?.title,
    kind: later.kind ?? earlier?.kind,
    locations: later.locations ?? earlier?.locations,
    rawInput: later.rawInput ?? earlier?.rawInput,
  }
}

function sessionMeta(
  provider: ApiChatProvider,
): Record<string, unknown> | undefined {
  if (provider === 'claude') {
    // DiscoUI's tools change only what the researcher sees, so Claude
    // need not ask before each. Older Claude Code matches the bare
    // server name, newer the glob.
    return {
      claudeCode: {
        options: { allowedTools: ['mcp__discoui', 'mcp__discoui__*'] },
      },
    }
  }
  if (provider === 'antigravity') {
    // Antigravity lazy-loads MCP servers and writes their instructions to a
    // file rather than the system prompt, so append them directly.
    return {
      antigravity: {
        systemPrompt: {
          append: [
            MCP_INSTRUCTIONS,
            'Do not write file:// links in your replies — the browser cannot open them. Use `show` to point at contracts and code in DiscoUI, or write plain file and symbol names.',
          ].join('\n'),
        },
      },
    }
  }
  return undefined
}

function messageOf(error: unknown): string {
  if (error instanceof AcpError) {
    return error.detail
  }
  return error instanceof Error ? error.message : 'Failed'
}

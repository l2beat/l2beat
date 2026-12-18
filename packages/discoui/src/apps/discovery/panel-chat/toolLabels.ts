// What the agent did in DiscoUI reads as an action on the researcher's
// screen; other calls, like shell commands, show the agent's own title.
const DISCOUI_LABELS: Record<string, string> = {
  show: 'Pointed at it in DiscoUI',
  context: 'Looked at your screen',
  permissions: 'Traced who controls it',
  board: 'Built a board',
  graph: 'Read your node view',
  layout: 'Arranged your node view',
  clear: 'Cleared its note',
}

// Claude Code names an MCP tool mcp__server__tool, Codex mcp.server.tool,
// and Antigravity sends `MCP Tool <tool>` without the server name.
const DISCOUI_PREFIXES = ['mcp__discoui__', 'mcp.discoui.']
const ANTIGRAVITY_MCP_PREFIX = 'MCP Tool '

export interface ToolLabel {
  label: string
  isDiscoUi: boolean
}

export function describeTool(title: string | undefined): ToolLabel {
  if (title === undefined) {
    return { label: 'Tool call', isDiscoUi: false }
  }
  const trimmed = title.trim()
  const tool = discoUiTool(trimmed)
  if (tool === undefined) {
    return { label: trimmed, isDiscoUi: false }
  }
  return {
    label: DISCOUI_LABELS[tool] ?? `Used DiscoUI ${tool}`,
    isDiscoUi: true,
  }
}

function discoUiTool(title: string): string | undefined {
  for (const prefix of DISCOUI_PREFIXES) {
    if (title.startsWith(prefix)) {
      return title.slice(prefix.length)
    }
  }
  if (title.startsWith(ANTIGRAVITY_MCP_PREFIX)) {
    const tool = title.slice(ANTIGRAVITY_MCP_PREFIX.length)
    return Object.hasOwn(DISCOUI_LABELS, tool) ? tool : undefined
  }
  return undefined
}

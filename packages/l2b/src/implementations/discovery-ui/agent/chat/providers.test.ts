import { expect } from 'earl'
import { adapterCommand, missingHint, signInHint } from './providers'

describe('chat providers', () => {
  it('launches claude and codex via npx by default and respects env overrides', () => {
    expect(adapterCommand('claude', {})).toEqual({
      command: 'npx',
      args: ['--yes', '@agentclientprotocol/claude-agent-acp@0.95.0'],
    })
    expect(
      adapterCommand('claude', { L2B_CLAUDE_ACP: '/usr/local/bin/claude-acp' }),
    ).toEqual({
      command: '/usr/local/bin/claude-acp',
      args: [],
    })

    expect(adapterCommand('codex', {})).toEqual({
      command: 'npx',
      args: ['--yes', '@agentclientprotocol/codex-acp@2.2.2'],
    })
    expect(
      adapterCommand('codex', { L2B_CODEX_ACP: '/usr/local/bin/codex-acp' }),
    ).toEqual({
      command: '/usr/local/bin/codex-acp',
      args: [],
    })
  })

  it('launches antigravity via agy acp by default', () => {
    expect(adapterCommand('antigravity', {})).toEqual({
      command: 'agy',
      args: ['acp'],
    })
    expect(signInHint('antigravity')).toInclude('agy acp --login')
    expect(missingHint('antigravity') ?? '').toInclude('L2B_ANTIGRAVITY_ACP')
  })

  it('supports L2B_ANTIGRAVITY_ACP for both agy and standalone ACP binaries', () => {
    expect(
      adapterCommand('antigravity', {
        L2B_ANTIGRAVITY_ACP: '/usr/local/bin/agy',
      }),
    ).toEqual({
      command: '/usr/local/bin/agy',
      args: ['acp'],
    })

    expect(
      adapterCommand('antigravity', {
        L2B_ANTIGRAVITY_ACP: '/opt/antigravity/antigravity-acp',
      }),
    ).toEqual({
      command: '/opt/antigravity/antigravity-acp',
      args: [],
    })
  })

  it('launches gemini via npx @google/gemini-cli --acp by default', () => {
    const result = adapterCommand('gemini', {})
    expect(result.command).toEqual('npx')
    expect(result.args[0]).toEqual('--yes')
    expect(result.args[1]).toInclude('@google/gemini-cli@')
    expect(result.args[2]).toEqual('--acp')
    expect(signInHint('gemini')).toInclude('GEMINI_API_KEY')
  })

  it('supports L2B_GEMINI_ACP for gemini CLI and standalone wrappers', () => {
    expect(
      adapterCommand('gemini', { L2B_GEMINI_ACP: '/usr/local/bin/gemini' }),
    ).toEqual({
      command: '/usr/local/bin/gemini',
      args: ['--acp'],
    })

    expect(
      adapterCommand('gemini', {
        L2B_GEMINI_ACP: '/usr/local/bin/gemini-acp-wrapper',
      }),
    ).toEqual({
      command: '/usr/local/bin/gemini-acp-wrapper',
      args: [],
    })
  })
})

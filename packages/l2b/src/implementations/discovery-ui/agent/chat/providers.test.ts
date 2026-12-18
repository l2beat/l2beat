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
        L2B_ANTIGRAVITY_ACP: '"C:\\Program Files\\Antigravity\\agy.cmd"',
      }),
    ).toEqual({
      command: '"C:\\Program Files\\Antigravity\\agy.cmd"',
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
})

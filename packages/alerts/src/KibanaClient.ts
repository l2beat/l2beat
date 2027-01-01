import { v } from '@l2beat/validate'
import {
  KibanaRule,
  type RuleFile,
  toCreateBody,
  toUpdateBody,
} from './RuleFile'

const FindRulesResponse = v.object({
  total: v.number(),
  data: v.array(KibanaRule),
})

const DataViewsResponse = v.object({
  data_view: v.array(v.object({ id: v.string(), title: v.string() })),
})

function rulePath(id: string): string {
  return `/api/alerting/rule/${encodeURIComponent(id)}`
}

export class KibanaClient {
  constructor(
    private readonly url: string,
    private readonly apiKey: string,
  ) {}

  static fromEnv(env: NodeJS.ProcessEnv): KibanaClient {
    const url = env.KIBANA_URL
    const apiKey = env.KIBANA_API_KEY
    if (!url || !apiKey) {
      throw new Error(
        'Set KIBANA_URL and KIBANA_API_KEY, in the environment or in packages/alerts/.env',
      )
    }
    return new KibanaClient(url.replace(/\/+$/, ''), apiKey)
  }

  async listRules(): Promise<KibanaRule[]> {
    const rules: KibanaRule[] = []
    for (let page = 1; ; page++) {
      const response = FindRulesResponse.parse(
        await this.request(
          'GET',
          `/api/alerting/rules/_find?per_page=100&page=${page}&sort_field=name&sort_order=asc`,
        ),
      )
      rules.push(...response.data)
      if (response.data.length === 0 || rules.length >= response.total) {
        return rules
      }
    }
  }

  /** Data view id to the index pattern it stands for. */
  async listDataViews(): Promise<Record<string, string>> {
    const response = DataViewsResponse.parse(
      await this.request('GET', '/api/data_views'),
    )
    return Object.fromEntries(response.data_view.map((x) => [x.id, x.title]))
  }

  async createRule(rule: RuleFile): Promise<void> {
    await this.request('POST', rulePath(rule.id), toCreateBody(rule))
  }

  /** Updates everything but `enabled`, which Kibana changes separately. */
  async updateRule(rule: RuleFile): Promise<void> {
    await this.request('PUT', rulePath(rule.id), toUpdateBody(rule))
  }

  async setEnabled(id: string, enabled: boolean): Promise<void> {
    const action = enabled ? '_enable' : '_disable'
    await this.request('POST', `${rulePath(id)}/${action}`)
  }

  /** Makes the rule run with the key of this request from now on. */
  async updateApiKey(id: string): Promise<void> {
    await this.request('POST', `${rulePath(id)}/_update_api_key`)
  }

  async deleteRule(id: string): Promise<void> {
    await this.request('DELETE', rulePath(id))
  }

  private async request(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<unknown> {
    const response = await fetch(this.url + path, {
      method,
      headers: {
        Authorization: `ApiKey ${this.apiKey}`,
        'kbn-xsrf': 'true',
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    const text = await response.text()
    if (!response.ok) {
      throw new Error('Kibana request failed', {
        cause: { method, path, status: response.status, body: text },
      })
    }
    return text === '' ? undefined : JSON.parse(text)
  }
}

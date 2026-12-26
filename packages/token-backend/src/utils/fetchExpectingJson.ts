/**
 * What answered in place of the token backend. The fields are the error's own
 * so that they reach the log when tRPC wraps this as its `cause`: the logger
 * writes a cause as JSON, and an error's message alone would be lost there.
 */
export class NonJsonResponseError extends Error {
  override readonly name = 'NonJsonResponseError'

  constructor(
    readonly status: number,
    readonly contentType: string | undefined,
    readonly server: string | undefined,
    readonly cfMitigated: string | undefined,
    readonly cfRay: string | undefined,
  ) {
    super('Token DB did not answer with JSON')
  }
}

/**
 * tRPC parses every answer as JSON. When something in front of the token
 * backend answers in its place (a challenge, a gateway error, a sign-in
 * page), the caller saw only "Unexpected token '<'". This says what came
 * back. Only an answer that fails to parse is replaced: the server's own
 * errors are JSON whatever their content type says.
 */
export async function fetchExpectingJson(
  input: Parameters<typeof fetch>[0],
  init?: Parameters<typeof fetch>[1],
  fetchFn: typeof fetch = fetch,
): Promise<Response> {
  const response = await fetchFn(input, init)
  const parse = response.json.bind(response)
  const parseOrExplain = async () => {
    try {
      return await parse()
    } catch (error) {
      if (!(error instanceof SyntaxError)) {
        throw error
      }
      const header = (name: string) => response.headers.get(name) ?? undefined
      throw new NonJsonResponseError(
        response.status,
        header('content-type'),
        header('server'),
        header('cf-mitigated'),
        header('cf-ray'),
      )
    }
  }
  Object.defineProperty(response, 'json', {
    value: parseOrExplain,
    configurable: true,
  })
  return response
}

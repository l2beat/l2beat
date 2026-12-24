import ErrorStackParser from 'error-stack-parser'
import { ConsoleTransport } from './ConsoleTransport'
import { redactUrls } from './redactUrls'
import type { LogEntry, LoggerTransport, LogLevel } from './types'

const RANK = {
  NONE: 0,
  CRITICAL: 1,
  ERROR: 2,
  WARN: 3,
  INFO: 4,
  DEBUG: 5,
  TRACE: 6,
}

export interface LoggerOptions {
  level: LogLevel | 'NONE'
  transports: LoggerTransport[]
  getTime: () => Date
  cwd: string
  filter: (entry: LogEntry) => boolean
}

/**
 * [Read full documentation](https://github.com/l2beat/tools/blob/master/packages/backend-tools/src/logger/docs.md)
 */
export class Logger {
  readonly options: LoggerOptions
  readonly tags: Record<string, unknown>

  static SILENT = new Logger({ level: 'NONE' })
  static CRITICAL = new Logger({ level: 'CRITICAL' })
  static ERROR = new Logger({ level: 'ERROR' })
  static WARN = new Logger({ level: 'WARN' })
  static INFO = new Logger({ level: 'INFO' })
  static DEBUG = new Logger({ level: 'DEBUG' })
  static TRACE = new Logger({ level: 'TRACE' })

  critical = this.log.bind(this, 'CRITICAL')
  error = this.log.bind(this, 'ERROR')
  warn = this.log.bind(this, 'WARN')
  info = this.log.bind(this, 'INFO')
  debug = this.log.bind(this, 'DEBUG')
  trace = this.log.bind(this, 'TRACE')

  constructor(options: Partial<LoggerOptions>, tags?: Record<string, unknown>) {
    this.options = {
      level: options.level ?? 'INFO',
      transports: options.transports ?? [ConsoleTransport.PRETTY],
      getTime: options.getTime ?? (() => new Date()),
      cwd: options.cwd ?? process.cwd(),
      filter: options.filter ?? (() => true),
    }
    this.tags = tags ?? {}
  }

  configure(options: Partial<LoggerOptions>) {
    return new Logger({ ...this.options, ...options }, this.tags)
  }

  filter(predicate: (entry: LogEntry) => boolean) {
    return this.configure({ filter: predicate })
  }

  tag(tags: Record<string, unknown>) {
    return new Logger(this.options, { ...this.tags, ...tags })
  }

  // biome-ignore lint/complexity/noBannedTypes: generic type
  for(object: {} | string): Logger {
    const name = typeof object === 'string' ? object : object.constructor.name
    return this.tag({
      service: this.tags.service ? `${this.tags.service}.${name}` : name,
    })
  }

  log(level: LogLevel, ...args: unknown[]) {
    if (RANK[this.options.level] < RANK[level]) return
    const time = this.options.getTime()
    const { message, parameters } = resolveArgs(args, this.options.cwd)
    const entry: LogEntry = {
      time,
      level,
      // Transports print the message as is, the parameters go through safeToJSON
      message: redactUrls(message),
      parameters: { ...this.tags, ...parameters },
    }
    if (!this.options.filter(entry)) return
    for (const transport of this.options.transports) {
      try {
        transport.log(entry)
      } catch {}
    }
  }

  /**
   * Resolves once every transport has sent what it had buffered, so a process
   * about to exit can wait for its last lines. Never rejects.
   */
  async flush(): Promise<void> {
    await Promise.allSettled(
      this.options.transports.map(async (transport) => transport.flush()),
    )
  }
}

function resolveArgs(
  args: unknown[],
  cwd: string,
): {
  message: string
  parameters: Record<string, unknown>
} {
  let message: string | undefined
  const values: unknown[] = []
  let parameters: Record<string, unknown> = {}

  for (const arg of args) {
    if (typeof arg === 'string') {
      if (message === undefined) {
        message = arg
      } else {
        values.push(arg)
      }
    } else if (arg instanceof Error) {
      if (!parameters.error) {
        parameters.error = arg
      } else {
        values.push(arg)
      }
    } else if (typeof arg !== 'object' || arg === null || Array.isArray(arg)) {
      values.push(arg)
    } else {
      parameters = { ...parameters, ...arg }
    }
  }

  // place values in parameters
  if (values.length === 1) {
    parameters = { value: values[0], ...parameters }
  } else if (values.length > 1) {
    parameters = { values, ...parameters }
  }

  // optionally extract message from parameters
  if (message === undefined && typeof parameters.message === 'string') {
    message = parameters.message
    // biome-ignore lint/performance/noDelete: desired behaviour
    delete parameters.message
  }

  // transform error
  if (parameters.error instanceof Error) {
    parameters.error = resolveError(parameters.error, cwd)
  }

  return { message: message ?? '', parameters }
}

function resolveError(error: Error, cwd: string) {
  return {
    name: error.name,
    // Redacted before transports truncate it, which could cut a key in half
    error: redactUrls(error.message),
    cause: error.cause,
    stack: ErrorStackParser.parse(error).map((frame) =>
      formatFrame(frame, cwd),
    ),
  }
}

function formatFrame(frame: StackFrame, cwd: string): string {
  const file = frame.fileName?.startsWith(cwd)
    ? frame.fileName.slice(cwd.length)
    : frame.fileName
  const functionName = frame.functionName ? `${frame.functionName} ` : ''

  const fileLocation =
    frame.lineNumber !== undefined && frame.columnNumber !== undefined
      ? `:${frame.lineNumber}:${frame.columnNumber}`
      : ''
  const location = file !== undefined ? `(${file}${fileLocation})` : ''

  return `${functionName}${location}`
}

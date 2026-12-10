import type { NextFunction, Request, Response } from 'express'
import {
  type RequestContext,
  runWithRequestContext,
} from '../utils/requestContext'
import { getRequestId } from './RequestIdMiddleware'

export function RequestContextMiddleware() {
  return (req: Request, _res: Response, next: NextFunction) => {
    const isHealthCheck =
      req.headers['user-agent']?.includes('Cloudflare-Healthchecks') ?? false
    const context: RequestContext = {
      userWaiting: !isHealthCheck,
      requestId: getRequestId(req),
      requestPath: req.path,
    }
    runWithRequestContext(context, next)
  }
}

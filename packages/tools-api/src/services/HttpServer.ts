import type { Logger } from '@l2beat/backend-tools'
import cors from 'cors'
import express from 'express'
import type { Server } from 'http'
import type { Config } from '../config/types'
import type { ApplicationModule } from './ApplicationModule'

export function createHttpServer(
  config: Config,
  modules: ApplicationModule[],
  logger: Logger,
) {
  const app = express()

  app.get('/health', (_, res) => {
    res.status(200).send('OK')
  })

  app.use('/api', cors())

  // The UOPS explorer's API, removed with the explorer: say so in JSON
  // rather than an HTML 404, for anything still calling it
  app.all('/api/uops/*path', (_, res) => {
    res.status(410).json({
      error: 'The UOPS explorer was removed. UOPS are on the activity page.',
      url: 'https://ethbeat.org/layer2s/activity',
    })
  })

  for (const module of modules) {
    for (const router of module.routers ?? []) {
      app.use(router)
    }
  }

  return {
    start: async (): Promise<Server> => {
      for (const module of modules) {
        await module.start?.()
      }

      return new Promise<Server>((resolve) => {
        const server = app.listen(config.port, () => {
          logger.info(`Listening on http://localhost:${config.port}`)
          resolve(server)
        })
      })
    },
  }
}

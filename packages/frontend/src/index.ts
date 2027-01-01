// DO NOT MOVE ANYTHING ABOVE THIS LINE BELOW
import './dotenv'

import { logCrashesBeforeExit } from '@l2beat/backend-tools'
import express from 'express'
import { logMemoryPeriodically } from './server/processHealth'
import { createServer } from './server/server'
import { getLogger } from './server/utils/logger'
import { render } from './ssr/ServerEntry'

function main() {
  const logger = getLogger()

  logCrashesBeforeExit(logger)
  logger.info('Starting frontend...')
  logMemoryPeriodically(logger)
  const app = express()
  createServer(logger, {
    dev: false,
    app,
    render,
  })
}

main()

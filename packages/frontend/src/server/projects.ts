import { ProjectService } from '@l2beat/config'
import { resolve } from 'path'

const DB_PATH = resolve(process.cwd(), '../config/build/db.sqlite')
// The database is built before the server starts and never changes under it, so
// pages share the parsed config instead of parsing megabytes of it per request.
export const ps = new ProjectService(DB_PATH, { shareParsedValues: true })

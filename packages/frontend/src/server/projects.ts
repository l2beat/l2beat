import { ProjectService } from '@l2beat/config'
import { resolve } from 'path'

const DB_PATH = resolve(process.cwd(), '../config/build/db.sqlite')
// In production the database never changes under the server, so pages share the
// parsed config instead of parsing megabytes of it per request. In development
// a rebuild can overwrite the open file, and pages have to show the new config.
export const ps = new ProjectService(DB_PATH, {
  shareParsedValues: process.env.NODE_ENV === 'production',
})

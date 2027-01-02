import { loadDeferredModules } from '~/utils/deferredModule'

// Tests render components the way the server does, so they need the code the
// client defers. Runs once every test file has imported its components.
export const mochaHooks = {
  beforeAll: loadDeferredModules,
}

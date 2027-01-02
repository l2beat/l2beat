const { suiteUnlessNamed } = require('../../scripts/mochaSpec.cjs')

module.exports = {
  spec: suiteUnlessNamed(
    'src/**/*.test.ts',
    'src/**/*.test.tsx',
    'scripts/**/*.test.ts',
  ),
  'node-option': ['import=tsx'],
  watchExtensions: ['ts', 'tsx'],
  extension: ['ts', 'tsx'],
  require: ['./src/test/resolveEsmOnlyPackages.ts'],
}

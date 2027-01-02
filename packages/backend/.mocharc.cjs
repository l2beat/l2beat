const { suiteUnlessNamed } = require('../../scripts/mochaSpec.cjs')

module.exports = {
  spec: suiteUnlessNamed('src/**/*.test.ts', 'scripts/**/*.test.ts'),
  'node-option': ['import=tsx'],
  watchExtensions: 'ts',
  extension: 'ts',
  reporterOption: 'maxDiffSize=0',
}

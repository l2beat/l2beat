const { suiteUnlessNamed } = require('../../scripts/mochaSpec.cjs')

module.exports = {
  spec: suiteUnlessNamed('{src,scripts}/**/*.test.ts'),
  'node-option': ['import=tsx'],
  watchExtensions: 'ts',
  extension: 'ts',
  reporter: 'progress',
}

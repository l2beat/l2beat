const { suiteUnlessNamed } = require('../../scripts/mochaSpec.cjs')

module.exports = {
  spec: suiteUnlessNamed('{src,test}/**/*.test.ts'),
  'node-option': ['import=tsx'],
  watchExtensions: 'ts',
  extension: 'ts',
  file: 'src/test/setup.ts',
}

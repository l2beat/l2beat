const { suiteUnlessNamed } = require('../../scripts/mochaSpec.cjs')

process.env.NODE_ENV = 'test'
module.exports = {
  spec: suiteUnlessNamed('{src,test}/**/*.test.ts'),
  'node-option': ['import=tsx'],
  watchExtensions: ['js', 'ts'],
  extension: ['js', 'ts'],
}

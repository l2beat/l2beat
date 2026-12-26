const { statSync } = require('node:fs')
const { loadOptions, lookupFiles } = require('mocha/lib/cli')

/**
 * The `spec` for a package's mocha config: its whole suite, or nothing when the
 * command line names test files. Mocha adds those files to the config's `spec`
 * instead of replacing it, so `pnpm test one.test.ts` would run every test.
 */
module.exports.suiteUnlessNamed = function suiteUnlessNamed(...suite) {
  const args = positionalArgs()
  const files = args.filter((arg) => !isFolder(arg))
  files.forEach(assertExists)
  // Mocha does not look inside a folder's subfolders, so a folder keeps the suite
  return files.length > 0 && files.length === args.length ? [] : suite
}

// Mocha parses the command line, so that the value of an option such as
// `--grep foo.ts` or `--exclude foo.test.ts` never counts as a file to run.
function positionalArgs() {
  const options = loadOptions(['--no-config', ...process.argv.slice(2)])
  // `mocha inspect` starts the debugger
  return options._.filter((arg) => arg !== 'inspect')
}

function isFolder(arg) {
  return statSync(arg, { throwIfNoEntry: false })?.isDirectory() ?? false
}

// Mocha only warns about a missing file when a package also has a setup `file`,
// and then passes with 0 tests.
function assertExists(pattern) {
  lookupFiles(pattern, ['ts', 'tsx'])
}

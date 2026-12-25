/**
 * The `spec` for a package's mocha config: its whole suite, or nothing when the
 * command line names test files. Mocha adds those files to the config's `spec`
 * instead of replacing it, so `pnpm test one.test.ts` would run every test.
 */
module.exports.suiteUnlessNamed = function suiteUnlessNamed(...suite) {
  return namesTestFiles(process.argv.slice(2)) ? [] : suite
}

// Ends in .ts, .tsx or a brace glob such as .{ts,tsx}
const TEST_FILE = /\.(tsx?|\{[^}]+\})$/

// Options whose value is a file but not a test to run
const FILE_OPTIONS = [
  '--config',
  '--exclude',
  '--file',
  '--ignore',
  '--import',
  '--node-option',
  '--package',
  '--require',
  '--watch-files',
  '--watch-ignore',
  '-r',
]

function namesTestFiles(args) {
  return args.some((arg, i) => {
    const isOption = arg.startsWith('-') && !arg.startsWith('--spec=')
    return (
      TEST_FILE.test(arg) && !isOption && !FILE_OPTIONS.includes(args[i - 1])
    )
  })
}

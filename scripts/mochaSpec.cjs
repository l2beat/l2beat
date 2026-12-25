/**
 * The `spec` for a package's mocha config: its whole suite, or nothing when the
 * command line names test files. Mocha adds those files to the config's `spec`
 * instead of replacing it, so `pnpm test one.test.ts` would run every test.
 */
module.exports.suiteUnlessNamed = function suiteUnlessNamed(...suite) {
  return namesTestFiles(process.argv.slice(2)) ? [] : suite
}

// Options that take a file which is not a test
const FILE_OPTIONS = ['--require', '-r', '--file', '--import', '--node-option']

function namesTestFiles(args) {
  return args.some((arg, i) => {
    const isOption = arg.startsWith('-') && !arg.startsWith('--spec=')
    return (
      /\.tsx?$/.test(arg) && !isOption && !FILE_OPTIONS.includes(args[i - 1])
    )
  })
}

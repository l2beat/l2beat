`l2b` is a collection of commands that were found to be useful during the research process.
It takes inspiration from the `cast` command found in `foundry`, it works very similar to it.
To access a command you first run `l2b` followed by the subcommand you want to run.
Just as `cast`, `l2b` is self-explorable, allowing you to explore the available commands and their usage, all commands accept the `--help` flag.

# How to build or update

The easiest way to use `l2b` is to install it with `npm` globally on your system.
To do it run `npm install -g .` in this directory or run `pnpm l2bup`.
After that you can just run `l2b` as a regular binary in the shell.
If you want to update `l2b` to the latest version, run it's enough to run `pnpm build` in `l2b` or `pnpm build:dependencies`. You can also use `pnpm up` if you're using `l2b` globally.

# Formatting Clingo

`l2b format-clingo` formats Clingo programs and discovery templates with two-space indentation and a preferred width of 120 columns. It reads files or standard input and prints the result to standard output. Use `--write` to update files in place or `--check` to list files that need formatting and exit with status 1.

`--write` follows symlinks and replaces each changed file atomically. Keep the file and its path stable until the command finishes. Concurrent edits can be overwritten.

Replacement preserves ordinary permission bits and stops if the file has multiple hard links or its owner or group would change.

Use standard output and a metadata-preserving editor for files with access control lists (ACLs), extended attributes or special permission bits. Also use this approach in directories with default ACLs. The replacement can inherit access rules from the directory even if the original file had none.

The formatter checks delimiters and statement endings. It does not validate the full Clingo grammar. It rejects `#script`, `#theory` and theory atoms such as `&op{a} << 5`, whose operators can be defined in another file. For a discovery field used as an aggregate bound, use an explicit filter such as `&limit:raw { a }` to distinguish it from a theory atom.

Discovery treats dots as part of a field name. Leave a space before a period or range after a bare field, as in `delay(D) :- D = &delay .`. Numeric keys are valid too. In a discovery template, write `3 & 1` for bitwise AND because `3&1` substitutes field `1`.

Discovery includes whitespace from project and template `model.lp` files in its permission hashes. After editing those files, rerun `l2b model-permissions` for affected projects. Formatting the shared `_clingo/modelPermissions.lp` rules leaves those hashes unchanged.

Run these examples from `packages/config`.

```sh
l2b format-clingo src/projects/_clingo/modelPermissions.lp
l2b format-clingo --width 100 < src/projects/_templates/GnosisSafe/model.lp
l2b format-clingo --check src/projects/_clingo/modelPermissions.lp
l2b format-clingo --write src/projects/_clingo/modelPermissions.lp
```

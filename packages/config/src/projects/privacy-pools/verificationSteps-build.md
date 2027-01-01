# Rebuild the release

On 29 December 2026 we rebuilt the Ambire extension 7.3.2 for Chrome from commit `0dad3307d6e839bb04964b501e773e55bf723f4e`. We followed the [release workflow](https://github.com/AmbireTech/extension/blob/0dad3307d6e839bb04964b501e773e55bf723f4e/.github/workflows/build-extensions.yml) on Ubuntu 24.04 with Node 24.24.0 and Yarn 1.22.22:

```sh
# in /home/runner/work/ambire-app/ambire-app, a clone of the commit
git -c url.https://github.com/.insteadOf=git@github.com: submodule update --init
yarn setup:ci
# write .env here
NODE_OPTIONS=--max-old-space-size=4096 yarn build:extensions:webkit
```

The workflow lists the names of the 16 settings in `.env`. Their values are not in the repository. We read them from the released `background.js` and `manifest.json`.

All 1,681 files in `build/webkit-prod` equal those in the released zip. The zips differ only in their metadata:

| `ambire-extension-v7.3.2-webkit.zip` | SHA-256 |
| --- | --- |
| Released | `365e8626febaadec737e8fef2f9a33597e3a957128ee98048f7d58bd12bde35b` |
| Rebuilt | `1bbbf6679b98a90e073a01563757fff60ddf3e234c4d20b1f8a7c966151d9c88` |

WebAssembly files, among them the withdrawal circuit, come prebuilt from npm. With version 7.0.2, one of three builds named one file differently. Build again if that happens.

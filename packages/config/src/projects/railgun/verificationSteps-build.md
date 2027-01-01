# Rebuild the release

On 29 December 2026 we rebuilt RailOxide 0.3.0-rc.5 for x86_64 Linux from commit `9e681516a5e4771fabf0069e7e8d81200373a90f`. We ran the command of its [release workflow](https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/.github/workflows/flatpak-release.yml#L140-L148) without `--isolate`, in the same builder image. `cargo-sources.json` comes from the release's `RailOxide-v0.3.0-rc.5-build-provenance.tar.gz`.

```sh
# privileged container of ghcr.io/flathub-infra/flatpak-github-actions@sha256:2f06ee4d6948bf5ab39b7d6cb6d4c9e73847323ae46ddb6b57313a0dee75d4ff
scripts/build-wallet-flatpak --variant hardware --arch x86_64 \
  --cargo-sources cargo-sources.json --no-install-deps --build-record
```

To compare, import the release with `flatpak build-import-bundle` and check out its files with `ostree`. All 24 installed files are identical.

| File | SHA-256 |
| --- | --- |
| `RailOxide-v0.3.0-rc.5-x86_64.flatpak` | `3038aaa8abae2fe5fee4e0e4cddc46d7534a238ea7b20bf8f08353c8a4ca7071` |
| App binary, released and rebuilt | `1e85d277c8008cc3656a15a89e73713130033479ddd2afad3eb51eba15451620` |

We did not compare the package file itself, since ours is unsigned. Rust, wasm-bindgen and sccache are prebuilt downloads with fixed hashes. Our build had network access, the developer's had none.

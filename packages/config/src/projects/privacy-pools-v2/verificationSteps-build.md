# Rebuild the release

On 31 December 2026 we rebuilt the release bundle v1.11.0 from commit `ca2ebac2db9ccd799d7cc858e9488decbcbc71a5`. We followed 0xbow's [recipe](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/docs/static-releases.md), without Git LFS, since the script downloads the circuits itself. It needs Git, Node and Docker:

```sh
git clone --branch v1.11.0 https://github.com/0xbow-io/privacy-pools-website-v2 && cd privacy-pools-website-v2
node scripts/release/reproducible.mjs
```

The script writes to `release-out/artifacts`. It builds twice in containers with Node 22.23.5, Bun 1.4.5 and Kubo 0.43.1. Both builds gave the hashes in the release's `SHA256SUMS`:

| File | SHA-256 |
| --- | --- |
| `bundle.tar` | `7d4d1699339483b482733c810983bb560fcb9a64874ab4d490510e653d0e850f` |
| `site.car` | `917dc719687c446b8e63f1c2ee8becece3f757c5b24610223c81fb328ff6ad1d` |
| `release-manifest.json` | `5554184fafd6aec8fd2a55cbcfc5fb25d33bb5fc21cd2351d15cc4ed42b416e5` |

The IPFS hash of the site is `bafybeieot4wunpfp3zsw4ph3x3h3mjwk67ngtxciqq52chuprbvtc3peii`, as released.

Some inputs are prebuilt. The script downloads 147 circuit files and checks their hashes. The repository's `vendor` folder holds 0xbow's SDKs and its anon-rpc packages. This build does not compile them. The bundle contains 0xbow's SDK 1.2.0, built from [public source](https://github.com/0xbow-io/privacy-pools-v2-monorepo/tree/c06c4b984da848cf517ee4a3e9b933d3188c06e0) with a [public patch](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/patches/@privacy-pools-v2%252Fsdk@.%252Fvendor%252Fprivacy-pools-v2-sdk-1.2.0.tgz.patch) that shows swap fees.

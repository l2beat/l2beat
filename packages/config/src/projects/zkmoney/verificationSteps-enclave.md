# Rebuilding the DAI enclave image

The DAI portal accepts signers only from one enclave image. Its `$approvedTeePcr0` returns true for `0x9c846102f8ac909695f7176cec0f60380ac770286bb9eec459d6152f6e676988`, the keccak256 hash of the image's PCR0. On 24 December 2026 we built that image from public source. All three measurements matched the [published ones](https://cdn.oxide.zk.money/enclaves/f583969184257d4556ed52974847c7a427e593427fb2784763918b4734055979/measurements.json).

1. Run `umask 022`, since file permissions change PCR0. Check out [Oxide at `a534df2f`](https://github.com/aztec-labs-eng/oxide/tree/a534df2ff35b22d11bf38ed06c0c22ed6b3a2cd9), the commit from 22 minutes before the image was built.
2. The [Dockerfile](https://github.com/aztec-labs-eng/oxide/blob/a534df2ff35b22d11bf38ed06c0c22ed6b3a2cd9/enclave/Dockerfile) installs current Debian packages. For the runtime stage, use the packages of the build day instead. Before `apt-get update`, point `debian.sources` at `http://snapshot.debian.org/archive/debian/20260924T202350Z` and `http://snapshot.debian.org/archive/debian-security/20260924T233309Z`. Pass `-o Acquire::Check-Valid-Until=false`. Restore the original file, timestamp included, at the end of the same `RUN` step.
3. Run `enclave/build.sh` with `SKIP_EIF_BUILD=true`, `SOURCE_DATE_EPOCH=0` and the values below. The portal address must be lowercase.
4. Build `enclave/nitro-builder.Dockerfile`. Run it on the image from step 3 with the Docker socket mounted: `docker run --rm -v /var/run/docker.sock:/var/run/docker.sock -v "$PWD:/out" <builder image> build-enclave --docker-uri oxide-tee-enclave:latest --output-file /out/oxide-tee.eif`.

| Variable | Value |
| --- | --- |
| `PORTAL_ADDRESS` | `0xdf410ad448a0f7165181fbdb32f8896f4a0d9449` |
| `L1_CHAIN_ID` | `1` |
| `L2_TOKEN_ADDRESS` | `0x015ca4a43f83d08a038c36c06ca92527f120dc1f9176ea85d1ea347decaf444d` |
| `ROLLUP_VERSION` | `4248422647` |

| Measurement | Value |
| --- | --- |
| PCR0 | `b0d35a59dc6293f094ed7d40d35f337a998cacd14dd79f9151a483f98e5dbea26a36cdaba38ae4c7822d888789bd6926` |
| PCR1 | `4b4d5b3661b3efc12920900c80e126e4ce783c522de6c02a2a5bf7af3a2b9327b86776f188e4be1c1c404a129dbda493` |
| PCR2 | `5fc6d32318e0a98b100c0869f62142492ff4bf6c1a7ec52d0bfb14a3fe04d614623b638f37c855ac42d465c26f18026e` |

With today's Debian packages, only OpenSSL, the certificate bundle and package records differed from the published image. The enclave's own files matched.

[Oxide's guide](https://oxide.aztec-labs.com/enclave/) explains how to run an enclave. On v5 you register it at the portal instead of a registry.

## sUSDS image

The image that the sUSDS portal accepts is unpublished. The [contract list](https://d1ylrbyes5g693.cloudfront.net/prod.v4.json) gives its PCR0 and names [Oxide commit `52b123e5`](https://github.com/aztec-labs-eng/oxide/tree/52b123e5be4adf92ab05eabd3a173ce812ce5e97). On 25 December 2026 we built that commit with the BuildKit 0.32.2 and Nitro CLI 1.5.0 that its [release workflow](https://github.com/aztec-labs-eng/oxide/blob/52b123e5be4adf92ab05eabd3a173ce812ce5e97/.github/workflows/tee-release.yml#L47-L51) pins. The result is a different image.

| Image | PCR0 |
| --- | --- |
| Accepted by the portal | `46cc297fbb9f33e5667c4f2e3db4a31d342d4bc0a6696fd2f51b3307e3b49ffb69a6ed8d93c47faeab52947a40bde66e` |
| Our build, `umask 022` | `1ea669b1c5be165462fe3c6710b44a0d619372097728006d480d27609310d087d56e69761bdfcf0e59c64423ee170cff` |

Builds with `umask 002` and `umask 077` did not match either.

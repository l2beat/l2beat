Circuit-specific Phase 2 trusted setup for the Groth16 final wrap circuit of SP1 Hypercube v6.1.0 over the BN254 curve. It continues Succinct's own ceremony for that circuit from its last file, so it rests on the same Phase 1, the first 54 contributions to Perpetual Powers of Tau, and on Succinct's 18 Phase 2 participants.

Tacit's coordinator took 265 further contributions from 24 November to 2 December 2026, announced on the ceremony page of its website and open to anyone with the command-line tool or a browser. Contributors named an Ethereum address to receive a reward in TAC, and the coordinator allowed one place in the queue per IP address. The hash of Bitcoin block 978520 and a drand round sealed the result.

The transcript lists a name and a handle for each contribution. 257 handles are bare Ethereum addresses, 2 belong to Tacit and 6 are empty. Two contributors published a signed attestation. Since a reward was paid per address and nothing ties an address to a person, it is impossible to verify how many distinct entities took part. The key is sound if at least one contributor to Phase 1 and one to Phase 2, in either ceremony, were honest.

The verifying key that results differs from Succinct's, so its verifier has its own hash, `0x37a97008…6654`.

- Phase 1 ceremony (first 54 contributions are used): <https://github.com/privacy-ethereum/perpetualpowersoftau>.
- Succinct's ceremony, which this one extends: [SP1 Hypercube v6.1.0 Groth16 setup](https://docs.succinct.xyz/docs/sp1/security/security-model#options).
- Ceremony tool, rules and contribution instructions: [ceremony-phase2/README.md](https://github.com/z0r0z/tacit/blob/0f942398c376f38ed3e636b1bfe27fc3de715b8e/ceremony-phase2/README.md).
- Closing notice with the final file, the beacon and the key hashes: [ceremony-phase2/CLOSE.md](https://github.com/z0r0z/tacit/blob/0f942398c376f38ed3e636b1bfe27fc3de715b8e/ceremony-phase2/CLOSE.md).
- Transcript with 265 signed receipts: [ceremony-phase2/final/transcript.json](https://github.com/z0r0z/tacit/blob/0f942398c376f38ed3e636b1bfe27fc3de715b8e/ceremony-phase2/final/transcript.json).
- One place per IP address: [ceremony-phase2/README.md, Coordinator](https://github.com/z0r0z/tacit/blob/0f942398c376f38ed3e636b1bfe27fc3de715b8e/ceremony-phase2/README.md#coordinator).
- The two signed attestations: [ceremony-phase2/attestations](https://github.com/z0r0z/tacit/blob/0f942398c376f38ed3e636b1bfe27fc3de715b8e/ceremony-phase2/attestations).
- Tacit's re-verification and how to repeat it: [ceremony-phase2/VERIFICATION.md](https://github.com/z0r0z/tacit/blob/0f942398c376f38ed3e636b1bfe27fc3de715b8e/ceremony-phase2/VERIFICATION.md).
- Ceremony page: <https://tacit.finance/praxis/>.

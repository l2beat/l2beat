## Roles in the swap contract

Call `acl_get_permissioned_accounts` with no arguments on `intents.near` through any NEAR RPC. Then read `view_account` and `view_access_key_list` for each holder.

On 2026-12-24:

- `DAO`: `intents.sputnik-dao.near`, 3 of 5.
- `PauseManager`: `8e69c33b…55d3`, `5024319f…692c`, `9600c0ec…63ae`, `ac39364a…f538`, `e33d30ea…68d0`, `c98fb45f…1c34` and `pm.bridge.near`. None holds contract code, and each has one full-access key. The first four are signers of the multisig.
- `UnrestrictedAccountLocker`: `b6be0928…00fc` and `ac39364a…f538`.
- `UnpauseManager` and `UnrestrictedAccountUnlocker`: no holders. Only the multisig can resume or unlock.

## Roles in the Zcash connector

Make the same calls on `zcash-connector.bridge.near`. On 2026-12-25, at NEAR block 230,571,235:

- `DAO`: `rainbowbridge.sputnik-dao.near`, also the only super admin.
- `PauseManager`: `bridge-ops.near` with five full-access keys and `pm.bridge.near` with one. Neither holds contract code.
- `UnpauseManager`: no holder. Only the multisig can resume.

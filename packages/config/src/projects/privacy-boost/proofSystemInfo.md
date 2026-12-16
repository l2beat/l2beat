Privacy Boost uses **Groth16 over BN254**, with circuits written in Go against the [gnark](https://github.com/Consensys/gnark) R1CS frontend. There is no recursive proof aggregation; batching happens inside each circuit.

There are five verifier families:

- **Epoch**: private transfers, withdrawals and gateway withdrawals; 9 reviewed configurations.
- **Deposit epoch**: standard deposit batches of 1, 4 or 14.
- **Portal deposit epoch**: hidden-recipient portal deposit batches of 1 or 6.
- **Forced withdrawal**: a permissionless delayed exit spending up to 13 notes, using a live auth key or spend approval checked at request time.
- **Gift claim**: {{giftFamily}}

For each of the verifier contracts, different configurations can be allowed with the according verifier keys. There are {{keyCount}} verifier keys currently registered (9 epoch + 3 deposit + 2 portal + 1 forced withdrawal + {{giftKeyCount}} gift).

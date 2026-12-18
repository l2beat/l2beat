When you deposit ETH, Lido gives you shares in its pooled stake. Your stETH balance equals your shares multiplied by the current share rate. Wrapping stETH fixes your wstETH balance while the amount of stETH you can redeem per token changes.

### Staking and node operators

The StakingRouter distributes buffered ETH across {{stakingModules}} modules. Some select operators and others let anyone join by posting a bond. The router directs validator withdrawals to the protocol’s WithdrawalVault. Operators cannot redirect those withdrawals. Penalties can still reduce your balance when a bond falls short. The protocol can request validator exits through EIP-7002.

![Lido deposit flow](/images/architecture/lido-deposits.png#center)

### Who reports balances?

Lido needs agreement from {{oracleQuorum}} of {{oracleMembers}} oracle members to update balances and finalize withdrawals. The OracleReportSanityChecker limits how much reported balances and the share rate can change. Beacon root proofs (EIP-4788) verify facts about individual validators. They cannot replace the committee’s aggregate report.

The DAO controls committee membership. Each seat has an owner who can revoke its reporting key immediately and replace it after {{delegationCooldownDays}} days.

### Deposits and withdrawals

Before Lido funds new validators, {{dsmQuorum}} of {{dsmGuardians}} Deposit Security Module guardians must confirm the deposit root and validator keys. This protects against [deposit frontrunning](https://hackmd.io/@lido/HJfjMgW56). Any guardian can pause these deposits. Only the DAO can resume them.

When you request a withdrawal, the queue gives you a transferable NFT called unstETH. After finalization, the NFT owner can claim ETH without another oracle report.

![Lido withdrawal flow](/images/architecture/lido-withdrawals.png#center)

### stVaults

Operators can also mint stETH against collateral in separate staking vaults. Each vault can account for up to {{vaultShareCap}}% of stETH shares. Lido caps the combined external share at {{externalRatioCap}}%. A committee can spread bad debt across stETH holders after giving LDO holders time to object.

### Dual Governance

The DAO can replace contracts by upgrading LidoLocator through the DAO Agent. Aragon Voting submits proposals to the Dual Governance timelock. Scheduling requires a {{dgSubmitDays}}-day wait. In emergency mode, the Emergency Execution Committee can skip the additional {{dgScheduleDays}}-day wait after scheduling.

stETH and wstETH holders can delay proposals by locking {{vetoPercent}}% of supply in the signalling escrow. At {{rageQuitPercent}}%, they can exit before a contested proposal executes. Until {{emergencyEnd}}, emergency committees can freeze execution or switch to fallback governance without these protections.

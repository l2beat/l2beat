When you deposit ETH, Lido gives you shares in its pooled stake. Your stETH balance equals your shares multiplied by the current share rate. Wrapping stETH fixes your wstETH balance while the amount of stETH you can redeem per token changes.

### Staking and node operators

The StakingRouter distributes buffered ETH across {{stakingModules}} modules. Some modules select their operators, others let anyone join. Newer modules ask for a bond. The router directs validator withdrawals to the protocol’s WithdrawalVault. Operators cannot redirect those withdrawals. Penalties can still reduce your balance when a bond falls short. The protocol can request validator exits through EIP-7002.

![Lido deposit flow](/images/architecture/lido-deposits.png#center)

### Oracle committee

Lido needs agreement from {{oracleQuorum}} of {{oracleMembers}} oracle members to update balances and finalize withdrawals. The OracleReportSanityChecker limits how much reported balances and the share rate can change. Beacon root proofs (EIP-4788) verify facts about individual validators. They cannot replace the committee’s aggregate report.

The DAO controls committee membership. Each seat has an owner who can revoke its reporting key immediately and replace it after {{delegationCooldownDays}} days.

### Deposits and withdrawals

Before Lido funds a new validator, {{dsmQuorum}} of {{dsmGuardians}} Deposit Security Module guardians sign the deposit root and module nonce. This protects against [deposit frontrunning](https://hackmd.io/@lido/HJfjMgW56). Any guardian can pause these deposits. Only the DAO can resume them.

The page opens on Instant Swap, which sells stETH through CoW Swap. Choose Standard for the queue. You authorize the queue to spend stETH. The recipient gets a transferable NFT called unstETH. Its owner can claim the ETH after finalization.

The [staking widget](https://github.com/lidofinance/ethereum-staking-widget/blob/33ff8328c4de5da3c7f11b3864cba6a86770ecd4/providers/address-validation-provider.tsx#L188-L224) screens your address before signing. If the service fails, the widget checks its local list when available. A [rate limit response](https://github.com/lidofinance/ethereum-staking-widget/blob/33ff8328c4de5da3c7f11b3864cba6a86770ecd4/shared/hooks/use-api-address-validation.ts#L37-L54) blocks the action.

![Lido withdrawal flow](/images/architecture/lido-withdrawals.png#center)

### stVaults

Operators can also mint stETH against collateral in separate staking vaults. These vaults use PredepositGuarantee to check validator withdrawal credentials before funding the rest of the deposit. Each vault can account for up to {{vaultShareCap}}% of stETH shares. Lido caps the combined external share at {{externalRatioCap}}%. A committee can move bad debt to another vault of the same operator after giving LDO holders time to object. Only an LDO vote can [spread it across stETH holders](https://github.com/lidofinance/core/blob/7f496389d66dd66cdb1c3bff7a13b092aa724729/contracts/0.8.25/vaults/VaultHub.sol#L590-L600).

### Dual Governance

The DAO Agent can upgrade LidoLocator to replace contracts. A vote lasts {{voteDays}} days. Its proposal then waits {{dgSubmitDays}} days before scheduling and normally {{scheduleDelay}} before execution.

stETH and wstETH holders can delay proposals by locking {{vetoPercent}}% of supply in the signalling escrow. At {{rageQuitPercent}}%, the group can exit before the proposal executes. Smaller holders need others to join.

Until {{emergencyEnd}}, the Activation Committee ({{activationThreshold}}) can start emergency mode, which freezes execution. While it lasts, the Execution Committee ({{executionThreshold}}) can skip the wait after scheduling or switch to fallback governance without the collective veto. The same signers control both committees.

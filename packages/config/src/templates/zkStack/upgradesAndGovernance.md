There are two main paths for contract upgrades in the shared ZK stack ecosystem - standard and emergency - both converging on the shared upgrade management contract ProtocolUpgradeHandler.
The standard path involves a council proposal that ZK token holders can veto, multiple timelock delays and finally approval by {{scApprovalThreshold}} SecurityCouncil participants or the ZkFoundationMultisig.
The emergency path allows for contract upgrades without any delay by the EmergencyUpgradeBoard, which acts as a 2/2 Multisig between the SecurityCouncil and the ZkFoundationMultisig.
## Standard path
### On ZKsync Era
Any of the {{councilSeats}} council members (the same organizations as in the SecurityCouncil) can start a proposal in the ZkProtocolUpgradeCouncilGovernor. After a {{councilVotingDelayS}} voting delay, it passes once {{councilQuorum}} members vote for it within {{councilVotingPeriodS}}.
The proposal then moves to the ZkProtocolUpgradeVetoGovernor, where a {{vetoPeriodS}} veto period starts after a {{vetoDelayS}} delay. It succeeds unless {{vetoThresholdM}}M delegated ZK tokens or the ZK Foundation Era Multisig ({{zkFoundationEraStats}}) veto it. Reaching {{vetoExtensionThresholdPct}}% of the token threshold extends the veto period once by {{vetoPeriodExtensionS}}.
ZK token holders can override a veto within {{vetoOverrideDurationS}} after the veto period through the ZkSupermajorityGovernor ({{vetoOverrideQuorumM}}M ZK quorum and simple majority).
In the successful case, it can be queued in the {{protTlMinDelayS}} timelock which forwards it via the Gateway to Ethereum as an L2->L1 log.
### On Ethereum
After the execution of the proposal-containing batch ({{executionDelay}} delay), the proposal is now picked up by the ProtocolUpgradeHandler and enters the {{legalVetoStandardS}} 'legal veto period'.
This serves as a window in which a veto could be coordinated offchain, to be then enforced by non-approval of the ZkFoundationMultisig and SecurityCouncil. The ZkFoundationMultisig ({{zkFoundationStats}}) can extend the veto period to {{legalVetoExtendedS}}.
After this a proposal enters a *waiting* state of {{upgradeWaitOrExpireS}}, from which it can be immediately approved (cancelling the delay) by {{scApprovalThreshold}} participants of the SecurityCouncil.
For the unlikely case that the Security Council does not approve here, the ZkFoundationMultisig can instead approve the proposal, or nobody. In the two latter cases, the waiting period is enforced in full.
A proposal cannot be actively cancelled in the ProtocolUpgradeHandler, but will expire if not approved within the waiting period. An approved proposal now enters the *pendingExecution* state for a final delay of {{upgradeDelayPeriodS}} and can then be executed.
### Other governance tracks
There are two other tracks of Governance starting with DAO Delegate proposals on the ZKsync Era rollup: 1) Token Program Proposals that add new minters, allocations or upgrade the ZK token and
2) Governance Advisory Proposals that e.g. change the ZK Credo or other offchain Governance Procedures without onchain targets.
In both tracks, a proposal needs {{tokenProposalThresholdM}}M ZK tokens to start, and a {{tokenQuorumM}}M ZK quorum and simple majority to succeed. They do not pass over to the Ethereum L1.
Further customizations are that the ZkFoundationMultisig can propose to the ZkTokenGovernor without a threshold and that the ZK Foundation Era Multisig (same signers as the ZkFoundationMultisig) can cancel proposals in the ZkTokenGovernor and the ZkGovOpsGovernor.
## Emergency path
SecurityCouncil ({{scThresholdString}}) and ZkFoundationMultisig ({{zkFoundationStats}}) form a de-facto 2/2 Multisig
by pushing an immediate upgrade proposal through the EmergencyUpgradeBoard, which circumvents all delays and executes immediately via the ProtocolUpgradeHandler.
## Upgrade Delays
The cumulative duration of the upgrade paths from the moment of a 'successful' proposal on ZKsync Era is {{upgradeDelayWithScApprovalS}} or {{upgradeDelayWithScApprovalExtendedLegalVotingS}} (depending on the ZkFoundationMultisig extending the LegalVetoPeriod) for Standard, 0 for Emergency and {{upgradeDelayNoScS}} for the path in which the SecurityCouncil is not approving the proposal.
## Freezing
The SecurityCouncil can freeze (pause withdrawals and settlement) all chains connected to the current ChainTypeManager.
Either for a softFreeze of {{softFreezeS}} or a hardFreeze of {{hardFreezeS}}.
After a softFreeze and / or a hardFreeze, a proposal from the EmergencyUpgradeBoard has to be passed before subsequent freezes are possible.
Only the SecurityCouncil can unfreeze an active freeze.
## ZK cluster Admin and Chain Admin
Apart from the paths that can upgrade all shared implementations, the ZK stack governance system defines other roles that can modify the system:
A single *ZK cluster Admin* role who governs parameters in the shared contracts and a *Chain Admin* role (defined in each chain-specific diamond contract) for managing parameters of each individual ZK chain that builds on the stack.
These chain-specific actions include critical operations like setting a transaction filterer that can censor L1 -> L2 messages, changing the DA mode, migrating the chain to a different settlement layer and standard operations like setting fee parameters and adding / removing Validators in the ValidatorTimelock.
For rollups, data availability on Ethereum is validated by a RollupL1DAValidator contract (or a RelayedSLDAValidator on the Gateway). Each rollup can become a permanent rollup (through their Chain Admin) which disallows DA changes to non-whitelisted sources or settlement layers in the future.
The source of truth for rollup-compliant DA validator contracts is the RollupDAManager contract, which is administered via the ProtocolUpgradeHandler.
ZKsync Era's Chain Admin differs from the others as it also has the above *ZK cluster Admin* role in the shared ZK stack contracts.

% condition is nil if not defined
defaultedPermissionCondition(G, P, R, Delay, Description, Role, nil) :-
  effectivePermission(G, P, R, Delay, Description, Role),
  not permissionCondition(G, P, R, Delay, Description, Role, _).

defaultedPermissionCondition(G, P, R, Delay, Description, Role, Cond) :-
  effectivePermission(G, P, R, Delay, Description, Role),
  permissionCondition(G, P, R, Delay, Description, Role, Cond).

% A resolved, non-zero member of a multisig (excludes undiscovered targets that
% received an address/3 fact from another contract's permission edge).
resolvedMsigMember(Msig, M) :-
  member(Msig, M),
  address(M, _, _),
  not undiscovered(M),
  not zeroAddress(M).

undiscoveredMsigMember(Msig, M) :-
  member(Msig, M),
  M != nil,
  not address(M, _, _).

undiscoveredMsigMember(Msig, M) :-
  member(Msig, M),
  undiscovered(M).

% multisig adds "act" permission if threshold is 1
permission(Receiver, "act", Msig, 0, nil, "member") :-
  resolvedMsigMember(Msig, Receiver),
  msig(Msig, Threshold),
  Threshold == 1.

% A multisig is a recognised terminal only when threshold > 1 and enough
% resolved, non-zero members are known.
% Guard Threshold != nil because Clingo orders symbolic constants above integers.
validMsig(Msig) :-
  msig(Msig, Threshold),
  Threshold != nil,
  Threshold > 1,
  #count { M : resolvedMsigMember(Msig, M) } >= Threshold.

% Positively recognised terminals that may stop a permission chain.
knownTerminal(Actor) :-
  addressType(Actor, eoa).

knownTerminal(Actor) :-
  zeroAddress(Actor).

knownTerminal(Msig) :-
  validMsig(Msig).

knownTerminal(Actor) :-
  explicitCanActIndependently(Actor).

% Explicit modelled incoming "act" from another distinct actor (including collapsed undiscovered targets).
hasIncomingAct(C) :-
  permission(G, "act", C, _, _, _),
  G != C.

hasIncomingAct(C) :-
  undiscoveredTargetPermission(C, "act", _, _, _, _).

% A renounced 0x0 grant drives nothing. A contract marked canActIndependently: false whose
% only incoming "act" is from 0x0 is renounced: hasIncomingAct keeps it from being an orphaned
% restricted root. Any other contract whose only incoming "act" is from 0x0 may still act on its
% own, so it stays an unmodelled root instead of disappearing behind 0x0. 0x0 is never a
% reachability source, so it explains nothing downstream (a cycle entered only from 0x0 stays closed).
hasLiveIncomingAct(C) :-
  permission(G, "act", C, _, _, _),
  G != C,
  not zeroAddress(G).

hasLiveIncomingAct(C) :-
  undiscoveredTargetPermission(C, "act", _, _, _, _).

% Explicit modelled "upgrade" controller (including collapsed undiscovered targets).
hasModelledUpgradeController(Contract) :-
  permission(_, "upgrade", Contract, _, _, _).

hasModelledUpgradeController(Contract) :-
  undiscoveredTargetPermission(Contract, "upgrade", _, _, _, _).

% Fail-closed: structural reasons a contract has unknown direct control.
unknownControlReason(Contract, "unverified") :-
  unverified(Contract).

% Multisig with missing threshold or fewer resolved non-zero members than threshold.
unknownControlReason(Msig, "incomplete_multisig") :-
  msig(Msig, nil).

unknownControlReason(Msig, "incomplete_multisig") :-
  msig(Msig, Threshold),
  Threshold != nil,
  #count { M : resolvedMsigMember(Msig, M) } < Threshold.

% A multisig whose undiscovered members alone can reach quorum lets unknown signers act.
unknownControlReason(Msig, "undiscovered_member") :-
  msig(Msig, Threshold),
  Threshold != nil,
  #count { M : undiscoveredMsigMember(Msig, M) } >= Threshold.

% Fail-closed: structural reasons an upgradeable contract has an unknown direct upgrade path.
unknownUpgradeReason(Contract, "unverified") :-
  upgradeable(Contract),
  unverified(Contract).

unknownUpgradeReason(Contract, "no_upgrade_permission") :-
  upgradeable(Contract),
  not validMsig(Contract),
  not hasModelledUpgradeController(Contract).

hasUnknownUpgrade(Contract) :-
  unknownUpgradeReason(Contract, _).

% Top-level non-restricted contract with no modelled incoming "act" controller.
unmodelledLeaf(Contract) :-
  addressType(Contract, contract),
  not knownTerminal(Contract),
  not preventActingIndependently(Contract),
  not hasLiveIncomingAct(Contract).

% Positive reachability from all non-restricted control sources (keeps negation stratified).
% 0x0 is not a source: a closed act cycle entered only from 0x0 is still closed.
reachesNonRestrictedSource(C) :-
  knownTerminal(C),
  not zeroAddress(C),
  not preventActingIndependently(C).

reachesNonRestrictedSource(C) :-
  undiscovered(C),
  not zeroAddress(C),
  not preventActingIndependently(C).

reachesNonRestrictedSource(C) :-
  unverified(C),
  not preventActingIndependently(C).

reachesNonRestrictedSource(C) :-
  msig(C, _),
  not validMsig(C),
  not preventActingIndependently(C).

reachesNonRestrictedSource(C) :-
  unmodelledLeaf(C).

reachesNonRestrictedSource(C) :-
  hasUnknownUpgrade(C).

reachesNonRestrictedSource(C) :-
  undiscoveredTargetPermission(C, "act", _, _, _, _).

reachesNonRestrictedSource(C) :-
  permission(G, "act", C, _, _, _),
  G != C,
  reachesNonRestrictedSource(G).

% Active non-zero control sources (excludes renounced 0x0 so a zero-address grant cannot
% hide an unresolved restricted router on the same target).
reachesLiveSource(C) :-
  knownTerminal(C),
  not zeroAddress(C),
  not preventActingIndependently(C).

reachesLiveSource(C) :-
  undiscovered(C),
  not zeroAddress(C),
  not preventActingIndependently(C).

reachesLiveSource(C) :-
  unverified(C),
  not preventActingIndependently(C).

reachesLiveSource(C) :-
  msig(C, _),
  not validMsig(C),
  not preventActingIndependently(C).

reachesLiveSource(C) :-
  unmodelledLeaf(C).

reachesLiveSource(C) :-
  hasUnknownUpgrade(C).

reachesLiveSource(C) :-
  undiscoveredTargetPermission(C, "act", _, _, _, _).

reachesLiveSource(C) :-
  permission(G, "act", C, _, _, _),
  G != C,
  reachesLiveSource(G).

% Contracts that already have at least one active non-zero upgrade controller.
hasActiveUpgrader(T) :-
  permission(U, "upgrade", T, _, _, _),
  reachesLiveSource(U).

hasActiveUpgrader(T) :-
  undiscoveredTargetPermission(T, "upgrade", _, _, _, _).

hasActiveUpgrader(T) :-
  hasUnknownUpgrade(T).

% A restricted contract (canActIndependently: false) with no incoming "act" that is the
% sole non-zero control path for a downstream contract (e.g. ScrollOwner -> ProxyAdmin, or a
% restricted proxy admin holding an otherwise-unresolved upgrade) becomes an unknown root
% instead of blaming downstream intermediates or dropping the upgrade.
% Side-executors (e.g. PauseExecutor on UpgradeExecutor) remain silent because their
% targets already reach a live non-zero controller.
orphanedRestrictedRoot(C) :-
  addressType(C, contract),
  preventActingIndependently(C),
  not hasIncomingAct(C),
  permission(C, "act", T, _, _, _),
  T != C,
  not reachesLiveSource(T).

orphanedRestrictedRoot(C) :-
  addressType(C, contract),
  preventActingIndependently(C),
  not hasIncomingAct(C),
  permission(C, "upgrade", T, _, _, _),
  not hasActiveUpgrader(T).

% Positive reachability including orphaned restricted roots (so intermediates below an
% orphaned restricted root, like Scroll's ProxyAdmin, are not separately marked unmodelled).
reachesAnySource(C) :-
  reachesNonRestrictedSource(C).

reachesAnySource(C) :-
  orphanedRestrictedRoot(C).

reachesAnySource(C) :-
  permission(G, "act", C, _, _, _),
  G != C,
  reachesAnySource(G).

% Directed act cycle membership (so only cycle nodes themselves — never downstream
% forwarders like ProxyAdmin below a closed cycle — are flagged as unknown roots).
actReaches(A, B) :-
  permission(A, "act", B, _, _, _),
  A != B.

actReaches(A, C) :-
  actReaches(A, B),
  permission(B, "act", C, _, _, _),
  B != C.

inActCycle(C) :-
  actReaches(C, C).

% Mark only root causes as "unmodelled": unmodelled tops and closed "act" cycles
% with no entry from any control source (never downstream forwarders like ProxyAdmin/Executor).
unknownControlReason(Contract, "unmodelled") :-
  unmodelledLeaf(Contract).

unknownControlReason(Contract, "unmodelled") :-
  addressType(Contract, contract),
  not preventActingIndependently(Contract),
  not reachesAnySource(Contract),
  inActCycle(Contract).

unknownControlReason(Contract, "restricted_router") :-
  orphanedRestrictedRoot(Contract).

% Closed cycle of restricted contracts that orphans an upgrade or downstream contract.
unknownControlReason(Contract, "restricted_router") :-
  addressType(Contract, contract),
  preventActingIndependently(Contract),
  not reachesAnySource(Contract),
  inActCycle(Contract),
  permission(Contract, "act", T, _, _, _),
  T != Contract,
  not reachesAnySource(T).

unknownControlReason(Contract, "restricted_router") :-
  addressType(Contract, contract),
  preventActingIndependently(Contract),
  not reachesAnySource(Contract),
  inActCycle(Contract),
  permission(Contract, "upgrade", T, _, _, _),
  not hasActiveUpgrader(T).

hasUnknownControl(Contract) :-
  unknownControlReason(Contract, _).

% Effective permissions combine explicit permissions with fail-closed structural unknown edges.
effectivePermission(R, P, G, Delay, Description, Role) :-
  permission(R, P, G, Delay, Description, Role).

effectivePermission(unknown(Contract), "act", Contract, 0, nil, "unknown") :-
  hasUnknownControl(Contract).

% Unknown upgrade authority over an upgradeable intermediate lets the upgrader
% replace its implementation and exercise every permission the contract holds.
effectivePermission(unknown(Contract), "act", Contract, 0, nil, "unknown") :-
  hasUnknownUpgrade(Contract).

effectivePermission(unknown(Contract), "upgrade", Contract, 0, nil, "unknown") :-
  hasUnknownUpgrade(Contract).

% Collapsed large sets of undiscovered targets preserve their exact permission type, delay, and condition
% without injecting an unrelated zero-delay "act" edge.
effectivePermission(unknown(Contract), Perm, Contract, Delay, Desc, Role) :-
  undiscoveredTargetPermission(Contract, Perm, Delay, Desc, Role, _).

permissionCondition(unknown(Contract), Perm, Contract, Delay, Desc, Role, Cond) :-
  undiscoveredTargetPermission(Contract, Perm, Delay, Desc, Role, Cond),
  Cond != nil.

syntheticUnknown(unknown(Contract)) :-
  hasUnknownControl(Contract).

syntheticUnknown(unknown(Contract)) :-
  hasUnknownUpgrade(Contract).

syntheticUnknown(unknown(Contract)) :-
  undiscoveredTargetPermission(Contract, _, _, _, _, _).

% Independent actors: recognised terminals, undiscovered targets, and synthetic unknown(C).
canActIndependently(Actor) :-
  knownTerminal(Actor),
  not preventActingIndependently(Actor).

canActIndependently(Actor) :-
  undiscovered(Actor),
  not preventActingIndependently(Actor).

canActIndependently(Actor) :-
  syntheticUnknown(Actor).

unknownActor(Actor) :-
  undiscovered(Actor),
  not zeroAddress(Actor).

unknownActor(Actor) :-
  syntheticUnknown(Actor).

% 1. Building permissions with "Via" cons list and details such as descriptions and delays.
% Purely positive membership check prevents multi-hop act cycles without negative recursion,
% keeping the program strictly stratified. Hop depth is capped at 12; any path that still has
% an unvisited upstream controller at depth 12 is surfaced explicitly via truncatedAtDepth.

needNotInVia(Receiver, IndirectVia) :-
  Depth < 12,
  transitivePermission(Via, _, _, _, _, _, _, _, IndirectVia, Depth),
  effectivePermission(Receiver, "act", Via, _, _, _),
  Receiver != Via.

needNotInVia(Receiver, IndirectVia) :-
  transitivePermission(Via, OriginalPermission, _, _, _, _, _, _, IndirectVia, 12),
  OriginalPermission != "act",
  effectivePermission(Receiver, "act", Via, _, _, _),
  Receiver != Via.

needNotInVia(Receiver, Tail) :-
  needNotInVia(Receiver, cons(_, Tail)).

notInVia(Receiver, nil) :-
  needNotInVia(Receiver, nil).

notInVia(Receiver, cons(tuple(Node, P, D, C), Tail)) :-
  needNotInVia(Receiver, cons(tuple(Node, P, D, C), Tail)),
  Receiver != Node,
  notInVia(Receiver, Tail).

transitivePermission(Receiver, Permission, Giver, Delay, Description, Role, Condition, Delay, nil, 0) :-
  effectivePermission(Receiver, Permission, Giver, Delay, Description, Role),
  defaultedPermissionCondition(Receiver, Permission, Giver, Delay, Description, Role, Condition).

transitivePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, (cons(tuple(Via, ViaPermission, ViaDelay, ViaCondition), IndirectVia)), Depth + 1) :-
  Receiver != Via, % deal with self-loops (e.g. timelock can act on timelock)
  Depth < 12,
  transitivePermission(Via, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, PreviousTotalDelay, IndirectVia, Depth),
  effectivePermission(Receiver, ViaPermission, Via, ViaDelay, ViaDescription, ViaRole),
  defaultedPermissionCondition(Receiver, ViaPermission, Via, ViaDelay, ViaDescription, ViaRole, ViaCondition),
  ViaPermission == "act",
  notInVia(Receiver, IndirectVia),
  TotalDelay = PreviousTotalDelay + ViaDelay.

% 2. Narrowing down to isFinal or directNonFinal
ultimatePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, Via, isFinal) :-
  transitivePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, Via, _),
  OriginalPermission != "act",
  canActIndependently(Receiver).

% Surface chains that hit the hop cap when an unvisited upstream controller still exists
% (even if the hop-12 actor can itself act independently).
truncatedAtDepth(Via, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, ViaList) :-
  transitivePermission(Via, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, ViaList, 12),
  OriginalPermission != "act",
  effectivePermission(Next, "act", Via, _, _, _),
  Next != Via,
  notInVia(Next, ViaList).

ultimatePermission(unknown(Via), OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, (cons(tuple(Via, "act", 0, nil), ViaList)), isFinal) :-
  truncatedAtDepth(Via, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, ViaList).

ultimatePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, Via, directNonFinal) :-
  transitivePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, Via, _),
  not ultimatePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, Via, isFinal),
  not syntheticUnknown(Receiver),
  Via == nil, % we only want to show direct permissions
  not member(Giver, Receiver). % for backwards compatibility, we didn't show direct "act" permission for multisig members

% ------------------------------------------------------------------------------------------------
% BEGIN: Flag EOAs, unknown actors, and unclassified address fields

eoaWithUpgradePermissions(Eoa) :-
  addressType(Eoa, eoa),
  ultimatePermission(Eoa, "upgrade", _, _, _, _, _, _, _, isFinal).

unknownWithUpgradePermissions(Actor) :-
  unknownActor(Actor),
  ultimatePermission(Actor, "upgrade", _, _, _, _, _, _, _, isFinal).

unknownWithUpgradePermissions(unknown(Via)) :-
  truncatedAtDepth(Via, "upgrade", _, _, _, _, _, _, _).

% Structural reasons explaining an active ultimatePermission of an unknown actor:
activeUnknownReason(Contract, Reason) :-
  unknownControlReason(Contract, Reason),
  ultimatePermission(unknown(Contract), _, _, _, _, _, _, _, Via, isFinal),
  Via != nil.

activeUnknownReason(Contract, Reason) :-
  unknownUpgradeReason(Contract, Reason),
  ultimatePermission(unknown(Contract), _, _, _, _, _, _, _, _, isFinal).

activeUnknownReason(Contract, "undiscovered") :-
  undiscoveredTargetPermission(Contract, _, _, _, _, _),
  ultimatePermission(unknown(Contract), _, _, _, _, _, _, _, _, isFinal).

activeUnknownReason(Via, "depth_exceeded") :-
  truncatedAtDepth(Via, _, _, _, _, _, _, _, _).

activeUnknownReason(Actor, "undiscovered") :-
  undiscovered(Actor),
  not zeroAddress(Actor),
  ultimatePermission(Actor, _, _, _, _, _, _, _, _, _).

% Unclassified address fields kept separate from structural reasons so reference
% fields can be burned down per template without emitting false upgrade paths.
activeUnaccountedField(Contract, Field) :-
  unaccountedField(Contract, Field),
  upgradeable(Contract).

activeUnaccountedField(Contract, Field) :-
  unaccountedField(Contract, Field),
  permission(Contract, _, _, _, _, _).

% END
% ------------------------------------------------------------------------------------------------

#show address/3.
% #show addressName/2.
% #show addressType/2.
% #show canActIndependently/1.
% #show transitivePermission/10.
#show ultimatePermission/10.

#show eoaWithUpgradePermissions/1.
#show unknownWithUpgradePermissions/1.
#show activeUnknownReason/2.
#show activeUnaccountedField/2.

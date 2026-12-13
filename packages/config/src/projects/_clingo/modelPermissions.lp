% condition is nil if not defined
defaultedPermissionCondition(G, P, R, Delay, Description, Role, nil) :-
  permission(G, P, R, Delay, Description, Role),
  not permissionCondition(G, P, R, Delay, Description, Role, _).

defaultedPermissionCondition(G, P, R, Delay, Description, Role, Cond) :-
  permission(G, P, R, Delay, Description, Role),
  permissionCondition(G, P, R, Delay, Description, Role, Cond).

% multisig adds "act" permission if threshold is 1
permission(Receiver, "act", Msig, 0, nil, "member") :-
  member(Msig, Receiver),
  msig(Msig, Threshold),
  Threshold == 1.

% multisig can act independently if threshold is greater than 1 (even if it passes act permission to e.g. module)
canActIndependently(Msig) :-
  msig(Msig, Threshold),
  not preventActingIndependently(Msig),
  Threshold > 1.

% anyone that doesn't pass act permission to someone else can act independently
canActIndependently(Actor) :-
  address(Actor, _, _),
  not permission(_, "act", Actor, _, _, _),
  not preventActingIndependently(Actor).

% 1. Building permissions with "Via" cons list and details such as descriptions and delays

% Purely positive simple-path membership guard to prevent unbounded cons grounding on act cycles
notInVia(A, nil) :- address(A, _, _).
notInVia(A, cons(tuple(V, P, D, C), Rest)) :-
  address(A, _, _),
  transitivePermission(_, _, _, _, _, _, _, _, cons(tuple(V, P, D, C), Rest)),
  A != V,
  notInVia(A, Rest).

transitivePermission(Receiver, Permission, Giver, Delay, Description, Role, Condition, Delay, nil) :-
  permission(Receiver, Permission, Giver, Delay, Description, Role),
  defaultedPermissionCondition(Receiver, Permission, Giver, Delay, Description, Role, Condition).

transitivePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, (cons(tuple(Via, ViaPermission, ViaDelay, ViaCondition), IndirectVia))) :-
  Receiver != Via, % deal with self-loops (e.g. timelock can act on timelock)
  notInVia(Receiver, IndirectVia),
  transitivePermission(Via, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, PreviousTotalDelay, IndirectVia),
  permission(Receiver, ViaPermission, Via, ViaDelay, ViaDescription, ViaRole),
  defaultedPermissionCondition(Receiver, ViaPermission, Via, ViaDelay, ViaDescription, ViaRole, ViaCondition),
  ViaPermission == "act",
  TotalDelay = PreviousTotalDelay + ViaDelay.
  % OriginalPermission != "act". % we're only interested in the "final" permission, not intermediate "act".

% 2. Narrowing down to isFinal or directNonFinal 
ultimatePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, Via, isFinal) :-
  transitivePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, Via),
  OriginalPermission != "act",
  canActIndependently(Receiver).

ultimatePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, Via, directNonFinal) :-
  transitivePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, Via),
  not ultimatePermission(Receiver, OriginalPermission, Giver, OriginalDelay, OriginalDescription, OriginalRole, OriginalCondition, TotalDelay, Via, isFinal),
  Via == nil, % we only want to show direct permissions
  not member(Giver, Receiver). % for backwards compatibility, we didn't show direct "act" permission for multisig members

% ------------------------------------------------------------------------------------------------
% BEGIN: Flag EOAs that have upgrade permissions

eoaWithUpgradePermissions(Eoa) :-
  addressType(Eoa, eoa),
  ultimatePermission(Eoa, "upgrade", _, _, _, _, _, _, _, isFinal).

% END
% ------------------------------------------------------------------------------------------------

% ------------------------------------------------------------------------------------------------
% BEGIN: Internal 3-valued executable authority layer (leaves public permissions untouched)

#defined burnAddress/1.
#defined eoaProvenLive/1.
#defined l2Alias/1.
#defined canOriginate/1.
#defined cannotOriginate/1.
#defined safeGuard/2.
#defined safeGuardNonBlocking/2.
#defined safeGuardUnverified/1.
#defined safeModuleGuardUnverified/1.
#defined safeHasUnmodeledModule/1.
#defined eip1967Proxy/1.
#defined proxyGeneralUpgrade/3.
#defined proxyGeneralUpgradePair/3.
#defined unverifiedGeneralUpgrade/1.
#defined fieldControl/5.
#defined declaredFieldControl/3.
#defined fieldControlUnresolved/3.

safeGuardUnverified(S) :- safeGuard(S, G), not safeGuardNonBlocking(S, G).

nonMemberAct(Receiver, Giver, Cond) :-
  permission(Receiver, "act", Giver, _, _, Role),
  defaultedPermissionCondition(Receiver, "act", Giver, _, _, Role, Cond),
  Role != "member".

% Positive fixpoint 1: proven-live executable authority + originating actor attribution (single fixpoint)
liveReaches(X, X) :- eoaProvenLive(X).
liveReaches(X, X) :- canOriginate(X).

liveReaches(S, S) :-
  msig(S, T),
  T > 0,
  not safeGuardUnverified(S),
  #count { M : member(S, M), canActLive(M) } >= T.

liveReaches(A, G) :-
  nonMemberAct(R, G, nil),
  not safeModuleGuardUnverified(G),
  liveReaches(A, R).

% Unconditional general bytecode upgrade authority over a proxy lets the
% upgrader execute arbitrary calls as that proxy (e.g. a proxy-admin proxy).
liveReaches(A, X) :-
  proxyGeneralUpgrade(R, X, nil),
  liveReaches(A, R).

liveReaches(A, X) :-
  proxyGeneralUpgradePair(R1, R2, X),
  canActLive(R1),
  canActLive(R2),
  liveReaches(A, R1).
liveReaches(A, X) :-
  proxyGeneralUpgradePair(R1, R2, X),
  canActLive(R1),
  canActLive(R2),
  liveReaches(A, R2).

canActLive(X) :- liveReaches(_, X).

% Positive fixpoint 2: potentially live or unverified executable authority
canActPotentially(X) :- canActLive(X).
canActPotentially(X) :- l2Alias(X).
canActPotentially(X) :- unverifiedGeneralUpgrade(X).
canActPotentially(X) :- safeGuardUnverified(X).
canActPotentially(X) :- safeModuleGuardUnverified(X).
canActPotentially(X) :- safeHasUnmodeledModule(X).

canActPotentially(X) :-
  addressType(X, contract),
  not msig(X, _),
  not cannotOriginate(X),
  not burnAddress(X).

canActPotentially(S) :-
  msig(S, T),
  T > 0,
  #count { M : member(S, M), canActPotentially(M) } >= T.

canActPotentially(G) :-
  nonMemberAct(R, G, _),
  canActPotentially(R).

% General or unverified upgrade authority over ANY actor X makes X potentially active
canActPotentially(X) :-
  proxyGeneralUpgrade(R, X, _),
  canActPotentially(R).
canActPotentially(X) :-
  proxyGeneralUpgradePair(R1, R2, X),
  canActPotentially(R1),
  canActPotentially(R2).

% Final 3-valued general upgrade status per contract
genUpgradeLive(Target, R) :-
  proxyGeneralUpgrade(R, Target, nil),
  canActLive(R).
genUpgradeLive(Target, R1) :-
  proxyGeneralUpgradePair(R1, R2, Target),
  canActLive(R1),
  canActLive(R2).
genUpgradeLive(Target, R2) :-
  proxyGeneralUpgradePair(R1, R2, Target),
  canActLive(R1),
  canActLive(R2).

genUpgradePotential(Target) :-
  proxyGeneralUpgrade(R, Target, _),
  canActPotentially(R).
genUpgradePotential(Target) :-
  proxyGeneralUpgradePair(R1, R2, Target),
  canActPotentially(R1),
  canActPotentially(R2).
genUpgradePotential(Target) :-
  unverifiedGeneralUpgrade(Target).

generalUpgradeStatus(Target, live) :- genUpgradeLive(Target, _).
generalUpgradeStatus(Target, unverified) :- genUpgradePotential(Target), not genUpgradeLive(Target, _).
generalUpgradeStatus(Target, dead) :- addressType(Target, contract), not genUpgradePotential(Target).

generalUpgradeActor(Target, Actor) :-
  genUpgradeLive(Target, R),
  liveReaches(Actor, R).

% Final 3-valued field replacement authority per (Target, Field, Operation)
fieldAuthLive(Target, Field, Op, R) :-
  fieldControl(R, Target, Field, Op, nil),
  canActLive(R).

fieldAuthPotential(Target, Field, Op) :-
  fieldControl(R, Target, Field, Op, _),
  canActPotentially(R).
fieldAuthPotential(Target, Field, Op) :-
  fieldControlUnresolved(Target, Field, Op).

fieldAuthorityStatus(Target, Field, Op, live) :-
  fieldAuthLive(Target, Field, Op, _).
fieldAuthorityStatus(Target, Field, Op, unverified) :-
  fieldAuthPotential(Target, Field, Op),
  not fieldAuthLive(Target, Field, Op, _).
fieldAuthorityStatus(Target, Field, Op, dead) :-
  declaredFieldControl(Target, Field, Op),
  not fieldAuthPotential(Target, Field, Op).

fieldAuthorityActor(Target, Field, Op, Actor) :-
  fieldAuthLive(Target, Field, Op, R),
  liveReaches(Actor, R).

% END: Internal authority layer
% ------------------------------------------------------------------------------------------------

#show address/3.
% #show addressName/2.
% #show addressType/2.
% #show canActIndependently/1.
% #show transitivePermission/9.
#show ultimatePermission/10.

#show eoaWithUpgradePermissions/1.
#show generalUpgradeStatus/2.
#show generalUpgradeActor/2.
#show fieldAuthorityStatus/4.
#show fieldAuthorityActor/4.

% Read by the permission model engine in packages/discovery (modelling/datalog):
% flat Datalog in Clingo syntax, with no recursion and no function terms.

% Inputs a project may not produce at all.
#defined address/3.
#defined addressType/2.
#defined permission/6.
#defined permissionCondition/7.
#defined member/2.
#defined msig/2.
#defined preventActingIndependently/1.
% Read by the orbitstack Outbox template, made by the RollupProxyBoLD and
% Timelock templates, which not every Orbit project has.
#defined challengePeriodSeconds/1.
#defined l2Entrypoint/1.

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

% 1. Following "act" permissions from the receiver to whoever holds the original permission

% Receiver can do whatever Via can, after Delay.
actEdge(Receiver, Via, Delay, Condition) :-
  defaultedPermissionCondition(Receiver, "act", Via, Delay, _, _, Condition).

% actChain(Receiver, Holder, ChainDelay, Via) is built in: every chain of
% actEdge steps from Receiver to Holder that visits no address twice. Via lists
% the steps as tuple(Address, "act", Delay, Condition).

transitivePermission(Receiver, Permission, Giver, Delay, Description, Role, Condition, Delay, nil) :-
  defaultedPermissionCondition(Receiver, Permission, Giver, Delay, Description, Role, Condition).

transitivePermission(Receiver, Permission, Giver, Delay, Description, Role, Condition, TotalDelay, Via) :-
  defaultedPermissionCondition(Holder, Permission, Giver, Delay, Description, Role, Condition),
  actChain(Receiver, Holder, ChainDelay, Via),
  TotalDelay = Delay + ChainDelay.

% 2. Narrowing down to isFinal or directNonFinal

finalPermission(Receiver, Permission, Giver, Delay, Description, Role, Condition, TotalDelay, Via) :-
  transitivePermission(Receiver, Permission, Giver, Delay, Description, Role, Condition, TotalDelay, Via),
  Permission != "act",
  canActIndependently(Receiver).

ultimatePermission(Receiver, Permission, Giver, Delay, Description, Role, Condition, TotalDelay, Via, isFinal) :-
  finalPermission(Receiver, Permission, Giver, Delay, Description, Role, Condition, TotalDelay, Via).

ultimatePermission(Receiver, Permission, Giver, Delay, Description, Role, Condition, TotalDelay, nil, directNonFinal) :-
  transitivePermission(Receiver, Permission, Giver, Delay, Description, Role, Condition, TotalDelay, nil),
  not finalPermission(Receiver, Permission, Giver, Delay, Description, Role, Condition, TotalDelay, nil),
  not member(Giver, Receiver). % for backwards compatibility, we didn't show direct "act" permission for multisig members

% ------------------------------------------------------------------------------------------------
% BEGIN: Flag EOAs that have upgrade permissions

eoaWithUpgradePermissions(Eoa) :-
  addressType(Eoa, eoa),
  ultimatePermission(Eoa, "upgrade", _, _, _, _, _, _, _, isFinal).

% END
% ------------------------------------------------------------------------------------------------

#show address/3.
#show ultimatePermission/10.

#show eoaWithUpgradePermissions/1.

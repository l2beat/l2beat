% A party acts through the timelock only when it can complete an operation on
% its own, after the minimum delay:
% - it can schedule and execute: it holds PROPOSER_ROLE and EXECUTOR_ROLE, or
%   EXECUTOR_ROLE is held by the zero address so anyone can execute;
% - it holds DEFAULT_ADMIN_ROLE, so it can grant itself both roles at once.
% An executor that cannot propose only runs operations a proposer scheduled.
% The actor's template model.lp can declare
% timelockActorLimitedByCode(Timelock, Actor) when its own code restricts what
% it schedules.
#defined timelockActorLimitedByCode/2.

timelockProposer(@self, &Proposer|orNil).
timelockExecutor(@self, &Executor|orNil).
timelockExecutorRaw(@self, &Executor:raw|quote|orNil).
timelockAdmin(@self, &defaultAdminAC|orNil).

openExecutorTimelock(@self) :-
  timelockExecutorRaw(@self, "&$.chain:0x0000000000000000000000000000000000000000").

timelockProposerCanExecute(@self, Proposer) :-
  timelockProposer(@self, Proposer),
  timelockExecutor(@self, Proposer).

timelockProposerCanExecute(@self, Proposer) :-
  timelockProposer(@self, Proposer),
  openExecutorTimelock(@self).

permission(Proposer, "act", @self, &getMinDelay, nil, ".Proposer") :-
  timelockProposerCanExecute(@self, Proposer),
  Proposer != nil,
  Proposer != (),
  not timelockActorLimitedByCode(@self, Proposer).

% Only multisig and EOA admins: a contract admin, like an UpgradeExecutor whose
% executor is this timelock, is often driven by the timelock itself, and that
% loop cannot be modelled.
timelockAdminCanGrantItself(@self, Admin) :-
  timelockAdmin(@self, Admin),
  msig(Admin, _).

timelockAdminCanGrantItself(@self, Admin) :-
  timelockAdmin(@self, Admin),
  addressType(Admin, eoa).

permission(Admin, "act", @self, &getMinDelay, nil, ".defaultAdminAC") :-
  timelockAdminCanGrantItself(@self, Admin),
  not timelockProposerCanExecute(@self, Admin),
  not timelockActorLimitedByCode(@self, Admin).

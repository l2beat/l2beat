% An actor holding both PROPOSER_ROLE (1) and EXECUTOR_ROLE (2) can queue and execute upgrades through Timelock.
polyTimelockProposer(@self, &proposers).
polyTimelockExecutor(@self, &executors).

proxyGeneralUpgrade(Actor, Target, nil) :-
  polyTimelockProposer(@self, Actor),
  polyTimelockExecutor(@self, Actor),
  proxyGeneralUpgrade(@self, Target, nil).

% The CredibleRegistry schedules only builder and delay changes on its
% timelock, so it does not act through the timelock even when it is its
% proposer and executor.
timelockActorLimitedByCode(&timelock|orNil, @self).

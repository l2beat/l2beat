% finishUpgrade() requires mainContract.isReadyForUpgrade() to return true.
% Entering exodus mode disables upgrades permanently.
permission(&getMaster|orNil, "act", @self, &noticePeriod|orNil, nil, ".getMaster") :-
  &readyForUpgrade|orNil = true,
  &getMaster|orNil != nil,
  &noticePeriod|orNil != nil.

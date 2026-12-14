% Derived directly from onchain ScrollOwner accessControl target+selector authorizations.
scrollUpdateVerifierTarget(@self, &verifierUpdateTargets).
scrollUpgradeTarget(@self, &upgradeTargets).

fieldControl(&scNoDelay, Target, "latestVerifier", nil) :-
  scrollUpdateVerifierTarget(@self, Target),
  fieldControl(@self, Target, "latestVerifier", nil).

proxyGeneralUpgrade(&scNoDelay, Proxy, nil) :-
  scrollUpgradeTarget(@self, PA),
  permission(@self, "act", PA, _, _, _),
  proxyGeneralUpgrade(PA, Proxy, nil).

% SubVaultsRegistry is a UUPS proxy whose _authorizeUpgrade checks msg.sender == metaVault.
proxyGeneralUpgrade(&metaVault, @self, nil) :-
  eip1967Proxy(@self).

% VaultVersion UUPS upgrade requires both the vault admin and VaultsRegistry owner
% to register the next sequential implementation matching vaultId.
proxyGeneralUpgradePair(&admin, RegistryOwner, @self) :-
  eip1967Proxy(@self),
  stakewiseRegistryOwner(RegistryOwner).

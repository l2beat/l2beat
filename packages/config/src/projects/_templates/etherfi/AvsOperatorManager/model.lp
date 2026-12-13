% AvsOperatorManager.upgradeEtherFiAvsOperator(newImpl) is onlyOwner and calls upgradableBeacon.upgradeTo(newImpl).
fieldControl(&owner, &upgradableBeacon, "implementation", "overwrite", nil).

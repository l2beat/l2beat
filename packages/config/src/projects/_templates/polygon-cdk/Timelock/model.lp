proxyGeneralUpgrade(&timelockAdminAC, Target, nil) :-
  permission(@self, "act", PA, _, _, _),
  proxyGeneralUpgrade(PA, Target, nil).

fieldControl(&timelockAdminAC, Target, Field, nil) :-
  fieldControl(@self, Target, Field, nil).

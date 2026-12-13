% LivenessGuard.checkTransaction only records lastLive timestamps for its configured `safe` (reverts for any other caller).
safeGuardNonBlocking(&safe|orNil, @self).

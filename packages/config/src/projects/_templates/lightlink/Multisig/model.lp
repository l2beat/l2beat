member(@self, &getMembers).
msig(@self, N/2 + 1) :- N = #count { M : member(@self, M) }, N > 0.

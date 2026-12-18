-- Keep this as a single statement so PostgreSQL can build the index
-- concurrently, outside an implicit multi-statement transaction.
CREATE INDEX CONCURRENTLY "AggregatedInteropToken_abstractTokenId_timestamp_idx" ON "AggregatedInteropToken"("abstractTokenId", "timestamp" DESC);

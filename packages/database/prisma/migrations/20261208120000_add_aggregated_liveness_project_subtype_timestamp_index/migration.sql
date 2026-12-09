-- Keep this as a single statement so PostgreSQL can build the index
-- concurrently, outside an implicit multi-statement transaction.
CREATE INDEX CONCURRENTLY "AggregatedLiveness_projectId_subtype_timestamp_idx" ON "AggregatedLiveness"("projectId", "subtype", "timestamp");

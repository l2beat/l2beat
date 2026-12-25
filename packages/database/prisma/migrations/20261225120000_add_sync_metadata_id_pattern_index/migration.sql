-- Keep this as a single statement so PostgreSQL can build the index
-- concurrently, outside an implicit multi-statement transaction.
CREATE INDEX CONCURRENTLY "SyncMetadata_feature_id_pattern_idx" ON "SyncMetadata"("feature", "id" varchar_pattern_ops);

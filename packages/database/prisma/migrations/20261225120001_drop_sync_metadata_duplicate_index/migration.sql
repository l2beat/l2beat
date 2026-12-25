-- The primary key already covers the same columns in the same order. A single
-- statement for the same reason as in the previous migration.
DROP INDEX CONCURRENTLY "SyncMetadata_feature_id_idx";

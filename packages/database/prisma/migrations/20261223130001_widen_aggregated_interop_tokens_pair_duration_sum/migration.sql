-- Rewrites the table under an exclusive lock. One migration per table, so that
-- each table is locked only during its own rewrite.
ALTER TABLE "AggregatedInteropTokensPair" ALTER COLUMN "totalDurationSum" SET DATA TYPE DOUBLE PRECISION;

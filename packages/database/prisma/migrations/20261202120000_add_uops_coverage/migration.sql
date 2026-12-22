-- CreateTable
CREATE TABLE "UnreadUops" (
    "projectId" VARCHAR(255) NOT NULL,
    "timestamp" TIMESTAMP(6) NOT NULL,
    "kind" VARCHAR(16) NOT NULL,
    "contract" VARCHAR(42) NOT NULL,
    "selector" VARCHAR(10) NOT NULL,
    "count" INTEGER NOT NULL,
    "missed" INTEGER NOT NULL,

    CONSTRAINT "UnreadUops_pkey" PRIMARY KEY ("projectId","timestamp","kind","contract","selector")
);

-- CreateTable
CREATE TABLE "UopsGap" (
    "projectId" VARCHAR(255) NOT NULL,
    "kind" VARCHAR(16) NOT NULL,
    "contract" VARCHAR(42) NOT NULL,
    "selector" VARCHAR(10) NOT NULL,
    "firstSeen" TIMESTAMP(6) NOT NULL,
    "lastSeen" TIMESTAMP(6) NOT NULL,
    "exampleTxHash" VARCHAR(66) NOT NULL,
    "exampleBlockNumber" INTEGER NOT NULL,
    "exampleAccount" VARCHAR(42),
    "exampleCalldata" TEXT,
    "alertClaimedAt" TIMESTAMP(6),
    "alertSentAt" TIMESTAMP(6),

    CONSTRAINT "UopsGap_pkey" PRIMARY KEY ("projectId","kind","contract","selector")
);

-- CreateTable
CREATE TABLE "CountedUops" (
    "projectId" VARCHAR(255) NOT NULL,
    "timestamp" TIMESTAMP(6) NOT NULL,
    "count" INTEGER NOT NULL,

    CONSTRAINT "CountedUops_pkey" PRIMARY KEY ("projectId","timestamp")
);

-- AlterTable
ALTER TABLE "LiveActivityBlock" ADD COLUMN "unreadUops" JSONB;

-- CreateIndex
CREATE INDEX "UnreadUops_timestamp_idx" ON "UnreadUops"("timestamp");

-- CreateIndex
CREATE INDEX "CountedUops_timestamp_idx" ON "CountedUops"("timestamp");

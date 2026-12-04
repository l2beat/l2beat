-- CreateTable
CREATE TABLE "UnreadUops" (
    "chain" VARCHAR(255) NOT NULL,
    "timestamp" TIMESTAMP(6) NOT NULL,
    "kind" VARCHAR(16) NOT NULL,
    "contract" VARCHAR(42) NOT NULL,
    "selector" VARCHAR(10) NOT NULL,
    "count" INTEGER NOT NULL,
    "entries" INTEGER NOT NULL,
    "exampleTxHash" VARCHAR(66) NOT NULL,
    "exampleBlockNumber" INTEGER NOT NULL,
    "exampleAccount" VARCHAR(42),
    "exampleCalldata" TEXT,

    CONSTRAINT "UnreadUops_pkey" PRIMARY KEY ("chain","timestamp","kind","contract","selector")
);

-- CreateTable
CREATE TABLE "CountedUops" (
    "chain" VARCHAR(255) NOT NULL,
    "timestamp" TIMESTAMP(6) NOT NULL,
    "count" INTEGER NOT NULL,

    CONSTRAINT "CountedUops_pkey" PRIMARY KEY ("chain","timestamp")
);

-- CreateIndex
CREATE INDEX "UnreadUops_timestamp_idx" ON "UnreadUops"("timestamp");

-- CreateIndex
CREATE INDEX "CountedUops_timestamp_idx" ON "CountedUops"("timestamp");

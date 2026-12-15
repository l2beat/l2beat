-- CreateTable
CREATE TABLE "LivePrivacyCheckpoint" (
    "number" INTEGER NOT NULL,
    "hash" VARCHAR(66) NOT NULL,
    "parentHash" VARCHAR(66) NOT NULL,
    "timestamp" TIMESTAMP(6) NOT NULL,
    "windowFrom" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "LivePrivacyCheckpoint_pkey" PRIMARY KEY ("number")
);

-- CreateTable
CREATE TABLE "LivePrivacyEvent" (
    "configurationId" VARCHAR(255) NOT NULL,
    "blockNumber" INTEGER NOT NULL,
    "blockHash" VARCHAR(66) NOT NULL,
    "timestamp" TIMESTAMP(6) NOT NULL,
    "txHash" VARCHAR(66) NOT NULL,
    "logIndex" INTEGER NOT NULL,
    "count" INTEGER NOT NULL,
    "amount" DECIMAL(80,0) NOT NULL,

    CONSTRAINT "LivePrivacyEvent_pkey" PRIMARY KEY ("configurationId","txHash","logIndex")
);

-- CreateIndex
CREATE INDEX "LivePrivacyCheckpoint_timestamp_idx" ON "LivePrivacyCheckpoint"("timestamp");

-- CreateIndex
CREATE INDEX "LivePrivacyEvent_blockNumber_idx" ON "LivePrivacyEvent"("blockNumber");

-- CreateIndex
CREATE INDEX "LivePrivacyEvent_timestamp_idx" ON "LivePrivacyEvent"("timestamp");

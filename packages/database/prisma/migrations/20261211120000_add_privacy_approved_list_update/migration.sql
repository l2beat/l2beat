-- CreateTable
CREATE TABLE "PrivacyApprovedListUpdate" (
    "configurationId" CHAR(12) NOT NULL,
    "projectId" VARCHAR(255) NOT NULL,
    "chain" VARCHAR(32) NOT NULL,
    "timestamp" TIMESTAMP(6) NOT NULL,
    "blockNumber" INTEGER NOT NULL,
    "txHash" VARCHAR(66) NOT NULL,
    "logIndex" INTEGER NOT NULL,
    "root" VARCHAR(66) NOT NULL,
    "cid" VARCHAR(255) NOT NULL,
    "status" VARCHAR(16) NOT NULL,
    "entries" INTEGER,
    "added" VARCHAR(66)[],
    "removed" VARCHAR(66)[],
    "returned" VARCHAR(66)[],

    CONSTRAINT "PrivacyApprovedListUpdate_pkey" PRIMARY KEY ("configurationId", "txHash", "logIndex")
);

-- CreateIndex
CREATE INDEX "PrivacyApprovedListUpdate_projectId_timestamp_idx" ON "PrivacyApprovedListUpdate"("projectId", "timestamp");

-- CreateIndex
CREATE INDEX "PrivacyApprovedListUpdate_configurationId_timestamp_idx" ON "PrivacyApprovedListUpdate"("configurationId", "timestamp");

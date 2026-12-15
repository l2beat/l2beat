-- CreateTable
CREATE TABLE "UopsBackfill" (
    "id" TEXT NOT NULL,
    "projectId" VARCHAR(255) NOT NULL,
    "firstDay" TIMESTAMP(3) NOT NULL,
    "lastDay" TIMESTAMP(3) NOT NULL,
    "status" TEXT NOT NULL,
    "rulesHash" TEXT NOT NULL,
    "adjustCountHash" TEXT NOT NULL,
    "commitSha" TEXT,
    "note" TEXT,
    "createdBy" TEXT NOT NULL,
    "appliedBy" TEXT,
    "waitingReason" TEXT,
    "waitingSince" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "startedAt" TIMESTAMP(3),
    "computedAt" TIMESTAMP(3),
    "appliedAt" TIMESTAMP(3),
    "revertedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "error" TEXT,

    CONSTRAINT "UopsBackfill_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UopsBackfillDay" (
    "backfillId" TEXT NOT NULL,
    "day" TIMESTAMP(3) NOT NULL,
    "start" INTEGER NOT NULL,
    "end" INTEGER NOT NULL,
    "storedCount" INTEGER NOT NULL,
    "storedUopsCount" INTEGER,
    "nextBlock" INTEGER NOT NULL,
    "lastHash" TEXT,
    "count" INTEGER NOT NULL,
    "uopsCount" INTEGER NOT NULL,
    "hours" JSONB NOT NULL,
    "status" TEXT NOT NULL,
    "note" TEXT,

    CONSTRAINT "UopsBackfillDay_pkey" PRIMARY KEY ("backfillId","day")
);

-- CreateIndex
CREATE INDEX "UopsBackfill_projectId_status_idx" ON "UopsBackfill"("projectId", "status");

-- AddForeignKey
ALTER TABLE "UopsBackfillDay" ADD CONSTRAINT "UopsBackfillDay_backfillId_fkey" FOREIGN KEY ("backfillId") REFERENCES "UopsBackfill"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE UNIQUE INDEX "UopsBackfill_one_active_per_project"
    ON "UopsBackfill" ("projectId")
    WHERE "status" IN ('queued', 'running', 'paused');

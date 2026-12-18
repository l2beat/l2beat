-- CreateTable
CREATE TABLE "UopsBackfillCheckpoint" (
    "projectId" VARCHAR(255) NOT NULL,
    "key" VARCHAR(66) NOT NULL,
    "nextBlock" INTEGER NOT NULL,
    "state" TEXT NOT NULL,

    CONSTRAINT "UopsBackfillCheckpoint_pkey" PRIMARY KEY ("projectId")
);

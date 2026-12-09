-- CreateTable
CREATE TABLE "UndecodedUops" (
    "chain" VARCHAR(255) NOT NULL,
    "timestamp" TIMESTAMP(6) NOT NULL,
    "selector" VARCHAR(10) NOT NULL,
    "count" INTEGER NOT NULL,
    "exampleTxHash" VARCHAR(66) NOT NULL,
    "exampleBlockNumber" INTEGER NOT NULL,
    "exampleAccount" VARCHAR(66),
    "exampleCalldata" TEXT,

    CONSTRAINT "UndecodedUops_pkey" PRIMARY KEY ("chain","timestamp","selector")
);

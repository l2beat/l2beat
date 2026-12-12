-- CreateTable
CREATE TABLE "LiveChainHead" (
    "chain" VARCHAR(255) NOT NULL,
    "revision" UUID NOT NULL,
    "number" INTEGER NOT NULL,
    "hash" VARCHAR(66) NOT NULL,
    "parentHash" VARCHAR(66) NOT NULL,
    "timestamp" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "LiveChainHead_pkey" PRIMARY KEY ("chain")
);

-- CreateTable
CREATE TABLE "CurveVerifyingTxsDaily" (
    "timestamp" TIMESTAMP(6) NOT NULL,
    "status" VARCHAR(16) NOT NULL,
    "transactions" INTEGER,
    "curveVerifyingTransactions" INTEGER,
    "firstBlock" INTEGER,
    "lastBlock" INTEGER,

    CONSTRAINT "CurveVerifyingTxsDaily_pkey" PRIMARY KEY ("timestamp")
);


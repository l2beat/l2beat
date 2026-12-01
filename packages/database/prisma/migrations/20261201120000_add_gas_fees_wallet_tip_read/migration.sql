-- CreateTable
CREATE TABLE "GasFeesWalletTipRead" (
    "wallet" VARCHAR(32) NOT NULL,
    "option" VARCHAR(32) NOT NULL,
    "tier" VARCHAR(16) NOT NULL,
    "readAt" TIMESTAMP(6) NOT NULL,
    "tipGwei" DOUBLE PRECISION NOT NULL,
    "ourTipGwei" DOUBLE PRECISION NOT NULL,
    "blockNumber" INTEGER NOT NULL,

    CONSTRAINT "GasFeesWalletTipRead_pkey" PRIMARY KEY ("wallet","option","readAt")
);

-- CreateIndex
CREATE INDEX "GasFeesWalletTipRead_readAt_idx" ON "GasFeesWalletTipRead"("readAt");

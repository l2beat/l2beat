-- CreateTable
CREATE TABLE "EthereumStakingCompaniesHistory" (
    "timestamp" TIMESTAMP(6) NOT NULL,
    "epoch" INTEGER NOT NULL,
    "totalEth" DOUBLE PRECISION NOT NULL,
    "companies" JSONB NOT NULL,

    CONSTRAINT "EthereumStakingCompaniesHistory_pkey" PRIMARY KEY ("timestamp")
);

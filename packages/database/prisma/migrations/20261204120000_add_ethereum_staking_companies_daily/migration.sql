-- CreateTable
CREATE TABLE "EthereumStakingCompaniesDaily" (
    "timestamp" TIMESTAMP(6) NOT NULL,
    "epoch" INTEGER NOT NULL,
    "epochTimestamp" TIMESTAMP(6) NOT NULL,
    "totalEth" DOUBLE PRECISION NOT NULL,
    "attributedEth" DOUBLE PRECISION NOT NULL,
    "companies" JSONB NOT NULL,

    CONSTRAINT "EthereumStakingCompaniesDaily_pkey" PRIMARY KEY ("timestamp")
);

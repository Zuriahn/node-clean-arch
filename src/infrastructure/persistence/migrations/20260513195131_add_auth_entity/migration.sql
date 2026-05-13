-- CreateTable
CREATE TABLE "Auth" (
    "Id" UUID NOT NULL,
    "Password" VARCHAR(64) NOT NULL,
    "IpAddress" TEXT NOT NULL,
    "FkUserId" UUID NOT NULL,

    CONSTRAINT "Auth_pkey" PRIMARY KEY ("Id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Auth_FkUserId_key" ON "Auth"("FkUserId");

-- AddForeignKey
ALTER TABLE "Auth" ADD CONSTRAINT "Auth_FkUserId_fkey" FOREIGN KEY ("FkUserId") REFERENCES "User"("Id") ON DELETE RESTRICT ON UPDATE CASCADE;

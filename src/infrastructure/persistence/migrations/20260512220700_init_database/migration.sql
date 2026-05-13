-- CreateTable
CREATE TABLE "User" (
    "Id" UUID NOT NULL,
    "Name" TEXT NOT NULL,
    "Country" TEXT NOT NULL,
    "State" TEXT NOT NULL,
    "Street" TEXT NOT NULL,
    "Zipcode" VARCHAR(5) NOT NULL,
    "PhoneNumber" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("Id")
);

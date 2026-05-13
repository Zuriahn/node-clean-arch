/*
  Warnings:

  - Added the required column `LoginBrowser` to the `Auth` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Auth" ADD COLUMN     "CurrentToken" VARCHAR(256),
ADD COLUMN     "LastTokenRefreshed" TIMESTAMPTZ,
ADD COLUMN     "LoginBrowser" TEXT NOT NULL;

/*
  Warnings:

  - Added the required column `title` to the `Career` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Career" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "dateFrom" TEXT NOT NULL,
    "dateTo" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT,
    "imgUrl" TEXT,
    "qualification" TEXT,
    "salary" INTEGER,
    "place" TEXT,
    "noOfOpening" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Career" ("category", "company", "createdAt", "dateFrom", "dateTo", "id", "imgUrl", "noOfOpening", "place", "qualification", "salary", "updatedAt") SELECT "category", "company", "createdAt", "dateFrom", "dateTo", "id", "imgUrl", "noOfOpening", "place", "qualification", "salary", "updatedAt" FROM "Career";
DROP TABLE "Career";
ALTER TABLE "new_Career" RENAME TO "Career";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;

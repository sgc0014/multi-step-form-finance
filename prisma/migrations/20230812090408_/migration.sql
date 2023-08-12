-- CreateTable
CREATE TABLE "Career" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "company" TEXT NOT NULL,
    "category" TEXT,
    "imgUrl" TEXT,
    "qualification" TEXT,
    "salary" INTEGER,
    "place" TEXT,
    "noOfOpening" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

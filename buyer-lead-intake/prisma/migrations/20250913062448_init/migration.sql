/*
  Warnings:

  - The primary key for the `Buyer` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `status` on the `Buyer` table. All the data in the column will be lost.
  - You are about to alter the column `id` on the `Buyer` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.
  - You are about to alter the column `buyerId` on the `BuyerHistory` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Buyer" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "fullName" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "propertyType" TEXT NOT NULL,
    "bhk" TEXT,
    "purpose" TEXT NOT NULL,
    "budgetMin" INTEGER,
    "budgetMax" INTEGER,
    "timeline" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "notes" TEXT,
    "tags" TEXT,
    "ownerId" INTEGER,
    "updatedAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Buyer" ("bhk", "budgetMax", "budgetMin", "city", "createdAt", "email", "fullName", "id", "notes", "ownerId", "phone", "propertyType", "purpose", "source", "tags", "timeline", "updatedAt") SELECT "bhk", "budgetMax", "budgetMin", "city", "createdAt", "email", "fullName", "id", "notes", "ownerId", "phone", "propertyType", "purpose", "source", "tags", "timeline", "updatedAt" FROM "Buyer";
DROP TABLE "Buyer";
ALTER TABLE "new_Buyer" RENAME TO "Buyer";
CREATE TABLE "new_BuyerHistory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "buyerId" INTEGER NOT NULL,
    "changedBy" TEXT NOT NULL,
    "changedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diff" JSONB NOT NULL,
    CONSTRAINT "BuyerHistory_buyerId_fkey" FOREIGN KEY ("buyerId") REFERENCES "Buyer" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_BuyerHistory" ("buyerId", "changedAt", "changedBy", "diff", "id") SELECT "buyerId", "changedAt", "changedBy", "diff", "id" FROM "BuyerHistory";
DROP TABLE "BuyerHistory";
ALTER TABLE "new_BuyerHistory" RENAME TO "BuyerHistory";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

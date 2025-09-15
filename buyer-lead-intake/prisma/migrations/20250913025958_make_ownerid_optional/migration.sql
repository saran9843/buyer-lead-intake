/*
  Warnings:

  - You are about to alter the column `ownerId` on the `Buyer` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Buyer" (
    "id" TEXT NOT NULL PRIMARY KEY,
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
    "status" TEXT NOT NULL DEFAULT 'New',
    "notes" TEXT,
    "tags" JSONB,
    "ownerId" INTEGER,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Buyer" ("bhk", "budgetMax", "budgetMin", "city", "email", "fullName", "id", "notes", "ownerId", "phone", "propertyType", "purpose", "source", "status", "tags", "timeline", "updatedAt") SELECT "bhk", "budgetMax", "budgetMin", "city", "email", "fullName", "id", "notes", "ownerId", "phone", "propertyType", "purpose", "source", "status", "tags", "timeline", "updatedAt" FROM "Buyer";
DROP TABLE "Buyer";
ALTER TABLE "new_Buyer" RENAME TO "Buyer";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

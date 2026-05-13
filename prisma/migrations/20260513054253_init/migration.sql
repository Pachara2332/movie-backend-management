-- CreateEnum
CREATE TYPE "MovieRating" AS ENUM ('G', 'PG', 'M', 'MA', 'R');

-- CreateTable
CREATE TABLE "Movie" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "yearReleased" INTEGER NOT NULL,
    "rating" "MovieRating" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Movie_pkey" PRIMARY KEY ("id")
);

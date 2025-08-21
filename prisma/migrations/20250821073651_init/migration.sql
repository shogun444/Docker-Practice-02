-- CreateTable
CREATE TABLE "public"."User" (
    "userid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("userid")
);

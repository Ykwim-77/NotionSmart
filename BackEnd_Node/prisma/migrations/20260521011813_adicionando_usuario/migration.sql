-- CreateTable
CREATE TABLE "usuario" (
    "id" SERIAL NOT NULL,
    "email" TEXT,
    "senha" TEXT,

    CONSTRAINT "usuario_pkey" PRIMARY KEY ("id")
);

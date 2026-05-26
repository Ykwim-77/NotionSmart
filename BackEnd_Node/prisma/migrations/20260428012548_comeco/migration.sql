-- CreateTable
CREATE TABLE "note" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "conteudo" TEXT,

    CONSTRAINT "note_pkey" PRIMARY KEY ("id")
);

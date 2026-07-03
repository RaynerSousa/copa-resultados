import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// GET /partidas
// Retorna todas as partidas incluindo dados das seleções
router.get("/", async (req, res) => {
  const partidas = await prisma.partida.findMany({
    include: {
      mandante: true,
      visitante: true,
    },
    orderBy: { rodada: "asc" },
  });

  res.json(partidas);
});

// GET /partidas/rodada/:numero
// Retorna as partidas de uma rodada específica
router.get("/rodada/:numero", async (req, res) => {
  const numero = parseInt(req.params.numero, 10);

  if (Number.isNaN(numero)) {
    return res.status(400).json({ error: "Número de rodada inválido" });
  }

  const partidas = await prisma.partida.findMany({
    where: { rodada: numero },
    include: {
      mandante: true,
      visitante: true,
    },
    orderBy: { id: "asc" },
  });

  res.json(partidas);
});

// PATCH /partidas/:id/resultado
// Atualiza o placar de uma partida
router.patch("/:id/resultado", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { golsMandante, golsVisitante } = req.body;

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "ID de partida inválido" });
  }

  try {
    const partida = await prisma.partida.update({
      where: { id },
      data: {
        golsMandante,
        golsVisitante,
        realizada: true,
      },
      include: {
        mandante: true,
        visitante: true,
      },
    });

    res.json(partida);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Partida não encontrada" });
    }

    throw error;
  }
});

export default router;

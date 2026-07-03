import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// GET /selecoes
// Retorna todas as seleções ordenadas por grupo e nome
router.get("/", async (req, res) => {
  const selecoes = await prisma.selecao.findMany({
    orderBy: [{ grupo: "asc" }, { nome: "asc" }],
  });

  res.json(selecoes);
});

// GET /selecoes/grupo/:letra
// Retorna as seleções de um grupo específico
router.get("/grupo/:letra", async (req, res) => {
  const letra = req.params.letra.toUpperCase();
  const selecoes = await prisma.selecao.findMany({
    where: { grupo: letra },
    orderBy: { nome: "asc" },
  });

  if (!selecoes.length) {
    return res.status(404).json({ error: "Grupo não encontrado" });
  }

  res.json(selecoes);
});

// GET /selecoes/classificacao/:grupo
// Calcula e retorna a tabela de classificação do grupo
// DESAFIO: toda a lógica de pontuação fica aqui — o frontend só exibe
router.get("/classificacao/:grupo", async (req, res) => {
  const grupo = req.params.grupo.toUpperCase();
  const selecoes = await prisma.selecao.findMany({
    where: { grupo },
    orderBy: { nome: "asc" },
  });

  if (!selecoes.length) {
    return res.status(404).json({ error: "Grupo não encontrado" });
  }

  const selecaoIds = selecoes.map((selecao) => selecao.id);
  const partidas = await prisma.partida.findMany({
    where: {
      realizada: true,
      OR: [
        { mandanteId: { in: selecaoIds } },
        { visitanteId: { in: selecaoIds } },
      ],
    },
  });

  const tabela = selecoes.map((selecao) => {
    const registro = {
      selecao: selecao.nome,
      sigla: selecao.sigla,
      bandeira: selecao.bandeira,
      jogos: 0,
      pontos: 0,
      vitorias: 0,
      empates: 0,
      derrotas: 0,
      golsPro: 0,
      golsContra: 0,
      saldoGols: 0,
    };

    for (const partida of partidas) {
      const isMandante = partida.mandanteId === selecao.id;
      const isVisitante = partida.visitanteId === selecao.id;
      if (!isMandante && !isVisitante) continue;

      registro.jogos += 1;
      const golsPro = isMandante ? partida.golsMandante : partida.golsVisitante;
      const golsContra = isMandante
        ? partida.golsVisitante
        : partida.golsMandante;

      registro.golsPro += golsPro;
      registro.golsContra += golsContra;

      if (golsPro > golsContra) {
        registro.vitorias += 1;
        registro.pontos += 3;
      } else if (golsPro === golsContra) {
        registro.empates += 1;
        registro.pontos += 1;
      } else {
        registro.derrotas += 1;
      }
    }

    registro.saldoGols = registro.golsPro - registro.golsContra;
    return registro;
  });

  tabela.sort((a, b) => {
    if (b.pontos !== a.pontos) return b.pontos - a.pontos;
    if (b.saldoGols !== a.saldoGols) return b.saldoGols - a.saldoGols;
    return b.golsPro - a.golsPro;
  });

  res.json({ grupo, tabela });
});

export default router;

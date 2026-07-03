import { PrismaClient } from "@prisma/client";
import dadosCopa from "../src/mock/dadosCopa.js";

const prisma = new PrismaClient();

async function main() {
  console.log("Limpando o banco de dados...");
  // Deleta as partidas primeiro por causa da chave estrangeira
  await prisma.partida.deleteMany();
  await prisma.selecao.deleteMany();

  console.log("Inserindo seleções...");
  // Vamos percorrer os grupos do mock
  for (const grupo of dadosCopa.grupos) {
    for (const selecao of grupo.selecoes) {
      await prisma.selecao.create({
        data: {
          nome: selecao.nome,
          sigla: selecao.sigla,
          grupo: grupo.letra,
          bandeira: selecao.bandeira,
        },
      });
    }
  }

  console.log("Inserindo partidas...");
  for (const grupo of dadosCopa.grupos) {
    for (const partida of grupo.partidas) {
      // Como o mock usa siglas ("BRA"), buscamos o ID gerado pelo banco
      const mandante = await prisma.selecao.findUnique({ where: { sigla: partida.mandante } });
      const visitante = await prisma.selecao.findUnique({ where: { sigla: partida.visitante } });

      await prisma.partida.create({
        data: {
          mandanteId: mandante.id,
          visitanteId: visitante.id,
          golsMandante: partida.golsMandante,
          golsVisitante: partida.golsVisitante,
          rodada: partida.rodada,
          realizada: partida.realizada,
        },
      });
    }
  }

  console.log("Banco de dados populado com sucesso!");
}

main()
  .catch((e) => {
    console.error(" Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
import { useEffect, useState } from "react";
import api from "../services/api";
import TabelaGrupo from "../components/TabelaGrupo";
import ListaPartidas from "../components/ListaPartidas";

export default function Home() {
  const [classificacao, setClassificacao] = useState(null);
  const [partidas, setPartidas] = useState(null);
  const [grupoSelecionado, setGrupoSelecionado] = useState("A");
  const [rodada, setRodada] = useState(1);
  const grupos = ["A", "B", "G"];

  useEffect(() => {
    async function carregarClassificacao() {
      const response = await api.get(`/selecoes/classificacao/${grupoSelecionado}`);
      setClassificacao(response.data.tabela);
    }

    carregarClassificacao();
  }, [grupoSelecionado]);

  useEffect(() => {
    async function carregarPartidas() {
      const response = await api.get(`/partidas/rodada/${rodada}`);
      setPartidas(response.data);
    }

    carregarPartidas();
  }, [rodada]);

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <h1>Central de Resultados — Copa 2026</h1>

      <div style={{ marginBottom: 24 }}>
        <strong>Grupo: </strong>
        {grupos.map((g) => (
          <button
            key={g}
            onClick={() => setGrupoSelecionado(g)}
            style={{ marginRight: 8, fontWeight: grupoSelecionado === g ? "bold" : "normal" }}
          >
            {g}
          </button>
        ))}
      </div>

      <TabelaGrupo grupo={grupoSelecionado} tabela={classificacao} />

      <div style={{ margin: "32px 0 16px" }}>
        <strong>Rodada: </strong>
        {[1, 2, 3].map((r) => (
          <button
            key={r}
            onClick={() => setRodada(r)}
            style={{ marginRight: 8, fontWeight: rodada === r ? "bold" : "normal" }}
          >
            {r}
          </button>
        ))}
      </div>

      <ListaPartidas partidas={partidas} />
    </main>
  );
}

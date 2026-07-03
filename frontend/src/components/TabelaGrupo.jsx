// Recebe as props: grupo (string) e tabela (array de objetos)
// Cada objeto da tabela tem: selecao, sigla, bandeira, jogos, pontos,
// vitorias, empates, derrotas, golsPro, golsContra, saldoGols

export default function TabelaGrupo({ grupo, tabela }) {
  if (!tabela) {
    return <p>Carregando classificação...</p>;
  }

  if (!tabela.length) {
    return <p>Nenhuma classificação disponível para o grupo {grupo}.</p>;
  }

  return (
    <section>
      <h2>Grupo {grupo}</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", padding: 8 }}>Posição</th>
            <th style={{ textAlign: "left", padding: 8 }}>Seleção</th>
            <th style={{ padding: 8 }}>J</th>
            <th style={{ padding: 8 }}>P</th>
            <th style={{ padding: 8 }}>V</th>
            <th style={{ padding: 8 }}>E</th>
            <th style={{ padding: 8 }}>D</th>
            <th style={{ padding: 8 }}>GP</th>
            <th style={{ padding: 8 }}>GC</th>
            <th style={{ padding: 8 }}>SG</th>
          </tr>
        </thead>
        <tbody>
          {tabela.map((time, index) => (
            <tr key={time.sigla}>
              <td style={{ padding: 8 }}>{index + 1}</td>
              <td style={{ padding: 8, display: "flex", alignItems: "center", gap: 8 }}>
                <img
                  src={time.bandeira}
                  alt={`${time.selecao} bandeira`}
                  width={24}
                  height={16}
                  style={{ objectFit: "cover", border: "1px solid #ddd" }}
                />
                <span>{time.selecao}</span>
              </td>
              <td style={{ padding: 8, textAlign: "center" }}>{time.jogos}</td>
              <td style={{ padding: 8, textAlign: "center" }}>{time.pontos}</td>
              <td style={{ padding: 8, textAlign: "center" }}>{time.vitorias}</td>
              <td style={{ padding: 8, textAlign: "center" }}>{time.empates}</td>
              <td style={{ padding: 8, textAlign: "center" }}>{time.derrotas}</td>
              <td style={{ padding: 8, textAlign: "center" }}>{time.golsPro}</td>
              <td style={{ padding: 8, textAlign: "center" }}>{time.golsContra}</td>
              <td style={{ padding: 8, textAlign: "center" }}>{time.saldoGols}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

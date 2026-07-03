export default function ListaPartidas({ partidas }) {
  if (!partidas) {
    return <p>Carregando partidas...</p>;
  }

  if (!partidas.length) {
    return <p>Nenhuma partida encontrada para esta rodada.</p>;
  }

  return (
    <section>
      <h2>Partidas</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {partidas.map((partida) => (
          <li
            key={partida.id}
            style={{
              marginBottom: 12,
              padding: 12,
              border: "1px solid #ddd",
              borderRadius: 8,
            }}
          >
            <strong>{partida.mandante.nome}</strong>
            <span style={{ margin: "0 12px" }}>
              {partida.realizada
                ? `${partida.golsMandante} x ${partida.golsVisitante}`
                : "vs"}
            </span>
            <strong>{partida.visitante.nome}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}

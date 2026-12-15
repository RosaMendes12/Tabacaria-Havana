import "./StatCard.css";

function StatCard({
  titulo,
  valor,
  descricao,
  icone: Icone,
  variante = "gold",
}) {
  return (
    <article className={`stat-card stat-card-${variante}`}>

      {/* Cabeçalho do indicador */}

      <div className="stat-card-header">

        <span className="stat-card-titulo">
          {titulo}
        </span>

        {Icone && (
          <div className="stat-card-icone">
            <Icone size={24} aria-hidden="true" />
          </div>
        )}

      </div>

      {/* Valor principal */}

      <strong className="stat-card-valor">
        {valor}
      </strong>

      {/* Descrição do indicador */}

      {descricao && (
        <p className="stat-card-descricao">
          {descricao}
        </p>
      )}

      {/* Detalhe visual */}

      <div
        className="stat-card-detalhe"
        aria-hidden="true"
      />

    </article>
  );
}

export default StatCard;
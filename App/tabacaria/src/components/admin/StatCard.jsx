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

      <div className="stat-card-header">

        <span className="stat-card-titulo">
          {titulo}
        </span>

        <div className="stat-card-icone">
          {Icone && (
            <Icone size={24} aria-hidden="true" />
          )}
        </div>

      </div>

      <strong className="stat-card-valor">
        {valor}
      </strong>

      <p className="stat-card-descricao">
        {descricao}
      </p>

    </article>
  );
}

export default StatCard;
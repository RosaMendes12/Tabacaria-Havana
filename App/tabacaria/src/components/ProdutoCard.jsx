import { Package } from "lucide-react";
import { formatMoeda } from "../utils/formatadores";
import "./ProdutoCard.css";

function ProdutoCard({ produto }) {
  return (
    <article className="catalogo-card">

      <div className="catalogo-card-imagem">
        <Package size={56} strokeWidth={1.2} />
      </div>

      <div className="catalogo-card-conteudo">

        <span className="catalogo-card-categoria">
          Item demonstrativo
        </span>

        <h3>{produto.nome}</h3>

        <p className="catalogo-card-descricao">
          {produto.descricao}
        </p>

        <div className="catalogo-card-rodape">
          <span className="catalogo-card-preco">
            {formatMoeda(produto.preco)}
          </span>

          <span className="catalogo-card-status">
            Demonstração
          </span>
        </div>

      </div>

    </article>
  );
}

export default ProdutoCard;
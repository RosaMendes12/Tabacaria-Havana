import { useState } from "react";
import { Package } from "lucide-react";
import { formatMoeda } from "../utils/formatadores";
import "./ProdutoCard.css";

function ProdutoCard({ produto }) {
  const [imagemComErro, setImagemComErro] = useState(null);

  const exibirImagem =
    produto.imagem && imagemComErro !== produto.imagem;

  return (
    <article className="catalogo-card">

      <div className="catalogo-card-imagem">

        {exibirImagem ? (
          <img
            src={produto.imagem}
            alt={produto.nome}
            loading="lazy"
            decoding="async"
            onError={() => setImagemComErro(produto.imagem)}
          />
        ) : (
          <Package
            size={42}
            strokeWidth={1.2}
            aria-hidden="true"
          />
        )}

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
import {
  ShoppingCart,
  Package,
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
} from "lucide-react";

import Modal from "./Modal";
import { formatMoeda } from "../utils/formatadores";

import "./Carrinho.css";

function Carrinho({
  aberto,
  onClose,
  itens = [],
  onAumentar,
  onDiminuir,
  onRemover,
  onLimpar,
}) {
  const totalItens = itens.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  const subtotal = itens.reduce(
    (total, item) =>
      total + Math.round(item.preco * 100) * item.quantidade,
    0
  ) / 100;

  return (
    <Modal
      aberto={aberto}
      onClose={onClose}
      titulo="Meu carrinho"
      tamanho="grande"
    >
      <div className="carrinho">

        <div className="carrinho-apresentacao">
          <ShoppingCart size={28} />

          <div>
            <h3>Carrinho demonstrativo</h3>
            <p>
              {totalItens} {totalItens === 1 ? "item" : "itens"}
            </p>
          </div>
        </div>

        {itens.length === 0 ? (

          <div className="carrinho-vazio">
            <ShoppingCart size={56} strokeWidth={1.2} />

            <h3>Seu carrinho está vazio</h3>

            <p>
              Adicione itens do catálogo demonstrativo.
            </p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={onClose}
            >
              <ArrowLeft size={18} />
              Voltar ao catálogo
            </button>
          </div>

        ) : (

          <>
            <div className="carrinho-lista">

              {itens.map((item) => (
                <article
                  key={item.id}
                  className="carrinho-item"
                >

                  <div className="carrinho-item-imagem">
                    {item.imagem ? (
                      <img
                        src={item.imagem}
                        alt={item.nome}
                        loading="lazy"
                      />
                    ) : (
                      <Package size={32} />
                    )}
                  </div>

                  <div className="carrinho-item-info">

                    <h4>{item.nome}</h4>

                    <p>
                      {formatMoeda(item.preco)} / unidade
                    </p>

                    <div className="carrinho-quantidade">

                      <button
                        type="button"
                        className="btn btn-secondary btn-icon btn-sm"
                        onClick={() => onDiminuir(item.id)}
                        disabled={item.quantidade <= 1}
                        aria-label={`Diminuir quantidade de ${item.nome}`}
                      >
                        <Minus size={16} />
                      </button>

                      <span>{item.quantidade}</span>

                      <button
                        type="button"
                        className="btn btn-secondary btn-icon btn-sm"
                        onClick={() => onAumentar(item.id)}
                        aria-label={`Aumentar quantidade de ${item.nome}`}
                      >
                        <Plus size={16} />
                      </button>

                    </div>

                  </div>

                  <div className="carrinho-item-acoes">

                    <strong>
                      {formatMoeda(
                        item.preco * item.quantidade
                      )}
                    </strong>

                    <button
                      type="button"
                      className="btn btn-danger btn-icon btn-sm"
                      onClick={() => onRemover(item.id)}
                      aria-label={`Remover ${item.nome}`}
                      title="Remover item"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </article>
              ))}

            </div>

            <div className="carrinho-resumo">

              <div className="carrinho-subtotal">
                <span>Subtotal</span>
                <strong>{formatMoeda(subtotal)}</strong>
              </div>

              <p>
                Valores fictícios para demonstração do sistema.
              </p>

            </div>

            <div className="carrinho-acoes">

              <button
                type="button"
                className="btn btn-danger"
                onClick={onLimpar}
              >
                <Trash2 size={18} />
                Limpar carrinho
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={onClose}
              >
                <ArrowLeft size={18} />
                Voltar ao catálogo
              </button>

            </div>

          </>
        )}

      </div>
    </Modal>
  );
}

export default Carrinho;
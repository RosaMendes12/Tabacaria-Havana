import {
  TriangleAlert,
  Trash2,
} from "lucide-react";

import Modal from "../Modal";

import { formatMoeda } from "../../utils/formatadores";

import "./ExcluirProduto.css";

function ExcluirProduto({
  aberto,
  produto,
  onClose,
  onConfirmar,
}) {

  if (!produto) {
    return null;
  }

  return (

    <Modal
      aberto={aberto}
      titulo="Excluir produto"
      onClose={onClose}
      tamanho="pequeno"
    >

      <div className="ep-conteudo">

        {/* Ícone de alerta */}

        <div className="ep-icone">

          <TriangleAlert
            size={32}
            aria-hidden="true"
          />

        </div>

        {/* Mensagem de confirmação */}

        <h3>
          Deseja excluir este produto?
        </h3>

        <p className="ep-descricao">
          Você está prestes a excluir o seguinte
          registro:
        </p>

        {/* Informações do produto */}

        <div className="ep-produto">

          <strong>
            {produto.nome}
          </strong>

          <span>
            {formatMoeda(produto.preco)}
          </span>

        </div>

        {/* Aviso */}

        <p className="ep-aviso">
          Esta ação não poderá ser desfeita
          durante a sessão atual.
        </p>

        {/* Botões */}

        <div className="ep-acoes">

          <button
            type="button"
            className="ep-btn-cancelar"
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            type="button"
            className="ep-btn-excluir"
            onClick={onConfirmar}
          >

            <Trash2
              size={17}
              aria-hidden="true"
            />

            Excluir produto

          </button>

        </div>

      </div>

    </Modal>

  );
}

export default ExcluirProduto;
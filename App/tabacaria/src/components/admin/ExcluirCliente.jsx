import {
  TriangleAlert,
  Trash2,
} from "lucide-react";

import Modal from "../Modal";

import "./ExcluirCliente.css";

function ExcluirCliente({
  aberto,
  cliente,
  onClose,
  onConfirmar,
}) {

  if (!cliente) {
    return null;
  }

  return (

    <Modal
      aberto={aberto}
      titulo="Excluir cliente"
      onClose={onClose}
      tamanho="pequeno"
    >

      <div className="ec-conteudo">

        {/* Ícone de alerta */}

        <div className="ec-icone">

          <TriangleAlert
            size={32}
            aria-hidden="true"
          />

        </div>

        {/* Título */}

        <h3>
          Deseja excluir este cliente?
        </h3>

        <p className="ec-descricao">
          Você está prestes a excluir o
          seguinte registro:
        </p>

        {/* Informações do cliente */}

        <div className="ec-cliente">

          <strong>
            {cliente.nome}
          </strong>

          <span>
            CPF: {cliente.cpf}
          </span>

        </div>

        {/* Aviso */}

        <p className="ec-aviso">

          Esta ação não poderá ser desfeita
          durante a sessão atual.

        </p>

        {/* Botões */}

        <div className="ec-acoes">

          <button
            type="button"
            className="ec-btn-cancelar"
            onClick={onClose}
          >

            Cancelar

          </button>

          <button
            type="button"
            className="ec-btn-confirmar"
            onClick={onConfirmar}
          >

            <Trash2
              size={17}
              aria-hidden="true"
            />

            Excluir cliente

          </button>

        </div>

      </div>

    </Modal>

  );
}

export default ExcluirCliente;
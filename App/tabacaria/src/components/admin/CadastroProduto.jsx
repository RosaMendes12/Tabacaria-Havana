import { PackagePlus, Save } from "lucide-react";

import Modal from "../Modal";

import "./CadastroProduto.css";

function CadastroProduto({
  aberto,
  onClose,
  formulario,
  setFormulario,
  onSubmit,
  erro,
}) {

  const atualizarCampo = (campo, valor) => {
    setFormulario((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  };

  return (
    <Modal
      aberto={aberto}
      titulo="Cadastro de produto"
      onClose={onClose}
      tamanho="medio"
    >

      {/* Apresentação */}

      <div className="cp-intro">

        <div className="cp-intro-icone">
          <PackagePlus size={26} aria-hidden="true" />
        </div>

        <div>
          <h3>Novo produto</h3>

          <p>
            Preencha as informações do registro
            demonstrativo.
          </p>
        </div>

      </div>

      {/* Formulário */}

      <form
        className="cp-formulario"
        onSubmit={onSubmit}
      >

        {/* Nome */}

        <div className="cp-campo cp-campo-completo">

          <label htmlFor="produto-nome">
            Nome do produto *
          </label>

          <input
            id="produto-nome"
            type="text"
            placeholder="Ex.: Caixa organizadora"
            value={formulario.nome}
            onChange={(e) =>
              atualizarCampo("nome", e.target.value)
            }
            maxLength={120}
            required
          />

        </div>

        {/* Descrição */}

        <div className="cp-campo cp-campo-completo">

          <label htmlFor="produto-descricao">
            Descrição *
          </label>

          <textarea
            id="produto-descricao"
            placeholder="Informe a descrição do produto..."
            value={formulario.descricao}
            onChange={(e) =>
              atualizarCampo("descricao", e.target.value)
            }
            rows={4}
            maxLength={500}
            required
          />

        </div>

        {/* Valor */}

        <div className="cp-campo">

          <label htmlFor="produto-preco">
            Valor (R$) *
          </label>

          <input
            id="produto-preco"
            type="number"
            placeholder="0,00"
            min="0.01"
            step="0.01"
            value={formulario.preco}
            onChange={(e) =>
              atualizarCampo("preco", e.target.value)
            }
            required
          />

        </div>

        {/* Estoque */}

        <div className="cp-campo">

          <label htmlFor="produto-estoque">
            Quantidade em estoque *
          </label>

          <input
            id="produto-estoque"
            type="number"
            placeholder="0"
            min="0"
            step="1"
            value={formulario.estoque}
            onChange={(e) =>
              atualizarCampo("estoque", e.target.value)
            }
            required
          />

        </div>

        {/* Mensagem de erro */}

        {erro && (
          <div className="cp-erro" role="alert">
            {erro}
          </div>
        )}

        {/* Botões */}

        <div className="cp-acoes">

          <button
            type="button"
            className="cp-btn-cancelar"
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="cp-btn-salvar"
          >

            <Save size={18} aria-hidden="true" />

            Cadastrar produto

          </button>

        </div>

      </form>

    </Modal>
  );
}

export default CadastroProduto;
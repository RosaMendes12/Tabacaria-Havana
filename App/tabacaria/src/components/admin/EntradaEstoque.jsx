import { PackagePlus, Package } from "lucide-react";
import Modal from "../Modal";
import "./EntradaEstoque.css";

function EntradaEstoque({
  aberto,
  produto,
  formulario,
  setFormulario,
  onClose,
  onSubmit,
  erro,
}) {
  if (!produto) {
    return null;
  }

  const quantidade = Number(formulario.quantidade);

  const quantidadeValida =
    Number.isSafeInteger(quantidade) && quantidade > 0;

  const novoEstoque =
    produto.estoque + (quantidadeValida ? quantidade : 0);

  const atualizarCampo = (campo, valor) => {
    setFormulario((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  };

  return (
    <Modal
      aberto={aberto}
      titulo="Entrada de estoque"
      onClose={onClose}
      tamanho="medio"
    >
      <div className="ee-intro">
        <div className="ee-icone">
          <PackagePlus size={28} aria-hidden="true" />
        </div>

        <div>
          <h3>Registrar entrada</h3>
          <p>Informe a quantidade recebida do produto.</p>
        </div>
      </div>

      <div className="ee-produto">
        <Package size={24} aria-hidden="true" />

        <div>
          <strong>{produto.nome}</strong>
          <span>Código: {produto.id}</span>
        </div>
      </div>

      <div className="ee-resumo">
        <div className="ee-resumo-card">
          <span>Estoque atual</span>
          <strong>{produto.estoque} un.</strong>
        </div>

        <div className="ee-resumo-card ee-resumo-novo">
          <span>Estoque após entrada</span>
          <strong>{novoEstoque} un.</strong>
        </div>
      </div>

      <form className="ee-formulario" onSubmit={onSubmit}>
        <div className="ee-campo">
          <label htmlFor="entrada-quantidade">
            Quantidade de entrada *
          </label>

          <input
            id="entrada-quantidade"
            type="number"
            min="1"
            step="1"
            value={formulario.quantidade}
            onChange={(e) =>
              atualizarCampo("quantidade", e.target.value)
            }
            placeholder="Informe a quantidade"
            required
          />
        </div>

        <div className="ee-campo">
          <label htmlFor="entrada-observacao">
            Observação
          </label>

          <textarea
            id="entrada-observacao"
            rows={4}
            maxLength={300}
            value={formulario.observacao}
            onChange={(e) =>
              atualizarCampo("observacao", e.target.value)
            }
            placeholder="Informe o motivo da entrada..."
          />

          <span className="ee-contador">
            {formulario.observacao.length}/300 caracteres
          </span>
        </div>

        {erro && (
          <div className="ee-erro" role="alert">
            {erro}
          </div>
        )}

        <div className="ee-acoes">
          <button
            type="button"
            className="ee-btn-cancelar"
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="ee-btn-confirmar"
          >
            <PackagePlus size={18} aria-hidden="true" />
            Registrar entrada
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default EntradaEstoque;
import { PackageMinus, Package } from "lucide-react";
import Modal from "../Modal";
import "./SaidaEstoque.css";

function SaidaEstoque({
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
    Number.isSafeInteger(quantidade) &&
    quantidade > 0 &&
    quantidade <= produto.estoque;

  const novoEstoque = quantidadeValida
    ? produto.estoque - quantidade
    : produto.estoque;

  const atualizarCampo = (campo, valor) => {
    setFormulario((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  };

  return (
    <Modal
      aberto={aberto}
      titulo="Saída de estoque"
      onClose={onClose}
      tamanho="medio"
    >
      <div className="se-intro">
        <div className="se-icone">
          <PackageMinus size={28} aria-hidden="true" />
        </div>

        <div>
          <h3>Registrar saída</h3>
          <p>Informe a quantidade retirada do produto.</p>
        </div>
      </div>

      {/* Produto selecionado */}

      <div className="se-produto">
        <Package size={24} aria-hidden="true" />

        <div>
          <strong>{produto.nome}</strong>
          <span>Código: {produto.id}</span>
        </div>
      </div>

      {/* Resumo do estoque */}

      <div className="se-resumo">
        <div className="se-resumo-card">
          <span>Estoque atual</span>
          <strong>{produto.estoque} un.</strong>
        </div>

        <div className="se-resumo-card se-resumo-novo">
          <span>Estoque após saída</span>
          <strong>{novoEstoque} un.</strong>
        </div>
      </div>

      {/* Formulário */}

      <form className="se-formulario" onSubmit={onSubmit}>
        <div className="se-campo">
          <label htmlFor="saida-quantidade">
            Quantidade de saída *
          </label>

          <input
            id="saida-quantidade"
            type="number"
            min="1"
            max={produto.estoque}
            step="1"
            value={formulario.quantidade}
            onChange={(e) =>
              atualizarCampo("quantidade", e.target.value)
            }
            placeholder="Informe a quantidade"
            required
          />

          <span className="se-disponivel">
            Quantidade disponível: {produto.estoque} un.
          </span>
        </div>

        {quantidade > produto.estoque && (
          <div className="se-erro" role="alert">
            A quantidade informada é superior ao estoque
            disponível.
          </div>
        )}

        <div className="se-campo">
          <label htmlFor="saida-observacao">
            Motivo da saída *
          </label>

          <textarea
            id="saida-observacao"
            rows={4}
            maxLength={300}
            value={formulario.observacao}
            onChange={(e) =>
              atualizarCampo("observacao", e.target.value)
            }
            placeholder="Informe o motivo da retirada..."
            required
          />

          <span className="se-contador">
            {formulario.observacao.length}/300 caracteres
          </span>
        </div>

        {erro && (
          <div className="se-erro" role="alert">
            {erro}
          </div>
        )}

        <div className="se-acoes">
          <button
            type="button"
            className="se-btn-cancelar"
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="se-btn-confirmar"
            disabled={
              !quantidadeValida ||
              !formulario.observacao.trim()
            }
          >
            <PackageMinus size={18} aria-hidden="true" />
            Registrar saída
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default SaidaEstoque;
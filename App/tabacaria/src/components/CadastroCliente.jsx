import { UserPlus } from "lucide-react";
import Modal from "./Modal";

import {
  formatCPF,
  formatTelefone,
  formatCEP,
} from "../utils/formatadores";

import "./CadastroCliente.css";

function CadastroCliente({
  aberto,
  onClose,
  formulario,
  setFormulario,
  onSubmit,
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
      titulo="Cadastro de cliente"
      onClose={onClose}
      tamanho="medio"
    >
      <div className="cadastro-cliente">

        <div className="cadastro-cliente-intro">

          <div className="cadastro-cliente-icone">
            <UserPlus size={26} />
          </div>

          <div>
            <h3>Novo cliente</h3>

            <p>
              Utilize dados fictícios para testar
              o funcionamento do sistema.
            </p>
          </div>

        </div>

        <form
          className="cadastro-cliente-form"
          onSubmit={onSubmit}
        >

          <div className="cadastro-campo">
            <label htmlFor="cadastro-nome">
              Nome completo
            </label>

            <input
              id="cadastro-nome"
              type="text"
              placeholder="Digite o nome completo"
              value={formulario.nome}
              onChange={(e) =>
                atualizarCampo("nome", e.target.value)
              }
              maxLength={120}
              required
            />
          </div>

          <div className="cadastro-campo">
            <label htmlFor="cadastro-cpf">
              CPF
            </label>

            <input
              id="cadastro-cpf"
              type="text"
              inputMode="numeric"
              placeholder="000.000.000-00"
              value={formulario.cpf}
              onChange={(e) =>
                atualizarCampo(
                  "cpf",
                  formatCPF(e.target.value)
                )
              }
              maxLength={14}
              pattern="\d{3}\.\d{3}\.\d{3}-\d{2}"
              required
            />
          </div>

          <div className="cadastro-campo">
            <label htmlFor="cadastro-telefone">
              Telefone
            </label>

            <input
              id="cadastro-telefone"
              type="tel"
              placeholder="(00) 00000-0000"
              value={formulario.telefone}
              onChange={(e) =>
                atualizarCampo(
                  "telefone",
                  formatTelefone(e.target.value)
                )
              }
              maxLength={15}
              pattern="\(\d{2}\) \d{4,5}-\d{4}"
              required
            />
          </div>

          <div className="cadastro-campo">
            <label htmlFor="cadastro-cep">
              CEP
            </label>

            <input
              id="cadastro-cep"
              type="text"
              inputMode="numeric"
              placeholder="00000-000"
              value={formulario.cep}
              onChange={(e) =>
                atualizarCampo(
                  "cep",
                  formatCEP(e.target.value)
                )
              }
              maxLength={9}
              pattern="\d{5}-\d{3}"
              required
            />
          </div>

          <div className="cadastro-campo">
            <label htmlFor="cadastro-endereco">
              Endereço completo
            </label>

            <input
              id="cadastro-endereco"
              type="text"
              placeholder="Rua, número e bairro"
              value={formulario.endereco}
              onChange={(e) =>
                atualizarCampo(
                  "endereco",
                  e.target.value
                )
              }
              maxLength={250}
              required
            />
          </div>

          <div className="cadastro-cliente-acoes">

            <button
              type="button"
              className="cadastro-btn-cancelar"
              onClick={onClose}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="cadastro-btn-salvar"
            >
              <UserPlus size={18} />
              Cadastrar cliente
            </button>

          </div>

        </form>

      </div>
    </Modal>
  );
}

export default CadastroCliente;
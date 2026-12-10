import {
  Users,
  UserRound,
  Pencil,
  Trash2,
  Save,
  X,
  Phone,
  MapPin,
  CreditCard,
} from "lucide-react";

import Modal from "./Modal";

import {
  formatCPF,
  formatTelefone,
  formatCEP,
} from "../utils/formatadores";

import "./ClientesLista.css";

function ClientesLista({
  aberto,
  onClose,
  clientes,
  editClienteId,
  clienteEditForm,
  setClienteEditForm,
  iniciarEdicaoCliente,
  salvarEdicaoCliente,
  cancelarEdicaoCliente,
  excluirCliente,
}) {
  const atualizarCampo = (campo, valor) => {
    setClienteEditForm((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  };

  const confirmarExclusao = (cliente) => {
    const confirmado = window.confirm(
      `Deseja realmente excluir o cliente ${cliente.nome}?`
    );

    if (confirmado) {
      excluirCliente(cliente.id);
    }
  };

  return (
    <Modal
      aberto={aberto}
      titulo="Clientes cadastrados"
      onClose={onClose}
      tamanho="grande"
    >
      <div className="clientes-gerenciamento">

        <div className="clientes-intro">

          <div className="clientes-intro-icone">
            <Users size={26} />
          </div>

          <div>
            <h3>Gerenciamento de clientes</h3>

            <p>
              Consulte, edite e exclua os registros
              demonstrativos do sistema.
            </p>
          </div>

          <div className="clientes-contador">
            <strong>{clientes.length}</strong>
            <span>Clientes</span>
          </div>

        </div>

        {clientes.length === 0 ? (

          <div className="clientes-vazio">

            <Users size={48} strokeWidth={1.2} />

            <h3>Nenhum cliente cadastrado</h3>

            <p>
              Cadastre seu primeiro cliente para
              visualizar os registros aqui.
            </p>

          </div>

        ) : (

          <div className="clientes-grid">

            {clientes.map((cliente) => (

              <article
                key={cliente.id}
                className="cliente-registro"
              >

                {editClienteId === cliente.id ? (

                  <form
                    className="cliente-form-edicao"
                    onSubmit={salvarEdicaoCliente}
                  >

                    <h3>Editar cliente</h3>

                    <div className="cliente-edicao-campo">
                      <label>Nome completo

                        <input
                          type="text"
                          value={clienteEditForm.nome}
                          onChange={(e) =>
                            atualizarCampo(
                              "nome",
                              e.target.value
                            )
                          }
                          maxLength={120}
                          required
                        />

                      </label>
                    </div>

                    <div className="cliente-edicao-campo">
                      <label>CPF

                        <input
                          type="text"
                          inputMode="numeric"
                          value={clienteEditForm.cpf}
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

                      </label>
                    </div>

                    <div className="cliente-edicao-campo">
                      <label>Telefone

                        <input
                          type="tel"
                          value={clienteEditForm.telefone}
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

                      </label>
                    </div>

                    <div className="cliente-edicao-campo">
                      <label>CEP

                        <input
                          type="text"
                          inputMode="numeric"
                          value={clienteEditForm.cep}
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

                      </label>
                    </div>

                    <div className="cliente-edicao-campo">
                      <label>Endereço completo

                        <input
                          type="text"
                          value={clienteEditForm.endereco}
                          onChange={(e) =>
                            atualizarCampo(
                              "endereco",
                              e.target.value
                            )
                          }
                          maxLength={250}
                          required
                        />

                      </label>
                    </div>

                    <div className="cliente-registro-acoes">

                      <button
                        type="button"
                        className="cliente-btn-cancelar"
                        onClick={cancelarEdicaoCliente}
                      >
                        <X size={16} />
                        Cancelar
                      </button>

                      <button
                        type="submit"
                        className="cliente-btn-salvar"
                      >
                        <Save size={16} />
                        Salvar
                      </button>

                    </div>

                  </form>

                ) : (

                  <>

                    <div className="cliente-registro-header">

                      <div className="cliente-avatar">
                        <UserRound size={25} />
                      </div>

                      <div>
                        <h3>{cliente.nome}</h3>

                        <span className="cliente-status">
                          Registro demonstrativo
                        </span>
                      </div>

                    </div>

                    <div className="cliente-registro-dados">

                      <div className="cliente-dado">
                        <CreditCard size={17} />

                        <div>
                          <span>CPF</span>
                          <p>{cliente.cpf}</p>
                        </div>
                      </div>

                      <div className="cliente-dado">
                        <Phone size={17} />

                        <div>
                          <span>Telefone</span>
                          <p>{cliente.telefone}</p>
                        </div>
                      </div>

                      <div className="cliente-dado">
                        <MapPin size={17} />

                        <div>
                          <span>CEP</span>
                          <p>{cliente.cep}</p>
                        </div>
                      </div>

                      <div className="cliente-dado">
                        <MapPin size={17} />

                        <div>
                          <span>Endereço</span>
                          <p>{cliente.endereco}</p>
                        </div>
                      </div>

                    </div>

                    <div className="cliente-registro-acoes">

                      <button
                        type="button"
                        className="cliente-btn-editar"
                        onClick={() =>
                          iniciarEdicaoCliente(cliente)
                        }
                      >
                        <Pencil size={16} />
                        Editar
                      </button>

                      <button
                        type="button"
                        className="cliente-btn-excluir"
                        onClick={() =>
                          confirmarExclusao(cliente)
                        }
                      >
                        <Trash2 size={16} />
                        Excluir
                      </button>

                    </div>

                  </>

                )}

              </article>

            ))}

          </div>

        )}

      </div>
    </Modal>
  );
}

export default ClientesLista;
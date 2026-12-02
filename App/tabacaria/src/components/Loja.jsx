import React, { useState } from "react";
import "./Loja.css";

const Loja = () => {
  const [carrinho, setCarrinho] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [notificacao, setNotificacao] = useState("");
  const [mostraCarrinho, setMostraCarrinho] = useState(false);
  const [mostraFavoritos, setMostraFavoritos] = useState(false);
  const [mostraCadastro, setMostraCadastro] = useState(false);
  const [mostraClientes, setMostraClientes] = useState(false);
  const [cadastroForm, setCadastroForm] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    cep: "",
    endereco: "",
  });
  const [cadastroConcluido, setCadastroConcluido] = useState(false);
  const [clientes, setClientes] = useState([]);
  const [editClienteId, setEditClienteId] = useState(null);
  const [clienteEditForm, setClienteEditForm] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    cep: "",
    endereco: "",
  });

  const iniciarEdicaoCliente = (cliente) => {
    setEditClienteId(cliente.id);
    setClienteEditForm({
      nome: cliente.nome,
      cpf: cliente.cpf,
      telefone: cliente.telefone,
      cep: cliente.cep,
      endereco: cliente.endereco,
    });
  };

  const salvarEdicaoCliente = (e) => {
    e.preventDefault();
    const { nome, cpf, telefone, cep, endereco } = clienteEditForm;

    if (!nome || !cpf || !telefone || !cep || !endereco) {
      mostraNotificacao("Preencha todos os campos para editar o cliente");
      return;
    }

    setClientes((prevClientes) =>
      prevClientes.map((cliente) =>
        cliente.id === editClienteId ? { ...cliente, ...clienteEditForm } : cliente
      )
    );
    setEditClienteId(null);
    setClienteEditForm({ nome: "", cpf: "", telefone: "", cep: "", endereco: "" });
    mostraNotificacao("Cliente atualizado com sucesso!");
  };

  const cancelarEdicaoCliente = () => {
    setEditClienteId(null);
    setClienteEditForm({ nome: "", cpf: "", telefone: "", cep: "", endereco: "" });
  };

  const excluirCliente = (id) => {
    setClientes((prevClientes) => prevClientes.filter((cliente) => cliente.id !== id));
    if (editClienteId === id) {
      cancelarEdicaoCliente();
    }
    mostraNotificacao("Cliente excluído com sucesso");
  };

  const produtos = [
    {
      id: 1,
      nome: "Cigarro Premium",
      preco: 29.9,
      descricao: "Cigarro importado de alta qualidade",
      emoji: "🚬",
    },
    {
      id: 2,
      nome: "Seda Smoking",
      preco: 8.5,
      descricao: "Papel para enrolar premium",
      emoji: "📄",
    },
    {
      id: 3,
      nome: "Seda Sabores",
      preco: 12.0,
      descricao: "Papel com sabor natural para enrolar",
      emoji: "🍃",
    },
    {
      id: 4,
      nome: "Fumo Natural",
      preco: 35.0,
      descricao: "Fumo 100% natural e orgânico",
      emoji: "🌱",
    },
    {
      id: 5,
      nome: "Dichavador 4 Partes",
      preco: 89.9,
      descricao: "Dichavador em alumínio anodizado",
      emoji: "⚙️",
    },
    {
      id: 6,
      nome: "Incenso Importado",
      preco: 25.0,
      descricao: "Aromas variados zen e relaxamento",
      emoji: "🔘",
    },
    {
      id: 7,
      nome: "Cigarro Eletrônico",
      preco: 199.9,
      descricao: "Vape pod com tecnologia avançada",
      emoji: "💨",
    },
    {
      id: 8,
      nome: "Piteira com Filtro",
      preco: 12.5,
      descricao: "Piteira profissional em madeira",
      emoji: "🪵",
    },
    {
      id: 9,
      nome: "Pote Hermético",
      preco: 65.0,
      descricao: "Pote 500ml com vedação perfeita",
      emoji: "🏺",
    },
  ];

  const adicionarAoCarrinho = (produto) => {
    if (carrinho.some(p => p.id === produto.id)) {
      mostraNotificacao(`${produto.nome} já está no carrinho!`);
      return;
    }
    setCarrinho([...carrinho, produto]);
    mostraNotificacao(`${produto.nome} adicionado ao carrinho!`);
  };

  const toggleFavorito = (produto) => {
    setFavoritos((prevFavoritos) => {
      const jaFavoritado = prevFavoritos.some((fav) => fav.id === produto.id);
      if (jaFavoritado) {
        mostraNotificacao(`${produto.nome} removido dos favoritos`);
        return prevFavoritos.filter((fav) => fav.id !== produto.id);
      }

      mostraNotificacao(`${produto.nome} adicionado aos favoritos!`);
      return [...prevFavoritos, produto];
    });
  };

  const mostraNotificacao = (mensagem) => {
    setNotificacao(mensagem);
    setTimeout(() => setNotificacao(""), 2000);
  };

  const formatCPF = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    return digits
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };

  const formatTelefone = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 10) {
      return digits
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{4})(\d)/, "$1-$2");
    }
    return digits
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2");
  };

  const formatCEP = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    return digits.replace(/(\d{5})(\d)/, "$1-$2");
  };

  const handleCadastroSubmit = (e) => {
    e.preventDefault();
    const { nome, cpf, telefone, cep, endereco } = cadastroForm;
    if (!nome || !cpf || !telefone || !cep || !endereco) {
      mostraNotificacao("Preencha todos os campos do cadastro");
      return;
    }
    setClientes([...clientes, { ...cadastroForm, id: Date.now() }]);
    setCadastroConcluido(true);
    mostraNotificacao("Cadastro realizado com sucesso!");
    setCadastroForm({ nome: "", cpf: "", telefone: "", cep: "", endereco: "" });
    setMostraCadastro(false);
  };

  const isFavorito = (produtoId) => {
    return favoritos.some((fav) => fav.id === produtoId);
  };

  const removerDoCarrinho = (index) => {
    const novoCarrinho = carrinho.filter((_, i) => i !== index);
    setCarrinho(novoCarrinho);
    mostraNotificacao("Produto removido do carrinho");
  };

  const removerDoFavoritos = (id) => {
    const novoFavoritos = favoritos.filter((fav) => fav.id !== id);
    setFavoritos(novoFavoritos);
    mostraNotificacao("Produto removido dos favoritos");
  };

  const calcularTotal = () => {
    return carrinho.reduce((total, produto) => total + produto.preco, 0);
  };

  const finalizarCompra = () => {
    if (carrinho.length === 0) {
      mostraNotificacao("Seu carrinho está vazio!");
      return;
    }
    alert(`Compra finalizada! Total: R$ ${calcularTotal().toFixed(2)}`);
    setCarrinho([]);
    setMostraCarrinho(false);
  };

  return (
    <div className="loja-container">
      {notificacao && <div className="notificacao">{notificacao}</div>}

      <header className="loja-header">
        <div className="header-content">
          <h1>
            <svg className="header-logo" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="10" width="14" height="4" rx="2" fill="#f7f1e1" stroke="#4f2e1d" strokeWidth="1.4" />
              <rect x="17" y="10" width="4" height="4" rx="2" fill="#c48b4f" stroke="#4f2e1d" strokeWidth="1.4" />
              <path d="M6 10.5h11" stroke="#b4a58b" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M16.5 7.5c.6-.2 1.5-.6 1.5-1.8 0-1.2-.8-1.6-1.3-1.8" fill="none" stroke="#a89c95" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M18.4 7.2c.6-.2 1.1-.5 1.1-1.5 0-1-.5-1.3-1-1.5" fill="none" stroke="#a89c95" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M18.6 12.8l1.3 1.1" stroke="#d9c9b1" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
            </svg>Havana Lounge Tabacaria
          </h1>
          <p>Os melhores produtos para seus momentos especiais</p>
          <div className="header-info">
            <button
              className="carrinho-badge"
              onClick={() => setMostraCarrinho(true)}
            >
              🛒 {carrinho.length}
            </button>
            <button
              className="favoritos-badge"
              onClick={() => setMostraFavoritos(true)}
            >
              ❤️ {favoritos.length}
            </button>
            <button
              className="btn-abrir-cadastro"
              onClick={() => {
                setCadastroForm({
                  nome: "",
                  cpf: "",
                  telefone: "",
                  cep: "",
                  endereco: "",
                });
                setCadastroConcluido(false);
                setMostraCadastro(true);
              }}
            >
              Cadastro de Cliente
            </button>
            <button
              className="btn-ver-clientes"
              onClick={() => setMostraClientes(true)}
            >
              Clientes Cadastrados ({clientes.length})
            </button>
          </div>
        </div>
      </header>

      <section className="produtos-section">
        <h2 className="secao-titulo">Nossos Produtos</h2>
        <div className="produtos-grid">
          {produtos.map((produto) => (
            <div key={produto.id} className="produto-card">
              <div className="produto-imagem">
                {produto.imagem ? (
                  <img
                    src={produto.imagem}
                    alt={produto.nome}
                    className="produto-thumb"
                  />
                ) : (
                  <div className="emoji-container">{produto.emoji}</div>
                )}
                <div className="badge-preco">R$ {produto.preco.toFixed(2)}</div>
              </div>

              <div className="produto-info">
                <h3>{produto.nome}</h3>
                <p className="descricao">{produto.descricao}</p>

                <div className="produto-preco-destaque">
                  <span className="valor">R$ {produto.preco.toFixed(2)}</span>
                </div>

                <div className="produto-acoes">
                  <button
                    className="btn-carrinho"
                    onClick={() => adicionarAoCarrinho(produto)}
                  >
                    🛒 Adicionar
                  </button>
                  <button
                    className={`btn-favorito ${
                      isFavorito(produto.id) ? "ativo" : ""
                    }`}
                    onClick={() => toggleFavorito(produto)}
                  >
                    {isFavorito(produto.id) ? "❤️" : "🤍"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal do Carrinho */}
      {mostraCarrinho && (
        <div className="modal-overlay" onClick={() => setMostraCarrinho(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>🛒 Meu Carrinho</h2>
              <button
                className="btn-fechar"
                onClick={() => setMostraCarrinho(false)}
              >
                ✕
              </button>
            </div>

            {carrinho.length === 0 ? (
              <div className="modal-vazio">
                <p>Seu carrinho está vazio</p>
                <p className="subtexto">Adicione produtos para começar!</p>
              </div>
            ) : (
              <>
                <div className="modal-items">
                  {carrinho.map((produto, index) => (
                    <div key={index} className="modal-item">
                      <span className="item-emoji">{produto.emoji}</span>
                      <div className="item-info">
                        <h4>{produto.nome}</h4>
                        <p>{produto.descricao}</p>
                      </div>
                      <div className="item-preco">
                        <span>R$ {produto.preco.toFixed(2)}</span>
                      </div>
                      <button
                        className="btn-remover"
                        onClick={() => removerDoCarrinho(index)}
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>

                <div className="modal-resumo">
                  <div className="resumo-linha">
                    <span>Subtotal ({carrinho.length} itens):</span>
                    <span>R$ {calcularTotal().toFixed(2)}</span>
                  </div>
                  <div className="resumo-linha">
                    <span>Frete:</span>
                    <span>R$ 0,00 (Grátis)</span>
                  </div>
                  <div className="resumo-total">
                    <span>Total:</span>
                    <span>R$ {calcularTotal().toFixed(2)}</span>
                  </div>
                </div>

                <button className="btn-finalizar" onClick={finalizarCompra}>
                  Finalizar Compra
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Modal de Favoritos */}
      {mostraFavoritos && (
        <div
          className="modal-overlay"
          onClick={() => setMostraFavoritos(false)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>❤️ Meus Favoritos</h2>
              <button
                className="btn-fechar"
                onClick={() => setMostraFavoritos(false)}
              >
                ✕
              </button>
            </div>

            {favoritos.length === 0 ? (
              <div className="modal-vazio">
                <p>Você ainda não tem favoritos</p>
                <p className="subtexto">Marque seus produtos preferidos!</p>
              </div>
            ) : (
              <>
                <div className="modal-items">
                  {favoritos.map((produto) => (
                    <div key={produto.id} className="modal-item">
                      <span className="item-emoji">{produto.emoji}</span>
                      <div className="item-info">
                        <h4>{produto.nome}</h4>
                        <p>{produto.descricao}</p>
                      </div>
                      <div className="item-preco">
                        <span>R$ {produto.preco.toFixed(2)}</span>
                      </div>
                      <button
                        className="btn-remover-favorito-modal"
                        onClick={() => removerDoFavoritos(produto.id)}
                      >
                        🗑️ Remover
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  className="btn-adicionar-carrinho"
                  onClick={() => {
                    const novosItens = favoritos.filter(fav => !carrinho.some(p => p.id === fav.id));
                    setCarrinho([...carrinho, ...novosItens]);
                    mostraNotificacao(
                      novosItens.length > 0
                        ? `${novosItens.length} item(ns) adicionado ao carrinho!`
                        : "Todos os itens já estão no carrinho!"
                    );
                    setMostraFavoritos(false);
                  }}
                >
                  Adicionar Todos ao Carrinho
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {mostraCadastro && (
        <div className="modal-overlay" onClick={() => setMostraCadastro(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>📝 Cadastro de Cliente</h2>
              <button
                className="btn-fechar"
                onClick={() => setMostraCadastro(false)}
              >
                ✕
              </button>
            </div>

            <div className="cadastro-card">
              <h3>Preencha seus dados</h3>
              <p>Nome, CPF, telefone, CEP e endereço são obrigatórios.</p>
              <form className="cadastro-form" onSubmit={handleCadastroSubmit}>
                <input
                  type="text"
                  placeholder="Nome completo"
                  value={cadastroForm.nome}
                  onChange={(e) =>
                    setCadastroForm({ ...cadastroForm, nome: e.target.value })
                  }
                  required
                />
                <input
                  type="text"
                  placeholder="CPF"
                  value={cadastroForm.cpf}
                  onChange={(e) =>
                    setCadastroForm({
                      ...cadastroForm,
                      cpf: formatCPF(e.target.value),
                    })
                  }
                  required
                  pattern="\d{3}\.\d{3}\.\d{3}-\d{2}"
                  title="Digite um CPF válido no formato 000.000.000-00"
                />
                <input
                  type="tel"
                  placeholder="Telefone"
                  value={cadastroForm.telefone}
                  onChange={(e) =>
                    setCadastroForm({
                      ...cadastroForm,
                      telefone: formatTelefone(e.target.value),
                    })
                  }
                  required
                  pattern="\(\d{2}\) \d{4,5}-\d{4}"
                  title="Digite um telefone válido no formato (00) 00000-0000"
                />
                <input
                  type="text"
                  placeholder="CEP"
                  value={cadastroForm.cep}
                  onChange={(e) =>
                    setCadastroForm({
                      ...cadastroForm,
                      cep: formatCEP(e.target.value),
                    })
                  }
                  required
                  pattern="\d{5}-\d{3}"
                  title="Digite um CEP válido no formato 12345-678"
                />
                <input
                  type="text"
                  placeholder="Endereço completo"
                  value={cadastroForm.endereco}
                  onChange={(e) =>
                    setCadastroForm({
                      ...cadastroForm,
                      endereco: e.target.value,
                    })
                  }
                  required
                />
                <button type="submit" className="btn-cadastrar">
                  Finalizar cadastro
                </button>
                {cadastroConcluido && (
                  <p className="cadastro-sucesso">
                    Cadastro realizado! Agora você pode continuar comprando.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Clientes Cadastrados */}
      {mostraClientes && (
        <div className="modal-overlay" onClick={() => setMostraClientes(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>👥 Clientes Cadastrados</h2>
              <button
                className="btn-fechar"
                onClick={() => setMostraClientes(false)}
              >
                ✕
              </button>
            </div>

            {clientes.length === 0 ? (
              <div className="modal-vazio">
                <p>Nenhum cliente cadastrado ainda</p>
                <p className="subtexto">Cadastre seus primeiros clientes!</p>
              </div>
            ) : (
              <div className="clientes-lista">
                {clientes.map((cliente) => (
                  <div key={cliente.id} className="cliente-card">
                    {editClienteId === cliente.id ? (
                      <form
                        className="cliente-edicao-form"
                        onSubmit={salvarEdicaoCliente}
                      >
                        <input
                          type="text"
                          value={clienteEditForm.nome}
                          onChange={(e) =>
                            setClienteEditForm({
                              ...clienteEditForm,
                              nome: e.target.value,
                            })
                          }
                          required
                          placeholder="Nome"
                        />
                        <input
                          type="text"
                          value={clienteEditForm.cpf}
                          onChange={(e) =>
                            setClienteEditForm({
                              ...clienteEditForm,
                              cpf: formatCPF(e.target.value),
                            })
                          }
                          required
                          placeholder="CPF"
                          pattern="\d{3}\.\d{3}\.\d{3}-\d{2}"
                        />
                        <input
                          type="tel"
                          value={clienteEditForm.telefone}
                          onChange={(e) =>
                            setClienteEditForm({
                              ...clienteEditForm,
                              telefone: formatTelefone(e.target.value),
                            })
                          }
                          required
                          placeholder="Telefone"
                          pattern="\(\d{2}\) \d{4,5}-\d{4}"
                        />
                        <input
                          type="text"
                          value={clienteEditForm.cep}
                          onChange={(e) =>
                            setClienteEditForm({
                              ...clienteEditForm,
                              cep: formatCEP(e.target.value),
                            })
                          }
                          required
                          placeholder="CEP"
                          pattern="\d{5}-\d{3}"
                        />
                        <input
                          type="text"
                          value={clienteEditForm.endereco}
                          onChange={(e) =>
                            setClienteEditForm({
                              ...clienteEditForm,
                              endereco: e.target.value,
                            })
                          }
                          required
                          placeholder="Endereço"
                        />
                        <div className="cliente-acoes">
                          <button type="submit" className="btn-salvar-cliente">
                            Salvar
                          </button>
                          <button
                            type="button"
                            className="btn-cancelar-cliente"
                            onClick={cancelarEdicaoCliente}
                          >
                            Cancelar
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="cliente-info">
                          <h4>{cliente.nome}</h4>
                          <p><strong>CPF:</strong> {cliente.cpf}</p>
                          <p><strong>Telefone:</strong> {cliente.telefone}</p>
                          <p><strong>CEP:</strong> {cliente.cep}</p>
                          <p><strong>Endereço:</strong> {cliente.endereco}</p>
                        </div>
                        <div className="cliente-acoes">
                          <button
                            type="button"
                            className="btn-editar-cliente"
                            onClick={() => iniciarEdicaoCliente(cliente)}
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            className="btn-excluir-cliente"
                            onClick={() => excluirCliente(cliente.id)}
                          >
                            Excluir
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="loja-footer">
        <p>© 2026 Havana Lounge Tabacaria - Qualidade e Tradição</p>
      </footer>
    </div>
  );
};

export default Loja;

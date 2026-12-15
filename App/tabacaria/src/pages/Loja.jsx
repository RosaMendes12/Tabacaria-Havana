import { useEffect, useRef, useState } from "react";

import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import ProdutoCard from "../components/ProdutoCard";
import CadastroCliente from "../components/CadastroCliente";
import ClientesLista from "../components/ClientesLista";
import Carrinho from "../components/Carrinho";

import produtos from "../data/produtos";

import {
  carregarCarrinho,
  salvarCarrinho,
} from "../utils/carrinhoStorage";

import "./Loja.css";

const Loja = () => {
  const [notificacao, setNotificacao] = useState("");
  const notificacaoTimer = useRef(null);

  // Estados do carrinho demonstrativo
  const [carrinho, setCarrinho] = useState(
    () => carregarCarrinho(produtos)
  );

  const [mostraCarrinho, setMostraCarrinho] = useState(false);

  // Estados dos modais de clientes
  const [mostraCadastro, setMostraCadastro] = useState(false);
  const [mostraClientes, setMostraClientes] = useState(false);

  const [cadastroForm, setCadastroForm] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    cep: "",
    endereco: "",
  });

  const [clientes, setClientes] = useState([]);

  const [editClienteId, setEditClienteId] = useState(null);

  const [clienteEditForm, setClienteEditForm] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    cep: "",
    endereco: "",
  });

  // Limpar temporizador das notificações
  useEffect(() => {
    return () => clearTimeout(notificacaoTimer.current);
  }, []);

  // ========================================
  // PERSISTÊNCIA DO CARRINHO
  // ========================================

  // Salvar automaticamente quando o carrinho mudar
  useEffect(() => {
    salvarCarrinho(carrinho);
  }, [carrinho]);

  // Notificações
  const mostraNotificacao = (mensagem) => {
    setNotificacao(mensagem);

    clearTimeout(notificacaoTimer.current);

    notificacaoTimer.current = setTimeout(
      () => setNotificacao(""),
      2000
    );
  };

  // ========================================
  // CARRINHO DEMONSTRATIVO
  // ========================================

  // Adicionar produto
  const adicionarAoCarrinho = (produto) => {
    setCarrinho((carrinhoAtual) => {
      const produtoExistente = carrinhoAtual.find(
        (item) => item.id === produto.id
      );

      if (produtoExistente) {
        return carrinhoAtual.map((item) =>
          item.id === produto.id
            ? {
                ...item,
                quantidade: item.quantidade + 1,
              }
            : item
        );
      }

      return [
        ...carrinhoAtual,
        {
          ...produto,
          quantidade: 1,
        },
      ];
    });

    mostraNotificacao(
      `${produto.nome} adicionado ao carrinho!`
    );
  };

  // Aumentar quantidade
  const aumentarQuantidade = (id) => {
    setCarrinho((carrinhoAtual) =>
      carrinhoAtual.map((item) =>
        item.id === id
          ? {
              ...item,
              quantidade: item.quantidade + 1,
            }
          : item
      )
    );
  };

  // Diminuir quantidade
  const diminuirQuantidade = (id) => {
    setCarrinho((carrinhoAtual) =>
      carrinhoAtual.map((item) =>
        item.id === id
          ? {
              ...item,
              quantidade: Math.max(
                1,
                item.quantidade - 1
              ),
            }
          : item
      )
    );
  };

  // Remover produto
  const removerDoCarrinho = (id) => {
    setCarrinho((carrinhoAtual) =>
      carrinhoAtual.filter((item) => item.id !== id)
    );

    mostraNotificacao("Produto removido do carrinho!");
  };

  // Limpar carrinho
  const limparCarrinho = () => {
    setCarrinho([]);

    mostraNotificacao("Carrinho esvaziado!");
  };

  // Total de unidades adicionadas
  const totalItensCarrinho = carrinho.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  // ========================================
  // GERENCIAMENTO DE CLIENTES
  // ========================================

  // Iniciar edição do cliente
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

  // Cancelar edição do cliente
  const cancelarEdicaoCliente = () => {
    setEditClienteId(null);

    setClienteEditForm({
      nome: "",
      cpf: "",
      telefone: "",
      cep: "",
      endereco: "",
    });
  };

  // Salvar edição do cliente
  const salvarEdicaoCliente = (e) => {
    e.preventDefault();

    const { nome, cpf, telefone, cep, endereco } =
      clienteEditForm;

    if (!nome || !cpf || !telefone || !cep || !endereco) {
      mostraNotificacao(
        "Preencha todos os campos para editar o cliente"
      );

      return;
    }

    setClientes((prevClientes) =>
      prevClientes.map((cliente) =>
        cliente.id === editClienteId
          ? { ...cliente, ...clienteEditForm }
          : cliente
      )
    );

    cancelarEdicaoCliente();

    mostraNotificacao("Cliente atualizado com sucesso!");
  };

  // Excluir cliente
  const excluirCliente = (id) => {
    setClientes((prevClientes) =>
      prevClientes.filter((cliente) => cliente.id !== id)
    );

    if (editClienteId === id) {
      cancelarEdicaoCliente();
    }

    mostraNotificacao("Cliente excluído com sucesso");
  };

  // Cadastrar cliente
  const handleCadastroSubmit = (e) => {
    e.preventDefault();

    const { nome, cpf, telefone, cep, endereco } =
      cadastroForm;

    if (!nome || !cpf || !telefone || !cep || !endereco) {
      mostraNotificacao(
        "Preencha todos os campos do cadastro"
      );

      return;
    }

    setClientes((prevClientes) => [
      ...prevClientes,
      {
        ...cadastroForm,
        id: Date.now(),
      },
    ]);

    mostraNotificacao("Cadastro realizado com sucesso!");

    setCadastroForm({
      nome: "",
      cpf: "",
      telefone: "",
      cep: "",
      endereco: "",
    });

    setMostraCadastro(false);
  };

  // ========================================
  // INTERFACE
  // ========================================

  return (
    <div className="loja-container" id="inicio">

      {/* Notificações */}

      {notificacao && (
        <div className="notificacao" role="status">
          {notificacao}
        </div>
      )}

      {/* Barra de navegação */}

      <Navbar
        totalClientes={clientes.length}
        totalItensCarrinho={totalItensCarrinho}
        onAbrirCarrinho={() => setMostraCarrinho(true)}
        onAbrirCadastro={() => {
          setCadastroForm({
            nome: "",
            cpf: "",
            telefone: "",
            cep: "",
            endereco: "",
          });

          setMostraCadastro(true);
        }}
        onAbrirClientes={() => setMostraClientes(true)}
      />

      {/* Apresentação da loja */}

      <Hero />

      {/* Catálogo de produtos */}

      <section className="produtos-section" id="produtos">

        <h2 className="secao-titulo">
          Catálogo demonstrativo
        </h2>

        <p className="secao-descricao">
          Conheça a interface de gerenciamento de produtos.
        </p>

        <div className="produtos-grid">
          {produtos.map((produto) => (
            <ProdutoCard
              key={produto.id}
              produto={produto}
              onAdicionar={adicionarAoCarrinho}
            />
          ))}
        </div>

      </section>

      {/* Modal do carrinho */}

      <Carrinho
        aberto={mostraCarrinho}
        onClose={() => setMostraCarrinho(false)}
        itens={carrinho}
        onAumentar={aumentarQuantidade}
        onDiminuir={diminuirQuantidade}
        onRemover={removerDoCarrinho}
        onLimpar={limparCarrinho}
      />

      {/* Modal de cadastro de clientes */}

      <CadastroCliente
        aberto={mostraCadastro}
        onClose={() => setMostraCadastro(false)}
        formulario={cadastroForm}
        setFormulario={setCadastroForm}
        onSubmit={handleCadastroSubmit}
      />

      {/* Modal de gerenciamento de clientes */}

      <ClientesLista
        aberto={mostraClientes}
        onClose={() => {
          cancelarEdicaoCliente();
          setMostraClientes(false);
        }}
        clientes={clientes}
        editClienteId={editClienteId}
        clienteEditForm={clienteEditForm}
        setClienteEditForm={setClienteEditForm}
        iniciarEdicaoCliente={iniciarEdicaoCliente}
        salvarEdicaoCliente={salvarEdicaoCliente}
        cancelarEdicaoCliente={cancelarEdicaoCliente}
        excluirCliente={excluirCliente}
      />

      {/* Rodapé */}

      <footer className="loja-footer">
        <p>
          © {new Date().getFullYear()} Havana Lounge |
          Projeto acadêmico Full Stack
        </p>
      </footer>

    </div>
  );
};

export default Loja;

import { useEffect, useRef, useState } from "react";

import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import ProdutoCard from "../components/ProdutoCard";
import CadastroCliente from "../components/CadastroCliente";
import ClientesLista from "../components/ClientesLista";

import produtos from "../data/produtos";

import "./Loja.css";

const Loja = () => {
  const [notificacao, setNotificacao] = useState("");
  const notificacaoTimer = useRef(null);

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

  useEffect(() => {
    return () => clearTimeout(notificacaoTimer.current);
  }, []);

  const mostraNotificacao = (mensagem) => {
    setNotificacao(mensagem);

    clearTimeout(notificacaoTimer.current);

    notificacaoTimer.current = setTimeout(
      () => setNotificacao(""),
      2000
    );
  };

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

  const excluirCliente = (id) => {
    setClientes((prevClientes) =>
      prevClientes.filter((cliente) => cliente.id !== id)
    );

    if (editClienteId === id) {
      cancelarEdicaoCliente();
    }

    mostraNotificacao("Cliente excluído com sucesso");
  };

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

  return (
    <div className="loja-container" id="inicio">

      {notificacao && (
        <div className="notificacao" role="status">
          {notificacao}
        </div>
      )}

      <Navbar
        totalClientes={clientes.length}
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

      <Hero />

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
            />
          ))}
        </div>

      </section>

      <CadastroCliente
        aberto={mostraCadastro}
        onClose={() => setMostraCadastro(false)}
        formulario={cadastroForm}
        setFormulario={setCadastroForm}
        onSubmit={handleCadastroSubmit}
      />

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

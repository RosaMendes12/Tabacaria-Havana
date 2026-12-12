import { useState } from "react";
import ExcluirCliente from "../../components/admin/ExcluirCliente";

import {
  Users,
  UserCheck,
  UserRound,
  ClipboardList,
  Search,
  SlidersHorizontal,
  Filter,
  X,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

import StatCard from "../../components/admin/StatCard";

import CadastroCliente from "../../components/CadastroCliente";

import clientesIniciais from "../../data/clientes";

import { somenteNumeros, validarCPF, validarTelefone, validarCEP } from "../../utils/validadores";

import "./GerenciarClientes.css";

// Estado inicial do formulário

const formularioInicial = {
  nome: "",
  cpf: "",
  telefone: "",
  cep: "",
  endereco: "",
  status: "Ativo",
};

function GerenciarClientes() {

  // Estados dos clientes

  const [clientes, setClientes] =
    useState(clientesIniciais);

  // Estados do cadastro

  const [modalCadastroAberto, setModalCadastroAberto] =
    useState(false);

  const [formulario, setFormulario] =
    useState({ ...formularioInicial });

  const [erro, setErro] = useState("");

  const [notificacao, setNotificacao] = useState("");

  // Estados da edição

  const [clienteEdicaoId, setClienteEdicaoId] =
    useState(null);

  const modoEdicao = clienteEdicaoId !== null;

  // Estado da exclusão de clientes
  const [clienteExclusao, setClienteExclusao] = useState(null);

  // Estados da pesquisa e dos filtros

  const [pesquisa, setPesquisa] = useState("");

  const [filtroStatus, setFiltroStatus] =
    useState("todos");

  const [ordenacao, setOrdenacao] =
    useState("padrao");

  // Total de clientes ativos

  const clientesAtivos = clientes.filter(
    (cliente) => cliente.status === "Ativo"
  ).length;

  // Normaliza o texto para facilitar a pesquisa

  const normalizarTexto = (texto) => {
    return String(texto ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  };

  const termoPesquisa = normalizarTexto(pesquisa);

  const termoNumerico = somenteNumeros(pesquisa);

  // Filtra os clientes

  const clientesFiltrados = clientes.filter(
    (cliente) => {

      const correspondeTexto =
        normalizarTexto(cliente.nome)
          .includes(termoPesquisa) ||

        normalizarTexto(cliente.cpf)
          .includes(termoPesquisa) ||

        normalizarTexto(cliente.telefone)
          .includes(termoPesquisa) ||

        normalizarTexto(cliente.id)
          .includes(termoPesquisa);

      const correspondeNumero =
        termoNumerico !== "" &&
        /^[\d\s().-]+$/.test(pesquisa.trim()) &&
        (
          somenteNumeros(cliente.cpf)
            .includes(termoNumerico) ||

          somenteNumeros(cliente.telefone)
            .includes(termoNumerico)
        );

      const correspondeStatus =
        filtroStatus === "todos" ||
        cliente.status === filtroStatus;

      return (
        (correspondeTexto || correspondeNumero) &&
        correspondeStatus
      );

    }
  );

  // Ordena os clientes

  const clientesOrdenados = [...clientesFiltrados].sort(
    (a, b) => {

      switch (ordenacao) {

        case "nome-az":
          return a.nome.localeCompare(b.nome, "pt-BR");

        case "nome-za":
          return b.nome.localeCompare(a.nome, "pt-BR");

        default:
          return 0;

      }

    }
  );

  // Limpa todos os filtros

  const limparFiltros = () => {
    setPesquisa("");
    setFiltroStatus("todos");
    setOrdenacao("padrao");
  };

  // Abre o modal de cadastro

  const abrirCadastro = () => {

    setClienteEdicaoId(null);

    setFormulario({ ...formularioInicial });

    setErro("");

    setNotificacao("");

    setModalCadastroAberto(true);
  };

  // Abre o modal de edição

  const abrirEdicao = (cliente) => {

    setClienteEdicaoId(cliente.id);

    setFormulario({
      nome: cliente.nome,
      cpf: cliente.cpf,
      telefone: cliente.telefone,
      cep: cliente.cep,
      endereco: cliente.endereco,
      status: cliente.status,
    });

    setErro("");

    setNotificacao("");

    setModalCadastroAberto(true);
  };

  // Fecha o modal

  const fecharCadastro = () => {

    setModalCadastroAberto(false);

    setClienteEdicaoId(null);

    setFormulario({ ...formularioInicial });

    setErro("");
  };

  // Cadastra ou atualiza um cliente

  const salvarCliente = (e) => {

    e.preventDefault();

    setErro("");

    const nome = formulario.nome.trim();

    const cpf = formulario.cpf.trim();

    const telefone = formulario.telefone.trim();

    const cep = formulario.cep.trim();

    const endereco = formulario.endereco.trim();

    const status = formulario.status;

    // Validação dos campos obrigatórios

    if (!nome || !cpf || !telefone || !cep || !endereco) {

      setErro("Preencha todos os campos obrigatórios.");

      return;
    }

    // Validação do nome
    if (nome.length < 3) {
      setErro("Informe um nome com pelo menos 3 caracteres.");
      return;
    }

    // Validação do CPF
    if (!validarCPF(cpf)) {
      setErro("Informe um CPF válido, incluindo os dígitos verificadores.");
      return;
    }

    // Validação do telefone
    if (!validarTelefone(telefone)) {
      setErro("Informe um telefone válido com DDD.");
      return;
    }

    // Validação do CEP
    if (!validarCEP(cep)) {
      setErro("Informe um CEP válido com 8 dígitos.");
      return;
    }

    // Validação do status

    if (!["Ativo", "Inativo"].includes(status)) {

      setErro("Informe um status válido.");

      return;
    }

    // Verifica se o CPF já está cadastrado

    const cpfExistente = clientes.some(
      (cliente) =>
        somenteNumeros(cliente.cpf) ===
          somenteNumeros(cpf) &&
        cliente.id !== clienteEdicaoId
    );

    if (cpfExistente) {

      setErro(
        "Já existe um cliente cadastrado com este CPF."
      );

      return;
    }

    // Dados do cliente

    const dadosCliente = {
      nome,
      cpf,
      telefone,
      cep,
      endereco,
      status,
    };

    // Atualiza um cliente existente

    if (modoEdicao) {

      setClientes((anteriores) =>
        anteriores.map((cliente) =>
          cliente.id === clienteEdicaoId
            ? {
                ...cliente,
                ...dadosCliente,
              }
            : cliente
        )
      );

      setNotificacao(
        "Cliente atualizado com sucesso!"
      );

    } else {

      // Cria um novo cliente

      const novoCliente = {
        id: crypto.randomUUID(),
        ...dadosCliente,
        status: "Ativo",
      };

      setClientes((anteriores) => [
        ...anteriores,
        novoCliente,
      ]);

      setNotificacao(
        "Cliente cadastrado com sucesso!"
      );

    }

    limparFiltros();

    fecharCadastro();
  };

  // Abre o modal de exclusão
  const abrirExclusao = (cliente) => {
    setClienteExclusao(cliente);
    setNotificacao("");
  };

  // Fecha o modal de exclusão
  const fecharExclusao = () => {
    setClienteExclusao(null);
  };

  // Confirma a exclusão do cliente
  const confirmarExclusao = () => {
    if (!clienteExclusao) return;

    const clienteId = clienteExclusao.id;

    setClientes((anteriores) =>
      anteriores.filter((cliente) => cliente.id !== clienteId)
    );

    fecharExclusao();
    setNotificacao("Cliente excluído com sucesso!");
  };

  return (

    <section className="gerenciar-clientes">

      {/* Notificação */}

      {notificacao && (

        <div
          className="gc-notificacao"
          role="status"
        >

          <span>{notificacao}</span>

          <button
            type="button"
            aria-label="Fechar notificação"
            onClick={() => setNotificacao("")}
          >

            <X size={18} aria-hidden="true" />

          </button>

        </div>

      )}

      {/* Apresentação da página */}

      <div className="gc-apresentacao">

        <div>

          <h2>Gerenciamento de clientes</h2>

          <p>
            Consulte os registros demonstrativos
            cadastrados no sistema.
          </p>

        </div>

        <div className="gc-apresentacao-acoes">

          <span className="gc-demo">
            Ambiente demonstrativo
          </span>

          <button
            type="button"
            className="gc-btn-novo"
            onClick={abrirCadastro}
          >

            <Plus size={19} aria-hidden="true" />

            Novo cliente

          </button>

        </div>

      </div>

      {/* Indicadores */}

      <div className="gc-indicadores">

        <StatCard
          titulo="Total de clientes"
          valor={clientes.length}
          descricao="Clientes cadastrados"
          icone={Users}
          variante="gold"
        />

        <StatCard
          titulo="Clientes ativos"
          valor={clientesAtivos}
          descricao="Registros ativos"
          icone={UserCheck}
          variante="green"
        />

        <StatCard
          titulo="Resultados da pesquisa"
          valor={clientesOrdenados.length}
          descricao="Clientes encontrados"
          icone={Search}
          variante="blue"
        />

      </div>

      {/* Painel de clientes */}

      <article className="gc-painel">

        <div className="gc-painel-header">

          <div className="gc-painel-titulo">

            <ClipboardList
              size={24}
              aria-hidden="true"
            />

            <div>

              <h3>Clientes cadastrados</h3>

              <p>
                Relação de clientes do sistema
              </p>

            </div>

          </div>

          <span className="gc-contador">
            {clientesOrdenados.length} registros
          </span>

        </div>

        {/* Pesquisa e filtros */}

        <div className="gc-filtros">

          {/* Campo de pesquisa */}

          <div className="gc-pesquisa">

            <Search
              size={19}
              aria-hidden="true"
            />

            <input
              type="search"
              placeholder="Pesquisar nome, CPF, telefone ou código..."
              aria-label="Pesquisar clientes"
              value={pesquisa}
              onChange={(e) =>
                setPesquisa(e.target.value)
              }
            />

          </div>

          {/* Filtro por status */}

          <div className="gc-filtro-status">

            <Filter
              size={18}
              aria-hidden="true"
            />

            <select
              aria-label="Filtrar por status"
              value={filtroStatus}
              onChange={(e) =>
                setFiltroStatus(e.target.value)
              }
            >

              <option value="todos">
                Todos os status
              </option>

              <option value="Ativo">
                Ativos
              </option>

              <option value="Inativo">
                Inativos
              </option>

            </select>

          </div>

          {/* Ordenação */}

          <div className="gc-ordenacao">

            <SlidersHorizontal
              size={18}
              aria-hidden="true"
            />

            <select
              aria-label="Ordenar clientes"
              value={ordenacao}
              onChange={(e) =>
                setOrdenacao(e.target.value)
              }
            >

              <option value="padrao">
                Ordenação padrão
              </option>

              <option value="nome-az">
                Nome: A-Z
              </option>

              <option value="nome-za">
                Nome: Z-A
              </option>

            </select>

          </div>

          {/* Botão limpar filtros */}

          <button
            type="button"
            className="gc-limpar-filtros"
            onClick={limparFiltros}
            disabled={
              pesquisa === "" &&
              filtroStatus === "todos" &&
              ordenacao === "padrao"
            }
          >

            <X size={17} aria-hidden="true" />

            Limpar filtros

          </button>

        </div>

        {/* Tabela de clientes */}

        <div className="gc-tabela-container">

          <table className="gc-tabela">

            <thead>

              <tr>
                <th scope="col">Cliente</th>
                <th scope="col">CPF</th>
                <th scope="col">Telefone</th>
                <th scope="col">CEP</th>
                <th scope="col">Endereço</th>
                <th scope="col">Status</th>
                <th scope="col">Ações</th>
              </tr>

            </thead>

            <tbody>

              {clientesOrdenados.length === 0 ? (

                <tr>

                  <td
                    colSpan={7}
                    className="gc-sem-registros"
                  >

                    Nenhum cliente encontrado.

                  </td>

                </tr>

              ) : (

                clientesOrdenados.map((cliente) => (

                  <tr key={cliente.id}>

                    {/* Informações do cliente */}

                    <td>

                      <div className="gc-cliente-info">

                        <div className="gc-cliente-icone">

                          <UserRound
                            size={21}
                            aria-hidden="true"
                          />

                        </div>

                        <div>

                          <strong>
                            {cliente.nome}
                          </strong>

                          <span>
                            Código: {cliente.id}
                          </span>

                        </div>

                      </div>

                    </td>

                    {/* CPF */}

                    <td>
                      {cliente.cpf}
                    </td>

                    {/* Telefone */}

                    <td>
                      {cliente.telefone}
                    </td>

                    {/* CEP */}

                    <td>
                      {cliente.cep}
                    </td>

                    {/* Endereço */}

                    <td className="gc-endereco">

                      {cliente.endereco}

                    </td>

                    {/* Status */}

                    <td>

                      <span
                        className={`gc-status ${
                          cliente.status === "Ativo"
                            ? "gc-status-ativo"
                            : "gc-status-inativo"
                        }`}
                      >

                        {cliente.status}

                      </span>

                    </td>

                    {/* Ações */}

                    <td>

                      <div className="gc-acoes">

                        <button
                          type="button"
                          className="gc-btn-editar"
                          onClick={() =>
                            abrirEdicao(cliente)
                          }
                          aria-label={`Editar ${cliente.nome}`}
                          title="Editar cliente"
                        >

                          <Pencil
                            size={16}
                            aria-hidden="true"
                          />

                          <span>Editar</span>

                        </button>

                        <button
                          type="button"
                          className="gc-btn-excluir"
                          onClick={() => abrirExclusao(cliente)}
                          aria-label={`Excluir ${cliente.nome}`}
                          title="Excluir cliente"
                        >
                          <Trash2 size={16} aria-hidden="true" />
                          <span>Excluir</span>
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

        {/* Rodapé da tabela */}

        <div
          className="gc-painel-footer"
          role="status"
        >

          Exibindo {clientesOrdenados.length} de{" "}
          {clientes.length} clientes.

        </div>

      </article>

      {/* Modal de cadastro e edição */}

      <CadastroCliente
        aberto={modalCadastroAberto}
        onClose={fecharCadastro}
        formulario={formulario}
        setFormulario={setFormulario}
        onSubmit={salvarCliente}
        erro={erro}
        modoEdicao={modoEdicao}
      />

      {/* Modal de exclusão */}
      <ExcluirCliente
        aberto={clienteExclusao !== null}
        cliente={clienteExclusao}
        onClose={fecharExclusao}
        onConfirmar={confirmarExclusao}
      />

    </section>

  );
}

export default GerenciarClientes;
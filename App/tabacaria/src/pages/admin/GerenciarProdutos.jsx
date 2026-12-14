import { useState } from "react";
import ExcluirProduto from "../../components/admin/ExcluirProduto";

import {
  Package,
  ClipboardList,
  Search,
  X,
  SlidersHorizontal,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

import StatCard from "../../components/admin/StatCard";
import CadastroProduto from "../../components/admin/CadastroProduto";

import produtosIniciais from "../../data/produtos";

import { formatMoeda } from "../../utils/formatadores";

import "./GerenciarProdutos.css";

// Estado inicial do formulário

const formularioInicial = {
  nome: "",
  descricao: "",
  preco: "",
  estoque: "",
};

function GerenciarProdutos() {

  // Estados dos produtos

  const [produtos, setProdutos] = useState(
    () => produtosIniciais.map((produto) => ({
      ...produto,
      estoque: produto.estoque ?? 0,
    }))
  );

  // Estados do cadastro

  const [modalCadastroAberto, setModalCadastroAberto] =
    useState(false);

  const [formulario, setFormulario] =
    useState({ ...formularioInicial });

  const [erro, setErro] = useState("");

  const [notificacao, setNotificacao] = useState("");

  // Estados de edição e exclusão
  const [produtoEdicaoId, setProdutoEdicaoId] = useState(null);
  const [produtoExclusao, setProdutoExclusao] = useState(null);
  const modoEdicao = produtoEdicaoId !== null;

  // Estados da pesquisa e ordenação

  const [pesquisa, setPesquisa] = useState("");
  const [ordenacao, setOrdenacao] = useState("padrao");

  // Normaliza o texto para facilitar a pesquisa

  const normalizarTexto = (texto) => {
    return String(texto ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  };

  const termoPesquisa = normalizarTexto(pesquisa);

  // Filtra os produtos

  const produtosFiltrados = produtos.filter((produto) => {
    return (
      normalizarTexto(produto.nome).includes(termoPesquisa) ||
      normalizarTexto(produto.descricao).includes(termoPesquisa) ||
      normalizarTexto(produto.id).includes(termoPesquisa)
    );
  });

  // Ordena os resultados

  const produtosOrdenados = [...produtosFiltrados].sort(
    (a, b) => {
      switch (ordenacao) {

        case "nome-az":
          return a.nome.localeCompare(b.nome, "pt-BR");

        case "nome-za":
          return b.nome.localeCompare(a.nome, "pt-BR");

        case "menor-valor":
          return Number(a.preco) - Number(b.preco);

        case "maior-valor":
          return Number(b.preco) - Number(a.preco);

        default:
          return 0;
      }
    }
  );

  // Limpa os filtros

  const limparFiltros = () => {
    setPesquisa("");
    setOrdenacao("padrao");
  };

  // Abre o modal de cadastro

  const abrirCadastro = () => {
    setProdutoEdicaoId(null);
    setFormulario({ ...formularioInicial });
    setErro("");
    setNotificacao("");
    setModalCadastroAberto(true);
  };

  // Abre o modal de edição
  const abrirEdicao = (produto) => {
    setProdutoEdicaoId(produto.id);
    setFormulario({
      nome: produto.nome,
      descricao: produto.descricao ?? "",
      preco: String(produto.preco),
      estoque: String(produto.estoque ?? 0),
    });
    setErro("");
    setNotificacao("");
    setModalCadastroAberto(true);
  };

  // Fecha o modal de cadastro ou edição

  const fecharCadastro = () => {
    setModalCadastroAberto(false);
    setProdutoEdicaoId(null);
    setFormulario({ ...formularioInicial });
    setErro("");
  };

  // Cadastra ou atualiza um produto demonstrativo

  const salvarProduto = (e) => {
    e.preventDefault();

    const nome = formulario.nome.trim();
    const descricao = formulario.descricao.trim();
    const preco = Number(formulario.preco);
    const estoque = Number(formulario.estoque);

    setErro("");

    // Validação dos campos obrigatórios

    if (
      !nome ||
      !descricao ||
      String(formulario.preco).trim() === "" ||
      String(formulario.estoque).trim() === ""
    ) {
      setErro("Preencha todos os campos obrigatórios.");
      return;
    }

    // Validação do preço

    if (!Number.isFinite(preco) || preco <= 0) {
      setErro("Informe um valor válido para o produto.");
      return;
    }

    // Validação do estoque

    if (!Number.isSafeInteger(estoque) || estoque < 0) {
      setErro(
        "Informe uma quantidade inteira e não negativa."
      );
      return;
    }

    const dadosProduto = { nome, descricao, preco, estoque };

    if (modoEdicao) {
      setProdutos((anteriores) =>
        anteriores.map((produto) =>
          produto.id === produtoEdicaoId
            ? { ...produto, ...dadosProduto }
            : produto
        )
      );
      setNotificacao("Produto atualizado com sucesso!");
    } else {
      const novoProduto = {
        id: crypto.randomUUID(),
        ...dadosProduto,
      };
      setProdutos((anteriores) => [...anteriores, novoProduto]);
      setNotificacao("Produto cadastrado com sucesso!");
    }

    limparFiltros();
    fecharCadastro();
  };

  // Abre o modal de exclusão
  const abrirExclusao = (produto) => {
    setProdutoExclusao(produto);
    setNotificacao("");
  };

  // Fecha o modal de exclusão
  const fecharExclusao = () => {
    setProdutoExclusao(null);
  };

  // Confirma a exclusão
  const confirmarExclusao = () => {
    if (!produtoExclusao) return;

    const produtoId = produtoExclusao.id;
    setProdutos((anteriores) =>
      anteriores.filter((produto) => produto.id !== produtoId)
    );
    fecharExclusao();
    setNotificacao("Produto excluído com sucesso!");
  };

  return (
    <section className="gerenciar-produtos">

      {/* Notificação */}

      {notificacao && (

        <div className="gp-notificacao" role="status">

          <span>{notificacao}</span>

          <button
            type="button"
            className="btn btn-ghost btn-icon btn-sm"
            aria-label="Fechar notificação"
            onClick={() => setNotificacao("")}
          >

            <X size={18} aria-hidden="true" />

          </button>

        </div>

      )}

      {/* Apresentação da página */}

      <div className="gp-apresentacao">

        <div>

          <h2>Gerenciamento de produtos</h2>

          <p>
            Consulte os registros demonstrativos
            cadastrados no sistema.
          </p>

        </div>

        <div className="gp-apresentacao-acoes">

          <span className="gp-demo">
            Ambiente demonstrativo
          </span>

          <button
            type="button"
            className="btn btn-primary"
            onClick={abrirCadastro}
          >

            <Plus size={19} aria-hidden="true" />

            Novo produto

          </button>

        </div>

      </div>

      {/* Indicadores */}

      <div className="gp-indicadores">

        <StatCard
          titulo="Total de produtos"
          valor={produtos.length}
          descricao="Produtos cadastrados"
          icone={Package}
          variante="gold"
        />

        <StatCard
          titulo="Resultados da pesquisa"
          valor={produtosOrdenados.length}
          descricao="Produtos encontrados"
          icone={Search}
          variante="blue"
        />

      </div>

      {/* Painel de produtos */}

      <article className="gp-painel">

        <div className="gp-painel-header">

          <div className="gp-painel-titulo">

            <ClipboardList
              size={24}
              aria-hidden="true"
            />

            <div>

              <h3>Produtos cadastrados</h3>

              <p>
                Relação de produtos do sistema
              </p>

            </div>

          </div>

          <span className="gp-contador">
            {produtosOrdenados.length} registros
          </span>

        </div>

        {/* Pesquisa e filtros */}

        <div className="gp-filtros">

          {/* Campo de pesquisa */}

          <div className="gp-pesquisa">

            <Search
              size={19}
              aria-hidden="true"
            />

            <input
              type="search"
              placeholder="Pesquisar por nome, descrição ou código..."
              aria-label="Pesquisar produtos"
              value={pesquisa}
              onChange={(e) => setPesquisa(e.target.value)}
            />

          </div>

          {/* Ordenação */}

          <div className="gp-ordenacao">

            <SlidersHorizontal
              size={18}
              aria-hidden="true"
            />

            <select
              aria-label="Ordenar produtos"
              value={ordenacao}
              onChange={(e) => setOrdenacao(e.target.value)}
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

              <option value="menor-valor">
                Menor valor
              </option>

              <option value="maior-valor">
                Maior valor
              </option>

            </select>

          </div>

          {/* Botão limpar filtros */}

          <button
            type="button"
            className="btn btn-secondary gp-limpar-filtros"
            onClick={limparFiltros}
            disabled={
              pesquisa === "" && ordenacao === "padrao"
            }
          >

            <X
              size={17}
              aria-hidden="true"
            />

            Limpar filtros

          </button>

        </div>

        {/* Tabela */}

        <div className="gp-tabela-container">

          <table className="gp-tabela">

            <thead>

              <tr>
                <th scope="col">Produto</th>
                <th scope="col">Descrição</th>
                <th scope="col">Valor</th>
                <th scope="col">Estoque</th>
                <th scope="col">Tipo</th>
                <th scope="col">Ações</th>
              </tr>

            </thead>

            <tbody>

              {produtosOrdenados.length === 0 ? (

                <tr>

                  <td
                    colSpan={6}
                    className="gp-sem-registros"
                  >
                    Nenhum produto encontrado.
                  </td>

                </tr>

              ) : (

                produtosOrdenados.map((produto) => (

                  <tr key={produto.id}>

                    {/* Informações do produto */}

                    <td>

                      <div className="gp-produto-info">

                        <div className="gp-produto-icone">

                          <Package
                            size={21}
                            aria-hidden="true"
                          />

                        </div>

                        <div>

                          <strong>
                            {produto.nome}
                          </strong>

                          <span>
                            Código: {produto.id}
                          </span>

                        </div>

                      </div>

                    </td>

                    {/* Descrição */}

                    <td className="gp-descricao">
                      {produto.descricao}
                    </td>

                    {/* Valor */}

                    <td className="gp-valor">
                      {formatMoeda(produto.preco)}
                    </td>

                    {/* Estoque */}

                    <td>
                      {produto.estoque} un.
                    </td>

                    {/* Tipo */}

                    <td>

                      <span className="gp-status">
                        Demonstração
                      </span>

                    </td>

                    {/* Ações */}
                    <td>
                      <div className="gp-acoes">
                        <button
                          type="button"
                          className="btn btn-edit btn-sm"
                          onClick={() => abrirEdicao(produto)}
                          aria-label={`Editar ${produto.nome}`}
                          title="Editar produto"
                        >
                          <Pencil size={16} aria-hidden="true" />
                          <span>Editar</span>
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => abrirExclusao(produto)}
                          aria-label={`Excluir ${produto.nome}`}
                          title="Excluir produto"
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
          className="gp-painel-footer"
          role="status"
        >

          Exibindo {produtosOrdenados.length} de{" "}
          {produtos.length} produtos.

        </div>

      </article>

      {/* Modal de cadastro e edição de produto */}

      <CadastroProduto
        aberto={modalCadastroAberto}
        onClose={fecharCadastro}
        formulario={formulario}
        setFormulario={setFormulario}
        onSubmit={salvarProduto}
        erro={erro}
        modoEdicao={modoEdicao}
      />

      {/* Modal de confirmação de exclusão */}
      <ExcluirProduto
        aberto={produtoExclusao !== null}
        produto={produtoExclusao}
        onClose={fecharExclusao}
        onConfirmar={confirmarExclusao}
      />

    </section>
  );
}

export default GerenciarProdutos;

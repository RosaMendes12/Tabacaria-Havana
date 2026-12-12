import { useState } from "react";

import {
  Package,
  Boxes,
  TriangleAlert,
  PackageX,
  ClipboardList,
  ChartNoAxesCombined,
  CircleCheck,
  Search,
  Filter,
  SlidersHorizontal,
  X,
} from "lucide-react";

import StatCard from "../../components/admin/StatCard";
import produtosIniciais from "../../data/produtos";
import "./GerenciarEstoque.css";

function GerenciarEstoque() {
  // Estado dos produtos

  const [produtos] = useState(() =>
    produtosIniciais.map((produto) => ({
      ...produto,
      estoque: produto.estoque ?? 0,
      estoqueMinimo: produto.estoqueMinimo ?? 5,
    }))
  );

  // Estados de pesquisa e filtros

  const [pesquisa, setPesquisa] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("todos");
  const [ordenacao, setOrdenacao] = useState("padrao");

  // =========================================
  // INDICADORES
  // =========================================

  const totalProdutos = produtos.length;

  const totalUnidades = produtos.reduce(
    (total, produto) => total + produto.estoque,
    0
  );

  const estoqueBaixo = produtos.filter(
    (produto) =>
      produto.estoque > 0 &&
      produto.estoque <= produto.estoqueMinimo
  ).length;

  const semEstoque = produtos.filter(
    (produto) => produto.estoque === 0
  ).length;

  const produtosDisponiveis = produtos.filter(
    (produto) => produto.estoque > 0
  ).length;

  const percentualDisponibilidade =
    totalProdutos > 0
      ? (produtosDisponiveis / totalProdutos) * 100
      : 0;

  const produtosParaReposicao =
    estoqueBaixo + semEstoque;

  // =========================================
  // STATUS DO ESTOQUE
  // =========================================

  const obterStatus = (produto) => {
    if (produto.estoque === 0) {
      return {
        texto: "Sem estoque",
        classe: "ge-status-zerado",
      };
    }

    if (produto.estoque <= produto.estoqueMinimo) {
      return {
        texto: "Estoque baixo",
        classe: "ge-status-baixo",
      };
    }

    return {
      texto: "Normal",
      classe: "ge-status-normal",
    };
  };

  // =========================================
  // PESQUISA E FILTROS
  // =========================================

  const normalizarTexto = (texto) =>
    String(texto ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  const termoPesquisa = normalizarTexto(pesquisa);

  const produtosFiltrados = produtos.filter((produto) => {
    const correspondePesquisa =
      normalizarTexto(produto.nome).includes(termoPesquisa) ||
      normalizarTexto(produto.id).includes(termoPesquisa);

    const status = obterStatus(produto);

    const correspondeStatus =
      filtroStatus === "todos" ||
      status.classe === filtroStatus;

    return correspondePesquisa && correspondeStatus;
  });

  // =========================================
  // ORDENAÇÃO
  // =========================================

  const produtosOrdenados = [...produtosFiltrados].sort(
    (a, b) => {
      switch (ordenacao) {
        case "nome-az":
          return a.nome.localeCompare(b.nome, "pt-BR");

        case "nome-za":
          return b.nome.localeCompare(a.nome, "pt-BR");

        case "menor-estoque":
          return a.estoque - b.estoque;

        case "maior-estoque":
          return b.estoque - a.estoque;

        default:
          return 0;
      }
    }
  );

  // Limpar filtros

  const limparFiltros = () => {
    setPesquisa("");
    setFiltroStatus("todos");
    setOrdenacao("padrao");
  };

  return (
    <section className="gerenciar-estoque">

      {/* Apresentação */}

      <div className="ge-apresentacao">
        <div>
          <h2>Gerenciamento de estoque</h2>

          <p>
            Controle e acompanhe a disponibilidade
            dos produtos cadastrados.
          </p>
        </div>

        <span className="ge-demo">
          Ambiente demonstrativo
        </span>
      </div>

      {/* Indicadores */}

      <div className="ge-indicadores">

        <StatCard
          titulo="Total de produtos"
          valor={totalProdutos}
          descricao="Produtos cadastrados"
          icone={Package}
          variante="gold"
        />

        <StatCard
          titulo="Unidades em estoque"
          valor={totalUnidades}
          descricao="Quantidade disponível"
          icone={Boxes}
          variante="green"
        />

        <StatCard
          titulo="Estoque baixo"
          valor={estoqueBaixo}
          descricao="Produtos que precisam de atenção"
          icone={TriangleAlert}
          variante="warning"
        />

        <StatCard
          titulo="Sem estoque"
          valor={semEstoque}
          descricao="Produtos indisponíveis"
          icone={PackageX}
          variante="warning"
        />

      </div>

      {/* Disponibilidade do estoque */}

      <article className="ge-disponibilidade">

        <div className="ge-disponibilidade-header">

          <div className="ge-disponibilidade-titulo">

            <ChartNoAxesCombined
              size={24}
              aria-hidden="true"
            />

            <div>
              <h3>Disponibilidade do estoque</h3>
              <p>Percentual de produtos disponíveis</p>
            </div>

          </div>

          <strong>
            {percentualDisponibilidade.toLocaleString(
              "pt-BR",
              {
                maximumFractionDigits: 1,
              }
            )}%
          </strong>

        </div>

        <div
          className="ge-barra-progresso"
          role="progressbar"
          aria-label="Disponibilidade do estoque"
          aria-valuenow={percentualDisponibilidade}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="ge-barra-preenchimento"
            style={{
              width: `${percentualDisponibilidade}%`,
            }}
          />
        </div>

        <p className="ge-disponibilidade-descricao">
          {produtosDisponiveis} de {totalProdutos}{" "}
          produtos disponíveis.
        </p>

      </article>

      {/* Alertas de estoque */}

      <div className="ge-alertas">

        {estoqueBaixo > 0 && (
          <div className="ge-alerta ge-alerta-baixo">

            <TriangleAlert
              size={26}
              aria-hidden="true"
            />

            <div>
              <h4>Atenção: estoque baixo</h4>

              <p>
                {estoqueBaixo} produto(s) atingiram
                o limite mínimo de estoque.
              </p>
            </div>

          </div>
        )}

        {semEstoque > 0 && (
          <div className="ge-alerta ge-alerta-zerado">

            <PackageX
              size={26}
              aria-hidden="true"
            />

            <div>
              <h4>Produtos indisponíveis</h4>

              <p>
                {semEstoque} produto(s) estão
                sem estoque.
              </p>
            </div>

          </div>
        )}

        {produtosParaReposicao === 0 &&
          totalProdutos > 0 && (
            <div className="ge-alerta ge-alerta-normal">

              <CircleCheck
                size={26}
                aria-hidden="true"
              />

              <div>
                <h4>Estoque em dia</h4>

                <p>
                  Todos os produtos estão acima
                  do estoque mínimo.
                </p>
              </div>

            </div>
          )}

      </div>

      {/* Painel de estoque */}

      <article className="ge-painel">

        <div className="ge-painel-header">

          <div className="ge-painel-titulo">

            <ClipboardList
              size={24}
              aria-hidden="true"
            />

            <div>
              <h3>Controle de estoque</h3>
              <p>Disponibilidade dos produtos</p>
            </div>

          </div>

          <span className="ge-contador">
            {produtosOrdenados.length} registros
          </span>

        </div>

        {/* Pesquisa e filtros */}

        <div className="ge-filtros">

          <div className="ge-pesquisa">

            <Search
              size={19}
              aria-hidden="true"
            />

            <input
              type="search"
              placeholder="Pesquisar nome ou código..."
              aria-label="Pesquisar produtos"
              value={pesquisa}
              onChange={(e) => setPesquisa(e.target.value)}
            />

          </div>

          {/* Filtro por status */}

          <div className="ge-filtro-status">

            <Filter
              size={18}
              aria-hidden="true"
            />

            <select
              aria-label="Filtrar situação do estoque"
              value={filtroStatus}
              onChange={(e) =>
                setFiltroStatus(e.target.value)
              }
            >
              <option value="todos">
                Todos os status
              </option>

              <option value="ge-status-normal">
                Estoque normal
              </option>

              <option value="ge-status-baixo">
                Estoque baixo
              </option>

              <option value="ge-status-zerado">
                Sem estoque
              </option>
            </select>

          </div>

          {/* Ordenação */}

          <div className="ge-ordenacao">

            <SlidersHorizontal
              size={18}
              aria-hidden="true"
            />

            <select
              aria-label="Ordenar produtos"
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

              <option value="menor-estoque">
                Menor estoque
              </option>

              <option value="maior-estoque">
                Maior estoque
              </option>
            </select>

          </div>

          {/* Limpar filtros */}

          <button
            type="button"
            className="ge-limpar-filtros"
            onClick={limparFiltros}
            disabled={
              pesquisa === "" &&
              filtroStatus === "todos" &&
              ordenacao === "padrao"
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

        <div className="ge-tabela-container">

          <table className="ge-tabela">

            <thead>
              <tr>
                <th scope="col">Produto</th>
                <th scope="col">Estoque atual</th>
                <th scope="col">Estoque mínimo</th>
                <th scope="col">Status</th>
              </tr>
            </thead>

            <tbody>

              {produtosOrdenados.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="ge-sem-registros"
                  >
                    Nenhum produto encontrado.
                  </td>
                </tr>
              ) : (
                produtosOrdenados.map((produto) => {
                  const status = obterStatus(produto);

                  return (
                    <tr
                      key={produto.id}
                      className={
                        produto.estoque === 0
                          ? "ge-linha-zerada"
                          : produto.estoque <=
                              produto.estoqueMinimo
                            ? "ge-linha-baixa"
                            : ""
                      }
                    >

                      <td>
                        <div className="ge-produto-info">

                          <div className="ge-produto-icone">
                            <Package
                              size={22}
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

                      <td>
                        {produto.estoque} un.
                      </td>

                      <td>
                        {produto.estoqueMinimo} un.
                      </td>

                      <td>
                        <span
                          className={`ge-status ${status.classe}`}
                        >
                          {status.texto}
                        </span>
                      </td>

                    </tr>
                  );
                })
              )}

            </tbody>

          </table>

        </div>

        {/* Rodapé */}

        <div
          className="ge-painel-footer"
          role="status"
        >
          Exibindo {produtosOrdenados.length} de{" "}
          {totalProdutos} produtos.
        </div>

      </article>

    </section>
  );
}

export default GerenciarEstoque;
import { useState } from "react";
import EntradaEstoque from "../../components/admin/EntradaEstoque";
import SaidaEstoque from "../../components/admin/SaidaEstoque";
import HistoricoEstoque from "../../components/admin/HistoricoEstoque";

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
  PackagePlus,
  PackageMinus,
} from "lucide-react";

import StatCard from "../../components/admin/StatCard";
import produtosIniciais from "../../data/produtos";
import "./GerenciarEstoque.css";

function GerenciarEstoque() {
  // Estado dos produtos

  const [produtos, setProdutos] = useState(() =>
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

  // Estados da entrada de estoque
  const [produtoEntrada, setProdutoEntrada] = useState(null);
  const [formularioEntrada, setFormularioEntrada] = useState({
    quantidade: "",
    observacao: "",
  });
  const [erroEntrada, setErroEntrada] = useState("");
  const [notificacao, setNotificacao] = useState("");

  // Histórico de movimentações
  const [movimentacoes, setMovimentacoes] = useState([]);

  // Estados da saída de estoque
  const [produtoSaida, setProdutoSaida] = useState(null);
  const [formularioSaida, setFormularioSaida] = useState({
    quantidade: "",
    observacao: "",
  });
  const [erroSaida, setErroSaida] = useState("");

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

  // Histórico de movimentações
  const registrarMovimentacao = (produto, tipo, quantidade, observacao) => {
    const estoqueAnterior = produto.estoque;
    const estoqueAtual = tipo === "entrada"
      ? estoqueAnterior + quantidade
      : estoqueAnterior - quantidade;

    const novaMovimentacao = {
      id: crypto.randomUUID(),
      produtoId: produto.id,
      produtoNome: produto.nome,
      tipo,
      quantidade,
      estoqueAnterior,
      estoqueAtual,
      observacao: observacao.trim(),
      data: new Date().toISOString(),
    };

    setMovimentacoes((anteriores) => [novaMovimentacao, ...anteriores]);
  };

  // Entrada de estoque
  const abrirEntrada = (produto) => {
    setProdutoEntrada(produto);
    setFormularioEntrada({ quantidade: "", observacao: "" });
    setErroEntrada("");
    setNotificacao("");
  };

  const fecharEntrada = () => {
    setProdutoEntrada(null);
    setFormularioEntrada({ quantidade: "", observacao: "" });
    setErroEntrada("");
  };

  const registrarEntrada = (e) => {
    e.preventDefault();
    setErroEntrada("");
    if (!produtoEntrada) return;

    const quantidade = Number(formularioEntrada.quantidade);
    if (!Number.isSafeInteger(quantidade) || quantidade <= 0) {
      setErroEntrada("Informe uma quantidade inteira maior que zero.");
      return;
    }

    const produtoAtual = produtos.find(
      (produto) => produto.id === produtoEntrada.id
    );
    if (!produtoAtual) {
      setErroEntrada("Produto não encontrado.");
      return;
    }
    if (!Number.isSafeInteger(produtoAtual.estoque + quantidade)) {
      setErroEntrada("A quantidade ultrapassa o limite permitido.");
      return;
    }

    setProdutos((anteriores) =>
      anteriores.map((produto) =>
        produto.id === produtoEntrada.id
          ? { ...produto, estoque: produto.estoque + quantidade }
          : produto
      )
    );
    registrarMovimentacao(produtoAtual, "entrada", quantidade, formularioEntrada.observacao);

    setNotificacao(
      `Entrada de ${quantidade} unidade(s) registrada com sucesso para ${produtoAtual.nome}!`
    );
    fecharEntrada();
  };

  // Saída de estoque
  const abrirSaida = (produto) => {
    if (produto.estoque <= 0) return;
    setProdutoSaida(produto);
    setFormularioSaida({ quantidade: "", observacao: "" });
    setErroSaida("");
    setNotificacao("");
  };

  const fecharSaida = () => {
    setProdutoSaida(null);
    setFormularioSaida({ quantidade: "", observacao: "" });
    setErroSaida("");
  };

  const registrarSaida = (e) => {
    e.preventDefault();
    setErroSaida("");
    if (!produtoSaida) return;

    const quantidade = Number(formularioSaida.quantidade);
    const observacao = formularioSaida.observacao.trim();

    if (!Number.isSafeInteger(quantidade) || quantidade <= 0) {
      setErroSaida("Informe uma quantidade inteira maior que zero.");
      return;
    }

    if (!observacao || observacao.length > 300) {
      setErroSaida("Informe o motivo da saída com até 300 caracteres.");
      return;
    }

    const produtoAtual = produtos.find(
      (produto) => produto.id === produtoSaida.id
    );
    if (!produtoAtual) {
      setErroSaida("Produto não encontrado.");
      return;
    }

    if (quantidade > produtoAtual.estoque) {
      setErroSaida("A quantidade informada é superior ao estoque disponível.");
      return;
    }

    setProdutos((anteriores) =>
      anteriores.map((produto) =>
        produto.id === produtoSaida.id
          ? { ...produto, estoque: produto.estoque - quantidade }
          : produto
      )
    );
    registrarMovimentacao(produtoAtual, "saida", quantidade, observacao);

    setNotificacao(
      `Saída de ${quantidade} unidade(s) registrada com sucesso para ${produtoAtual.nome}!`
    );
    fecharSaida();
  };

  return (
    <section className="gerenciar-estoque">
      {notificacao && (
        <div className="ge-notificacao" role="status">
          <CircleCheck size={20} aria-hidden="true" />
          <span>{notificacao}</span>
          <button type="button" aria-label="Fechar notificação"
            onClick={() => setNotificacao("")}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      )}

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
                <th scope="col">Ações</th>
              </tr>
            </thead>

            <tbody>

              {produtosOrdenados.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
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

                      <td>
                        <div className="ge-acoes">
                          <button
                            type="button"
                            className="ge-btn-entrada"
                            onClick={() => abrirEntrada(produto)}
                            aria-label={`Registrar entrada de ${produto.nome}`}
                            title="Registrar entrada"
                          >
                            <PackagePlus size={17} aria-hidden="true" />
                            <span>Entrada</span>
                          </button>
                          <button
                            type="button"
                            className="ge-btn-saida"
                            onClick={() => abrirSaida(produto)}
                            aria-label={`Registrar saída de ${produto.nome}`}
                            title={produto.estoque === 0 ? "Produto sem estoque" : "Registrar saída"}
                            disabled={produto.estoque === 0}
                          >
                            <PackageMinus size={17} aria-hidden="true" />
                            <span>Saída</span>
                          </button>
                        </div>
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

      <HistoricoEstoque movimentacoes={movimentacoes} />

      <EntradaEstoque
        aberto={produtoEntrada !== null}
        produto={produtoEntrada}
        formulario={formularioEntrada}
        setFormulario={setFormularioEntrada}
        onClose={fecharEntrada}
        onSubmit={registrarEntrada}
        erro={erroEntrada}
      />
      <SaidaEstoque
        aberto={produtoSaida !== null}
        produto={produtoSaida}
        formulario={formularioSaida}
        setFormulario={setFormularioSaida}
        onClose={fecharSaida}
        onSubmit={registrarSaida}
        erro={erroSaida}
      />
    </section>
  );
}

export default GerenciarEstoque;
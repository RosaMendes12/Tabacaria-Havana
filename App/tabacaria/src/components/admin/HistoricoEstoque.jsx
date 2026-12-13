import { useState } from "react";

import {
  History,
  PackagePlus,
  PackageMinus,
  Search,
  Filter,
  X,
  ClipboardList,
} from "lucide-react";

import StatCard from "./StatCard";
import "./HistoricoEstoque.css";

function HistoricoEstoque({ movimentacoes = [] }) {
  const [pesquisa, setPesquisa] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("todos");

  // =========================================
  // INDICADORES
  // =========================================

  const totalMovimentacoes = movimentacoes.length;

  const totalEntradas = movimentacoes
    .filter((item) => item.tipo === "entrada")
    .reduce((total, item) => total + item.quantidade, 0);

  const totalSaidas = movimentacoes
    .filter((item) => item.tipo === "saida")
    .reduce((total, item) => total + item.quantidade, 0);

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

  const movimentacoesFiltradas = movimentacoes.filter(
    (item) => {
      const correspondePesquisa =
        normalizarTexto(item.produtoNome).includes(
          termoPesquisa
        ) ||
        normalizarTexto(item.produtoId).includes(
          termoPesquisa
        ) ||
        normalizarTexto(item.observacao).includes(
          termoPesquisa
        );

      const correspondeTipo =
        filtroTipo === "todos" ||
        item.tipo === filtroTipo;

      return correspondePesquisa && correspondeTipo;
    }
  );

  const limparFiltros = () => {
    setPesquisa("");
    setFiltroTipo("todos");
  };

  // =========================================
  // FORMATAÇÃO DE DATA
  // =========================================

  const formatarData = (data) =>
    new Date(data).toLocaleDateString("pt-BR");

  const formatarHora = (data) =>
    new Date(data).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  return (
    <section className="historico-estoque">
      {/* Apresentação */}

      <div className="he-apresentacao">
        <h2>Movimentações de estoque</h2>

        <p>
          Consulte o histórico de entradas e saídas
          dos produtos.
        </p>
      </div>

      {/* Indicadores */}

      <div className="he-indicadores">
        <StatCard
          titulo="Movimentações"
          valor={totalMovimentacoes}
          descricao="Total de operações realizadas"
          icone={History}
          variante="gold"
        />

        <StatCard
          titulo="Unidades recebidas"
          valor={totalEntradas}
          descricao="Total de entradas"
          icone={PackagePlus}
          variante="green"
        />

        <StatCard
          titulo="Unidades retiradas"
          valor={totalSaidas}
          descricao="Total de saídas"
          icone={PackageMinus}
          variante="warning"
        />
      </div>

      {/* Painel do histórico */}

      <article className="he-painel">
        <div className="he-painel-header">
          <div className="he-painel-titulo">
            <History size={24} aria-hidden="true" />

            <div>
              <h3>Histórico de movimentações</h3>

              <p>
                Registro das operações realizadas
                no estoque
              </p>
            </div>
          </div>

          <span className="he-contador">
            {movimentacoesFiltradas.length} registros
          </span>
        </div>

        {/* Filtros */}

        <div className="he-filtros">
          <div className="he-pesquisa">
            <Search size={19} aria-hidden="true" />

            <input
              type="search"
              placeholder="Pesquisar produto, código ou motivo..."
              aria-label="Pesquisar movimentações"
              value={pesquisa}
              onChange={(e) =>
                setPesquisa(e.target.value)
              }
            />
          </div>

          <div className="he-filtro-tipo">
            <Filter size={18} aria-hidden="true" />

            <select
              aria-label="Filtrar tipo de movimentação"
              value={filtroTipo}
              onChange={(e) =>
                setFiltroTipo(e.target.value)
              }
            >
              <option value="todos">
                Todos os tipos
              </option>

              <option value="entrada">
                Entradas
              </option>

              <option value="saida">
                Saídas
              </option>
            </select>
          </div>

          <button
            type="button"
            className="he-limpar-filtros"
            onClick={limparFiltros}
            disabled={
              pesquisa === "" &&
              filtroTipo === "todos"
            }
          >
            <X size={17} aria-hidden="true" />
            Limpar filtros
          </button>
        </div>

        {/* Tabela */}

        <div className="he-tabela-container">
          <table className="he-tabela">
            <thead>
              <tr>
                <th scope="col">Data e hora</th>
                <th scope="col">Produto</th>
                <th scope="col">Tipo</th>
                <th scope="col">Quantidade</th>
                <th scope="col">Saldo anterior</th>
                <th scope="col">Saldo atual</th>
                <th scope="col">Observação</th>
              </tr>
            </thead>

            <tbody>
              {movimentacoesFiltradas.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="he-sem-registros">
                      <ClipboardList
                        size={40}
                        aria-hidden="true"
                      />

                      <strong>
                        Nenhuma movimentação encontrada
                      </strong>

                      <p>
                        {movimentacoes.length === 0
                          ? "As entradas e saídas serão exibidas aqui."
                          : "Tente alterar os filtros da pesquisa."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                movimentacoesFiltradas.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="he-data">
                        <strong>
                          {formatarData(item.data)}
                        </strong>

                        <span>
                          {formatarHora(item.data)}
                        </span>
                      </div>
                    </td>

                    <td>
                      <div className="he-produto">
                        <strong>
                          {item.produtoNome}
                        </strong>

                        <span>
                          Código: {item.produtoId}
                        </span>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`he-tipo he-tipo-${item.tipo}`}
                      >
                        {item.tipo === "entrada" ? (
                          <PackagePlus
                            size={16}
                            aria-hidden="true"
                          />
                        ) : (
                          <PackageMinus
                            size={16}
                            aria-hidden="true"
                          />
                        )}

                        {item.tipo === "entrada"
                          ? "Entrada"
                          : "Saída"}
                      </span>
                    </td>

                    <td>
                      <strong
                        className={`he-quantidade-${item.tipo}`}
                      >
                        {item.tipo === "entrada"
                          ? "+"
                          : "-"}

                        {item.quantidade} un.
                      </strong>
                    </td>

                    <td>
                      {item.estoqueAnterior} un.
                    </td>

                    <td>
                      <strong>
                        {item.estoqueAtual} un.
                      </strong>
                    </td>

                    <td className="he-observacao">
                      {item.observacao || "Não informada"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Rodapé */}

        <div className="he-painel-footer" role="status">
          Exibindo {movimentacoesFiltradas.length} de{" "}
          {totalMovimentacoes} movimentações.
        </div>
      </article>
    </section>
  );
}

export default HistoricoEstoque;
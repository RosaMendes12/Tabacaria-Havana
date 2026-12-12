import { useState } from "react";

import {
  Package,
  Boxes,
  TriangleAlert,
  PackageX,
  ClipboardList,
} from "lucide-react";

import StatCard from "../../components/admin/StatCard";

import produtosIniciais from "../../data/produtos";

import "./GerenciarEstoque.css";

function GerenciarEstoque() {

  const [produtos] = useState(() =>
    produtosIniciais.map((produto) => ({
      ...produto,
      estoque: produto.estoque ?? 0,
      estoqueMinimo: produto.estoqueMinimo ?? 5,
    }))
  );

  // Indicadores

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

  // Identificar situação do estoque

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

      {/* Painel de estoque */}

      <article className="ge-painel">

        <div className="ge-painel-header">

          <div className="ge-painel-titulo">

            <ClipboardList size={24} />

            <div>

              <h3>Controle de estoque</h3>

              <p>
                Disponibilidade dos produtos
              </p>

            </div>

          </div>

          <span className="ge-contador">
            {totalProdutos} registros
          </span>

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

              {produtos.length === 0 ? (

                <tr>

                  <td
                    colSpan={4}
                    className="ge-sem-registros"
                  >
                    Nenhum produto encontrado.
                  </td>

                </tr>

              ) : (

                produtos.map((produto) => {

                  const status = obterStatus(produto);

                  return (

                    <tr key={produto.id}>

                      <td>

                        <div className="ge-produto-info">

                          <div className="ge-produto-icone">
                            <Package size={22} />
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

        <div className="ge-painel-footer">

          Exibindo {totalProdutos} produtos.

        </div>

      </article>

    </section>

  );
}

export default GerenciarEstoque;
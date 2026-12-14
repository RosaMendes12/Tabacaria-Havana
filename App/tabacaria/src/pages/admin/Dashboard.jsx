import { Link } from "react-router-dom";

import {
  Package,
  Users,
  Boxes,
  TriangleAlert,
  Activity,
  ArrowRight,
  LayoutGrid,
} from "lucide-react";

import StatCard from "../../components/admin/StatCard";

import { ROTAS } from "../../routes/rotas";

import "./Dashboard.css";

/* Indicadores demonstrativos */

const indicadores = [
  {
    titulo: "Total de produtos",
    valor: 24,
    descricao: "Produtos cadastrados",
    icone: Package,
    variante: "gold",
  },
  {
    titulo: "Total de clientes",
    valor: 18,
    descricao: "Clientes cadastrados",
    icone: Users,
    variante: "blue",
  },
  {
    titulo: "Itens em estoque",
    valor: 156,
    descricao: "Unidades disponíveis",
    icone: Boxes,
    variante: "green",
  },
  {
    titulo: "Estoque baixo",
    valor: 3,
    descricao: "Itens que precisam de atenção",
    icone: TriangleAlert,
    variante: "warning",
  },
];

/* Atividades demonstrativas */

const atividades = [
  {
    id: 1,
    titulo: "Novo produto cadastrado",
    descricao: "Cadastro demonstrativo de produto",
    icone: Package,
  },
  {
    id: 2,
    titulo: "Novo cliente cadastrado",
    descricao: "Cadastro demonstrativo de cliente",
    icone: Users,
  },
  {
    id: 3,
    titulo: "Estoque atualizado",
    descricao: "Movimentação demonstrativa",
    icone: Boxes,
  },
  {
    id: 4,
    titulo: "Alerta de estoque baixo",
    descricao: "Exemplo de alerta administrativo",
    icone: TriangleAlert,
  },
];

/* Atalhos administrativos */

const atalhos = [
  {
    titulo: "Gerenciar produtos",
    descricao: "Consultar e atualizar produtos",
    caminho: ROTAS.ADMIN_PRODUTOS,
    icone: Package,
  },
  {
    titulo: "Gerenciar clientes",
    descricao: "Consultar e atualizar clientes",
    caminho: ROTAS.ADMIN_CLIENTES,
    icone: Users,
  },
  {
    titulo: "Controlar estoque",
    descricao: "Acompanhar quantidades disponíveis",
    caminho: ROTAS.ADMIN_ESTOQUE,
    icone: Boxes,
  },
];

function Dashboard() {
  return (
    <section className="dashboard">

      {/* Apresentação */}

      <div className="dashboard-apresentacao">
        <div>
          <h2>Bem-vindo ao Havana Admin</h2>

          <p>
            Acompanhe os principais indicadores
            administrativos do sistema.
          </p>
        </div>

        <span className="dashboard-demo">
          Dados demonstrativos
        </span>
      </div>

      {/* Cards de indicadores */}

      <div className="dashboard-indicadores">

        {indicadores.map((indicador) => (
          <StatCard
            key={indicador.titulo}
            titulo={indicador.titulo}
            valor={indicador.valor}
            descricao={indicador.descricao}
            icone={indicador.icone}
            variante={indicador.variante}
          />
        ))}

      </div>

      {/* Resumo administrativo */}

      <div className="dashboard-paineis">

        {/* Atividades recentes */}

        <article className="dashboard-painel">

          <div className="dashboard-painel-header">
            <Activity size={21} />

            <div>
              <h3>Atividades recentes</h3>
              <p>Exemplos de movimentações do sistema</p>
            </div>
          </div>

          <div className="dashboard-atividades">

            {atividades.map((atividade) => {
              const Icone = atividade.icone;

              return (
                <div
                  className="dashboard-atividade"
                  key={atividade.id}
                >

                  <div className="dashboard-atividade-icone">
                    <Icone size={20} aria-hidden="true" />
                  </div>

                  <div className="dashboard-atividade-info">
                    <strong>{atividade.titulo}</strong>
                    <span>{atividade.descricao}</span>
                  </div>

                </div>
              );
            })}

          </div>

        </article>

        {/* Acesso rápido */}

        <article className="dashboard-painel">

          <div className="dashboard-painel-header">
            <LayoutGrid size={21} />

            <div>
              <h3>Acesso rápido</h3>
              <p>Navegue pelas áreas administrativas</p>
            </div>
          </div>

          <div className="dashboard-atalhos">

            {atalhos.map((atalho) => {
              const Icone = atalho.icone;

              return (
                <Link
                  key={atalho.caminho}
                  to={atalho.caminho}
                  className="dashboard-atalho"
                >

                  <div className="dashboard-atalho-icone">
                    <Icone size={21} aria-hidden="true" />
                  </div>

                  <div className="dashboard-atalho-info">
                    <strong>{atalho.titulo}</strong>
                    <span>{atalho.descricao}</span>
                  </div>

                  <ArrowRight
                    size={18}
                    className="dashboard-atalho-seta"
                    aria-hidden="true"
                  />

                </Link>
              );
            })}

          </div>

        </article>

      </div>

      {/* Informações do ambiente */}

      <div className="dashboard-rodape">
        <p>
          Havana Admin — Ambiente demonstrativo
          de gerenciamento.
        </p>
      </div>

    </section>
  );
}

export default Dashboard;
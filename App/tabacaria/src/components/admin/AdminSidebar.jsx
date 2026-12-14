import { NavLink, Link } from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  Users,
  Boxes,
  ArrowLeft,
} from "lucide-react";

import { ROTAS } from "../../routes/rotas";

import "./AdminSidebar.css";

const menuItems = [
  {
    nome: "Dashboard",
    caminho: ROTAS.ADMIN,
    icone: LayoutDashboard,
  },
  {
    nome: "Produtos",
    caminho: ROTAS.ADMIN_PRODUTOS,
    icone: Package,
  },
  {
    nome: "Clientes",
    caminho: ROTAS.ADMIN_CLIENTES,
    icone: Users,
  },
  {
    nome: "Estoque",
    caminho: ROTAS.ADMIN_ESTOQUE,
    icone: Boxes,
  },
];

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">

      {/* Identidade visual */}
      <div className="admin-sidebar-brand">
        <div className="admin-sidebar-logo">
          HL
        </div>

        <div className="admin-sidebar-brand-info">
          <h2>Havana Lounge</h2>
          <span>Painel administrativo</span>
        </div>
      </div>

      {/* Menu administrativo */}
      <nav
        className="admin-sidebar-nav"
        aria-label="Menu administrativo"
      >
        <span className="admin-sidebar-label">
          Gerenciamento
        </span>

        {menuItems.map((item) => {
          const Icone = item.icone;

          return (
            <NavLink
              key={item.caminho}
              to={item.caminho}
              end={item.caminho === ROTAS.ADMIN}
              className={({ isActive }) =>
                `admin-sidebar-link ${
                  isActive ? "ativo" : ""
                }`
              }
            >
              <Icone size={20} />
              <span>{item.nome}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Rodapé do menu */}
      <div className="admin-sidebar-footer">

        <Link
          to={ROTAS.LOJA}
          className="admin-sidebar-link"
        >
          <ArrowLeft size={20} />
          <span>Voltar à loja</span>
        </Link>

        <p className="admin-sidebar-versao">
          Havana Admin • v1.0
        </p>

      </div>

    </aside>
  );
}

export default AdminSidebar;
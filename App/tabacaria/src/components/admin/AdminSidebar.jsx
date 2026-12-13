import { NavLink, Link } from "react-router-dom";
import { ROTAS } from "../../routes/rotas";

import {
  LayoutDashboard,
  Package,
  Users,
  Boxes,
  ArrowLeft,
} from "lucide-react";

import "./AdminSidebar.css";

const menuItems = [
  {
    nome: "Dashboard",
    caminho: "/admin",
    icone: LayoutDashboard,
  },
  {
    nome: "Produtos",
    caminho: "/admin/produtos",
    icone: Package,
  },
  {
    nome: "Clientes",
    caminho: "/admin/clientes",
    icone: Users,
  },
  {
    nome: "Estoque",
    caminho: "/admin/estoque",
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
              end={item.caminho === "/admin"}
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
          to="/"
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
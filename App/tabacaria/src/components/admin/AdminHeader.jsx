import { useLocation } from "react-router-dom";
import { UserRound } from "lucide-react";

import { ROTAS } from "../../routes/rotas";

import "./AdminHeader.css";

const paginas = {
  [ROTAS.ADMIN]: {
    titulo: "Dashboard",
    descricao: "Visão geral do sistema",
  },

  [ROTAS.ADMIN_PRODUTOS]: {
    titulo: "Produtos",
    descricao: "Gerenciamento de produtos cadastrados",
  },

  [ROTAS.ADMIN_CLIENTES]: {
    titulo: "Clientes",
    descricao: "Gerenciamento de clientes cadastrados",
  },

  [ROTAS.ADMIN_ESTOQUE]: {
    titulo: "Estoque",
    descricao: "Acompanhamento e controle de estoque",
  },
};

function AdminHeader() {
  const location = useLocation();

  const pagina = paginas[location.pathname] || {
    titulo: "Área administrativa",
    descricao: "Gerenciamento do sistema",
  };

  return (
    <header className="admin-header">

      <div className="admin-header-titulo">
        <h1>{pagina.titulo}</h1>
        <p>{pagina.descricao}</p>
      </div>

      <div className="admin-header-acoes">

        <div className="admin-header-status">
          <span className="admin-status-indicador" />
          <span>Demonstração</span>
        </div>

        <div className="admin-header-perfil">

          <div className="admin-header-avatar">
            <UserRound size={22} aria-hidden="true" />
          </div>

          <div className="admin-header-usuario">
            <strong>Administrador</strong>
            <span>Havana Lounge</span>
          </div>

        </div>

      </div>

    </header>
  );
}

export default AdminHeader;
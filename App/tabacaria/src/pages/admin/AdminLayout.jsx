import { Outlet } from "react-router-dom";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";

import "./AdminLayout.css";

function AdminLayout() {
  return (
    <div className="admin-layout">

      {/* Menu lateral */}
      <AdminSidebar />

      {/* Área principal */}
      <div className="admin-main">

        {/* Cabeçalho */}
        <AdminHeader />

        {/* Conteúdo das páginas */}
        <main className="admin-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default AdminLayout;
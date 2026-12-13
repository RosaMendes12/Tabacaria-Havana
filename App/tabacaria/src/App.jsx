import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Loja from "./pages/Loja";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import GerenciarProdutos from "./pages/admin/GerenciarProdutos";
import GerenciarEstoque from "./pages/admin/GerenciarEstoque";
import GerenciarClientes from "./pages/admin/GerenciarClientes";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <Routes>

          {/* Página principal */}
          <Route path="/" element={<Loja />} />

          {/* Área administrativa */}
          <Route path="/admin" element={<AdminLayout />}>

            {/* Dashboard */}
            <Route index element={<Dashboard />} />

            {/* Gerenciamento de produtos */}
            <Route
              path="produtos"
              element={<GerenciarProdutos />}
            />

           {/* Gerenciamento de clientes */}
  <Route
    path="clientes"
    element={<GerenciarClientes />}
  />
            

            {/* Controle de estoque */}
            <Route
      path="estoque"
      element={<GerenciarEstoque />}     
  />
            

            {/* Redirecionamento administrativo */}
            <Route
              path="*"
              element={<Navigate to="/admin" replace />}
            />

          </Route>

          {/* Redirecionamento geral */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
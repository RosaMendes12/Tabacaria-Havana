import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Loja from "./pages/Loja";

import AdminLayout from "./layouts/AdminLayout";

import Dashboard from "./pages/admin/Dashboard";
import GerenciarProdutos from "./pages/admin/GerenciarProdutos";
import GerenciarClientes from "./pages/admin/GerenciarClientes";
import GerenciarEstoque from "./pages/admin/GerenciarEstoque";

import { ROTAS } from "./routes/rotas";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <Routes>

          {/* Página principal */}
          <Route
            path={ROTAS.LOJA}
            element={<Loja />}
          />

          {/* Área administrativa */}
          <Route
            path={ROTAS.ADMIN}
            element={<AdminLayout />}
          >

            {/* Dashboard */}
            <Route index element={<Dashboard />} />

            {/* Gerenciamento de produtos */}
            <Route
              path={ROTAS.ADMIN_PRODUTOS}
              element={<GerenciarProdutos />}
            />

            {/* Gerenciamento de clientes */}
            <Route
              path={ROTAS.ADMIN_CLIENTES}
              element={<GerenciarClientes />}
            />

            {/* Controle de estoque */}
            <Route
              path={ROTAS.ADMIN_ESTOQUE}
              element={<GerenciarEstoque />}
            />

            {/* Redirecionamento administrativo */}
            <Route
              path="*"
              element={
                <Navigate to={ROTAS.ADMIN} replace />
              }
            />

          </Route>

          {/* Redirecionamento geral */}
          <Route
            path="*"
            element={
              <Navigate to={ROTAS.LOJA} replace />
            }
          />

        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
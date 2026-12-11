import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Loja from "./components/Loja";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import GerenciarProdutos from "./pages/admin/GerenciarProdutos";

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
              element={
                <p>Gerenciamento de clientes em desenvolvimento.</p>
              }
            />

            {/* Controle de estoque */}
            <Route
              path="estoque"
              element={
                <p>Controle de estoque em desenvolvimento.</p>
              }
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
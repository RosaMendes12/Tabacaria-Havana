import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Loja from "./components/Loja";
import Dashboard from "./pages/admin/Dashboard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <Routes>

          {/* Página principal */}
          <Route
            path="/"
            element={<Loja />}
          />

          {/* Área administrativa */}
          <Route
            path="/admin"
            element={<Dashboard />}
          />

          {/* Redirecionamento de rotas inexistentes */}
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
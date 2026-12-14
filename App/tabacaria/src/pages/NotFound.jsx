import { Link } from "react-router-dom";

import {
  MapPinOff,
  House,
  LayoutDashboard,
} from "lucide-react";

import { ROTAS } from "../routes/rotas";

import "./NotFound.css";

function NotFound() {
  return (
    <main className="not-found">

      <div className="nf-container">

        <div className="nf-marca">
          HAVANA LOUNGE
        </div>

        <div className="nf-icone">
          <MapPinOff size={42} aria-hidden="true" />
        </div>

        <span className="nf-codigo">404</span>

        <h1>Página não encontrada</h1>

        <p className="nf-descricao">
          A página que você está procurando não existe,
          foi removida ou teve seu endereço alterado.
        </p>

        <div className="nf-acoes">

          <Link
            to={ROTAS.LOJA}
            className="nf-btn-primario"
          >
            <House size={20} aria-hidden="true" />
            Voltar à loja
          </Link>

          <Link
            to={ROTAS.ADMIN}
            className="nf-btn-secundario"
          >
            <LayoutDashboard
              size={20}
              aria-hidden="true"
            />
            Área administrativa
          </Link>

        </div>

        <div className="nf-rodape">
          Havana Lounge — Sistema de gerenciamento
        </div>

      </div>

    </main>
  );
}

export default NotFound;
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Menu,
  X,
  LayoutGrid,
  Users,
  UserPlus,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";

import { ROTAS } from "../routes/rotas";

import "./Navbar.css";

function Navbar({
  totalClientes,
  totalItensCarrinho = 0,
  onAbrirCadastro,
  onAbrirClientes,
  onAbrirCarrinho,
}) {
  const [menuAberto, setMenuAberto] = useState(false);

  const executarAcao = (acao) => {
    acao();
    setMenuAberto(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        <a href="#inicio" className="navbar-brand">
          <div className="navbar-logo">HL</div>

          <div className="navbar-brand-text">
            <span>HAVANA LOUNGE</span>
            <small>TABACARIA</small>
          </div>
        </a>

        <nav
          id="navbar-links"
          className={`navbar-links ${menuAberto ? "aberto" : ""}`}
          aria-label="Navegação principal"
        >
          <a
            href="#inicio"
            onClick={() => setMenuAberto(false)}
          >
            Início
          </a>

          <a
            href="#produtos"
            onClick={() => setMenuAberto(false)}
          >
            <LayoutGrid size={18} />
            Catálogo
          </a>

          <button
            type="button"
            onClick={() => executarAcao(onAbrirCadastro)}
          >
            <UserPlus size={18} />
            Cadastro
          </button>

          <button
            type="button"
            onClick={() => executarAcao(onAbrirClientes)}
          >
            <Users size={18} />
            Clientes ({totalClientes})
          </button>

          <Link
            to={ROTAS.ADMIN}
            className="navbar-admin"
            onClick={() => setMenuAberto(false)}
          >
            <ShieldCheck size={18} aria-hidden="true" />
            Área administrativa
          </Link>

        </nav>

        <div className="navbar-acoes">

          <button
            type="button"
            className="navbar-carrinho"
            onClick={() => executarAcao(onAbrirCarrinho)}
            aria-label={`Abrir carrinho demonstrativo: ${totalItensCarrinho} itens`}
            aria-haspopup="dialog"
            title="Abrir carrinho"
          >
            <ShoppingCart size={21} aria-hidden="true" />

            <span className="navbar-carrinho-texto">
              Carrinho
            </span>

            <span className="navbar-carrinho-contador">
              {totalItensCarrinho}
            </span>
          </button>

          <button
            type="button"
            className="navbar-toggle"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            aria-controls="navbar-links"
            onClick={() => setMenuAberto(!menuAberto)}
          >
            {menuAberto ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

      </div>
    </header>
  );
}

export default Navbar;
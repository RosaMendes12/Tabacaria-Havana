import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "var(--background)",
        color: "var(--text)",
      }}
    >
      <h1 style={{ color: "var(--primary)" }}>
        Painel administrativo
      </h1>

      <p style={{ margin: "20px 0" }}>
        Bem-vindo à área administrativa do Havana Lounge.
      </p>

      <Link to="/">
        Voltar à loja
      </Link>
    </main>
  );
}

export default Dashboard;
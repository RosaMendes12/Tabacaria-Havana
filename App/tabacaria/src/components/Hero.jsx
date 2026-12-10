import { ArrowRight, Code2 } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-tag">
            <Code2 size={16} />
            Projeto acadêmico Full Stack
          </div>

          <h1>
            Havana
            <span>Lounge</span>
          </h1>

          <p className="hero-description">
            Sistema demonstrativo de gerenciamento de
            produtos e clientes, desenvolvido com
            tecnologias modernas.
          </p>

          <a href="#produtos" className="hero-button">
            Explorar demonstração
            <ArrowRight size={18} />
          </a>

          <div className="hero-technologies">
            <span>React</span>
            <span>Java</span>
            <span>Spring Boot</span>
            <span>MySQL</span>
          </div>

        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-glow"></div>

          <div className="hero-emblem">
            <span className="emblem-initials">HL</span>
            <span className="emblem-name">
              HAVANA LOUNGE
            </span>
            <span className="emblem-divider"></span>
            <span className="emblem-subtitle">
              EST. 2026
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
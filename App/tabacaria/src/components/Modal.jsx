import { useEffect, useId } from "react";
import { X } from "lucide-react";
import "./Modal.css";

function Modal({
  aberto,
  titulo,
  onClose,
  children,
  tamanho = "medio",
}) {
  const tituloId = useId();

  useEffect(() => {
    if (!aberto) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const overflowAnterior = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [aberto, onClose]);

  if (!aberto) return null;

  return (
    <div
      className="app-modal-overlay"
      onClick={onClose}
    >
      <div
        className={`app-modal app-modal-${tamanho}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="app-modal-header">

          <h2 id={tituloId}>{titulo}</h2>

          <button
            type="button"
            className="app-modal-fechar"
            onClick={onClose}
            aria-label="Fechar janela"
          >
            <X size={22} />
          </button>

        </header>

        <div className="app-modal-body">
          {children}
        </div>

      </div>
    </div>
  );
}

export default Modal;
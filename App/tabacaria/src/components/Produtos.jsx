import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/produtos";

const Produtos = () => {

  // Estados para a lista e para o formulário

  const [produtos, setProdutos] = useState([]);

  const [form, setForm] = useState({
    id: null,
    nome: "",
    preco: "",
    estoque: "",
    descricao: "",
  });

  // 1. Carregar produtos

  const carregarProdutos = useCallback(async () => {
    try {

      const response = await axios.get(API_URL);

      setProdutos(response.data);

    } catch (error) {

      console.error("Erro ao buscar produtos:", error);

    }
  }, []);

  // Carregar produtos ao iniciar

  useEffect(() => {

    const controller = new AbortController();

    axios
      .get(API_URL, {
        signal: controller.signal,
      })
      .then((response) => {

        if (!controller.signal.aborted) {
          setProdutos(response.data);
        }

      })
      .catch((error) => {

        if (!axios.isCancel(error)) {
          console.error("Erro ao buscar produtos:", error);
        }

      });

    return () => {
      controller.abort();
    };

  }, []);

  // Limpar formulário

  const limparForm = () => {

    setForm({
      id: null,
      nome: "",
      preco: "",
      estoque: "",
      descricao: "",
    });

  };

  // 2. Salvar ou atualizar

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (form.id) {

        await axios.put(`${API_URL}/${form.id}`, form);

      } else {

        await axios.post(API_URL, form);

      }

      limparForm();

      await carregarProdutos();

    } catch (error) {

      console.error("Erro ao salvar produto:", error);

      alert("Erro ao salvar produto. Verifique o backend!");

    }
  };

  // 3. Deletar produto

  const deletarProduto = async (id) => {

    if (!window.confirm("Deseja excluir este produto?")) {
      return;
    }

    try {

      await axios.delete(`${API_URL}/${id}`);

      await carregarProdutos();

    } catch (error) {

      console.error("Erro ao excluir produto:", error);

      alert("Erro ao excluir produto. Verifique o backend!");

    }
  };

  // 4. Preparar edição

  const prepararEdicao = (p) => {

    setForm({ ...p });

    window.scrollTo(0, 0);

  };

  return (

    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "auto",
        fontFamily: "sans-serif",
      }}
    >

      <h1
        style={{
          textAlign: "center",
          color: "#2c3e50",
        }}
      >
        Tabacaria Senai (React)
      </h1>

      {/* Formulário */}

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "10px",
          marginBottom: "30px",
        }}
      >

        <input
          placeholder="Nome"
          value={form.nome}
          onChange={(e) =>
            setForm({
              ...form,
              nome: e.target.value,
            })
          }
          required
        />

        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >

          <input
            type="number"
            placeholder="Preço"
            step="0.01"
            value={form.preco}
            onChange={(e) =>
              setForm({
                ...form,
                preco: e.target.value,
              })
            }
            required
          />

          <input
            type="number"
            placeholder="Estoque"
            value={form.estoque}
            onChange={(e) =>
              setForm({
                ...form,
                estoque: e.target.value,
              })
            }
            required
          />

        </div>

        <textarea
          placeholder="Descrição"
          value={form.descricao}
          onChange={(e) =>
            setForm({
              ...form,
              descricao: e.target.value,
            })
          }
        />

        <button
          type="submit"
          style={{
            background: "#27ae60",
            color: "white",
            padding: "10px",
            border: "none",
            cursor: "pointer",
          }}
        >
          {form.id
            ? "Atualizar Produto"
            : "Adicionar Produto"}
        </button>

        {form.id && (

          <button
            onClick={limparForm}
            type="button"
          >
            Cancelar Edição
          </button>

        )}

      </form>

      {/* Tabela */}

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >

        <thead>

          <tr
            style={{
              background: "#2c3e50",
              color: "white",
            }}
          >

            <th style={{ padding: "10px" }}>
              Produto
            </th>

            <th>Preço</th>

            <th>Estoque</th>

            <th>Ações</th>

          </tr>

        </thead>

        <tbody>

          {produtos.map((p) => (

            <tr
              key={p.id}
              style={{
                borderBottom: "1px solid #ddd",
              }}
            >

              <td style={{ padding: "10px" }}>

                <strong>{p.nome}</strong>

                <br />

                <small>{p.descricao}</small>

              </td>

              <td>
                R$ {Number(p.preco).toFixed(2)}
              </td>

              <td>
                {p.estoque} un
              </td>

              <td>

                <button
                  type="button"
                  onClick={() => prepararEdicao(p)}
                  style={{
                    background: "#e67e22",
                    color: "white",
                    marginRight: "5px",
                  }}
                >
                  Editar
                </button>

                <button
                  type="button"
                  onClick={() => deletarProduto(p.id)}
                  style={{
                    background: "#e74c3c",
                    color: "white",
                  }}
                >
                  Excluir
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
};

export default Produtos;
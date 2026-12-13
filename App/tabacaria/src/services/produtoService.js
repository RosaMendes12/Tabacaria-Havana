import api from "./api";

const ENDPOINT = "/produtos";

// Listar produtos
export async function listarProdutos(config = {}) {
  const response = await api.get(ENDPOINT, config);

  return response.data;
}

// Cadastrar produto
export async function cadastrarProduto(produto) {
  const response = await api.post(
    ENDPOINT,
    produto
  );

  return response.data;
}

// Atualizar produto
export async function atualizarProduto(id, produto) {
  const response = await api.put(
    `${ENDPOINT}/${id}`,
    produto
  );

  return response.data;
}

// Excluir produto
export async function excluirProduto(id) {
  const response = await api.delete(
    `${ENDPOINT}/${id}`
  );

  return response.data;
}
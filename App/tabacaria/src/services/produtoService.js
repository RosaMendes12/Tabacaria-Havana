import api from "./api";

const ENDPOINT = "/produtos";

// Listar todos os produtos
export async function listarProdutos(config = {}) {
  const response = await api.get(ENDPOINT, config);

  return response.data;
}

// Buscar produto por ID
export async function buscarProdutoPorId(id) {
  const response = await api.get(`${ENDPOINT}/${id}`);

  return response.data;
}

// Buscar produtos por nome
export async function buscarProdutosPorNome(nome) {
  const response = await api.get(
    `${ENDPOINT}/nome/${encodeURIComponent(nome)}`
  );

  return response.data;
}

// Cadastrar produto
export async function cadastrarProduto(produto) {
  const response = await api.post(ENDPOINT, produto);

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
  const response = await api.delete(`${ENDPOINT}/${id}`);

  return response.data;
}
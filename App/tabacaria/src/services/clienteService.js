import api from "./api";

const ENDPOINT = "/clientes";

// Listar todos os clientes
export async function listarClientes(config = {}) {
  const response = await api.get(ENDPOINT, config);

  return response.data;
}

// Buscar cliente por ID
export async function buscarClientePorId(id) {
  const response = await api.get(`${ENDPOINT}/${id}`);

  return response.data;
}

// Cadastrar cliente
export async function cadastrarCliente(cliente) {
  const response = await api.post(ENDPOINT, cliente);

  return response.data;
}

// Atualizar cliente
// Pendente de implementação do endpoint no backend
export async function atualizarCliente(id, cliente) {
  const response = await api.put(
    `${ENDPOINT}/${id}`,
    cliente
  );

  return response.data;
}

// Excluir cliente
export async function excluirCliente(id) {
  const response = await api.delete(`${ENDPOINT}/${id}`);

  return response.data;
}
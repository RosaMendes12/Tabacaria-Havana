// Chave utilizada para armazenar o carrinho no navegador
const CHAVE_CARRINHO = "havana_lounge_carrinho_v1";

// Recuperar carrinho armazenado
export function carregarCarrinho(produtos = []) {
  try {
    const dados = localStorage.getItem(CHAVE_CARRINHO);

    if (!dados) {
      return [];
    }

    const carrinhoSalvo = JSON.parse(dados);

    // Verificar se os dados armazenados são um array
    if (!Array.isArray(carrinhoSalvo)) {
      return [];
    }

    const produtosPorId = new Map(
      produtos.map((produto) => [produto.id, produto])
    );

    const carrinhoValidado = new Map();

    for (const item of carrinhoSalvo) {
      // Validar os dados armazenados
      if (
        !item ||
        !Number.isSafeInteger(item.quantidade) ||
        item.quantidade <= 0
      ) {
        continue;
      }

      // Recuperar os dados atuais do catálogo
      const produto = produtosPorId.get(item.id);

      if (!produto) {
        continue;
      }

      // Evitar produtos duplicados
      if (carrinhoValidado.has(item.id)) {
        continue;
      }

      carrinhoValidado.set(item.id, {
        ...produto,
        quantidade: item.quantidade,
      });
    }

    return Array.from(carrinhoValidado.values());

  } catch (erro) {
    console.error(
      "Erro ao recuperar o carrinho:",
      erro
    );

    return [];
  }
}

// Salvar carrinho no navegador
export function salvarCarrinho(carrinho) {
  try {
    // Armazenar somente os dados necessários
    const dados = carrinho.map((item) => ({
      id: item.id,
      quantidade: item.quantidade,
    }));

    localStorage.setItem(
      CHAVE_CARRINHO,
      JSON.stringify(dados)
    );

    return true;

  } catch (erro) {
    console.error(
      "Erro ao salvar o carrinho:",
      erro
    );

    return false;
  }
}
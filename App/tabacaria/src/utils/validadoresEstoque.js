// =========================================
// CONSTANTES
// =========================================

export const LIMITE_OBSERVACAO = 300;

export const TIPOS_MOVIMENTACAO = Object.freeze({
  ENTRADA: "entrada",
  SAIDA: "saida",
});

// =========================================
// VALIDAÇÃO DA QUANTIDADE
// =========================================

export function validarQuantidade(valor) {
  if (
    typeof valor !== "string" &&
    typeof valor !== "number"
  ) {
    return false;
  }

  if (String(valor).trim() === "") {
    return false;
  }

  const quantidade = Number(valor);

  return (
    Number.isSafeInteger(quantidade) &&
    quantidade > 0
  );
}

// =========================================
// VALIDAÇÃO DO SALDO
// =========================================

export function validarSaldoEstoque(estoque) {
  return (
    Number.isSafeInteger(estoque) &&
    estoque >= 0
  );
}

// =========================================
// VALIDAÇÃO DA OBSERVAÇÃO
// =========================================

export function validarObservacao(
  observacao,
  obrigatoria = false
) {
  if (typeof observacao !== "string") {
    return false;
  }

  const texto = observacao.trim();

  if (obrigatoria && texto.length === 0) {
    return false;
  }

  return texto.length <= LIMITE_OBSERVACAO;
}

// =========================================
// VALIDAÇÃO DA MOVIMENTAÇÃO
// =========================================

export function validarMovimentacao({
  produto,
  tipo,
  quantidade,
  observacao = "",
}) {
  if (!produto || produto.id == null) {
    return {
      valido: false,
      mensagem: "Produto não encontrado.",
    };
  }

  if (
    tipo !== TIPOS_MOVIMENTACAO.ENTRADA &&
    tipo !== TIPOS_MOVIMENTACAO.SAIDA
  ) {
    return {
      valido: false,
      mensagem: "Tipo de movimentação inválido.",
    };
  }

  if (!validarQuantidade(quantidade)) {
    return {
      valido: false,
      mensagem:
        "Informe uma quantidade inteira maior que zero.",
    };
  }

  if (!validarSaldoEstoque(produto.estoque)) {
    return {
      valido: false,
      mensagem: "O saldo atual do estoque é inválido.",
    };
  }

  const quantidadeNumerica = Number(quantidade);

  const observacaoObrigatoria =
    tipo === TIPOS_MOVIMENTACAO.SAIDA;

  if (
    !validarObservacao(
      observacao,
      observacaoObrigatoria
    )
  ) {
    return {
      valido: false,
      mensagem: observacaoObrigatoria
        ? "Informe o motivo da saída com até 300 caracteres."
        : "A observação deve possuir até 300 caracteres.",
    };
  }

  if (
    tipo === TIPOS_MOVIMENTACAO.SAIDA &&
    quantidadeNumerica > produto.estoque
  ) {
    return {
      valido: false,
      mensagem:
        "A quantidade informada é superior ao estoque disponível.",
    };
  }

  const novoEstoque =
    tipo === TIPOS_MOVIMENTACAO.ENTRADA
      ? produto.estoque + quantidadeNumerica
      : produto.estoque - quantidadeNumerica;

  if (!validarSaldoEstoque(novoEstoque)) {
    return {
      valido: false,
      mensagem:
        "A movimentação resultaria em um saldo inválido.",
    };
  }

  return {
    valido: true,
    mensagem: "",
    quantidade: quantidadeNumerica,
    estoqueAnterior: produto.estoque,
    estoqueAtual: novoEstoque,
    observacao: observacao.trim(),
  };
}
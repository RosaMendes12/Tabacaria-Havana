import { describe, it, expect } from "vitest";

import {
  validarQuantidade,
  validarSaldoEstoque,
  validarObservacao,
  validarMovimentacao,
  TIPOS_MOVIMENTACAO,
  LIMITE_OBSERVACAO,
} from "./validadoresEstoque";

// Produto demonstrativo utilizado nos testes

const produto = {
  id: 1,
  nome: "Produto demonstrativo",
  estoque: 20,
  estoqueMinimo: 5,
};

// =========================================
// TESTES DE QUANTIDADE
// =========================================

describe("Validação de quantidade", () => {
  it("deve aceitar quantidade inteira positiva", () => {
    expect(validarQuantidade(5)).toBe(true);
  });

  it("deve aceitar quantidade em formato de texto", () => {
    expect(validarQuantidade("5")).toBe(true);
  });

  it("deve rejeitar quantidade igual a zero", () => {
    expect(validarQuantidade(0)).toBe(false);
  });

  it("deve rejeitar quantidade negativa", () => {
    expect(validarQuantidade(-5)).toBe(false);
  });

  it("deve rejeitar quantidade decimal", () => {
    expect(validarQuantidade(2.5)).toBe(false);
  });

  it("deve rejeitar quantidade vazia", () => {
    expect(validarQuantidade("")).toBe(false);
  });

  it("deve rejeitar quantidade não numérica", () => {
    expect(validarQuantidade("abc")).toBe(false);
  });

  it("deve rejeitar valores nulos", () => {
    expect(validarQuantidade(null)).toBe(false);
  });

  it("deve rejeitar valores booleanos", () => {
    expect(validarQuantidade(true)).toBe(false);
  });

  it("deve rejeitar valores acima do limite seguro", () => {
    expect(
      validarQuantidade(Number.MAX_SAFE_INTEGER + 1)
    ).toBe(false);
  });
});

// =========================================
// TESTES DE SALDO
// =========================================

describe("Validação do saldo de estoque", () => {
  it("deve aceitar saldo positivo", () => {
    expect(validarSaldoEstoque(20)).toBe(true);
  });

  it("deve aceitar saldo zerado", () => {
    expect(validarSaldoEstoque(0)).toBe(true);
  });

  it("deve rejeitar saldo negativo", () => {
    expect(validarSaldoEstoque(-1)).toBe(false);
  });

  it("deve rejeitar saldo decimal", () => {
    expect(validarSaldoEstoque(2.5)).toBe(false);
  });

  it("deve rejeitar saldo em formato de texto", () => {
    expect(validarSaldoEstoque("20")).toBe(false);
  });
});

// =========================================
// TESTES DE OBSERVAÇÃO
// =========================================

describe("Validação da observação", () => {
  it("deve aceitar observação opcional vazia", () => {
    expect(validarObservacao("", false)).toBe(true);
  });

  it("deve rejeitar observação obrigatória vazia", () => {
    expect(validarObservacao("", true)).toBe(false);
  });

  it("deve rejeitar observação contendo apenas espaços", () => {
    expect(validarObservacao("   ", true)).toBe(false);
  });

  it("deve aceitar observação preenchida", () => {
    expect(
      validarObservacao("Ajuste de inventário", true)
    ).toBe(true);
  });

  it("deve aceitar observação no limite permitido", () => {
    expect(
      validarObservacao("a".repeat(LIMITE_OBSERVACAO))
    ).toBe(true);
  });

  it("deve rejeitar observação acima do limite", () => {
    expect(
      validarObservacao("a".repeat(LIMITE_OBSERVACAO + 1))
    ).toBe(false);
  });
});

// =========================================
// TESTES DE ENTRADA
// =========================================

describe("Movimentações de entrada", () => {
  it("deve registrar uma entrada válida", () => {
    const resultado = validarMovimentacao({
      produto,
      tipo: TIPOS_MOVIMENTACAO.ENTRADA,
      quantidade: 10,
      observacao: "Reposição",
    });

    expect(resultado.valido).toBe(true);
    expect(resultado.estoqueAnterior).toBe(20);
    expect(resultado.estoqueAtual).toBe(30);
    expect(resultado.quantidade).toBe(10);
  });

  it("deve permitir entrada sem observação", () => {
    const resultado = validarMovimentacao({
      produto,
      tipo: TIPOS_MOVIMENTACAO.ENTRADA,
      quantidade: 5,
      observacao: "",
    });

    expect(resultado.valido).toBe(true);
  });

  it("deve permitir entrada em estoque zerado", () => {
    const resultado = validarMovimentacao({
      produto: {
        ...produto,
        estoque: 0,
      },
      tipo: TIPOS_MOVIMENTACAO.ENTRADA,
      quantidade: 10,
    });

    expect(resultado.valido).toBe(true);
    expect(resultado.estoqueAtual).toBe(10);
  });

  it("deve bloquear entrada com quantidade negativa", () => {
    const resultado = validarMovimentacao({
      produto,
      tipo: TIPOS_MOVIMENTACAO.ENTRADA,
      quantidade: -5,
    });

    expect(resultado.valido).toBe(false);
  });

  it("deve bloquear entrada que ultrapasse o limite seguro", () => {
    const resultado = validarMovimentacao({
      produto: {
        ...produto,
        estoque: Number.MAX_SAFE_INTEGER,
      },
      tipo: TIPOS_MOVIMENTACAO.ENTRADA,
      quantidade: 1,
    });

    expect(resultado.valido).toBe(false);
  });
});

// =========================================
// TESTES DE SAÍDA
// =========================================

describe("Movimentações de saída", () => {
  it("deve registrar uma saída válida", () => {
    const resultado = validarMovimentacao({
      produto,
      tipo: TIPOS_MOVIMENTACAO.SAIDA,
      quantidade: 5,
      observacao: "Ajuste de inventário",
    });

    expect(resultado.valido).toBe(true);
    expect(resultado.estoqueAnterior).toBe(20);
    expect(resultado.estoqueAtual).toBe(15);
  });

  it("deve permitir retirada de todo o estoque", () => {
    const resultado = validarMovimentacao({
      produto,
      tipo: TIPOS_MOVIMENTACAO.SAIDA,
      quantidade: 20,
      observacao: "Retirada",
    });

    expect(resultado.valido).toBe(true);
    expect(resultado.estoqueAtual).toBe(0);
  });

  it("deve bloquear saída superior ao estoque", () => {
    const resultado = validarMovimentacao({
      produto,
      tipo: TIPOS_MOVIMENTACAO.SAIDA,
      quantidade: 25,
      observacao: "Retirada",
    });

    expect(resultado.valido).toBe(false);
  });

  it("deve bloquear saída sem motivo", () => {
    const resultado = validarMovimentacao({
      produto,
      tipo: TIPOS_MOVIMENTACAO.SAIDA,
      quantidade: 5,
      observacao: "",
    });

    expect(resultado.valido).toBe(false);
  });

  it("deve bloquear saída em estoque zerado", () => {
    const resultado = validarMovimentacao({
      produto: {
        ...produto,
        estoque: 0,
      },
      tipo: TIPOS_MOVIMENTACAO.SAIDA,
      quantidade: 1,
      observacao: "Retirada",
    });

    expect(resultado.valido).toBe(false);
  });
});

// =========================================
// TESTES DE INTEGRIDADE
// =========================================

describe("Integridade das movimentações", () => {
  it("deve rejeitar produto inexistente", () => {
    const resultado = validarMovimentacao({
      produto: null,
      tipo: TIPOS_MOVIMENTACAO.ENTRADA,
      quantidade: 5,
    });

    expect(resultado.valido).toBe(false);
  });

  it("deve rejeitar tipo de movimentação inválido", () => {
    const resultado = validarMovimentacao({
      produto,
      tipo: "invalido",
      quantidade: 5,
    });

    expect(resultado.valido).toBe(false);
  });

  it("deve rejeitar produto com saldo inconsistente", () => {
    const resultado = validarMovimentacao({
      produto: {
        ...produto,
        estoque: -10,
      },
      tipo: TIPOS_MOVIMENTACAO.ENTRADA,
      quantidade: 5,
    });

    expect(resultado.valido).toBe(false);
  });

  it("não deve modificar o produto original", () => {
    const produtoOriginal = {
      ...produto,
    };

    validarMovimentacao({
      produto: produtoOriginal,
      tipo: TIPOS_MOVIMENTACAO.ENTRADA,
      quantidade: 10,
    });

    expect(produtoOriginal.estoque).toBe(20);
  });

  it("deve remover espaços extras da observação", () => {
    const resultado = validarMovimentacao({
      produto,
      tipo: TIPOS_MOVIMENTACAO.ENTRADA,
      quantidade: 5,
      observacao: "  Reposição  ",
    });

    expect(resultado.valido).toBe(true);
    expect(resultado.observacao).toBe("Reposição");
  });
});
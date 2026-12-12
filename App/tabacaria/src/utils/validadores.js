// Remove todos os caracteres que não são números

export const somenteNumeros = (valor) =>
  String(valor ?? "").replace(/\D/g, "");

// Validação do CPF

export function validarCPF(valor) {
  const texto = String(valor ?? "").trim();

  if (!/^(\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(texto)) {
    return false;
  }

  const cpf = somenteNumeros(texto);

  // Bloqueia CPF com todos os números iguais

  if (/^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  // Calcula os dígitos verificadores

  for (const tamanho of [9, 10]) {
    let soma = 0;

    for (let i = 0; i < tamanho; i++) {
      soma += Number(cpf[i]) * (tamanho + 1 - i);
    }

    const resto = soma % 11;

    const digito = resto < 2 ? 0 : 11 - resto;

    if (digito !== Number(cpf[tamanho])) {
      return false;
    }
  }

  return true;
}

// Validação do telefone

export function validarTelefone(valor) {
  const texto = String(valor ?? "").trim();

  if (!/^(\d{10,11}|\(\d{2}\) \d{4,5}-\d{4})$/.test(texto)) {
    return false;
  }

  return /^[1-9]\d(?:[2-5]\d{7}|9\d{8})$/.test(
    somenteNumeros(texto)
  );
}

// Validação do CEP

export function validarCEP(valor) {
  const texto = String(valor ?? "").trim();

  return (
    /^\d{5}-?\d{3}$/.test(texto) &&
    somenteNumeros(texto) !== "00000000"
  );
}
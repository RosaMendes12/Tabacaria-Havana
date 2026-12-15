package com.escola.Senai.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Pattern;

import org.hibernate.validator.constraints.br.CPF;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ClienteAtualizacaoDTO {

    @NotBlank(message = "O nome é obrigatório.")
    @Size(
        min = 3,
        max = 120,
        message = "O nome deve conter entre 3 e 120 caracteres."
    )
    private String nome;

    @NotBlank(message = "O CPF é obrigatório.")
    @CPF(message = "O CPF informado é inválido.")
    private String cpf;

    @NotBlank(message = "O telefone é obrigatório.")
    @Pattern(
        regexp = "^(?:[1-9]\\d|\\([1-9]\\d\\) ?)(?:[2-5]\\d{3}|9\\d{4})-?\\d{4}$",
        message = "O telefone informado é inválido."
    )
    private String telefone;

    @NotBlank(message = "O CEP é obrigatório.")
    @Pattern(
        regexp = "^(?!00000-?000$)\\d{5}-?\\d{3}$",
        message = "O CEP informado é inválido."
    )
    private String cep;

    @NotBlank(message = "O endereço é obrigatório.")
    @Size(
        max = 250,
        message = "O endereço deve conter até 250 caracteres."
    )
    private String endereco;

    @NotBlank(message = "O status é obrigatório.")
    @Pattern(
        regexp = "^(Ativo|Inativo)$",
        message = "O status deve ser Ativo ou Inativo."
    )
    private String status;
}
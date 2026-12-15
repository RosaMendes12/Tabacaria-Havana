package com.escola.Senai.controller;

import com.escola.Senai.dto.ClienteCadastroDTO;
import com.escola.Senai.dto.ClienteAtualizacaoDTO;
import com.escola.Senai.model.Cliente;
import com.escola.Senai.repository.ClienteRepository;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = {
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "http://127.0.0.1:5173",
        "http://localhost:5173"
})
@RestController
@RequestMapping("/clientes")
public class ClienteController {

    @Autowired
    private ClienteRepository clienteRepository;

    // =========================================
    // LISTAR TODOS OS CLIENTES
    // =========================================

    @GetMapping
    public List<Cliente> listarTodos() {

        return clienteRepository.findAll();
    }

    // =========================================
    // BUSCAR CLIENTE POR ID
    // =========================================

    @GetMapping("/{id}")
    public ResponseEntity<Cliente> listarPorId(
            @PathVariable Long id) {

        return clienteRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // =========================================
    // CADASTRAR CLIENTE
    // =========================================

    @PostMapping
    public ResponseEntity<Cliente> cadastrar(
            @Valid @RequestBody ClienteCadastroDTO dto) {

        Cliente cliente = new Cliente();

        cliente.setNome(dto.getNome());
        cliente.setCpf(dto.getCpf());
        cliente.setTelefone(dto.getTelefone());
        cliente.setCep(dto.getCep());
        cliente.setEndereco(dto.getEndereco());

        // Todo novo cliente inicia como Ativo.
        cliente.setStatus("Ativo");

        Cliente clienteSalvo =
                clienteRepository.save(cliente);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(clienteSalvo);
    }

    // =========================================
    // ATUALIZAR CLIENTE
    // =========================================

    @PutMapping("/{id}")
    public ResponseEntity<Cliente> atualizar(
            @PathVariable Long id,
            @Valid @RequestBody ClienteAtualizacaoDTO dto) {

        return clienteRepository.findById(id)
                .map(clienteExistente -> {

                    clienteExistente.setNome(
                            dto.getNome());

                    clienteExistente.setCpf(
                            dto.getCpf());

                    clienteExistente.setTelefone(
                            dto.getTelefone());

                    clienteExistente.setCep(
                            dto.getCep());

                    clienteExistente.setEndereco(
                            dto.getEndereco());

                    clienteExistente.setStatus(
                            dto.getStatus());

                    Cliente clienteSalvo =
                            clienteRepository.save(clienteExistente);

                    return ResponseEntity.ok(clienteSalvo);

                })
                .orElse(ResponseEntity.notFound().build());
    }

    // =========================================
    // EXCLUIR CLIENTE
    // =========================================

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(
            @PathVariable Long id) {

        if (!clienteRepository.existsById(id)) {

            return ResponseEntity.notFound().build();
        }

        clienteRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}
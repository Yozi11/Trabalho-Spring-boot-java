package com.estoque.trabalho.controller;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.estoque.trabalho.model.Movimentacao;
import com.estoque.trabalho.service.MovimentacaoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/movimentacoes")
@RequiredArgsConstructor
public class MovimentacaoController {

    private final MovimentacaoService movimentacaoService;

    @GetMapping
    public List<Movimentacao> listarHistorico() {
        return movimentacaoService.listarHistorico();
    }

    @PostMapping
    public ResponseEntity<Movimentacao> registrar(@Valid @RequestBody Movimentacao movimentacao) {
        Movimentacao salva = movimentacaoService.registrar(movimentacao);
        return ResponseEntity.status(HttpStatus.CREATED).body(salva);
    }
}
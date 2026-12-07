package com.estoque.trabalho.service;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.estoque.trabalho.model.Movimentacao;
import com.estoque.trabalho.model.Produto;
import com.estoque.trabalho.model.TipoMovimentacao;
import com.estoque.trabalho.repository.MovimentacaoRepository;
import com.estoque.trabalho.repository.ProdutoRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MovimentacaoService {

    private final MovimentacaoRepository movimentacaoRepository;
    private final ProdutoRepository produtoRepository;
    private final UsuarioService usuarioService;

    @Transactional
    public Movimentacao registrar(Movimentacao movimentacao) {
        if (movimentacao.getQuantidade() == null || movimentacao.getQuantidade() <= 0) {
            throw new IllegalArgumentException("A quantidade movimentada deve ser maior que zero.");
        }

        if (movimentacao.getProduto() == null || movimentacao.getProduto().getId() == null) {
            throw new IllegalArgumentException("Selecione um produto.");
        }

        Produto produto = produtoRepository.findById(movimentacao.getProduto().getId())
            .orElseThrow(() -> new IllegalArgumentException("Produto não encontrado."));

        if (movimentacao.getTipo() == TipoMovimentacao.SAIDA) {
            if (movimentacao.getQuantidade() > produto.getQuantidade()) {
                throw new IllegalArgumentException(
                    "Estoque insuficiente para saída. Disponível: " + produto.getQuantidade()
                );
            }
            produto.setQuantidade(produto.getQuantidade() - movimentacao.getQuantidade());
        } else {
            produto.setQuantidade(produto.getQuantidade() + movimentacao.getQuantidade());
        }

        produtoRepository.save(produto);

        movimentacao.setProduto(produto);
        movimentacao.setUsuario(usuarioService.buscarUsuarioLogado());
        movimentacao.setDataHora(LocalDateTime.now());

        return movimentacaoRepository.save(movimentacao);
    }

    public List<Movimentacao> listarHistorico() {
        return movimentacaoRepository.findAllByOrderByDataHoraDesc();
    }
}
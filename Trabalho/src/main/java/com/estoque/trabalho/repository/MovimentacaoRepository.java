package com.estoque.trabalho.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.estoque.trabalho.model.Movimentacao;

public interface MovimentacaoRepository extends JpaRepository<Movimentacao, Long> {
    List<Movimentacao> findAllByOrderByDataHoraDesc();
    boolean existsByProdutoId(Long produtoId);
}
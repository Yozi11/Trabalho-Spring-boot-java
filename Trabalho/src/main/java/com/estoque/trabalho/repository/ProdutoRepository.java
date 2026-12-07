package com.estoque.trabalho.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.estoque.trabalho.model.Produto;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    List<Produto> findByNomeContainingIgnoreCase(String nome);
    boolean existsByCategoriaId(Long categoriaId);
}
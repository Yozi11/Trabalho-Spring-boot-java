package com.estoque.trabalho.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.estoque.trabalho.model.Categoria;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
    List<Categoria> findByNomeContainingIgnoreCase(String nome);
}
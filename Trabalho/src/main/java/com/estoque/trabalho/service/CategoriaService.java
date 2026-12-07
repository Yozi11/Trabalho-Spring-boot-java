package com.estoque.trabalho.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.estoque.trabalho.model.Categoria;
import com.estoque.trabalho.repository.CategoriaRepository;
import com.estoque.trabalho.repository.ProdutoRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoriaService {

    private final CategoriaRepository categoriaRepository;
    private final ProdutoRepository produtoRepository;

    public List<Categoria> listar(String busca) {
        if (busca != null && !busca.isBlank()) {
            return categoriaRepository.findByNomeContainingIgnoreCase(busca);
        }
        return categoriaRepository.findAll();
    }

    public Categoria buscarPorId(Long id) {
        return categoriaRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Categoria não encontrada."));
    }

    public Categoria salvar(Categoria categoria) {
        return categoriaRepository.save(categoria);
    }

    public Categoria atualizar(Long id, Categoria dados) {
        Categoria existente = buscarPorId(id);
        existente.setNome(dados.getNome());
        existente.setDescricao(dados.getDescricao());
        return categoriaRepository.save(existente);
    }

    public void excluir(Long id) {
        Categoria existente = buscarPorId(id);
        if (produtoRepository.existsByCategoriaId(existente.getId())) {
            throw new IllegalArgumentException(
                "Não é possível excluir esta categoria pois existem produtos vinculados a ela."
            );
        }
        categoriaRepository.delete(existente);
    }
}
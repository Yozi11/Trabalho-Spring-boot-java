package com.estoque.trabalho.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.estoque.trabalho.model.Categoria;
import com.estoque.trabalho.model.Produto;
import com.estoque.trabalho.repository.CategoriaRepository;
import com.estoque.trabalho.repository.MovimentacaoRepository;
import com.estoque.trabalho.repository.ProdutoRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProdutoService {

    private final ProdutoRepository produtoRepository;
    private final CategoriaRepository categoriaRepository;
    private final MovimentacaoRepository movimentacaoRepository;
    private final UsuarioService usuarioService;

    public List<Produto> listar(String busca) {
        if (busca != null && !busca.isBlank()) {
            return produtoRepository.findByNomeContainingIgnoreCase(busca);
        }
        return produtoRepository.findAll();
    }

    public Produto buscarPorId(Long id) {
        return produtoRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Produto não encontrado."));
    }

    public Produto salvar(Produto produto) {
        Categoria categoria = validarCategoria(produto.getCategoria());
        produto.setCategoria(categoria);
        produto.setUsuario(usuarioService.buscarUsuarioLogado());
        return produtoRepository.save(produto);
    }

    public Produto atualizar(Long id, Produto dados) {
        Produto existente = buscarPorId(id);
        Categoria categoria = validarCategoria(dados.getCategoria());

        existente.setNome(dados.getNome());
        existente.setQuantidade(dados.getQuantidade());
        existente.setPreco(dados.getPreco());
        existente.setCategoria(categoria);

        return produtoRepository.save(existente);
    }

    public void excluir(Long id) {
        Produto existente = buscarPorId(id);
        if (movimentacaoRepository.existsByProdutoId(existente.getId())) {
            throw new IllegalArgumentException(
                "Não é possível excluir um produto que já possui movimentações registradas."
            );
        }
        produtoRepository.delete(existente);
    }

    private Categoria validarCategoria(Categoria categoria) {
        if (categoria == null || categoria.getId() == null) {
            throw new IllegalArgumentException("Selecione uma categoria válida.");
        }
        return categoriaRepository.findById(categoria.getId())
            .orElseThrow(() -> new IllegalArgumentException("Categoria informada não existe."));
    }
}
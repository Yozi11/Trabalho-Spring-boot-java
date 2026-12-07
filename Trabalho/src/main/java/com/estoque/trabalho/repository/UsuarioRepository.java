package com.estoque.trabalho.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.estoque.trabalho.model.*;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Optional<Usuario> findByLogin(String login);
    boolean existsByLogin(String login);
}
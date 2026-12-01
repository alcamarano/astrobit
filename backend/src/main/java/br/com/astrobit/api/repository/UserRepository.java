package br.com.astrobit.api.repository;

import br.com.astrobit.api.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

/**
 * Acesso ao banco para os usuários
 * O Spring Data gera a implementação automaticamente
 * Os métodos declarados aqui têm a consulta montada a partir do próprio nome
 */
public interface UserRepository extends JpaRepository<User, UUID> {

    // Busca o usuário pelo e-mail, usado no login
    Optional<User> findByEmail(String email);

    // Verifica se o e-mail já está cadastrado, usado no cadastro
    boolean existsByEmail(String email);
}

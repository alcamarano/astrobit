package br.com.astrobit.api.repository;

import br.com.astrobit.api.entity.Habit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Acesso ao banco para os hábitos
 * O Spring Data gera a implementação automaticamente
 * Os métodos declarados aqui têm a consulta montada a partir do próprio nome
 */
public interface HabitRepository extends JpaRepository<Habit, UUID> {

    // Todos os hábitos do usuário, em ordem alfabética pelo nome
    List<Habit> findByUserIdOrderByNameAsc(UUID userId);

    // Busca um hábito só se ele pertencer ao usuário
    // Hábito de outro usuário volta vazio, como se não existisse
    Optional<Habit> findByIdAndUserId(UUID id, UUID userId);
}

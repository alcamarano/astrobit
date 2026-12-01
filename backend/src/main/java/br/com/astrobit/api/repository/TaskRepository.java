package br.com.astrobit.api.repository;

import br.com.astrobit.api.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Acesso ao banco para as tarefas
 * O Spring Data gera a implementação automaticamente
 * Os métodos declarados aqui têm a consulta montada a partir do próprio nome
 */
public interface TaskRepository extends JpaRepository<Task, UUID> {

    // Todas as tarefas do usuário, da data mais próxima para a mais distante
    List<Task> findByUserIdOrderByDueDateAsc(UUID userId);

    // Tarefas do usuário filtradas pelo status de conclusão, ordenadas pela data
    // true = concluídas | false = pendentes
    List<Task> findByUserIdAndCompletedOrderByDueDateAsc(UUID userId, boolean completed);

    // Busca uma tarefa só se ela pertencer ao usuário
    // Tarefa de outro usuário volta vazia, como se não existisse
    Optional<Task> findByIdAndUserId(UUID id, UUID userId);
}

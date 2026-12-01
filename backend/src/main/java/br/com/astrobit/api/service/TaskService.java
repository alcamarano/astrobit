package br.com.astrobit.api.service;

import br.com.astrobit.api.dto.TaskCompletionRequest;
import br.com.astrobit.api.dto.TaskRequest;
import br.com.astrobit.api.dto.TaskResponse;
import br.com.astrobit.api.entity.Task;
import br.com.astrobit.api.exception.TaskNotFoundException;
import br.com.astrobit.api.repository.TaskRepository;
import br.com.astrobit.api.repository.UserRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

/**
 * Regras de negócio das tarefas: listagem com filtro, criação, edição, conclusão e exclusão
 * Recebe e devolve DTOs; a entidade não sai daqui
 * Toda operação considera só as tarefas do usuário autenticado
 */
@Service
public class TaskService {
    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public TaskService(TaskRepository taskRepository, UserRepository userRepository) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    /**
     * Lista as tarefas do usuário ordenadas pela data
     * Filtros: "pending" (pendentes), "done" (concluídas)
     * qualquer outro valor devolve todas
     */
    @Transactional(readOnly = true)
    public List<TaskResponse> list(UUID userId, String status) {
        List<Task> tasks = switch (status) {
            case "pending" -> taskRepository.findByUserIdAndCompletedOrderByDueDateAsc(userId, false);
            case "done" -> taskRepository.findByUserIdAndCompletedOrderByDueDateAsc(userId, true);
            default -> taskRepository.findByUserIdOrderByDueDateAsc(userId);
        };

        return tasks.stream().map(TaskResponse::from).toList();
    }

    @Transactional
    public TaskResponse create(UUID userId, TaskRequest taskRequest) {
        Task task = new Task();

        task.setTitle(taskRequest.title());
        task.setDescription(blankToNull(taskRequest.description()));
        task.setDueDate(taskRequest.dueDate());

        // getReferenceById não consulta o banco, só cria uma referência com o id
        // Basta para gravar o user_id da tarefa
        task.setUser(userRepository.getReferenceById(userId));

        Task savedTask = taskRepository.save(task);

        return TaskResponse.from(savedTask);
    }

    /**
     * Edita título, descrição e data de uma tarefa existente
     * Lança TaskNotFoundException (404) se a tarefa não existir ou for de outro usuário
     */
    @Transactional
    public TaskResponse update(UUID userId, UUID id, TaskRequest taskRequest) {
        Task task = findTaskById(userId, id);

        task.setTitle(taskRequest.title());
        task.setDescription(blankToNull(taskRequest.description()));
        task.setDueDate(taskRequest.dueDate());

        Task savedTask = taskRepository.save(task);

        return TaskResponse.from(savedTask);
    }

    /**
     * Marca ou desmarca a tarefa como concluída
     * Lança TaskNotFoundException (404) se a tarefa não existir ou for de outro usuário
     */
    @Transactional
    public TaskResponse updateCompletion(UUID userId, UUID id, TaskCompletionRequest taskCompletionRequest) {
        Task task = findTaskById(userId, id);

        task.setCompleted(taskCompletionRequest.completed());

        // Concluir registra o momento da conclusão; desmarcar apaga esse registro
        if (taskCompletionRequest.completed()) {
            task.setCompletedAt(Instant.now());
        } else {
            task.setCompletedAt(null);
        }

        Task savedTask = taskRepository.save(task);

        return TaskResponse.from(savedTask);
    }

    /**
     * Apaga uma tarefa
     * Lança TaskNotFoundException (404) se a tarefa não existir ou for de outro usuário
     */
    @Transactional
    public void delete(UUID userId, UUID id) {
        Task task = findTaskById(userId, id);

        taskRepository.delete(task);
    }

    // Busca usada por update, updateCompletion e delete
    // Filtra pelo dono: tarefa de outro usuário é tratada como não encontrada
    private Task findTaskById(UUID userId, UUID id) {
        return taskRepository.findByIdAndUserId(id, userId).orElseThrow(() -> new TaskNotFoundException("Tarefa não encontrada."));
    }

    // Texto vazio ou só com espaços vira null, para "sem valor" ter uma única representação no banco
    private String blankToNull(String value) {
        if (value == null || value.isBlank()) {
            return null;
        } else {
            return value;
        }
    }
}

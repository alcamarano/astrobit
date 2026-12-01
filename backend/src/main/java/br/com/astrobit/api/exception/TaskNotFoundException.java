package br.com.astrobit.api.exception;

/**
 * Lançada quando a tarefa não existe ou pertence a outro usuário
 * O GlobalExceptionHandler transforma esta exceção em uma resposta 404
 */
public class TaskNotFoundException extends RuntimeException {
    public TaskNotFoundException(String message) {
        super(message);
    }
}

package br.com.astrobit.api.exception;

/**
 * Lançada ao tentar desmarcar um dia que não está marcado
 * O GlobalExceptionHandler transforma esta exceção em uma resposta 404
 */
public class HabitCheckNotFoundException extends RuntimeException {
    public HabitCheckNotFoundException(String message) {
        super(message);
    }
}

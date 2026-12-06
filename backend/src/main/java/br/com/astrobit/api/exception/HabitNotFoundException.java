package br.com.astrobit.api.exception;

/**
 * Lançada quando o hábito não existe ou pertence a outro usuário
 * O GlobalExceptionHandler transforma esta exceção em uma resposta 404
 */
public class HabitNotFoundException extends RuntimeException {
    public HabitNotFoundException(String message) {
        super(message);
    }
}

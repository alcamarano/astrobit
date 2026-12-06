package br.com.astrobit.api.exception;

/**
 * Lançada ao tentar marcar um dia da semana que não está programado no hábito
 * O GlobalExceptionHandler transforma esta exceção em uma resposta 400
 */
public class DayNotScheduledException extends RuntimeException {
    public DayNotScheduledException(String message) {
        super(message);
    }
}

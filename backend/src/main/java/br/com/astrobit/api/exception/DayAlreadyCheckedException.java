package br.com.astrobit.api.exception;

/**
 * Lançada ao tentar marcar um dia que já foi marcado
 * O GlobalExceptionHandler transforma esta exceção em uma resposta 409
 */
public class DayAlreadyCheckedException extends RuntimeException {
    public DayAlreadyCheckedException(String message) {
        super(message);
    }
}

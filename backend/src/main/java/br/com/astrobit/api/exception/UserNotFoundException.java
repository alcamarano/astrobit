package br.com.astrobit.api.exception;

/**
 * Lançada quando o usuário do token não existe mais no banco (ex.: conta apagada)
 * Tratada no GlobalExceptionHandler como 404
 */
public class UserNotFoundException extends RuntimeException {
    public UserNotFoundException(String message) {
        super(message);
    }
}

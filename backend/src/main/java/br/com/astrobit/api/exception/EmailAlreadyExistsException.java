package br.com.astrobit.api.exception;

/**
 * Lançada quando alguém tenta se cadastrar com um e-mail já cadastrado
 * O GlobalExceptionHandler transforma esta exceção em uma resposta 409
 */
public class EmailAlreadyExistsException extends RuntimeException {
    public EmailAlreadyExistsException(String message) {
        super(message);
    }
}

package br.com.astrobit.api.exception;

/**
 * Lançada quando alguém abaixo da idade mínima tenta se cadastrar
 * O GlobalExceptionHandler transforma esta exceção em uma resposta 400
 */
public class UnderageUserException extends RuntimeException {
    public UnderageUserException(String message) {
        super(message);
    }
}

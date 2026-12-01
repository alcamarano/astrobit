package br.com.astrobit.api.exception;

/**
 * Lançada quando o e-mail não existe ou a senha não confere no login
 * Os dois casos usam a mesma mensagem para não revelar quais e-mails estão cadastrados
 * O GlobalExceptionHandler transforma esta exceção em uma resposta 401
 */
public class InvalidCredentialsException extends RuntimeException {
    public InvalidCredentialsException(String message) {
        super(message);
    }
}

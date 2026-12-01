package br.com.astrobit.api.dto;

/**
 * Resposta do login com o token JWT
 * O cliente envia o token no cabeçalho Authorization (Bearer) nas próximas requisições
 */
public record TokenResponse(
        String token
) {
}

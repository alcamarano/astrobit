package br.com.astrobit.api.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * Dados recebidos para fazer login (POST)
 * As validações são verificadas pelo @Valid no controller
 * Se alguma falhar, a API responde 400 com a mensagem definida aqui
 */
public record LoginRequest(

        @NotBlank(message = "O e-mail é obrigatório.")
        String email,

        @NotBlank(message = "A senha é obrigatória.")
        String password
) {
}

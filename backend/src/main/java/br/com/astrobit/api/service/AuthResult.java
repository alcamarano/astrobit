package br.com.astrobit.api.service;

import br.com.astrobit.api.dto.UserResponse;

/**
 * Resultado do cadastro e do login: a pessoa e o token dela
 * Fica no service, e não no dto, porque não sai na API do jeito que está
 * O controller põe o token no cookie e devolve só a pessoa no corpo da resposta
 */
public record AuthResult(
        UserResponse user,
        String token
) {
}

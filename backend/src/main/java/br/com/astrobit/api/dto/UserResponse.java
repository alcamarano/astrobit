package br.com.astrobit.api.dto;

import br.com.astrobit.api.entity.User;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

/**
 * Formato de um usuário nas respostas da API
 * A entidade nunca é devolvida diretamente
 * Ela é sempre convertida para este DTO
 * Não inclui o hash da senha
 */
public record UserResponse(
        UUID id,
        String name,
        String email,
        LocalDate birthDate,
        Instant createdAt
) {
    /**
     * Converte a entidade User para o formato de resposta
     * Concentra a conversão em um só lugar para não repeti-la no service
     */
    public static UserResponse from(User user) {
        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getBirthDate(),
                user.getCreatedAt()
        );
    }
}

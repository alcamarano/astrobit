package br.com.astrobit.api.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;

import java.util.Set;

/**
 * Dados recebidos para criar ou editar um hábito (POST e PUT)
 * As validações são verificadas pelo @Valid no controller
 * Se alguma falhar, a API responde 400 com a mensagem definida aqui
 */
public record HabitRequest(

        @NotBlank(message = "O nome é obrigatório.")
        @Size(max = 100, message = "O nome deve ter no máximo 100 caracteres.")
        String name,

        @Size(max = 300, message = "A descrição deve ter no máximo 300 caracteres.")
        String description,

        // Dias da semana em que o hábito conta: 1 (segunda) a 7 (domingo)
        // @NotEmpty valida a coleção; @Min e @Max dentro do Set validam cada dia
        @NotEmpty(message = "Escolha pelo menos um dia.")
        Set<@Min(value = 1, message = "Dia da semana inválido.") @Max(value = 7, message = "Dia da semana inválido.") Short> days
) {
}

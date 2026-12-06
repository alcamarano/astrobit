package br.com.astrobit.api.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;

import java.time.LocalDate;

/**
 * Dados recebidos para marcar um dia como cumprido (POST)
 * Dias passados podem ser marcados; dias futuros não
 */
public record HabitCheckRequest(

        // @PastOrPresent aceita null, por isso o @NotNull junto
        @NotNull(message = "A data é obrigatória.")
        @PastOrPresent(message = "Não é possível marcar um dia futuro.")
        LocalDate date
) {
}

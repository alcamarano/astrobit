package br.com.astrobit.api.dto;

import br.com.astrobit.api.entity.Habit;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

/**
 * Formato de um hábito nas respostas da API
 * Parte dos campos vem da entidade e parte é calculada pelo service (weekChecks e streak)
 */
public record HabitResponse(
        UUID id,
        String name,
        String description,
        // Dias programados em ordem crescente: o Set da entidade não garante ordem
        List<Short> days,
        // Datas marcadas na semana pedida
        List<LocalDate> weekChecks,
        // Sequência atual de dias programados cumpridos
        int streak,
        Instant createdAt
) {
    /**
     * Converte a entidade Habit para o formato de resposta
     * Recebe a semana e a sequência já calculadas pelo service
     */
    public static HabitResponse from(Habit habit, List<LocalDate> weekChecks, int streak) {
        return new HabitResponse(
                habit.getId(),
                habit.getName(),
                habit.getDescription(),
                habit.getDays().stream().sorted().toList(),
                weekChecks,
                streak,
                habit.getCreatedAt()
        );
    }
}

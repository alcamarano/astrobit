package br.com.astrobit.api.repository;

import br.com.astrobit.api.entity.HabitCheck;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Acesso ao banco para as marcações dos hábitos
 * Não filtra pelo usuário: o service confere o dono do hábito antes de consultar as marcações
 */
public interface HabitCheckRepository extends JpaRepository<HabitCheck, UUID> {

    // Verifica se o dia já foi marcado, usado antes de marcar
    boolean existsByHabitIdAndCheckDate(UUID habitId, LocalDate checkDate);

    // Busca a marcação de um dia, usado para desmarcar
    Optional<HabitCheck> findByHabitIdAndCheckDate(UUID habitId, LocalDate checkDate);

    // Marcações entre duas datas, usado para montar a semana (segunda a domingo)
    List<HabitCheck> findByHabitIdAndCheckDateBetween(UUID habitId, LocalDate startDate, LocalDate endDate);

    // Todas as marcações, da mais recente para a mais antiga, usado no cálculo da sequência
    List<HabitCheck> findByHabitIdOrderByCheckDateDesc(UUID habitId);
}

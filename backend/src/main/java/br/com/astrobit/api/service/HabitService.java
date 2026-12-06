package br.com.astrobit.api.service;

import br.com.astrobit.api.dto.HabitCheckRequest;
import br.com.astrobit.api.dto.HabitRequest;
import br.com.astrobit.api.dto.HabitResponse;
import br.com.astrobit.api.entity.Habit;
import br.com.astrobit.api.entity.HabitCheck;
import br.com.astrobit.api.exception.DayAlreadyCheckedException;
import br.com.astrobit.api.exception.DayNotScheduledException;
import br.com.astrobit.api.exception.HabitCheckNotFoundException;
import br.com.astrobit.api.exception.HabitNotFoundException;
import br.com.astrobit.api.repository.HabitCheckRepository;
import br.com.astrobit.api.repository.HabitRepository;
import br.com.astrobit.api.repository.UserRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Regras de negócio dos hábitos: listagem com a semana e a sequência, criação, edição, exclusão e marcação dos dias
 * Recebe e devolve DTOs; a entidade não sai daqui
 * Toda operação considera só os hábitos do usuário autenticado
 */
@Service
public class HabitService {
    private static final String DAY_ALREADY_CHECKED_MESSAGE = "Este dia já foi marcado.";

    private final HabitRepository habitRepository;
    private final HabitCheckRepository habitCheckRepository;
    private final UserRepository userRepository;

    public HabitService(HabitRepository habitRepository, HabitCheckRepository habitCheckRepository, UserRepository userRepository) {
        this.habitRepository = habitRepository;
        this.habitCheckRepository = habitCheckRepository;
        this.userRepository = userRepository;
    }

    /**
     * Lista os hábitos do usuário com as marcações da semana e a sequência atual
     * Qualquer data é ajustada para a segunda-feira da sua semana
     */
    @Transactional(readOnly = true)
    public List<HabitResponse> list(UUID userId, LocalDate week) {
        LocalDate monday = week.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));

        List<Habit> habits = habitRepository.findByUserIdOrderByNameAsc(userId);

        List<HabitResponse> responses = new ArrayList<>();

        for (Habit habit : habits) {
            responses.add(toResponse(habit, monday));
        }

        return responses;
    }

    @Transactional
    public HabitResponse create(UUID userId, HabitRequest habitRequest) {
        Habit habit = new Habit();

        habit.setName(habitRequest.name());
        habit.setDescription(blankToNull(habitRequest.description()));
        habit.setDays(habitRequest.days());
        // getReferenceById não consulta o banco, só cria uma referência com o id
        habit.setUser(userRepository.getReferenceById(userId));

        Habit savedHabit = habitRepository.save(habit);

        // Hábito novo ainda não tem marcações: semana vazia e sequência 0
        return HabitResponse.from(savedHabit, List.of(), 0);
    }

    /**
     * Edita nome, descrição e dias programados
     * Lança HabitNotFoundException (404) se o hábito não existir ou for de outro usuário
     */
    @Transactional
    public HabitResponse update(UUID userId, UUID id, HabitRequest habitRequest) {
        Habit habit = findHabitById(userId, id);

        habit.setName(habitRequest.name());
        habit.setDescription(blankToNull(habitRequest.description()));
        habit.setDays(habitRequest.days());

        Habit savedHabit = habitRepository.save(habit);

        // A resposta mostra a semana atual
        LocalDate monday = LocalDate.now().with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));

        return toResponse(savedHabit, monday);
    }

    /**
     * Apaga o hábito; os dias programados e as marcações vão junto pelo ON DELETE CASCADE
     * Lança HabitNotFoundException (404) se o hábito não existir ou for de outro usuário
     */
    @Transactional
    public void delete(UUID userId, UUID id) {
        Habit habit = findHabitById(userId, id);

        habitRepository.delete(habit);
    }

    /**
     * Marca um dia como cumprido
     * Lança DayNotScheduledException (400) se o dia não estiver programado
     * e DayAlreadyCheckedException (409) se já estiver marcado
     */
    @Transactional
    public void check(UUID userId, UUID habitId, HabitCheckRequest habitCheckRequest) {
        Habit habit = findHabitById(userId, habitId);

        // getValue devolve 1 (segunda) a 7 (domingo), a mesma convenção da tabela
        // O cast para short é necessário: um Integer nunca é igual a um Short no contains
        short dayOfWeek = (short) habitCheckRequest.date().getDayOfWeek().getValue();

        if (!habit.getDays().contains(dayOfWeek)) {
            throw new DayNotScheduledException("Este dia não está programado para o hábito.");
        }

        if (habitCheckRepository.existsByHabitIdAndCheckDate(habitId, habitCheckRequest.date())) {
            throw new DayAlreadyCheckedException(DAY_ALREADY_CHECKED_MESSAGE);
        }

        HabitCheck habitCheck = new HabitCheck();

        habitCheck.setHabit(habit);
        habitCheck.setCheckDate(habitCheckRequest.date());

        // Marcações simultâneas do mesmo dia podem passar pelo existsBy
        // O UNIQUE do banco barra a segunda, e o erro é traduzido para 409 em vez de 500
        try {
            habitCheckRepository.saveAndFlush(habitCheck);
        } catch (DataIntegrityViolationException ex) {
            throw new DayAlreadyCheckedException(DAY_ALREADY_CHECKED_MESSAGE);
        }
    }

    /**
     * Desmarca um dia
     * Lança HabitCheckNotFoundException (404) se o dia não estiver marcado
     */
    @Transactional
    public void uncheck(UUID userId, UUID habitId, LocalDate date) {
        // Só confere o dono: hábito de outro usuário responde 404 antes de mexer nas marcações
        findHabitById(userId, habitId);

        HabitCheck habitCheck = habitCheckRepository.findByHabitIdAndCheckDate(habitId, date).orElseThrow(() -> new HabitCheckNotFoundException("Este dia não está marcado."));

        habitCheckRepository.delete(habitCheck);
    }

    // Monta a resposta de um hábito com as marcações da semana e a sequência
    // Usado pelo list e pelo update
    private HabitResponse toResponse(Habit habit, LocalDate monday) {
        LocalDate sunday = monday.plusDays(6);

        List<HabitCheck> habitChecks = habitCheckRepository.findByHabitIdAndCheckDateBetween(habit.getId(), monday, sunday);

        List<LocalDate> weekChecks = habitChecks.stream().map(HabitCheck::getCheckDate).toList();

        return HabitResponse.from(habit, weekChecks, calculateStreak(habit));
    }

    /**
     * Conta os dias programados seguidos cumpridos, de hoje para trás
     * Dias de folga são pulados; hoje sem marcação não quebra a sequência, porque o dia ainda não acabou
     * Para no primeiro dia programado sem marcação ou na marcação mais antiga
     */
    private int calculateStreak(Habit habit) {
        List<HabitCheck> checks = habitCheckRepository.findByHabitIdOrderByCheckDateDesc(habit.getId());

        if (checks.isEmpty()) {
            return 0;
        }

        Set<LocalDate> checkedDates = checks.stream().map(HabitCheck::getCheckDate).collect(Collectors.toSet());

        LocalDate oldest = checks.getLast().getCheckDate();

        LocalDate today = LocalDate.now();
        LocalDate day = today;
        int streak = 0;

        while (!day.isBefore(oldest)) {
            short dayOfWeek = (short) day.getDayOfWeek().getValue();

            if (habit.getDays().contains(dayOfWeek)) {
                if (checkedDates.contains(day)) {
                    streak++;
                } else if (!day.equals(today)) {
                    break;
                }
            }

            day = day.minusDays(1);
        }

        return streak;
    }

    // Busca usada por update, delete, check e uncheck
    // Filtra pelo dono: hábito de outro usuário é tratado como não encontrado
    private Habit findHabitById(UUID userId, UUID id) {
        return habitRepository.findByIdAndUserId(id, userId).orElseThrow(() -> new HabitNotFoundException("Hábito não encontrado."));
    }

    // Texto vazio ou só com espaços vira null, para "sem valor" ter uma única representação no banco
    private String blankToNull(String value) {
        if (value == null || value.isBlank()) {
            return null;
        } else {
            return value;
        }
    }
}

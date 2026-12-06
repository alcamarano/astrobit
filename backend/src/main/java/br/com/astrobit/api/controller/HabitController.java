package br.com.astrobit.api.controller;

import br.com.astrobit.api.dto.HabitCheckRequest;
import br.com.astrobit.api.dto.HabitRequest;
import br.com.astrobit.api.dto.HabitResponse;
import br.com.astrobit.api.service.HabitService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

/**
 * Endpoints de hábitos em /api/habits
 * Apenas recebe as requisições e repassa ao HabitService, as regras de negócio ficam no service
 * O id do usuário vem do sub do token (@AuthenticationPrincipal), nunca do JSON ou da URL
 */
@RestController
@RequestMapping("/api/habits")
public class HabitController {
    private final HabitService habitService;

    public HabitController(HabitService habitService) {
        this.habitService = habitService;
    }

    // week é opcional: sem ele, vale a semana atual
    // @DateTimeFormat converte o texto da URL (ex.: 2026-11-30) em LocalDate
    @GetMapping
    public List<HabitResponse> list(@AuthenticationPrincipal Jwt jwt, @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate week) {
        if (week == null) {
            week = LocalDate.now();
        }

        return habitService.list(UUID.fromString(jwt.getSubject()), week);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public HabitResponse create(@AuthenticationPrincipal Jwt jwt, @RequestBody @Valid HabitRequest habitRequest) {
        return habitService.create(UUID.fromString(jwt.getSubject()), habitRequest);
    }

    @PutMapping("/{id}")
    public HabitResponse update(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @RequestBody @Valid HabitRequest habitRequest) {
        return habitService.update(UUID.fromString(jwt.getSubject()), id, habitRequest);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        habitService.delete(UUID.fromString(jwt.getSubject()), id);
    }

    // Responde 201 sem corpo: o front atualiza a semana e a sequência pelo GET da lista
    @PostMapping("/{id}/checks")
    @ResponseStatus(HttpStatus.CREATED)
    public void check(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @RequestBody @Valid HabitCheckRequest habitCheckRequest) {
        habitService.check(UUID.fromString(jwt.getSubject()), id, habitCheckRequest);
    }

    // A data vem na URL, por isso não há corpo na requisição
    @DeleteMapping("/{id}/checks/{date}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void uncheck(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        habitService.uncheck(UUID.fromString(jwt.getSubject()), id, date);
    }
}

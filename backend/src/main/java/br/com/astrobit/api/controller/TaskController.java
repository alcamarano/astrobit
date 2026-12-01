package br.com.astrobit.api.controller;

import br.com.astrobit.api.dto.TaskCompletionRequest;
import br.com.astrobit.api.dto.TaskRequest;
import br.com.astrobit.api.dto.TaskResponse;
import br.com.astrobit.api.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

/**
 * Endpoints de tarefas em /api/tasks
 * Apenas recebe as requisições e repassa ao TaskService, as regras de negócio ficam no service
 * O id do usuário vem do sub do token (@AuthenticationPrincipal), nunca do JSON ou da URL
 */
@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // O padrão "all" evita que o switch do service receba null quando a URL vem sem ?status=
    @GetMapping
    public List<TaskResponse> list(@AuthenticationPrincipal Jwt jwt, @RequestParam(defaultValue = "all") String status) {
        return taskService.list(UUID.fromString(jwt.getSubject()), status);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TaskResponse create(@AuthenticationPrincipal Jwt jwt, @RequestBody @Valid TaskRequest taskRequest) {
        return taskService.create(UUID.fromString(jwt.getSubject()), taskRequest);
    }

    @PutMapping("/{id}")
    public TaskResponse update(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @RequestBody @Valid TaskRequest taskRequest) {
        return taskService.update(UUID.fromString(jwt.getSubject()), id, taskRequest);
    }

    // Mesmo caminho do PUT: o Spring diferencia pelo verbo HTTP
    // PATCH altera só o status de conclusão
    @PatchMapping("/{id}")
    public TaskResponse updateCompletion(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id, @RequestBody @Valid TaskCompletionRequest taskCompletionRequest) {
        return taskService.updateCompletion(UUID.fromString(jwt.getSubject()), id, taskCompletionRequest);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        taskService.delete(UUID.fromString(jwt.getSubject()), id);
    }
}

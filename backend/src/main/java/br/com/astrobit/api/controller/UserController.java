package br.com.astrobit.api.controller;

import br.com.astrobit.api.dto.UpdateUserRequest;
import br.com.astrobit.api.dto.UserResponse;
import br.com.astrobit.api.service.UserService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

/**
 * Endpoints do usuário logado em /api/me
 * "me" porque a rota sempre fala de quem fez a requisição: o id vem do sub do token, nunca da URL
 */
@RestController
@RequestMapping("/api/me")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public UserResponse getMe(@AuthenticationPrincipal Jwt jwt) {
        return userService.getMe(UUID.fromString(jwt.getSubject()));
    }

    @PutMapping
    public UserResponse updateMe(@AuthenticationPrincipal Jwt jwt, @RequestBody @Valid UpdateUserRequest updateUserRequest) {
        return userService.updateMe(UUID.fromString(jwt.getSubject()), updateUserRequest);
    }
}

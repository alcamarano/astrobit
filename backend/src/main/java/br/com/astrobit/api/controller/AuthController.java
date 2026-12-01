package br.com.astrobit.api.controller;

import br.com.astrobit.api.dto.LoginRequest;
import br.com.astrobit.api.dto.RegisterRequest;
import br.com.astrobit.api.dto.TokenResponse;
import br.com.astrobit.api.dto.UserResponse;
import br.com.astrobit.api.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/**
 * Endpoints de autenticação em /api/auth
 * Rotas públicas, liberadas no SecurityConfig, que não exigem token
 * Apenas recebe as requisições e repassa ao AuthService
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse register(@RequestBody @Valid RegisterRequest registerRequest) {
        return authService.register(registerRequest);
    }

    // Responde 200 (padrão): o login não cria nada, só confere os dados e devolve o token
    @PostMapping("/login")
    public TokenResponse login(@RequestBody @Valid LoginRequest loginRequest) {
        return authService.login(loginRequest);
    }
}

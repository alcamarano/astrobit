package br.com.astrobit.api.controller;

import br.com.astrobit.api.dto.LoginRequest;
import br.com.astrobit.api.dto.RegisterRequest;
import br.com.astrobit.api.dto.UserResponse;
import br.com.astrobit.api.security.AuthCookieService;
import br.com.astrobit.api.service.AuthResult;
import br.com.astrobit.api.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Endpoints de autenticação em /api/auth
 * Rotas públicas, liberadas no SecurityConfig, que não exigem token
 * O token vai no cabeçalho Set-Cookie, num cookie httpOnly; o corpo leva só os dados da pessoa
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;
    private final AuthCookieService authCookieService;

    public AuthController(AuthService authService, AuthCookieService authCookieService) {
        this.authService = authService;
        this.authCookieService = authCookieService;
    }

    // Responde 201: cria a conta e já entrega o cookie, então a pessoa entra logada
    // ResponseEntity permite escolher o status e colocar o cabeçalho Set-Cookie junto do corpo
    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@RequestBody @Valid RegisterRequest registerRequest) {
        AuthResult result = authService.register(registerRequest);

        return ResponseEntity.status(HttpStatus.CREATED)
                .header(HttpHeaders.SET_COOKIE, authCookieService.create(result.token()).toString())
                .body(result.user());
    }

    // Responde 200: o login não cria nada, só confere os dados e entrega o cookie
    @PostMapping("/login")
    public ResponseEntity<UserResponse> login(@RequestBody @Valid LoginRequest loginRequest) {
        AuthResult result = authService.login(loginRequest);

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, authCookieService.create(result.token()).toString())
                .body(result.user());
    }

    // Responde 204 sem corpo: entrega um cookie vazio e vencido, e o navegador apaga o do token
    // Fica em /api/auth, então é pública: apagar o cookie não precisa de login
    @PostMapping("/logout")
    public ResponseEntity<Void> logout() {
        return ResponseEntity.noContent()
                .header(HttpHeaders.SET_COOKIE, authCookieService.clear().toString())
                .build();
    }
}
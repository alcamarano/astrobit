package br.com.astrobit.api.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;

import java.time.Duration;

/**
 * Monta o cookie que leva o token JWT entre o navegador e a API
 * HttpOnly: o JavaScript da página não consegue ler o cookie, então um ataque XSS não rouba o token
 * Secure: só viaja em HTTPS (o navegador aceita também em localhost, no desenvolvimento)
 * SameSite Lax: o navegador não manda o cookie em requisições que outros sites disparam, o que protege contra CSRF
 */
@Service
public class AuthCookieService {
    // Nome do cookie; público porque o leitor do token (passo 2) procura por ele
    public static final String COOKIE_NAME = "astrobit_token";

    // Caminho do cookie: o navegador só envia para as rotas da API
    private static final String COOKIE_PATH = "/api";

    // Mesma validade do token, para o cookie e o token vencerem juntos
    @Value("${astrobit.jwt.expiration}")
    private long expirationHours;

    /**
     * Cookie com o token, entregue no cadastro e no login
     */
    public ResponseCookie create(String token) {
        return ResponseCookie.from(COOKIE_NAME, token)
                .httpOnly(true)
                .secure(true)
                .sameSite("Lax")
                .path(COOKIE_PATH)
                .maxAge(Duration.ofHours(expirationHours))
                .build();
    }

    /**
     * Cookie vazio com validade zero, que faz o navegador apagar o cookie do token
     * Usado no logout; precisa ter o mesmo nome e caminho do cookie criado
     */
    public ResponseCookie clear() {
        return ResponseCookie.from(COOKIE_NAME, "")
                .httpOnly(true)
                .secure(true)
                .sameSite("Lax")
                .path(COOKIE_PATH)
                .maxAge(0)
                .build();
    }
}

package br.com.astrobit.api.security;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.oauth2.server.resource.web.BearerTokenResolver;
import org.springframework.stereotype.Component;
import org.springframework.web.util.WebUtils;

/**
 * Diz ao Spring Security onde está o token JWT de cada requisição: no cookie httpOnly
 * Substitui o leitor padrão, que procurava no cabeçalho Authorization
 */
@Component
public class CookieTokenResolver implements BearerTokenResolver {
    // Rotas de cadastro e login, que são públicas
    private static final String AUTH_PATH = "/api/auth/";

    /**
     * Devolve o token do cookie, ou null quando não há token para conferir
     * Nas rotas de /api/auth o cookie é ignorado: um cookie vencido daria 401 antes de chegar no login
     */
    @Override
    public String resolve(HttpServletRequest request) {
        if (request.getRequestURI().startsWith(AUTH_PATH)) {
            return null;
        }

        // WebUtils procura o cookie pelo nome e devolve null se ele não existir
        Cookie cookie = WebUtils.getCookie(request, AuthCookieService.COOKIE_NAME);

        if (cookie == null || cookie.getValue().isBlank()) {
            return null;
        }

        return cookie.getValue();
    }
}

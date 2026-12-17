package br.com.astrobit.api.config;

import br.com.astrobit.api.security.CookieTokenResolver;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

/**
 * Configuração de segurança da API
 * Define as rotas públicas e protegidas e como o token JWT é lido e validado
 */
@Configuration
public class SecurityConfig {

    /**
     * Regras aplicadas a todas as requisições
     * As rotas são avaliadas de cima para baixo e vale a primeira que combinar
     * O CookieTokenResolver chega pelo parâmetro, porque é um @Component
     */
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, CookieTokenResolver cookieTokenResolver) throws Exception {
        return http
                // CSRF desligado: o cookie é SameSite Lax, então o navegador não o envia
                // em requisições POST, PUT, PATCH ou DELETE disparadas por outros sites
                .csrf(csrf -> csrf.disable())
                // Stateless: o servidor não guarda sessão, cada requisição se identifica pelo token
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                // Desliga o login por formulário e o HTTP Basic, a API só aceita JWT
                .formLogin(form -> form.disable())
                .httpBasic(basic -> basic.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/health").permitAll()
                        .requestMatchers("/api/auth/**").permitAll()
                        // Qualquer outra rota exige token válido, por isso fica por último
                        .anyRequest().authenticated())
                // Lê o token do cookie e valida com o JwtDecoder do JwtConfig
                .oauth2ResourceServer(oauth -> oauth
                        .bearerTokenResolver(cookieTokenResolver)
                        .jwt(Customizer.withDefaults()))
                .build();
    }

    // BCrypt para gerar e conferir o hash das senhas
    // Declarado como bean para ser injetado no AuthService
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
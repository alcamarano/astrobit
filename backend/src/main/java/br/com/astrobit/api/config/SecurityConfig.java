package br.com.astrobit.api.config;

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
 * Define as rotas públicas e protegidas e como o token JWT é validado
 */
@Configuration
public class SecurityConfig {

    /**
     * Regras aplicadas a todas as requisições
     * As rotas são avaliadas de cima para baixo e vale a primeira que combinar
     */
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
                // CSRF desligado: a autenticação vai no cabeçalho, não em cookies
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
                // Valida o token do cabeçalho Authorization usando o JwtDecoder do JwtConfig
                .oauth2ResourceServer(oauth -> oauth.jwt(Customizer.withDefaults()))
                .build();
    }

    // BCrypt para gerar e conferir o hash das senhas
    // Declarado como bean para ser injetado no AuthService
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}

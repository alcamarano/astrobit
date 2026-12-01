package br.com.astrobit.api.config;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.Base64;

/**
 * Configuração do JWT: gera e valida os tokens com a chave secreta (HS256)
 * A mesma chave assina e confere, por isso os dois beans usam o mesmo secretKey()
 */
@Configuration
public class JwtConfig {

    // A chave secreta, lida da propriedade astrobit.jwt.secret (variável JWT_SECRET)
    @Value("${astrobit.jwt.secret}")
    private String secret;

    // Converte a chave de Base64 para bytes e a prepara para o algoritmo HmacSHA256
    private SecretKey secretKey() {
        byte[] bytes = Base64.getDecoder().decode(secret);
        return new SecretKeySpec(bytes, "HmacSHA256");
    }

    // Gera e assina os tokens JWT, usado pelo JwtService
    @Bean
    public JwtEncoder jwtEncoder() {
        return new NimbusJwtEncoder(new ImmutableSecret<>(secretKey()));
    }

    // Confere a assinatura e a expiração dos tokens recebidos em cada requisição
    @Bean
    public JwtDecoder jwtDecoder() {
        return NimbusJwtDecoder.withSecretKey(secretKey())
                .macAlgorithm(MacAlgorithm.HS256)
                .build();
    }
}

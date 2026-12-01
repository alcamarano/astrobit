package br.com.astrobit.api.security;

import br.com.astrobit.api.entity.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

/**
 * Gera os tokens JWT entregues no login
 * A validação dos tokens recebidos fica com o JwtDecoder do JwtConfig
 */
@Service
public class JwtService {
    private final JwtEncoder jwtEncoder;

    // Tempo de validade do token em horas, lido da propriedade astrobit.jwt.expiration
    @Value("${astrobit.jwt.expiration}")
    private long expirationHours;

    public JwtService(JwtEncoder jwtEncoder) {
        this.jwtEncoder = jwtEncoder;
    }

    /**
     * Monta e assina o token do usuário
     * O payload pode ser lido por qualquer um, por isso só leva o id e as datas, nunca dados sensíveis
     */
    public String generateToken(User user) {
        Instant now = Instant.now();

        // iss: quem emitiu | sub: id do usuário, usado para identificar o dono das requisições
        // iat: momento da emissão | exp: momento em que o token deixa de valer
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("astrobit")
                .subject(user.getId().toString())
                .issuedAt(now)
                .expiresAt(now.plus(expirationHours, ChronoUnit.HOURS))
                .build();

        // HS256: o mesmo algoritmo configurado no JwtDecoder
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();

        return jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
    }
}

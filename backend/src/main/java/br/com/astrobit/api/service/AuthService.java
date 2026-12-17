package br.com.astrobit.api.service;

import br.com.astrobit.api.dto.LoginRequest;
import br.com.astrobit.api.dto.RegisterRequest;
import br.com.astrobit.api.dto.UserResponse;
import br.com.astrobit.api.entity.User;
import br.com.astrobit.api.exception.EmailAlreadyExistsException;
import br.com.astrobit.api.exception.InvalidCredentialsException;
import br.com.astrobit.api.exception.UnderageUserException;
import br.com.astrobit.api.repository.UserRepository;
import br.com.astrobit.api.security.JwtService;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.Period;

/**
 * Regras de negócio de autenticação: cadastro e login
 * Recebe e devolve DTOs; a entidade não sai daqui
 */
@Service
public class AuthService {
    private static final int MINIMUM_AGE = 14;
    private static final String EMAIL_ALREADY_EXISTS_MESSAGE = "Este e-mail já está cadastrado.";
    private static final String INVALID_CREDENTIALS_MESSAGE = "E-mail ou senha inválidos.";

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    /**
     * Cadastra um usuário com o e-mail em minúsculas e a senha em hash BCrypt
     * Já devolve o token, para a pessoa entrar logada logo depois do cadastro
     * Lança EmailAlreadyExistsException (409) se o e-mail já existir
     * Lança UnderageUserException (400) se o usuário tiver menos que a idade mínima
     */
    public AuthResult register(RegisterRequest registerRequest) {
        String emailLowerCase = registerRequest.email().trim().toLowerCase();

        if (userRepository.existsByEmail(emailLowerCase)) {
            throw new EmailAlreadyExistsException(EMAIL_ALREADY_EXISTS_MESSAGE);
        }

        if (Period.between(registerRequest.birthDate(), LocalDate.now()).getYears() < MINIMUM_AGE) {
            throw new UnderageUserException("É preciso ter pelo menos " + MINIMUM_AGE + " anos para criar uma conta.");
        }

        User user = new User();

        user.setName(registerRequest.name());
        user.setEmail(emailLowerCase);
        user.setPasswordHash(passwordEncoder.encode(registerRequest.password()));
        user.setBirthDate(registerRequest.birthDate());

        // Cadastros simultâneos com o mesmo e-mail podem passar pelo existsByEmail
        // O UNIQUE do banco barra o segundo, e o erro é traduzido para 409 em vez de 500
        // saveAndFlush força o INSERT dentro do try para o erro ser capturado aqui
        try {
            User savedUser = userRepository.saveAndFlush(user);
            return new AuthResult(UserResponse.from(savedUser), jwtService.generateToken(savedUser));
        } catch (DataIntegrityViolationException ex) {
            throw new EmailAlreadyExistsException(EMAIL_ALREADY_EXISTS_MESSAGE);
        }
    }

    /**
     * Confere e-mail e senha e devolve a pessoa com o token JWT
     * E-mail inexistente e senha errada lançam a mesma InvalidCredentialsException (401)
     */
    public AuthResult login(LoginRequest loginRequest) {
        String emailLowerCase = loginRequest.email().trim().toLowerCase();

        User user = userRepository.findByEmail(emailLowerCase).orElseThrow(() -> new InvalidCredentialsException(INVALID_CREDENTIALS_MESSAGE));

        if (!passwordEncoder.matches(loginRequest.password(), user.getPasswordHash())) {
            throw new InvalidCredentialsException(INVALID_CREDENTIALS_MESSAGE);
        }

        return new AuthResult(UserResponse.from(user), jwtService.generateToken(user));
    }
}

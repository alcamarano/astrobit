package br.com.astrobit.api.service;

import br.com.astrobit.api.dto.UpdateUserRequest;
import br.com.astrobit.api.dto.UserResponse;
import br.com.astrobit.api.entity.User;
import br.com.astrobit.api.exception.EmailAlreadyExistsException;
import br.com.astrobit.api.exception.UnderageUserException;
import br.com.astrobit.api.exception.UserNotFoundException;
import br.com.astrobit.api.repository.UserRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.Period;
import java.util.UUID;

/**
 * Regras de negócio do perfil do usuário logado: ver e editar
 * O id sempre vem do token, então cada pessoa só lê e altera a própria conta
 */
@Service
public class UserService {
    private static final int MINIMUM_AGE = 14;
    private static final String EMAIL_ALREADY_EXISTS_MESSAGE = "Este e-mail já está cadastrado.";
    private static final String USER_NOT_FOUND_MESSAGE = "Usuário não encontrado.";

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Devolve os dados de quem está logado
     * Usado pelo front ao abrir o app, para saber se ainda há uma sessão
     */
    public UserResponse getMe(UUID userId) {
        return UserResponse.from(findUser(userId));
    }

    /**
     * Edita nome, e-mail e data de nascimento de quem está logado
     * Lança EmailAlreadyExistsException (409) se o novo e-mail já for de outra conta
     * Lança UnderageUserException (400) se a nova data deixar a pessoa abaixo da idade mínima
     */
    public UserResponse updateMe(UUID userId, UpdateUserRequest updateUserRequest) {
        User user = findUser(userId);
        String emailLowerCase = updateUserRequest.email().trim().toLowerCase();

        // Só confere se o e-mail mudou; manter o próprio e-mail não é conflito
        if (!emailLowerCase.equals(user.getEmail()) && userRepository.existsByEmail(emailLowerCase)) {
            throw new EmailAlreadyExistsException(EMAIL_ALREADY_EXISTS_MESSAGE);
        }

        if (Period.between(updateUserRequest.birthDate(), LocalDate.now()).getYears() < MINIMUM_AGE) {
            throw new UnderageUserException("É preciso ter pelo menos " + MINIMUM_AGE + " anos.");
        }

        user.setName(updateUserRequest.name().trim());
        user.setEmail(emailLowerCase);
        user.setBirthDate(updateUserRequest.birthDate());

        // Mesma proteção do cadastro: duas edições ao mesmo tempo para o mesmo e-mail
        // O UNIQUE do banco barra a segunda, e o erro vira 409 em vez de 500
        try {
            return UserResponse.from(userRepository.saveAndFlush(user));
        } catch (DataIntegrityViolationException ex) {
            throw new EmailAlreadyExistsException(EMAIL_ALREADY_EXISTS_MESSAGE);
        }
    }

    /**
     * Busca o usuário pelo id do token
     * Lança UserNotFoundException (404) se a conta não existir mais
     */
    private User findUser(UUID userId) {
        return userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException(USER_NOT_FOUND_MESSAGE));
    }
}

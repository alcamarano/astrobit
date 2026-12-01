package br.com.astrobit.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

/**
 * Dados recebidos para cadastrar um usuário (POST)
 * As validações são verificadas pelo @Valid no controller
 * Se alguma falhar, a API responde 400 com a mensagem definida aqui
 */
public record RegisterRequest(

        @NotBlank(message = "O nome é obrigatório.")
        @Size(max = 100, message = "O nome deve ter no máximo 100 caracteres.")
        String name,

        // Convertido para minúsculas no service, para Ana@Email.com e ana@email.com serem a mesma conta
        @NotBlank(message = "O e-mail é obrigatório.")
        @Email(message = "O e-mail informado é inválido.")
        @Size(max = 150, message = "O e-mail deve ter no máximo 150 caracteres.")
        String email,

        // Senha pura, recebida só no cadastro
        // O service gera o hash BCrypt antes de salvar
        // Máximo de 72 caracteres porque o BCrypt ignora tudo depois do 72º byte
        @NotBlank(message = "A senha é obrigatória.")
        @Size(min = 8, max = 72, message = "A senha deve ter entre 8 e 72 caracteres.")
        String password,

        // A idade mínima (14 anos) é verificada no service, não por anotação
        @NotNull(message = "A data de nascimento é obrigatória.")
        @Past(message = "A data de nascimento deve ser no passado.")
        LocalDate birthDate
) {
}

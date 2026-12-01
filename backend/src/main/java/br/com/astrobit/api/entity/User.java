package br.com.astrobit.api.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import org.hibernate.annotations.UuidGenerator;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

/**
 * Usuário, mapeado para a tabela "users"
 * A estrutura da tabela é criada pelo Flyway
 * O Hibernate apenas valida se esta classe corresponde a ela
 */
@Entity
@Table(name = "users")
public class User {

    // UUIDv7 gerado pela aplicação antes do INSERT
    // Não dá para adivinhar id na URL e mantém o índice eficiente
    @Id
    @UuidGenerator(style = UuidGenerator.Style.VERSION_7)
    private UUID id;

    @Column(name = "name")
    private String name;

    // Sempre em minúsculas, normalizado pelo AuthService antes de salvar
    @Column(name = "email")
    private String email;

    // Hash BCrypt da senha, a senha original nunca é guardada
    @Column(name = "password_hash")
    private String passwordHash;

    @Column(name = "birth_date")
    private LocalDate birthDate;

    // updatable = false: a data de criação nunca é alterada depois do INSERT
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    public UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public LocalDate getBirthDate() {
        return birthDate;
    }

    public void setBirthDate(LocalDate birthDate) {
        this.birthDate = birthDate;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    /**
     * Define a data de criação logo antes de salvar um usuário novo
     * Usado no lugar de @CreationTimestamp para que o valor já esteja no objeto quando a resposta da API for montada
     */
    @PrePersist
    public void onCreate() {
        this.createdAt = Instant.now();
    }
}

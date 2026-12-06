package br.com.astrobit.api.entity;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import org.hibernate.annotations.UuidGenerator;

import java.time.Instant;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

/**
 * Hábito do usuário, mapeado para a tabela "habits"
 * A estrutura da tabela é criada pelo Flyway
 * O Hibernate apenas valida se esta classe corresponde a ela
 */
@Entity
@Table(name = "habits")
public class Habit {

    // UUIDv7 gerado pela aplicação antes do INSERT
    // Não dá para adivinhar id na URL e mantém o índice eficiente
    @Id
    @UuidGenerator(style = UuidGenerator.Style.VERSION_7)
    private UUID id;

    @Column(name = "name")
    private String name;

    @Column(name = "description")
    private String description;

    // updatable = false: a data de criação nunca é alterada depois do INSERT
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    // Dono do hábito: vários hábitos pertencem a um usuário (coluna user_id)
    // LAZY: o usuário só é carregado do banco se for acessado
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // Dias da semana em que o hábito conta: 1 (segunda) a 7 (domingo)
    // @ElementCollection: valores simples guardados na tabela habit_days, sem entidade própria
    // Short porque a coluna é smallint
    @ElementCollection
    @CollectionTable(name = "habit_days", joinColumns = @JoinColumn(name = "habit_id"))
    @Column(name = "day_of_week")
    private Set<Short> days = new HashSet<>();

    public UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Set<Short> getDays() {
        return days;
    }

    // Limpa e preenche a mesma coleção em vez de trocá-la
    // O Hibernate acompanha a coleção que carregou para saber quais dias entraram e saíram
    public void setDays(Set<Short> days) {
        this.days.clear();
        this.days.addAll(days);
    }

    /**
     * Define a data de criação logo antes de salvar um hábito novo
     * Usado no lugar de @CreationTimestamp para que o valor já esteja no objeto quando a resposta da API for montada
     */
    @PrePersist
    public void onCreate() {
        this.createdAt = Instant.now();
    }
}

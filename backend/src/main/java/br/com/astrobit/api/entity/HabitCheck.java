package br.com.astrobit.api.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import org.hibernate.annotations.UuidGenerator;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

/**
 * Dia em que um hábito foi cumprido, mapeado para a tabela "habit_checks"
 * O UNIQUE (habit_id, check_date) do banco impede marcar o mesmo dia duas vezes
 */
@Entity
@Table(name = "habit_checks")
public class HabitCheck {

    // UUIDv7 gerado pela aplicação antes do INSERT
    @Id
    @UuidGenerator(style = UuidGenerator.Style.VERSION_7)
    private UUID id;

    // Hábito marcado: várias marcações pertencem a um hábito (coluna habit_id)
    // LAZY: o hábito só é carregado do banco se for acessado
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "habit_id", nullable = false)
    private Habit habit;

    // Dia cumprido, sem horário
    @Column(name = "check_date")
    private LocalDate checkDate;

    // Momento em que a marcação foi feita, que pode ser depois do dia cumprido
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    public UUID getId() {
        return id;
    }

    public Habit getHabit() {
        return habit;
    }

    public void setHabit(Habit habit) {
        this.habit = habit;
    }

    public LocalDate getCheckDate() {
        return checkDate;
    }

    public void setCheckDate(LocalDate checkDate) {
        this.checkDate = checkDate;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    /**
     * Define a data de criação logo antes de salvar uma marcação nova
     * Usado no lugar de @CreationTimestamp para que o valor já esteja no objeto
     */
    @PrePersist
    public void onCreate() {
        this.createdAt = Instant.now();
    }
}

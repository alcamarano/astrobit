import { useState } from 'react'
import Button from '../components/Button'
import Bit from '../components/Bit'
import EditIcon from '../components/EditIcon'
import FireIcon from '../components/FireIcon'
import ChevronLeftIcon from '../components/ChevronLeftIcon'
import ChevronRightIcon from '../components/ChevronRightIcon'
import CalendarIcon from '../components/CalendarIcon'
import Modal from '../components/Modal'
import HabitForm from '../components/HabitForm'
import DeleteConfirm from '../components/DeleteConfirm'
import type { HabitFormValues } from '../components/HabitForm'
import styles from '../styles/HabitsPage.module.css'

// Letras dos dias, de segunda a domingo
const weekDays = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']

// Nomes curtos dos dias, usados no texto dos dias programados e no nome dos Bits para o leitor de tela
const dayNames = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

// Meses abreviados, na ordem do getMonth (0 é janeiro)
const monthNames = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

// Dados falsos até a Fase 10, quando os hábitos e cada semana vêm da API
// days: dias programados, de 0 (segunda) a 6 (domingo)
// week: cada dia da semana atual, 'done' (feito), 'missed' (não feito) ou 'rest' (folga)
const initialHabits = [
  { id: 1, name: 'Beber água', description: '', days: [0, 1, 2, 3, 4, 5, 6], week: ['done', 'done', 'done', 'done', 'done', 'done', 'done'], streak: 7 },
  { id: 2, name: 'Ler 20 min', description: '', days: [0, 1, 2, 3, 4, 5, 6], week: ['missed', 'done', 'done', 'missed', 'done', 'done', 'missed'], streak: 2 },
  { id: 3, name: 'Treinar', description: 'Academia depois do trabalho.', days: [0, 2, 3, 5], week: ['done', 'rest', 'done', 'done', 'rest', 'done', 'rest'], streak: 4 },
  { id: 4, name: 'Meditar 10 min', description: '', days: [0, 1, 2, 3, 4], week: ['done', 'done', 'done', 'done', 'done', 'rest', 'rest'], streak: 5 },
]

// Qual modal está aberto: criar, editar ou apagar; null quando nenhum
type HabitModal = 'new' | 'edit' | 'delete' | null

/**
 * Texto dos dias programados, como "Todos os dias", "Seg a Sex" ou "Seg, Qua, Qui e Sáb"
 */
function getDaysText(days: number[]) {
  // O _ é o nome do dia, que não é usado: só a posição importa para saber se o dia está na lista
  const names = dayNames.filter((_, index) => days.includes(index))

  if (names.length === 7) { return 'Todos os dias' }

  // join junta a lista num texto só, para comparar a lista inteira de uma vez
  if (names.join() === 'Seg,Ter,Qua,Qui,Sex') { return 'Seg a Sex' }

  if (names.length === 1) { return names[0] }

  // Todos menos o último separados por vírgula, e o último depois do "e"
  return `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}`
}

/**
 * Escreve uma data completa, como "13 dez 2026"
 */
function formatDate(date: Date) {
  return `${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`
}

/**
 * Texto da semana a partir da segunda-feira, como "7 dez 2026 – 13 dez 2026"
 * O domingo é a segunda mais 6 dias
 */
function formatWeek(start: Date) {
  const end = new Date(start)
  end.setDate(start.getDate() + 6)

  return `${formatDate(start)} – ${formatDate(end)}`
}

/**
 * Tela Hábitos: resumo de hoje, navegação entre semanas e um card por hábito
 * Cada card mostra a sequência, os dias programados, a semana em Bits e o botão de hoje
 */
function HabitsPage() {
  const [habits, setHabits] = useState(initialHabits)
  // Semanas andadas a partir da atual: 0 é esta, -1 a anterior, e assim por diante
  const [weekOffset, setWeekOffset] = useState(0)
  const [modal, setModal] = useState<HabitModal>(null)
  // Hábito que está sendo editado ou apagado; guarda só o id
  const [selectedId, setSelectedId] = useState<number | null>(null)

  // O hábito completo é buscado pelo id, então sempre está com os dados mais recentes
  const selectedHabit = habits.find((habit) => habit.id === selectedId)

  // getDay começa no domingo (0); a conta faz a segunda virar 0 e o domingo virar 6
  const todayIndex = (new Date().getDay() + 6) % 7
  const isCurrentWeek = weekOffset === 0

  // Segunda-feira da semana mostrada: volta até a segunda e anda 7 dias por semana
  const weekStart = new Date()
  weekStart.setDate(weekStart.getDate() - todayIndex + weekOffset * 7)

  // Resumo do subtítulo; hábitos de folga hoje não entram na conta dos marcados
  const scheduledCount = habits.filter((habit) => habit.week[todayIndex] !== 'rest').length
  const doneCount = habits.filter((habit) => habit.week[todayIndex] === 'done').length
  const restCount = habits.length - scheduledCount

  /**
   * Fecha qualquer modal aberto
   */
  function closeModal() {
    setModal(null)
  }

  /**
   * Abre o modal de editar ou de apagar para um hábito
   * Guarda o id primeiro, para o modal saber de qual hábito se trata
   */
  function openHabitModal(type: 'edit' | 'delete', id: number) {
    setSelectedId(id)
    setModal(type)
  }

  /**
   * Marca ou desmarca um dia de um hábito
   * O map de fora acha o hábito clicado e o de dentro troca só o dia escolhido
   * A sequência só muda quando o dia é hoje; nos dias passados, quem recalcula é a API (Fase 10)
   */
  function handleToggleDay(id: number, dayIndex: number) {
    setHabits(habits.map((habit) => {
      if (habit.id !== id) { return habit }

      const done = habit.week[dayIndex] === 'done'
      const week = habit.week.map((day, index) => index === dayIndex ? (done ? 'missed' : 'done') : day)
      const streak = dayIndex === todayIndex ? (done ? habit.streak - 1 : habit.streak + 1) : habit.streak

      return { ...habit, week, streak }
    }))
  }

  /**
   * Cria um hábito novo com os valores do formulário e fecha o modal
   * A semana começa sem nada marcado: os dias escolhidos ficam por marcar e os outros de folga
   * O id é o maior que existe mais 1; na Fase 10, quem cria o id é a API
   */
  function handleCreate(values: HabitFormValues) {
    const id = Math.max(0, ...habits.map((habit) => habit.id)) + 1
    const week = weekDays.map((_, index) => values.days.includes(index) ? 'missed' : 'rest')
    setHabits([...habits, { id, ...values, week, streak: 0 }])
    closeModal()
  }

  /**
   * Salva as alterações do hábito selecionado e fecha o modal
   * Na semana, o dia que saiu da programação vira folga e o que entrou fica por marcar
   */
  function handleUpdate(values: HabitFormValues) {
    setHabits(habits.map((habit) => {
      if (habit.id !== selectedId) { return habit }

      const week = habit.week.map((day, index) => {
        if (!values.days.includes(index)) { return 'rest' }

        return day === 'rest' ? 'missed' : day
      })

      return { ...habit, ...values, week }
    }))
    closeModal()
  }

  /**
   * Apaga o hábito selecionado e fecha o modal
   */
  function handleDelete() {
    setHabits(habits.filter((habit) => habit.id !== selectedId))
    closeModal()
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Hábitos</h1>
          <p className={styles.subtitle}>
            {habits.length === 0
              ? 'Nenhum hábito ainda.'
              : `${doneCount} de ${scheduledCount} marcados hoje · ${restCount} de folga`}
          </p>
        </div>
        {/* No celular só o + aparece; o texto fica escondido na tela, mas o leitor de tela ainda lê */}
        <Button variant="primary" size="large" className={styles.newButton} onClick={() => setModal('new')}>
          <span aria-hidden="true">+</span>
          <span className={styles.newButtonText}> Novo hábito</span>
        </Button>
      </div>
      {habits.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <CalendarIcon />
          </div>
          <h2 className={styles.emptyTitle}>Nenhum hábito ainda</h2>
          <p className={styles.emptyText}>Escolha um hábito pequeno. Cada dia cumprido acende um bit na sua semana.</p>
          <Button variant="primary" size="large" onClick={() => setModal('new')}>Criar primeiro hábito</Button>
        </div>
      ) : (
        // Fragment: junta as setas e a grade sem criar uma div a mais na página
        <>
          <div className={styles.weekNav}>
            <button type="button" className={styles.iconButton} aria-label="Semana anterior" onClick={() => setWeekOffset(weekOffset - 1)}>
              <ChevronLeftIcon />
            </button>
            {/* aria-live faz o leitor de tela anunciar a nova semana quando ela muda */}
            <span className={styles.weekLabel} aria-live="polite">{formatWeek(weekStart)}</span>
            {/* Desativada na semana atual: dias futuros não podem ser marcados */}
            <button type="button" className={styles.iconButton} aria-label="Próxima semana" disabled={isCurrentWeek} onClick={() => setWeekOffset(weekOffset + 1)}>
              <ChevronRightIcon />
            </button>
          </div>
          <div className={styles.grid}>
            {habits.map((habit) => {
              // Situação de hoje no hábito; decide qual botão aparece no fim do card
              const todayStatus = habit.week[todayIndex]

              return (
                <article key={habit.id} className={styles.card}>
                  <div className={styles.cardTop}>
                    <div className={styles.cardInfo}>
                      <h2 className={styles.cardTitle}>{habit.name}</h2>
                      <p className={styles.streak}><FireIcon /> {habit.streak} dias seguidos</p>
                      <p className={styles.days}>{getDaysText(habit.days)}</p>
                    </div>
                    <button type="button" className={styles.iconButton} aria-label={`Editar ${habit.name}`} onClick={() => openHabitModal('edit', habit.id)}>
                      <EditIcon />
                    </button>
                  </div>
                  <div className={styles.week}>
                    {habit.week.map((day, index) => (
                      <div key={index} className={styles.day}>
                        {/* A letra de hoje fica destacada, só na semana atual */}
                        <span className={isCurrentWeek && index === todayIndex ? `${styles.dayLabel} ${styles.today}` : styles.dayLabel}>{weekDays[index]}</span>
                        {/* Só os dias passados e programados da semana atual recebem onClick e viram botão */}
                        <Bit
                          checked={day === 'done'}
                          rest={day === 'rest'}
                          label={`${habit.name}, ${dayNames[index]}`}
                          onClick={isCurrentWeek && index < todayIndex && day !== 'rest' ? () => handleToggleDay(habit.id, index) : undefined}
                        />
                      </div>
                    ))}
                  </div>
                  {/* Botão de hoje: folga (desativado), feito ou por marcar */}
                  {todayStatus === 'rest' && <Button variant="secondary" size="medium" fullWidth disabled>Hoje é folga</Button>}
                  {todayStatus === 'done' && <Button variant="secondary" size="medium" fullWidth onClick={() => handleToggleDay(habit.id, todayIndex)}>✓ Feito hoje</Button>}
                  {todayStatus === 'missed' && <Button variant="primary" size="medium" fullWidth onClick={() => handleToggleDay(habit.id, todayIndex)}>Marcar hoje</Button>}
                </article>
              )
            })}
          </div>
        </>
      )}
      <Modal open={modal === 'new'} title="Novo hábito" onClose={closeModal}>
        <HabitForm submitLabel="Criar hábito" onSubmit={handleCreate} onCancel={closeModal} />
      </Modal>
      <Modal open={modal === 'edit'} title="Editar hábito" onClose={closeModal}>
        {/* O hábito entra inteiro como valores iniciais; o formulário só usa nome, descrição e dias */}
        {selectedHabit && <HabitForm initialValues={selectedHabit} submitLabel="Salvar alterações" onSubmit={handleUpdate} onCancel={closeModal} onDelete={() => setModal('delete')} />}
      </Modal>
      <Modal open={modal === 'delete'} title="Apagar hábito?" onClose={closeModal}>
        {selectedHabit && <DeleteConfirm message={`"${selectedHabit.name}" e todo o histórico de dias marcados serão apagados. Essa ação não pode ser desfeita.`} onConfirm={handleDelete} onCancel={closeModal} />}
      </Modal>
    </div>
  )
}

export default HabitsPage
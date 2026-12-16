import { useState } from 'react'
import { Link } from 'react-router'
import StatCard from '../components/StatCard'
import TaskItem from '../components/TaskItem'
import Bit from '../components/Bit'
import useAuth from '../contexts/useAuth'
import styles from '../styles/HomePage.module.css'

/**
 * Cumprimento de acordo com a hora do computador
 * Antes das 12h é "Bom dia", antes das 18h é "Boa tarde" e depois é "Boa noite"
 */
function getGreeting() {
  const hour = new Date().getHours()

  if (hour < 12) { return 'Bom dia' }

  if (hour < 18) { return 'Boa tarde' }

  return 'Boa noite'
}

/**
 * Data de hoje por extenso, como "Sexta-feira, 11 de dezembro"
 * O dia da semana vem em minúsculo, então a primeira letra é trocada por maiúscula
 */
function getToday() {
  const today = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
  return today.charAt(0).toUpperCase() + today.slice(1)
}

// Dados falsos até a Fase 10, quando as tarefas e os hábitos vêm da API

const initialTasks = [
  { id: 1, title: 'Responder e-mails', completed: true },
  { id: 2, title: 'Estudar por 1 hora', completed: true },
  { id: 3, title: 'Comprar frutas', completed: false },
  { id: 4, title: 'Atualizar o currículo', completed: false },
]

// Letras dos dias, de segunda a domingo
const weekDays = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']

// Cada dia da semana do hábito: 'done' (feito), 'missed' (não feito) ou 'rest' (folga)
const habits = [
  { id: 1, name: 'Beber água', week: ['done', 'done', 'done', 'done', 'done', 'done', 'done'], streak: 7 },
  { id: 2, name: 'Ler 20 min', week: ['missed', 'done', 'done', 'missed', 'done', 'done', 'missed'], streak: 2 },
  { id: 3, name: 'Treinar', week: ['done', 'rest', 'done', 'done', 'rest', 'done', 'rest'], streak: 4 },
  { id: 4, name: 'Meditar 10 min', week: ['done', 'done', 'done', 'done', 'done', 'rest', 'rest'], streak: 5 },
]

/**
 * Tela Início: saudação, resumo do dia e as colunas de tarefas e hábitos
 * Os números do resumo são calculados a partir dos dados, então mudam quando uma tarefa é marcada
 */
function HomePage() {
  // Hooks só podem ser chamados dentro da função do componente
  const { user } = useAuth()
  // Só o primeiro nome na saudação; o ?. evita erro se ainda não houver ninguém
  const firstName = user?.name.split(' ')[0]
  const [tasks, setTasks] = useState(initialTasks)

  /**
   * Marca ou desmarca uma tarefa
   * Cria um array novo, trocando só a tarefa clicada
   */
  function handleToggle(id: number) {
    setTasks(tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task))
  }

  const doneCount = tasks.filter((task) => task.completed).length

  // getDay começa no domingo (0); a conta faz a segunda virar 0 e o domingo virar 6
  const todayIndex = (new Date().getDay() + 6) % 7
  // Hábitos programados para hoje; quem está de folga hoje não conta
  const todayHabits = habits.filter((habit) => habit.week[todayIndex] !== 'rest')
  const doneHabits = todayHabits.filter((habit) => habit.week[todayIndex] === 'done').length
  // Compara cada hábito com o melhor até ali e fica com a maior sequência
  const bestHabit = habits.reduce((best, habit) => habit.streak > best.streak ? habit : best)

  // Fica dentro da função porque depende do estado das tarefas
  const stats = [
    { id: 1, label: 'Tarefas de hoje', value: `${doneCount}/${tasks.length}`, unit: 'concluídas' },
    { id: 2, label: 'Hábitos de hoje', value: `${doneHabits}/${todayHabits.length}`, unit: 'marcados' },
    { id: 3, label: 'Maior sequência', value: `${bestHabit.streak}`, unit: `dias · ${bestHabit.name}` },
  ]

  return (
    <div className={styles.page}>
      <section className={styles.greeting}>
        <p className={styles.date}>{getToday()}</p>
        <h1 className={styles.title}>{getGreeting()}, {firstName}</h1>
        {/* Missões do dia: tarefas mais hábitos programados para hoje */}
        <p className={styles.summary}>Você já cumpriu {doneCount + doneHabits} de {tasks.length + todayHabits.length} missões hoje. Continue assim.</p>
      </section>
      {/* aria-label dá nome à seção para o leitor de tela, já que ela não tem título visível */}
      <section className={styles.stats} aria-label="Resumo do dia">
        {stats.map((stat) => <StatCard key={stat.id} label={stat.label} value={stat.value} unit={stat.unit} />)}
      </section>
      <div className={styles.columns}>
        <section className={styles.panel}>
          <div className={styles.panelTop}>
            <h2 className={styles.panelTitle}>Tarefas de hoje</h2>
            <Link to="/tasks" className={styles.panelLink}>Ver todas</Link>
          </div>
          {tasks.map((task) => <TaskItem key={task.id} title={task.title} completed={task.completed} onToggle={() => handleToggle(task.id)} />)}
        </section>
        <section className={styles.panel}>
          <div className={styles.panelTop}>
            <h2 className={styles.panelTitle}>Hábitos da semana</h2>
            <Link to="/habits" className={styles.panelLink}>Ver todos</Link>
          </div>
          {/* Linha de cabeçalho; os spans vazios ocupam o lugar do nome e da sequência para alinhar as letras com os Bits */}
          <div className={styles.habitRow}>
            <span className={styles.habitName}></span>
            {weekDays.map((day, index) => <span key={index} className={styles.dayLabel}>{day}</span>)}
            <span className={styles.streak}></span>
          </div>
          {habits.map((habit) => (
            <div key={habit.id} className={styles.habitRow}>
              <span className={styles.habitName}>{habit.name}</span>
              {/* Cada texto do dia vira as props do Bit: aceso, folga ou apagado */}
              {habit.week.map((day, index) => <Bit key={index} checked={day === 'done'} rest={day === 'rest'} />)}
              <span className={styles.streak}>{habit.streak} dias</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

export default HomePage
import { useState } from 'react'
import Logo from '../components/Logo'
import Button from '../components/Button'
import TaskItem from '../components/TaskItem'
import Bit from '../components/Bit'
import tasksIcon from '../assets/icon-tasks.svg'
import habitsIcon from '../assets/icon-habits.svg'
import routineIcon from '../assets/icon-routine.svg'
import styles from '../styles/LandingPage.module.css'

// Dados de exemplo da prévia do app; ficam fixos, porque a Landing não tem usuário logado

// Tarefas da prévia; viram estado para poderem ser marcadas
const previewTasks = [
  { id: 1, title: 'Responder e-mails', completed: true },
  { id: 2, title: 'Estudar por 1 hora', completed: true },
  { id: 3, title: 'Comprar frutas', completed: false },
  { id: 4, title: 'Atualizar o currículo', completed: false },
]

// Letras dos dias, de segunda a domingo; a lista nunca muda, então o índice serve como key
const weekDays = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']

// Hábitos da prévia: week tem um valor por dia (true = cumprido) e streak é a sequência
const previewHabits = [
  { id: 1, name: 'Beber água', week: [true, true, true, true, true, true, true], streak: 7 },
  { id: 2, name: 'Ler 20 min', week: [false, true, true, false, true, true, true], streak: 3 },
  { id: 3, name: 'Caminhar', week: [true, true, false, true, false, true, true], streak: 2 },
]

// Cards da seção de recursos; soon mostra a etiqueta "Em breve"
const features = [
  { id: 1, icon: tasksIcon, title: 'Tarefas', description: 'Anote as missões do dia, marque como feitas e veja a lista diminuir.', soon: false },
  { id: 2, icon: habitsIcon, title: 'Hábitos', description: 'Cada dia cumprido vira um bit na sua sequência. Veja quantos dias seguidos você mantém.', soon: false },
  { id: 3, icon: routineIcon, title: 'Rotina', description: 'Monte blocos de horário para cada dia da semana e tenha dias mais previsíveis.', soon: true },
]

// Passos da seção "Como funciona"
const steps = [
  { id: 1, number: '1', title: 'Crie sua conta', description: 'É grátis e leva menos de um minuto.' },
  { id: 2, number: '2', title: 'Defina suas missões', description: 'As tarefas do dia e os hábitos que você quer construir.' },
  { id: 3, number: '3', title: 'Marque e acompanhe', description: 'Cada dia marcado é um bit a mais na sua sequência.' },
]

// Semana da chamada final: só o primeiro dia aceso, como o começo de uma sequência
const firstWeek = [true, false, false, false, false, false, false]

/**
 * Página de apresentação, a primeira tela de quem entra no site
 * Seções: cabeçalho, hero com a prévia do app, recursos, como funciona, chamada final e rodapé
 */
function LandingPage() {
  const [tasks, setTasks] = useState(previewTasks)

  /**
   * Marca ou desmarca uma tarefa da prévia
   * Cria um array novo, trocando só a tarefa clicada; o estado nunca é alterado direto
   */
  function handleToggle(id: number) {
    setTasks(tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task))
  }

  // Calculado a partir do estado, então o contador se atualiza sozinho
  const doneCount = tasks.filter((task) => task.completed).length

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Logo />
          <nav className={styles.actions} aria-label="Acesso">
            {/* Escondido no celular; lá o "Já tenho conta" do hero faz esse papel */}
            <Button variant="secondary" size="medium" to="/login" className={styles.loginButton}>Entrar</Button>
            <Button variant="primary" size="medium" to="/register">Criar conta</Button>
          </nav>
        </div>
      </header>
      {/* O espaço entre as seções vem do gap do main */}
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.intro}>
              <span className={styles.tag}>Tarefas · Hábitos · Rotina</span>
              <h1 className={styles.title}>Pequenos passos, grandes jornadas.</h1>
              <p className={styles.lead}>
                Organize suas tarefas, acompanhe seus hábitos e veja sua constância crescer, um bit por dia.
              </p>
              <div className={styles.heroActions}>
                <Button variant="primary" size="large" to="/register">Começar agora</Button>
                <Button variant="secondary" size="large" to="/login">Já tenho conta</Button>
              </div>
            </div>
            {/* Prévia do app; o "Hoje" é parágrafo, e não título, porque é só uma imitação da tela Início */}
            <div className={styles.preview}>
              <div className={styles.previewTop}>
                <p className={styles.previewTitle}>Hoje</p>
                <p className={styles.previewCount}>{doneCount} de {tasks.length} feitas</p>
              </div>
              <div className={styles.previewTasks}>
                {tasks.map((task) => <TaskItem key={task.id} title={task.title} completed={task.completed} onToggle={() => handleToggle(task.id)} />)}
              </div>
              <hr className={styles.divider} />
              <div className={styles.previewHabits}>
                {/* Linha de cabeçalho; o span vazio do fim ocupa o lugar da sequência, para alinhar as letras com os Bits */}
                <div className={styles.habitRow}>
                  <span className={styles.habitsLabel}>Hábitos da semana</span>
                  {weekDays.map((day, index) => <span key={index} className={styles.dayLabel}>{day}</span>)}
                  <span className={styles.streak}></span>
                </div>
                {/* Um map dentro do outro: uma linha por hábito e um Bit por dia */}
                {previewHabits.map((habit) => (
                  <div key={habit.id} className={styles.habitRow}>
                    <span className={styles.habitName}>{habit.name}</span>
                    {habit.week.map((day, index) => <Bit key={index} checked={day} />)}
                    <span className={styles.streak}>{habit.streak} dias</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className={`container ${styles.featuresInner}`}>
            <div className={styles.sectionHeading}>
              <h2 className={styles.sectionTitle}>Seu painel de controle do dia</h2>
              <p className={styles.sectionSubtitle}>Três ferramentas simples, que funcionam juntas.</p>
            </div>
            <div className={styles.cards}>
              {features.map((feature) => (
                <article key={feature.id} className={styles.card}>
                  <div className={styles.cardTop}>
                    {/* alt vazio: o ícone é decorativo, o título ao lado já diz o que é */}
                    <div className={styles.iconBox}>
                      <img src={feature.icon} alt="" className={styles.icon} />
                    </div>
                    {feature.soon && <span className={styles.soon}>Em breve</span>}
                  </div>
                  <h3 className={styles.cardTitle}>{feature.title}</h3>
                  <p className={styles.cardText}>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        {/* Faixa branca de ponta a ponta; o conteúdo fica limitado pelo container */}
        <section className={styles.howItWorks}>
          <div className={`container ${styles.howItWorksInner}`}>
            <h2 className={styles.sectionTitle}>Como funciona</h2>
            {/* Lista ordenada, porque os passos seguem uma sequência */}
            <ol className={styles.steps}>
              {steps.map((step) => (
                <li key={step.id} className={styles.step}>
                  <span className={styles.stepNumber}>{step.number}</span>
                  <div className={styles.stepText}>
                    <h3 className={styles.cardTitle}>{step.title}</h3>
                    <p className={styles.cardText}>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section>
          <div className={`container ${styles.finalCta}`}>
            {/* Bits decorativos, escondidos do leitor de tela */}
            <div className={styles.finalBits} aria-hidden="true">
              {firstWeek.map((day, index) => <Bit key={index} checked={day} />)}
            </div>
            <h2 className={styles.sectionTitle}>Seu primeiro bit começa hoje.</h2>
            <p className={styles.sectionSubtitle}>Crie sua conta grátis e comece a montar sua sequência, um dia de cada vez.</p>
            <Button variant="primary" size="large" to="/register">Criar minha conta</Button>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className="container">
          {/* Ano atual, para o rodapé se atualizar sozinho na virada do ano */}
          <p className={styles.copyright}>© {new Date().getFullYear()} AstroBit. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
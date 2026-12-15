import { useState } from 'react'
import Button from '../components/Button'
import TaskItem from '../components/TaskItem'
import EditIcon from '../components/EditIcon'
import TrashIcon from '../components/TrashIcon'
import ListIcon from '../components/ListIcon'
import Modal from '../components/Modal'
import TaskForm from '../components/TaskForm'
import DeleteConfirm from '../components/DeleteConfirm'
import type { TaskFormValues } from '../components/TaskForm'
import styles from '../styles/TasksPage.module.css'

/**
 * Transforma um Date no texto 'AAAA-MM-DD', usando o dia do computador
 * As datas ficam em texto para não sofrer com o fuso horário do new Date('...')
 * padStart coloca o zero na frente quando o mês ou o dia têm um dígito só
 */
function toDateText(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Data de hoje somada a alguns dias, já no formato 'AAAA-MM-DD'
 * Número negativo volta no tempo, então -2 é anteontem e 1 é amanhã
 */
function daysFromToday(days: number) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return toDateText(date)
}

/**
 * Troca 'AAAA-MM-DD' por 'DD/MM/AAAA' para mostrar na tela
 */
function formatDate(date: string) {
  const [year, month, day] = date.split('-')
  return `${day}/${month}/${year}`
}

/**
 * Junta o número com a palavra no singular ou no plural, como "1 tarefa" e "3 tarefas"
 */
function plural(count: number, singular: string, pluralWord: string) {
  return `${count} ${count === 1 ? singular : pluralWord}`
}

// Dados falsos até a Fase 10, quando as tarefas vêm da API
// As datas são relativas a hoje para a lista sempre ter tarefas atrasadas, de hoje e futuras
const initialTasks = [
  { id: 1, title: 'Pagar a conta de luz', description: 'Vence no dia 10', completed: false, dueDate: daysFromToday(-2) },
  { id: 2, title: 'Responder e-mails', description: '', completed: true, dueDate: daysFromToday(0) },
  { id: 3, title: 'Estudar por 1 hora', description: '', completed: true, dueDate: daysFromToday(0) },
  { id: 4, title: 'Comprar frutas', description: '', completed: false, dueDate: daysFromToday(0) },
  { id: 5, title: 'Atualizar o currículo', description: '', completed: false, dueDate: daysFromToday(1) },
  { id: 6, title: 'Revisar a Fase 2 do guia', description: '', completed: false, dueDate: daysFromToday(2) },
]

// Filtro de status: todas, pendentes, atrasadas ou concluídas
type Filter = 'all' | 'pending' | 'late' | 'done'

// Filtro de período: todas as datas, esta semana ou um dia específico
type Period = 'all' | 'week' | 'day'

// Qual modal está aberto: criar, editar ou apagar; null quando nenhum
type TaskModal = 'new' | 'edit' | 'delete' | null

// Botões do filtro de status, na ordem em que aparecem
const filters: { value: Filter, label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendentes' },
  { value: 'late', label: 'Atrasadas' },
  { value: 'done', label: 'Concluídas' },
]

// Mensagem de quando o usuário ainda não criou nenhuma tarefa
const firstTaskMessage = { title: 'Nenhuma missão por aqui', text: 'Crie sua primeira tarefa e comece a acender seus bits.' }

// Mensagem de quando existem tarefas, mas nenhuma passa pelos filtros escolhidos
// Record obriga a ter uma mensagem para cada valor de Filter
const emptyMessages: Record<Filter, { title: string, text: string }> = {
  all: { title: 'Nenhuma tarefa neste período', text: 'Escolha outro período ou crie uma nova missão.' },
  pending: { title: 'Nenhuma tarefa pendente', text: 'Você está em dia. Crie uma nova missão quando quiser.' },
  late: { title: 'Nenhuma tarefa atrasada', text: 'Tudo em dia por aqui. Continue assim.' },
  done: { title: 'Nenhuma tarefa concluída', text: 'Marque uma tarefa como feita e ela aparece aqui.' },
}

/**
 * Tela Tarefas: contagem por status, filtros de status e de período e a lista agrupada
 * Com o período em "Dia específico" a lista é agrupada por status; nos outros, por data
 */
function TasksPage() {
  const today = daysFromToday(0)
  const [tasks, setTasks] = useState(initialTasks)
  const [filter, setFilter] = useState<Filter>('all')
  const [period, setPeriod] = useState<Period>('all')
  const [selectedDay, setSelectedDay] = useState(today)
  const [modal, setModal] = useState<TaskModal>(null)
  // Tarefa que está sendo editada ou apagada; guarda só o id
  const [selectedId, setSelectedId] = useState<number | null>(null)

  // A tarefa completa é buscada pelo id, então sempre está com os dados mais recentes
  const selectedTask = tasks.find((task) => task.id === selectedId)

  // getDay começa no domingo (0); a conta faz a segunda virar 0 e o domingo virar 6
  const todayIndex = (new Date().getDay() + 6) % 7
  // Segunda e domingo da semana atual
  const weekStart = daysFromToday(-todayIndex)
  const weekEnd = daysFromToday(6 - todayIndex)

  /**
   * Atrasada: ainda não feita e com a data antes de hoje
   * Como as datas são 'AAAA-MM-DD', comparar os textos já compara as datas
   */
  function isLate(task: { completed: boolean, dueDate: string }) {
    return !task.completed && task.dueDate < today
  }

  /**
   * Pendente: ainda não feita e sem estar atrasada
   */
  function isPending(task: { completed: boolean, dueDate: string }) {
    return !task.completed && !isLate(task)
  }

  // Contagem do subtítulo, sempre de todas as tarefas, sem olhar os filtros
  const doneCount = tasks.filter((task) => task.completed).length
  const lateCount = tasks.filter(isLate).length
  const pendingCount = tasks.length - doneCount - lateCount

  // Primeiro filtra pelo período
  const periodTasks = tasks.filter((task) => {
    if (period === 'week') {
      return task.dueDate >= weekStart && task.dueDate <= weekEnd
    }

    if (period === 'day') {
      return task.dueDate === selectedDay
    }

    return true
  })

  // Depois filtra o resultado pelo status
  const filteredTasks = periodTasks.filter((task) => {
    if (filter === 'pending') {
      return isPending(task)
    }

    if (filter === 'late') {
      return isLate(task)
    }

    if (filter === 'done') {
      return task.completed
    }

    return true
  })

  // Sem nenhuma tarefa mostra o convite para criar a primeira; com tarefas, a mensagem do filtro
  const emptyMessage = tasks.length === 0 ? firstTaskMessage : emptyMessages[filter]

  // As atrasadas ficam num bloco só no topo; as outras são separadas por data
  const lateTasks = filteredTasks.filter(isLate)
  const otherTasks = filteredTasks.filter((task) => !isLate(task))
  // Set tira as datas repetidas e sort coloca em ordem, da mais próxima para a mais distante
  const dates = [...new Set(otherTasks.map((task) => task.dueDate))].sort()

  // Grupos por data; o bloco Atrasadas só entra quando tem tarefa e mostra a data em cada linha
  const dateGroups = [
    ...(lateTasks.length > 0 ? [{ key: 'late', title: 'Atrasadas', late: true, showDate: true, tasks: lateTasks }] : []),
    ...dates.map((date) => ({ key: date, title: formatDate(date), late: false, showDate: false, tasks: otherTasks.filter((task) => task.dueDate === date) })),
  ]

  // Grupos por status, usados no dia específico; os grupos vazios são tirados no final
  const statusGroups = [
    { key: 'late', title: 'Atrasadas', late: true, showDate: false, tasks: lateTasks },
    { key: 'pending', title: 'Pendentes', late: false, showDate: false, tasks: filteredTasks.filter(isPending) },
    { key: 'done', title: 'Concluídas', late: false, showDate: false, tasks: filteredTasks.filter((task) => task.completed) },
  ].filter((group) => group.tasks.length > 0)

  const groups = period === 'day' ? statusGroups : dateGroups

  /**
   * Fecha qualquer modal aberto
   */
  function closeModal() {
    setModal(null)
  }

  /**
   * Abre o modal de editar ou de apagar para uma tarefa
   * Guarda o id primeiro, para o modal saber de qual tarefa se trata
   */
  function openTaskModal(type: 'edit' | 'delete', id: number) {
    setSelectedId(id)
    setModal(type)
  }

  /**
   * Marca ou desmarca uma tarefa
   * Cria um array novo, trocando só a tarefa clicada
   */
  function handleToggle(id: number) {
    setTasks(tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task))
  }

  /**
   * Cria uma tarefa nova com os valores do formulário e fecha o modal
   * O id é o maior que existe mais 1; na Fase 10, quem cria o id é a API
   */
  function handleCreate(values: TaskFormValues) {
    const id = Math.max(0, ...tasks.map((task) => task.id)) + 1
    setTasks([...tasks, { id, ...values, completed: false }])
    closeModal()
  }

  /**
   * Salva as alterações da tarefa selecionada e fecha o modal
   * O spread dos valores por cima da tarefa troca só título, descrição e data
   */
  function handleUpdate(values: TaskFormValues) {
    setTasks(tasks.map((task) => task.id === selectedId ? { ...task, ...values } : task))
    closeModal()
  }

  /**
   * Apaga a tarefa selecionada e fecha o modal
   * Cria um array novo com todas as tarefas, menos a selecionada
   */
  function handleDelete() {
    setTasks(tasks.filter((task) => task.id !== selectedId))
    closeModal()
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Tarefas</h1>
          <p className={styles.subtitle}>
            {tasks.length === 0
              ? 'Nenhuma tarefa ainda.'
              : `${plural(pendingCount, 'pendente', 'pendentes')} · ${plural(lateCount, 'atrasada', 'atrasadas')} · ${plural(doneCount, 'concluída', 'concluídas')}`}
          </p>
        </div>
        {/* No celular só o + aparece; o texto fica escondido na tela, mas o leitor de tela ainda lê */}
        <Button variant="primary" size="large" className={styles.newButton} onClick={() => setModal('new')}>
          <span aria-hidden="true">+</span>
          <span className={styles.newButtonText}> Nova tarefa</span>
        </Button>
      </div>
      <div className={styles.filterBar}>
        {/* aria-pressed avisa ao leitor de tela qual filtro está ativo */}
        <div className={styles.filters} role="group" aria-label="Filtrar tarefas">
          {filters.map((item) => (
            <button key={item.value} type="button" aria-pressed={filter === item.value} className={filter === item.value ? `${styles.filter} ${styles.active}` : styles.filter} onClick={() => setFilter(item.value)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className={styles.period}>
          {/* O label em volta liga o texto "Período:" ao select */}
          <label className={styles.select}>
            <span className={styles.selectLabel}>Período:</span>
            {/* O valor do select vem como string, por isso o as Period */}
            <select className={styles.selectInput} value={period} onChange={(event) => setPeriod(event.target.value as Period)}>
              <option value="all">Todas as datas</option>
              <option value="week">Esta semana</option>
              <option value="day">Dia específico</option>
            </select>
          </label>
          {/* O calendário só aparece no dia específico */}
          {period === 'day' && (
            <input type="date" className={styles.dateInput} aria-label="Escolher o dia" value={selectedDay} onChange={(event) => setSelectedDay(event.target.value)} />
          )}
        </div>
      </div>
      {filteredTasks.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <ListIcon />
          </div>
          <h2 className={styles.emptyTitle}>{emptyMessage.title}</h2>
          <p className={styles.emptyText}>{emptyMessage.text}</p>
          {/* O botão só aparece quando ainda não existe nenhuma tarefa */}
          {tasks.length === 0 && <Button variant="primary" size="large" onClick={() => setModal('new')}>Criar primeira tarefa</Button>}
        </div>
      ) : (
        <div className={styles.groups}>
          {groups.map((group) => (
            <section key={group.key} className={styles.group}>
              <h2 className={styles.groupTitle}>
                {/* O título do bloco Atrasadas fica vermelho */}
                <span className={group.late ? `${styles.groupName} ${styles.lateText}` : styles.groupName}>{group.title}</span>
                <span className={styles.groupCount}>· {plural(group.tasks.length, 'tarefa', 'tarefas')}</span>
              </h2>
              <ul className={styles.list}>
                {group.tasks.map((task) => (
                  <li key={task.id} className={styles.row}>
                    <div className={styles.task}>
                      <TaskItem title={task.title} completed={task.completed} onToggle={() => handleToggle(task.id)} />
                    </div>
                    {/* A data só aparece no bloco Atrasadas, onde as tarefas têm datas diferentes */}
                    {group.showDate && (
                      <time className={`${styles.date} ${styles.lateText}`} dateTime={task.dueDate}>{formatDate(task.dueDate)}</time>
                    )}
                    {/* Os botões de ícone levam o nome da tarefa no aria-label para o leitor de tela saber qual é */}
                    <button type="button" className={styles.iconButton} aria-label={`Editar ${task.title}`} onClick={() => openTaskModal('edit', task.id)}>
                      <EditIcon />
                    </button>
                    {/* No celular a lixeira some; a exclusão fica dentro do modal de editar */}
                    <button type="button" className={`${styles.iconButton} ${styles.deleteButton}`} aria-label={`Excluir ${task.title}`} onClick={() => openTaskModal('delete', task.id)}>
                      <TrashIcon />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
      <Modal open={modal === 'new'} title="Nova tarefa" onClose={closeModal}>
        <TaskForm submitLabel="Salvar tarefa" onSubmit={handleCreate} onCancel={closeModal} />
      </Modal>
      <Modal open={modal === 'edit'} title="Editar tarefa" onClose={closeModal}>
        {/* A tarefa entra inteira como valores iniciais; o formulário só usa título, descrição e data */}
        {selectedTask && <TaskForm initialValues={selectedTask} submitLabel="Salvar alterações" onSubmit={handleUpdate} onCancel={closeModal} onDelete={() => setModal('delete')} />}
      </Modal>
      <Modal open={modal === 'delete'} title="Apagar tarefa?" onClose={closeModal}>
        {selectedTask && <DeleteConfirm message={`"${selectedTask.title}" será apagada. Essa ação não pode ser desfeita.`} onConfirm={handleDelete} onCancel={closeModal} />}
      </Modal>
    </div>
  )
}

export default TasksPage
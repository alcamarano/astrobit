import { useState } from 'react'
import { useNavigate } from 'react-router'
import Button from '../components/Button'
import Modal from '../components/Modal'
import ProfileForm from '../components/ProfileForm'
import UserIcon from '../components/UserIcon'
import LogoutIcon from '../components/LogoutIcon'
import type { ProfileFormValues } from '../components/ProfileForm'
import useAuth from '../contexts/useAuth'
import styles from '../styles/ProfilePage.module.css'

// Meses por extenso, na ordem do ano (o mês 01 é o índice 0)
const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

// Dados falsos até a Fase 10, quando o perfil e os números vêm da API
// As datas ficam como texto 'AAAA-MM-DD', sem passar pelo new Date, para não sofrer com o fuso horário
const initialUser = { name: 'Augusto Camarano', email: 'augusto@email.com', birthDate: '1999-08-24', createdAt: '2026-11-18' }

const stats = [
  { value: 42, label: 'tarefas concluídas' },
  { value: 12, label: 'dias na maior sequência' },
  { value: 4, label: 'hábitos ativos' },
]

/**
 * Troca 'AAAA-MM-DD' por 'DD/MM/AAAA' para mostrar na tela
 */
function formatDate(date: string) {
  const [year, month, day] = date.split('-')
  return `${day}/${month}/${year}`
}

/**
 * Mês e ano por extenso, como "Novembro de 2026"
 * O mês do texto começa em 1, e a lista começa em 0, por isso o - 1
 */
function formatMonthYear(date: string) {
  const [year, month] = date.split('-')
  return `${monthNames[Number(month) - 1]} de ${year}`
}

/**
 * Tela Perfil: dados da pessoa, números da jornada e a saída da conta
 * O "Editar perfil" abre um modal; ao salvar, o card e os dados da conta mudam juntos
 */
function ProfilePage() {
  const navigate = useNavigate()
  // user: authUser renomeia o user do contexto, porque o nome user já é usado pelo estado da página
  const { user: authUser, login, logout } = useAuth()
  // Nome e e-mail vêm de quem entrou; nascimento e "membro desde" seguem falsos até a Fase 10
  const [user, setUser] = useState({ ...initialUser, ...authUser })
  // Um modal só, então basta saber se está aberto ou não
  const [editing, setEditing] = useState(false)

  // Linhas de "Dados da conta"; ficam dentro da função porque mudam quando o perfil é editado
  const details = [
    { label: 'Nome', value: user.name },
    { label: 'E-mail', value: user.email },
    { label: 'Data de nascimento', value: formatDate(user.birthDate) },
    { label: 'Membro desde', value: formatMonthYear(user.createdAt) },
  ]

  /**
   * Salva os dados editados e fecha o modal
   * O spread mantém o createdAt, que não é editável
   * O login atualiza o nome e o e-mail no contexto, para a saudação do Início mudar junto
   */
  function handleSave(values: ProfileFormValues) {
    setUser({ ...user, ...values })
    login({ name: values.name, email: values.email })
    setEditing(false)
  }

  /**
   * Sai da conta e volta para a landing
   */
  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Perfil</h1>
      <section className={styles.user}>
        <div className={styles.avatar}>
          <UserIcon />
        </div>
        <div className={styles.userInfo}>
          <h2 className={styles.userName}>{user.name}</h2>
          <p className={styles.userEmail}>{user.email}</p>
        </div>
        <Button variant="primary" size="medium" className={styles.editButton} onClick={() => setEditing(true)}>Editar perfil</Button>
      </section>
      <div className={styles.columns}>
        <section className={`${styles.panel} ${styles.account}`}>
          <h2 className={styles.panelTitle}>Dados da conta</h2>
          {/* dl é a lista de pares nome e valor: dt é o nome e dd é o valor */}
          <dl className={styles.details}>
            {details.map((item) => (
              <div key={item.label} className={styles.row}>
                <dt className={styles.label}>{item.label}</dt>
                <dd className={styles.value}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className={styles.panel}>
          <h2 className={styles.panelTitle}>Sua jornada</h2>
          <ul className={styles.numbers}>
            {stats.map((stat) => (
              <li key={stat.label} className={styles.number}>
                <span className={styles.numberValue}>{stat.value}</span>
                <span className={styles.numberLabel}>{stat.label}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <button type="button" className={styles.logout} onClick={handleLogout}>
        <LogoutIcon />
        Sair da conta
      </button>
      <Modal open={editing} title="Editar perfil" onClose={() => setEditing(false)}>
        {/* O usuário entra inteiro como valores iniciais; o formulário só usa nome, e-mail e nascimento */}
        <ProfileForm initialValues={user} onSubmit={handleSave} onCancel={() => setEditing(false)} />
      </Modal>
    </div>
  )
}

export default ProfilePage
import { useNavigate } from 'react-router'
import Button from '../components/Button'
import UserIcon from '../components/UserIcon'
import LogoutIcon from '../components/LogoutIcon'
import styles from '../styles/ProfilePage.module.css'

// Meses por extenso, na ordem do ano (o mês 01 é o índice 0)
const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

// Dados falsos até a Fase 10, quando o perfil e os números vêm da API
// As datas ficam como texto 'AAAA-MM-DD', sem passar pelo new Date, para não sofrer com o fuso horário
const user = { name: 'Augusto Camarano', email: 'augusto@email.com', birthDate: '1999-08-24', createdAt: '2026-11-18' }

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

// Linhas de "Dados da conta"; ficam fora da função porque os dados não mudam
const details = [
  { label: 'Nome', value: user.name },
  { label: 'E-mail', value: user.email },
  { label: 'Data de nascimento', value: formatDate(user.birthDate) },
  { label: 'Membro desde', value: formatMonthYear(user.createdAt) },
]

/**
 * Tela Perfil: dados da pessoa, números da jornada e a saída da conta
 */
function ProfilePage() {
  const navigate = useNavigate()

  /**
   * Sai da conta e volta para a landing
   * Por enquanto só navega; o login de mentira com AuthContext entra no fim da Fase 9
   */
  function handleLogout() {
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
        <Button variant="primary" size="medium" className={styles.editButton}>Editar perfil</Button>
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
    </div>
  )
}

export default ProfilePage
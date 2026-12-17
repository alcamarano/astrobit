import { NavLink, Outlet, useNavigate } from 'react-router'
import Logo from './Logo'
import Button from './Button'
import HomeIcon from './HomeIcon'
import ListIcon from './ListIcon'
import CalendarIcon from './CalendarIcon'
import UserIcon from './UserIcon'
import useAuth from '../contexts/useAuth'
import styles from '../styles/AppLayout.module.css'

/**
 * Layout das telas internas (Início, Tarefas, Hábitos e Perfil)
 * No desktop mostra a barra superior com o menu; no celular, a barra de abas fixa embaixo
 * Cada tela interna aparece no lugar do Outlet
 */
function AppLayout() {
  const navigate = useNavigate()
  const { logout } = useAuth()

  // O NavLink chama essa função com isActive; a tela atual ganha a classe de destaque
  const linkClass = ({ isActive }: { isActive: boolean }) => isActive ? `${styles.link} ${styles.active}` : styles.link

  // As abas do celular têm destaque próprio: a ativa fica roxa, sem fundo
  const tabClass = ({ isActive }: { isActive: boolean }) => isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab

  /**
   * Sai da conta e volta para a landing
   */
  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <>
      <header className={styles.header}>
        {/* O container limita a largura e alinha o cabeçalho com o conteúdo */}
        <div className={`container ${styles.headerInner}`}>
          <Logo />
          <nav className={styles.nav} aria-label="Menu principal">
            <NavLink to="/home" className={linkClass}>Início</NavLink>
            <NavLink to="/tasks" className={linkClass}>Tarefas</NavLink>
            <NavLink to="/habits" className={linkClass}>Hábitos</NavLink>
          </nav>
          <div className={styles.actions}>
            <NavLink to="/profile" className={linkClass}>Perfil</NavLink>
            <Button variant="secondary" size="medium" onClick={handleLogout}>Sair</Button>
          </div>
        </div>
      </header>
      <main className={`container ${styles.main}`}>
        {/* Aqui entra a tela da rota atual */}
        <Outlet />
      </main>
      {/* Barra de abas do celular; fica escondida no desktop pelo CSS */}
      <nav className={styles.tabBar} aria-label="Abas">
        <NavLink to="/home" className={tabClass}><HomeIcon />Início</NavLink>
        <NavLink to="/tasks" className={tabClass}><ListIcon size={22} />Tarefas</NavLink>
        <NavLink to="/habits" className={tabClass}><CalendarIcon size={22} />Hábitos</NavLink>
        <NavLink to="/profile" className={tabClass}><UserIcon size={22} />Perfil</NavLink>
      </nav>
    </>
  )
}

export default AppLayout
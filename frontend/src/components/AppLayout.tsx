import { NavLink, Outlet } from 'react-router'
import styles from '../styles/AppLayout.module.css'
import Logo from './Logo'
import Button from './Button'

/**
 * Layout das telas internas (Início, Tarefas, Hábitos e Perfil)
 * No desktop mostra a barra superior com o menu; no celular, a barra de abas fixa embaixo
 * Cada tela interna aparece no lugar do Outlet
 */
function AppLayout() {
    // O NavLink chama essa função com isActive; a tela atual ganha a classe de destaque
    const linkClass = ({ isActive }: { isActive: boolean }) => isActive ? `${styles.link} ${styles.active}` : styles.link

    return(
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
                        {/* Ainda não faz nada; o logout entra com o login de mentira */}
                        <Button variant="secondary" size="medium">Sair</Button>
                    </div>
                </div>
            </header>
            <main className={`container ${styles.main}`}>
                {/* Aqui entra a tela da rota atual */}
                <Outlet />
            </main>
            {/* Barra de abas do celular; fica escondida no desktop pelo CSS */}
            <nav className={styles.tabBar} aria-label="Abas">
                <NavLink to="/home" className={linkClass}>Início</NavLink>
                <NavLink to="/tasks" className={linkClass}>Tarefas</NavLink>
                <NavLink to="/habits" className={linkClass}>Hábitos</NavLink>
                <NavLink to="/profile" className={linkClass}>Perfil</NavLink>
            </nav>
        </>
    )
}

export default AppLayout
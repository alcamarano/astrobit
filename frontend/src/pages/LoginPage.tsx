import Logo from '../components/Logo'
import Field from '../components/Field'
import Button from '../components/Button'
import { Link, useNavigate } from 'react-router'
import { useState, type SubmitEvent } from 'react'
import styles from '../styles/AuthPage.module.css'
import useAuth from '../contexts/useAuth'

/**
 * Tela de login
 * Por enquanto o login é de mentira: o envio só leva para a tela Início
 * A conferência do e-mail e da senha com a API entra na Fase 10
 */
function LoginPage() {
  // Campos controlados: cada campo guarda o que foi digitado no seu próprio estado
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  /**
   * Chamada ao enviar o formulário, pelo botão Entrar ou pelo Enter
   * O preventDefault impede o navegador de recarregar a página
   */
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    // Login de mentira até a Fase 10: qualquer e-mail e senha entram
    login({ name: 'Augusto Camarano', email: email.trim().toLowerCase() })
    navigate('/home')
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        {/* O container limita a largura e alinha o logo com o resto do site */}
        <div className="container">
          <Logo />
        </div>
      </header>
      <main className={styles.content}>
        <form className={styles.card} onSubmit={handleSubmit}>
          <div className={styles.heading}>
            <h1 className={styles.title}>Entrar</h1>
            <p className={styles.subtitle}>
              Bem-vindo de volta à base. Suas missões estão esperando.
            </p>
          </div>
          <div className={styles.fields}>
            <Field id="email" label="E-mail" type="email" placeholder="Digite seu e-mail" value={email} onChange={setEmail} />
            <Field id="password" label="Senha" type="password" placeholder="Digite sua senha" value={password} onChange={setPassword} />
          </div>
          {/* type="submit" faz o botão enviar o formulário */}
          <Button variant="primary" size="large" type="submit" fullWidth>Entrar</Button>
          <p className={styles.footer}>
            Ainda não tem conta? <Link to="/register">Criar conta</Link>
          </p>
        </form>
      </main>
    </div>
  )
}

export default LoginPage
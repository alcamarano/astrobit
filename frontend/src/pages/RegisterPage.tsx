import Logo from '../components/Logo'
import Field from '../components/Field'
import Button from '../components/Button'
import { Link, useNavigate } from 'react-router'
import { useState, type SubmitEvent } from 'react'
import styles from '../styles/AuthPage.module.css'
import useAuth from '../contexts/useAuth'

/**
 * Tela de cadastro
 * Por enquanto o cadastro é de mentira: o envio só confere as senhas e leva para a tela Início
 * O envio dos dados para a API entra na Fase 10
 */
function RegisterPage() {
  // Campos controlados, um estado para cada campo
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  // Mensagem de erro do formulário; vazia quando não há erro
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  /**
   * Chamada ao enviar o formulário
   * Confere se as duas senhas são iguais antes de seguir; essa regra fica só no front, a API não recebe a confirmação
   */
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    // O return para a função aqui, então o navigate não roda
    if (password !== confirmPassword) {
      setError('As senhas não coincidem.')
      return
    }

    setError('')
    // Cadastro de mentira até a Fase 10: a pessoa já entra logada com o nome que digitou
    login({ name: name.trim(), email: email.trim().toLowerCase() })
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
            <h1 className={styles.title}>Criar conta</h1>
            <p className={styles.subtitle}>
              Prepare-se para decolar. Leva menos de um minuto.
            </p>
          </div>
          <div className={styles.fields}>
            <Field id="name" label="Nome" type="text" placeholder="Digite seu nome" value={name} onChange={setName} />
            <Field id="email" label="E-mail" type="email" placeholder="Digite seu e-mail" value={email} onChange={setEmail} />
            <Field id="birthDate" label="Data de nascimento" type="date" value={birthDate} onChange={setBirthDate} />
            <Field id="password" label="Senha" type="password" placeholder="Crie uma senha" hint="Mínimo de 8 caracteres." value={password} onChange={setPassword} />
            <Field id="confirmPassword" label="Confirmar senha" type="password" placeholder="Digite a senha novamente" value={confirmPassword} onChange={setConfirmPassword} />
          </div>
          {/* A mensagem de erro só aparece quando existe */}
          {error && <p className={styles.error}>{error}</p>}
          <Button variant="primary" size="large" type="submit" fullWidth>Criar conta</Button>
          <p className={styles.footer}>
            Já tem conta? <Link to="/login">Entrar</Link>
          </p>
        </form>
      </main>
    </div>
  )
}

export default RegisterPage
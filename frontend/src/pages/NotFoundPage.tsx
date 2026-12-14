import Logo from '../components/Logo'
import Button from '../components/Button'
import styles from '../styles/NotFoundPage.module.css'

/**
 * Página 404: aparece quando o endereço não bate com nenhuma rota (path="*")
 * Fica fora do AppLayout, porque quem chega aqui pode nem estar logado
 */
function NotFoundPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className="container">
          <Logo />
        </div>
      </header>
      <main className={`container ${styles.main}`}>
        {/* O número é só visual; o título de verdade da página é o h1 */}
        <p className={styles.code} aria-hidden="true">404</p>
        <span className={styles.tag}>Erro 404</span>
        <h1 className={styles.title}>Essa página se perdeu no espaço</h1>
        <p className={styles.text}>O endereço que você abriu não existe ou foi movido.</p>
        <Button variant="primary" size="large" to="/" className={styles.button}>Voltar para o início</Button>
      </main>
    </div>
  )
}

export default NotFoundPage
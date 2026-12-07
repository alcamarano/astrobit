import styles from './Bit.module.css'

/**
 * Props do Bit
 * checked: se o dia está marcado (aceso)
 * onClick: função chamada no clique, para quem usa o Bit decidir o que acontece
 */
type BitProps = {
  checked: boolean
  onClick: () => void
}

/**
 * Quadrado que representa um dia na semana de um hábito
 * Não guarda estado: só mostra o valor de checked e avisa o clique pelo onClick
 */
function Bit({ checked, onClick }: BitProps) {
    // Marcado usa as classes bit e checked juntas; desmarcado, só a bit
    return (
        <div onClick={onClick} className={checked ? `${styles.bit} ${styles.checked}` : styles.bit}></div>
    )
}

export default Bit
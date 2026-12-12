import styles from '../styles/Bit.module.css'

/**
 * Props do Bit
 * checked: se o dia está marcado (aceso)
 * rest: se o dia é folga, fora da programação do hábito (borda tracejada)
 * onClick: função opcional chamada no clique, para quem usa o Bit decidir o que acontece
 */
type BitProps = {
  checked: boolean
  rest?: boolean
  onClick?: () => void
}

/**
 * Quadrado que representa um dia na semana de um hábito
 * Não guarda estado: só mostra os valores de checked e rest e avisa o clique pelo onClick
 */
function Bit({ checked, rest = false, onClick }: BitProps) {
    // Marcado usa bit e checked; folga usa bit e rest; não feito, só a bit
    const className = checked ? `${styles.bit} ${styles.checked}` : rest ? `${styles.bit} ${styles.rest}` : styles.bit

    return (
        <div onClick={onClick} className={className}></div>
    )
}

export default Bit
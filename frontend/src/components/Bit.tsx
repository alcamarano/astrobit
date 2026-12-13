import styles from '../styles/Bit.module.css'

/**
 * Props do Bit
 * checked: se o dia está marcado (aceso)
 * rest: se o dia é folga, fora da programação do hábito (borda tracejada)
 * label: nome do botão para o leitor de tela, usado só quando o Bit é clicável
 * onClick: função opcional chamada no clique; quando existe, o Bit vira um botão
 */
type BitProps = {
  checked: boolean
  rest?: boolean
  label?: string
  onClick?: () => void
}

/**
 * Quadrado que representa um dia na semana de um hábito
 * Não guarda estado: só mostra os valores de checked e rest e avisa o clique pelo onClick
 */
function Bit({ checked, rest = false, label, onClick }: BitProps) {
  // Marcado usa bit e checked; folga usa bit e rest; não feito, só a bit
  const className = checked ? `${styles.bit} ${styles.checked}` : rest ? `${styles.bit} ${styles.rest}` : styles.bit

  // Clicável: botão de verdade, que funciona no teclado; aria-pressed avisa se está marcado
  if (onClick) {
    return <button type="button" className={`${className} ${styles.button}`} aria-label={label} aria-pressed={checked} onClick={onClick}></button>
  }

  return <div className={className}></div>
}

export default Bit
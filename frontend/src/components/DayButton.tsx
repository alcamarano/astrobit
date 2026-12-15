import styles from '../styles/DayButton.module.css'

/**
 * Props do DayButton
 * label: letra que aparece no botão, como "S"
 * name: nome completo do dia, lido pelo leitor de tela, como "Segunda"
 * selected: se o dia está escolhido
 * onClick: função chamada no clique, para quem usa o botão trocar o selected
 */
type DayButtonProps = {
  label: string
  name: string
  selected: boolean
  onClick: () => void
}

/**
 * Botão de um dia da semana, que liga e desliga
 * aria-pressed avisa ao leitor de tela se o dia está escolhido
 */
function DayButton({ label, name, selected, onClick }: DayButtonProps) {
  return (
    <button type="button" onClick={onClick} aria-label={name} aria-pressed={selected} className={selected ? `${styles.day} ${styles.selected}` : styles.day}>{label}</button>
  )
}

export default DayButton
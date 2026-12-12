import styles from '../styles/DayButton.module.css'

type DayButtonProps = {
    label: string
    name: string
    selected: boolean
    onClick: () => void
}

function DayButton({ label, name, selected, onClick }: DayButtonProps) {
    return(
        <button type="button" onClick={onClick} aria-label={name} aria-pressed={selected} className={selected ? `${styles.day} ${styles.selected}` : styles.day}>{label}</button>
    )
}

export default DayButton
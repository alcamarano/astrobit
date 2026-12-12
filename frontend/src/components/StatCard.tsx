import styles from '../styles/StatCard.module.css'

/**
 * Props do StatCard
 * label: rótulo de cima, como "Tarefas de hoje"
 * value: número em destaque, como "2/4"; é texto para aceitar formatos como a barra
 * unit: palavra ao lado do número, como "concluídas"
 */
type StatCardProps = {
    label: string
    value: string
    unit: string
}

/**
 * Cartão de resumo da tela Início
 * Só mostra os valores; quem usa o StatCard calcula os números
 */
function StatCard({ label, value, unit }: StatCardProps) {
    return (
        <div className={styles.card}>
            <p className={styles.label}>{label}</p>
            {/* Número e palavra juntos; no celular o CSS separa os dois com display: contents */}
            <p className={styles.value}>
                <span className={styles.number}>{value}</span>
                <span className={styles.unit}>{unit}</span>
            </p>
        </div>
    )
}

export default StatCard
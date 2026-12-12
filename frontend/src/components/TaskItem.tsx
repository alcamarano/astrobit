import styles from '../styles/TaskItem.module.css'

type TaskItemProps = {
    title: string
    completed: boolean
    onToggle: () => void
}

function TaskItem({ title, completed, onToggle }: TaskItemProps) {
    return (
        <label className={styles.item}>
            <input type="checkbox" onChange={onToggle} checked={completed} className={styles.checkbox} />
            <span className={completed ? `${styles.title} ${styles.done}` : styles.title}>{title}</span>
        </label>
    )
}

export default TaskItem
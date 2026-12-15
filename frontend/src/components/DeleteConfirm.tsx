import Button from './Button'
import styles from '../styles/DeleteConfirm.module.css'

/**
 * Props do DeleteConfirm
 * message: texto que explica o que será apagado
 * onConfirm: função chamada no botão "Apagar"
 * onCancel: função chamada no botão "Cancelar"
 */
type DeleteConfirmProps = {
  message: string
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Conteúdo do modal de confirmar exclusão: o aviso e os botões
 * Usado nos modais de apagar tarefa e de apagar hábito
 */
function DeleteConfirm({ message, onConfirm, onCancel }: DeleteConfirmProps) {
  return (
    <div className={styles.confirm}>
      <p className={styles.text}>{message}</p>
      <div className={styles.actions}>
        <Button variant="secondary" size="large" onClick={onCancel}>Cancelar</Button>
        <Button variant="danger" size="large" onClick={onConfirm}>Apagar</Button>
      </div>
    </div>
  )
}

export default DeleteConfirm
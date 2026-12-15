import { useState } from 'react'
import type { SubmitEvent } from 'react'
import Field from './Field'
import Button from './Button'
import TrashIcon from './TrashIcon'
import styles from '../styles/TaskForm.module.css'

/**
 * Valores do formulário de tarefa
 * dueDate fica no formato 'AAAA-MM-DD', o mesmo do input de data e da API
 */
export type TaskFormValues = {
  title: string
  description: string
  dueDate: string
}

/**
 * Props do TaskForm
 * initialValues: valores de quem edita uma tarefa; sem eles, o formulário começa vazio
 * submitLabel: texto do botão de salvar
 * onSubmit: função chamada com os valores quando a pessoa salva
 * onCancel: função chamada no botão "Cancelar"
 * onDelete: função opcional do link "Excluir tarefa"; sem ela, o link não aparece (como na criação)
 */
type TaskFormProps = {
  initialValues?: TaskFormValues
  submitLabel: string
  onSubmit: (values: TaskFormValues) => void
  onCancel: () => void
  onDelete?: () => void
}

/**
 * Formulário de tarefa, usado nos modais de criar e de editar
 * Guarda os campos no próprio estado e só entrega os valores quando a pessoa salva
 */
function TaskForm({ initialValues, submitLabel, onSubmit, onCancel, onDelete }: TaskFormProps) {
  // O ?? usa o texto vazio quando não vem initialValues, como na criação
  const [title, setTitle] = useState(initialValues?.title ?? '')
  const [description, setDescription] = useState(initialValues?.description ?? '')
  const [dueDate, setDueDate] = useState(initialValues?.dueDate ?? '')

  /**
   * Envia os valores sem recarregar a página
   * O trim tira os espaços das pontas, para "  Ler  " virar "Ler"
   */
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit({ title: title.trim(), description: description.trim(), dueDate })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <Field id="task-title" label="Título" placeholder="Ex.: Estudar React por 1 hora" value={title} onChange={setTitle} required />
        <Field id="task-description" label="Descrição (opcional)" placeholder="Detalhes da tarefa" value={description} onChange={setDescription} multiline maxLength={300} />
        <Field id="task-date" label="Data" type="date" value={dueDate} onChange={setDueDate} required />
      </div>
      {/* O link de excluir só aparece no modal de editar */}
      {onDelete && (
        <button type="button" className={styles.delete} onClick={onDelete}>
          <TrashIcon />
          Excluir tarefa
        </button>
      )}
      <div className={styles.actions}>
        <Button variant="secondary" size="large" onClick={onCancel}>Cancelar</Button>
        <Button variant="primary" size="large" type="submit">{submitLabel}</Button>
      </div>
    </form>
  )
}

export default TaskForm
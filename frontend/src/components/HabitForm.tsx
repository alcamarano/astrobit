import { useState } from 'react'
import type { SubmitEvent } from 'react'
import Field from './Field'
import Button from './Button'
import DayButton from './DayButton'
import TrashIcon from './TrashIcon'
import styles from '../styles/HabitForm.module.css'

// Letras e nomes dos dias, de segunda a domingo; o nome é lido pelo leitor de tela
const dayLetters = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']
const dayFullNames = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo']

/**
 * Valores do formulário de hábito
 * days guarda as posições dos dias programados, de 0 (segunda) a 6 (domingo)
 */
export type HabitFormValues = {
  name: string
  description: string
  days: number[]
}

/**
 * Props do HabitForm
 * initialValues: valores de quem edita um hábito; sem eles, o formulário começa com todos os dias
 * submitLabel: texto do botão de salvar
 * onSubmit: função chamada com os valores quando a pessoa salva
 * onCancel: função chamada no botão "Cancelar"
 * onDelete: função opcional do link "Excluir hábito"; sem ela, o link não aparece (como na criação)
 */
type HabitFormProps = {
  initialValues?: HabitFormValues
  submitLabel: string
  onSubmit: (values: HabitFormValues) => void
  onCancel: () => void
  onDelete?: () => void
}

/**
 * Formulário de hábito, usado nos modais de criar e de editar
 * Guarda os campos no próprio estado e só entrega os valores quando a pessoa salva
 */
function HabitForm({ initialValues, submitLabel, onSubmit, onCancel, onDelete }: HabitFormProps) {
  const [name, setName] = useState(initialValues?.name ?? '')
  const [description, setDescription] = useState(initialValues?.description ?? '')
  // Um hábito novo começa com todos os dias escolhidos, como no Figma
  const [days, setDays] = useState(initialValues?.days ?? [0, 1, 2, 3, 4, 5, 6])

  /**
   * Liga ou desliga um dia
   * Se já está na lista, tira com filter; se não está, coloca e ordena de segunda a domingo
   */
  function toggleDay(index: number) {
    if (days.includes(index)) {
      setDays(days.filter((day) => day !== index))
    } else {
      setDays([...days, index].sort((a, b) => a - b))
    }
  }

  /**
   * Envia os valores sem recarregar a página
   * O trim tira os espaços das pontas, para "  Ler  " virar "Ler"
   */
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit({ name: name.trim(), description: description.trim(), days })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <Field id="habit-name" label="Nome do hábito" placeholder="Ex.: Beber água" value={name} onChange={setName} required />
        {/* fieldset agrupa os sete botões, e o legend é o nome do grupo para o leitor de tela */}
        <fieldset className={styles.days}>
          <legend className={styles.legend}>Dias da semana</legend>
          <div className={styles.dayList}>
            {dayLetters.map((letter, index) => (
              <DayButton key={index} label={letter} name={dayFullNames[index]} selected={days.includes(index)} onClick={() => toggleDay(index)} />
            ))}
          </div>
          <p className={styles.hint}>O hábito só conta nos dias escolhidos. Nos outros dias, é folga.</p>
        </fieldset>
        <Field id="habit-description" label="Descrição (opcional)" placeholder="Por que esse hábito importa para você?" value={description} onChange={setDescription} multiline maxLength={300} />
      </div>
      {/* O link de excluir só aparece no modal de editar */}
      {onDelete && (
        <button type="button" className={styles.delete} onClick={onDelete}>
          <TrashIcon />
          Excluir hábito
        </button>
      )}
      <div className={styles.actions}>
        <Button variant="secondary" size="large" onClick={onCancel}>Cancelar</Button>
        {/* Sem nenhum dia escolhido o hábito não faria sentido, então o botão fica desativado */}
        <Button variant="primary" size="large" type="submit" disabled={days.length === 0}>{submitLabel}</Button>
      </div>
    </form>
  )
}

export default HabitForm
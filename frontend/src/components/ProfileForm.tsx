import { useState } from 'react'
import type { SubmitEvent } from 'react'
import Field from './Field'
import Button from './Button'
import styles from '../styles/ProfileForm.module.css'

/**
 * Valores do formulário de perfil
 * birthDate fica no formato 'AAAA-MM-DD', o mesmo do input de data e da API
 */
export type ProfileFormValues = {
  name: string
  email: string
  birthDate: string
}

/**
 * Props do ProfileForm
 * initialValues: os dados atuais da pessoa, que já aparecem preenchidos
 * onSubmit: função chamada com os valores quando a pessoa salva
 * onCancel: função chamada no botão "Cancelar"
 */
type ProfileFormProps = {
  initialValues: ProfileFormValues
  onSubmit: (values: ProfileFormValues) => void
  onCancel: () => void
}

/**
 * Data de 14 anos atrás no formato 'AAAA-MM-DD', a idade mínima do AstroBit
 * Vira o max do campo de data, para o navegador não aceitar alguém mais novo
 */
function getMaxBirthDate() {
  const date = new Date()
  date.setFullYear(date.getFullYear() - 14)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Formulário de perfil, usado no modal "Editar perfil"
 * Guarda os campos no próprio estado e só entrega os valores quando a pessoa salva
 */
function ProfileForm({ initialValues, onSubmit, onCancel }: ProfileFormProps) {
  const [name, setName] = useState(initialValues.name)
  const [email, setEmail] = useState(initialValues.email)
  const [birthDate, setBirthDate] = useState(initialValues.birthDate)

  /**
   * Envia os valores sem recarregar a página
   * O trim tira os espaços das pontas; o e-mail também vai em minúsculas, como o back-end salva
   */
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit({ name: name.trim(), email: email.trim().toLowerCase(), birthDate })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <Field id="profile-name" label="Nome" value={name} onChange={setName} required />
        <Field id="profile-email" label="E-mail" type="email" value={email} onChange={setEmail} required />
        <Field id="profile-birth" label="Data de nascimento" type="date" value={birthDate} onChange={setBirthDate} max={getMaxBirthDate()} hint="É preciso ter pelo menos 14 anos." required />
      </div>
      <div className={styles.actions}>
        <Button variant="secondary" size="large" onClick={onCancel}>Cancelar</Button>
        <Button variant="primary" size="large" type="submit">Salvar alterações</Button>
      </div>
    </form>
  )
}

export default ProfileForm
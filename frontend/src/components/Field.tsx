import styles from '../styles/Field.module.css'

/**
 * Props do Field
 * id: liga o label ao campo (htmlFor e id iguais)
 * label: texto que aparece acima do campo
 * type: tipo do input, que muda o teclado no celular e a validação do navegador; o padrão é 'text'
 * placeholder: texto de exemplo dentro do campo, opcional
 * value: valor atual do campo, que vem do estado de quem usa o Field
 * onChange: função chamada a cada tecla, com o novo valor
 * hint: dica opcional que aparece embaixo do campo
 * multiline: troca o input por uma caixa de várias linhas (textarea)
 * maxLength: limite de caracteres, opcional
 * required: campo obrigatório; o navegador não deixa enviar o formulário com ele vazio
 * max: data máxima aceita no campo de data, no formato 'AAAA-MM-DD', opcional
 */
type FieldProps = {
  id: string
  label: string
  type?: 'text' | 'email' | 'password' | 'date'
  placeholder?: string
  value: string
  onChange: (value: string) => void
  hint?: string
  multiline?: boolean
  maxLength?: number
  required?: boolean
  max?: string
}

/**
 * Campo de formulário com label, campo e dica opcional
 * É controlado: não guarda o valor, só mostra o value e avisa as mudanças pelo onChange
 */
function Field({ id, label, type = 'text', placeholder, value, onChange, hint, multiline = false, maxLength, required = false, max }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      {/* Repassa só o texto digitado, para quem usa o Field poder passar o set do estado direto */}
      {multiline
        ? <textarea id={id} className={`${styles.input} ${styles.textarea}`} placeholder={placeholder} value={value} maxLength={maxLength} required={required} onChange={(event) => onChange(event.target.value)} />
        : <input id={id} type={type} className={styles.input} placeholder={placeholder} value={value} maxLength={maxLength} required={required} onChange={(event) => onChange(event.target.value)} max={max} />}
      {/* A dica só aparece quando a prop hint é passada */}
      {hint && <p className={styles.hint}>{hint}</p>}
    </div>
  )
}

export default Field
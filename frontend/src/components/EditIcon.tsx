/**
 * Ícone de lápis usado no botão de editar tarefa
 * currentColor faz o traço usar a cor do texto do botão, então ele muda junto no hover e no tema escuro
 * aria-hidden esconde o desenho do leitor de tela, já que o botão tem seu próprio aria-label
 */
function EditIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {/* Corpo do lápis */}
      <path d="M3 15H6L14.25 6.75001C14.6478 6.35219 14.8713 5.81262 14.8713 5.25001C14.8713 4.6874 14.6478 4.14784 14.25 3.75001C13.8522 3.35219 13.3126 3.12869 12.75 3.12869C12.1874 3.12869 11.6478 3.35219 11.25 3.75001L3 12V15Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Risco que separa a ponta do resto do lápis */}
      <path d="M10.125 4.875L13.125 7.875" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default EditIcon
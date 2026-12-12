/**
 * Ícone de lixeira usado no botão de excluir tarefa
 * currentColor faz o traço usar a cor do texto do botão, então ele muda junto no hover e no tema escuro
 * aria-hidden esconde o desenho do leitor de tela, já que o botão tem seu próprio aria-label
 */
function TrashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {/* Um só traço desenha a tampa, os dois riscos de dentro, o corpo e a alça */}
      <path d="M3 5.25H15M7.5 8.25V12.75M10.5 8.25V12.75M4.5 5.25L5.25 15H12.75L13.5 5.25M6.75 5.25V3H11.25V5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default TrashIcon
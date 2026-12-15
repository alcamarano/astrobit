/**
 * Ícone de ✕, usado no botão de fechar do modal
 * currentColor faz o traço usar a cor do texto do botão, então ele muda junto no hover e no tema escuro
 * aria-hidden esconde o desenho do leitor de tela, já que o botão tem seu próprio aria-label
 */
function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {/* Duas linhas cruzadas */}
      <path d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default CloseIcon
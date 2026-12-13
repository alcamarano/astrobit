/**
 * Seta para a esquerda, usada no botão de voltar para a semana anterior
 * currentColor faz o traço usar a cor do texto do botão, então ele muda junto no hover e no tema escuro
 * aria-hidden esconde o desenho do leitor de tela, já que o botão tem seu próprio aria-label
 */
function ChevronLeftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {/* Um só traço em forma de "<" */}
      <path d="M11.25 13.5L6.75 9L11.25 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default ChevronLeftIcon
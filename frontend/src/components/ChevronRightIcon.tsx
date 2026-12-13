/**
 * Seta para a direita, usada no botão de avançar para a próxima semana
 * currentColor faz o traço usar a cor do texto do botão, então ele muda junto no hover e no tema escuro
 * aria-hidden esconde o desenho do leitor de tela, já que o botão tem seu próprio aria-label
 */
function ChevronRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {/* Um só traço em forma de ">" */}
      <path d="M6.75 13.5L11.25 9L6.75 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default ChevronRightIcon
/**
 * Ícone de calendário com check, usado no bloco de "nenhum hábito"
 * currentColor faz o traço usar a cor do texto do círculo em volta, então ele muda junto no tema escuro
 * aria-hidden esconde o desenho do leitor de tela, já que o título e o texto do bloco já explicam a mensagem
 */
function CalendarIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {/* Corpo do calendário, com os cantos arredondados */}
      <path d="M8 5.33331H24C26.2091 5.33331 28 7.12417 28 9.33331V24C28 26.2091 26.2091 28 24 28H8C5.79086 28 4 26.2091 4 24V9.33331C4 7.12417 5.79086 5.33331 8 5.33331Z" stroke="currentColor" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round" />
      {/* As duas argolas, a linha do topo e o check no meio */}
      <path d="M10.6667 2.66666V7.99999M21.3333 2.66666V7.99999M4 13.3333H28M12 20L14.6667 22.6667L20 17.3333" stroke="currentColor" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default CalendarIcon
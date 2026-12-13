/**
 * Ícone de fogo usado ao lado da sequência de dias do hábito
 * currentColor faz o traço usar a cor definida no CSS (.streak svg), diferente da cor do texto ao lado
 * aria-hidden esconde o desenho do leitor de tela, já que o texto "dias seguidos" já explica
 */
function FireIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      {/* Um só traço desenha a chama inteira */}
      <path d="M6.99999 12.25C9.33333 12.25 11.0833 10.675 11.0833 8.45834C11.0833 6.41668 9.62499 4.95834 8.74999 3.79168C8.74999 5.25001 7.87499 6.12501 6.99999 6.12501C6.99999 4.37501 6.41666 2.62501 4.66666 1.45834C4.66666 3.79168 2.33333 5.25001 2.33333 7.87501C2.33333 10.2083 4.08333 12.25 6.99999 12.25Z" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default FireIcon
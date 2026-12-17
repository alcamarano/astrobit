/**
 * Ícone de pessoa, usado no avatar do perfil e na aba Perfil do celular
 * size: tamanho em pixels; o viewBox fixo faz o desenho e o traço diminuírem juntos
 * currentColor faz o traço usar a cor do texto em volta, então ele muda junto no tema escuro e na aba ativa
 * aria-hidden esconde o desenho do leitor de tela, já que o nome ao lado já explica
 */
function UserIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {/* Cabeça */}
      <path d="M26.6667 13.3333C26.6667 17.0152 23.6819 20 20 20C16.3181 20 13.3333 17.0152 13.3333 13.3333C13.3333 9.65142 16.3181 6.66666 20 6.66666C23.6819 6.66666 26.6667 9.65142 26.6667 13.3333Z" stroke="currentColor" strokeWidth="3.33333" strokeLinecap="round" strokeLinejoin="round" />
      {/* Ombros */}
      <path d="M6.66667 35C6.66667 28.3333 13.3333 25 20 25C26.6667 25 33.3333 28.3333 33.3333 35" stroke="currentColor" strokeWidth="3.33333" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default UserIcon
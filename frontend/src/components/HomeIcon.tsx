/**
 * Ícone de casa, usado na aba Início do celular
 * currentColor faz o traço usar a cor do texto em volta, então ele muda junto no tema escuro e na aba ativa
 * aria-hidden esconde o desenho do leitor de tela, já que o texto da aba já explica
 */
function HomeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {/* Um só traço desenha o telhado, as paredes e a porta */}
      <path d="M2.75 9.625L11 2.75L19.25 9.625V18.3333C19.25 18.5764 19.1534 18.8096 18.9815 18.9815C18.8096 19.1534 18.5764 19.25 18.3333 19.25H13.75V13.75H8.25V19.25H3.66667C3.42355 19.25 3.19039 19.1534 3.01849 18.9815C2.84658 18.8096 2.75 18.5764 2.75 18.3333V9.625Z" stroke="currentColor" strokeWidth="1.83333" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default HomeIcon
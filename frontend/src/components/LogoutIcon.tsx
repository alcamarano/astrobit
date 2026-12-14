/**
 * Ícone de saída (porta com seta), usado no botão "Sair da conta"
 * currentColor faz o traço usar a cor do texto do botão, então ele muda junto no hover e no tema escuro
 * aria-hidden esconde o desenho do leitor de tela, já que o texto do botão já explica
 */
function LogoutIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {/* Um só traço desenha a porta, a ponta da seta e a haste */}
      <path d="M11.25 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V14.25C15 14.4489 14.921 14.6397 14.7803 14.7803C14.6397 14.921 14.4489 15 14.25 15H11.25M7.5 5.25L11.25 9L7.5 12.75M11.25 9H2.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default LogoutIcon
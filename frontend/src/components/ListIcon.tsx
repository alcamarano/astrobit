/**
 * Ícone de lista com marcações, usado no bloco de "nenhuma tarefa" e na aba Tarefas do celular
 * size: tamanho em pixels; o viewBox fixo faz o desenho e o traço diminuírem juntos
 * currentColor faz o traço usar a cor do texto em volta, então ele muda junto no tema escuro e na aba ativa
 * aria-hidden esconde o desenho do leitor de tela, já que o texto ao lado já explica
 */
function ListIcon({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {/* Um só traço desenha as três linhas da lista e os três checks à esquerda */}
      <path d="M13.3334 7.99999H26.6667M13.3334 16H26.6667M13.3334 24H26.6667M4.66675 7.99999L6.66675 9.99999L10.0001 6.66666M4.66675 16L6.66675 18L10.0001 14.6667M4.66675 24L6.66675 26L10.0001 22.6667" stroke="currentColor" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default ListIcon
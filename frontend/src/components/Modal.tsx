import { useEffect, useId, useRef } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import CloseIcon from './CloseIcon'
import styles from '../styles/Modal.module.css'

/**
 * Props do Modal
 * open: se o modal está aberto
 * title: título que aparece no topo
 * onClose: função chamada ao fechar (✕, Esc ou clique fora)
 * children: o conteúdo do modal, como um formulário
 */
type ModalProps = {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

/**
 * Janela por cima da tela, feita com a tag nativa <dialog>
 * O showModal do navegador já fecha com Esc, prende o foco dentro e escurece o fundo
 * No celular vira uma gaveta que sobe de baixo
 */
function Modal({ open, title, onClose, children }: ModalProps) {
  // useRef guarda a referência da tag <dialog>, para chamar showModal e close nela
  const dialogRef = useRef<HTMLDialogElement>(null)
  // useId cria um id único, que liga o título ao modal para o leitor de tela
  const titleId = useId()

  // Sempre que o open muda, abre ou fecha o <dialog> de verdade
  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) { return }

    if (open && !dialog.open) { dialog.showModal() }

    if (!open && dialog.open) { dialog.close() }
  }, [open])

  /**
   * Fecha ao clicar no fundo escurecido
   * O clique no fundo cai na própria tag <dialog>; o clique no conteúdo cai na div de dentro
   */
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) { onClose() }
  }

  return (
    // Só avisa quando o React ainda acha que está aberto, ou seja, quando quem fechou foi o navegador (Esc)
    <dialog ref={dialogRef} className={styles.modal} aria-labelledby={titleId} onClose={() => { if (open) { onClose() } }} onClick={handleClick}>
      {/* O conteúdo só existe com o modal aberto, para o formulário começar limpo toda vez */}
      {open && (
        <div className={styles.content}>
          {/* Alcinha da gaveta, só aparece no celular */}
          <span className={styles.handle} aria-hidden="true"></span>
          <div className={styles.top}>
            <h2 id={titleId} className={styles.title}>{title}</h2>
            <button type="button" className={styles.close} aria-label="Fechar" onClick={onClose}>
              <CloseIcon />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  )
}

export default Modal
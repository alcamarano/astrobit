import { Link } from 'react-router'
import type { ReactNode } from 'react'
import styles from '../styles/Button.module.css'

/**
 * Props do Button
 * variant: estilo do botão (primário, secundário, destaque ou perigo)
 * size: tamanho do botão
 * children: o que aparece dentro do botão, normalmente o texto
 * type: tipo do button; o padrão é 'button', e 'submit' envia o formulário
 * onClick: função opcional chamada no clique
 * fullWidth: se o botão ocupa a largura toda
 * to: rota de destino; quando existe, o botão vira um link
 * className: classe extra de quem usa o Button, para ajustes de layout
 * disabled: desativa o botão, que deixa de responder ao clique (ex.: "Hoje é folga")
 */
type ButtonProps = {
  variant: 'primary' | 'secondary' | 'accent' | 'danger'
  size: 'large' | 'medium'
  children: ReactNode
  type?: 'button' | 'submit'
  onClick?: () => void
  fullWidth?: boolean
  to?: string
  className?: string
  disabled?: boolean
}

/**
 * Botão do sistema de design, com o visual do Figma
 * Desenha um Link quando recebe to (navegação) e um button quando não recebe (ação)
 */
function Button({ variant, size, children, type = 'button', onClick, fullWidth, to, className, disabled }: ButtonProps) {
  // Junta as classes do estilo, do tamanho, da largura total e a classe extra; o ?? evita escrever "undefined"
  const classes = `${styles.button} ${styles[variant]} ${styles[size]} ${fullWidth ? styles.fullWidth : ''} ${className ?? ''}`

  // O que leva para outra página é link, para o leitor de tela anunciar certo e permitir abrir em nova aba
  if (to) {
    return <Link to={to} className={classes}>{children}</Link>
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>{children}</button>
  )
}

export default Button
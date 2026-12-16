import { createContext } from 'react'

/**
 * Pessoa logada: só o que as telas mostram
 * O token nunca fica aqui: na Fase 10 ele vai num cookie httpOnly, que o JavaScript não lê
 */
export type User = {
  name: string
  email: string
}

/**
 * O que o contexto entrega para as telas
 * user: a pessoa logada, ou null quando ninguém entrou
 * login: guarda a pessoa depois do login ou do cadastro
 * logout: esquece a pessoa
 */
export type AuthContextValue = {
  user: User | null
  login: (user: User) => void
  logout: () => void
}

// Começa com null; o valor de verdade vem do AuthProvider, que envolve o app
export const AuthContext = createContext<AuthContextValue | null>(null)
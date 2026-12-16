import { useState } from 'react'
import type { ReactNode } from 'react'
import { AuthContext } from './AuthContext'
import type { User } from './AuthContext'

/**
 * Guarda quem está logado e entrega para todas as telas de dentro dele
 * Por enquanto o login é de mentira e fica só na memória: recarregar a página desloga
 * Na Fase 10, ao abrir o app, ele pergunta à API quem está logado
 */
function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  /**
   * Guarda a pessoa que entrou
   */
  function login(newUser: User) {
    setUser(newUser)
  }

  /**
   * Esquece a pessoa; as rotas protegidas deixam de abrir
   */
  function logout() {
    setUser(null)
  }

  // No React 19 o próprio contexto vira o componente que entrega o valor, sem o .Provider
  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>
}

export default AuthProvider
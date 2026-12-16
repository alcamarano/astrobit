import { useContext } from 'react'
import { AuthContext } from './AuthContext'

/**
 * Atalho para as telas lerem o login: const { user, login, logout } = useAuth()
 * Se alguém usar fora do AuthProvider, o erro já diz o que falta
 */
function useAuth() {
  const context = useContext(AuthContext)

  if (!context) { throw new Error('useAuth precisa estar dentro do AuthProvider') }

  return context
}

export default useAuth
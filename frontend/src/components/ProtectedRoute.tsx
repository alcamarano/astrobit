import { Navigate, Outlet } from 'react-router'
import useAuth from '../contexts/useAuth'

/**
 * Porteiro das telas internas: sem ninguém logado, manda para o login
 * Com alguém logado, o Outlet mostra a rota de dentro (o AppLayout e as telas)
 * O replace troca a página no histórico, para o "voltar" do navegador não cair de novo aqui
 */
function ProtectedRoute() {
  const { user } = useAuth()

  if (!user) { return <Navigate to="/login" replace /> }

  return <Outlet />
}

export default ProtectedRoute
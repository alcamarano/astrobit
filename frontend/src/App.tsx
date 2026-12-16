import { Routes, Route } from 'react-router'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import HomePage from './pages/HomePage'
import TasksPage from './pages/TasksPage'
import HabitsPage from './pages/HabitsPage'
import ProfilePage from './pages/ProfilePage'
import NotFoundPage from './pages/NotFoundPage'
import AppLayout from './components/AppLayout'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />}/>
      <Route path="/login" element={<LoginPage />}/>
      <Route path="/register" element={<RegisterPage />}/>

      {/* Rotas internas: só abrem com alguém logado */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/home" element={<HomePage />}/>
          <Route path="/tasks" element={<TasksPage />}/>
          <Route path="/habits" element={<HabitsPage />}/>
          <Route path="/profile" element={<ProfilePage />}/>
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />}/>
    </Routes>
  )
}

export default App

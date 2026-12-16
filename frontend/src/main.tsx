import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
// Estilos globais: variáveis de cor, fonte e tema, e a base da página
import './styles/global.css'
import App from './App.tsx'
import AuthProvider from './contexts/AuthProvider'

// Ponto de partida do app: desenha o App dentro da div root do index.html
// StrictMode faz verificações extras só em desenvolvimento
createRoot(document.getElementById('root')!).render(
    <StrictMode>
    <BrowserRouter>
      {/* Fica em volta do App para todas as telas saberem quem está logado */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)

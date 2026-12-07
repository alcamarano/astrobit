import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Estilos globais: variáveis de cor, fonte e tema, e a base da página
import './styles/global.css'
import App from './App.tsx'

// Ponto de partida do app: desenha o App dentro da div root do index.html
// StrictMode faz verificações extras só em desenvolvimento
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Punto de entrada: monta React con el router y el contexto de sesión
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import routes from './Routes'
import { AuthProvider } from './context/AuthContext'
import './App.css'

const router = createBrowserRouter(routes)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* AuthProvider: toda la app sabe qué usuario está logueado */}
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
)

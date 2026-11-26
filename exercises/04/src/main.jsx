// Importamos StrictMode: herramienta de React que ayuda a detectar problemas durante el desarrollo
import { StrictMode } from 'react'
// Importamos createRoot: función moderna de React para enganchar la app al HTML del navegador
import { createRoot } from 'react-dom/client'
// Importamos el gestor de rutas para poder cambiar de página sin recargar el navegador
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// Importamos la lista de rutas (las URLs y qué página abre cada una) desde Routes.jsx
import routes from './Routes'
// Importamos el proveedor del carrito para que cualquier pantalla pueda consultar y añadir productos
import { CartProvider } from './context/CartContext'
// Importamos la hoja de estilos CSS general
import './App.css'

// Creamos la configuración del enrutador usando las rutas que definimos
const router = createBrowserRouter(routes)

// Buscamos en index.html el <div id="root"> y dibujamos dentro toda la aplicación de React
createRoot(document.getElementById('root')).render(
  // Activamos el modo estricto de React para advertir de errores
  <StrictMode>
    {/* Envolvemos la app en CartProvider para que toda la web comparta la misma cesta de la compra */}
    <CartProvider>
      {/* RouterProvider se encarga de mostrar la página adecuada según la URL en la que estemos */}
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>
)

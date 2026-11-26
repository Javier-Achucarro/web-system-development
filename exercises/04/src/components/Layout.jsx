// Importamos Outlet: es un marcador de posición de React Router donde se cargará la página correspondiente
import { Outlet } from 'react-router-dom'
// Importamos el componente Header que creamos en esta misma carpeta
import Header from './Header'

// Componente Layout: la plantilla general que envuelve a todas las páginas de la tienda
const Layout = () => {
  return (
    <div>
      {/* Cabecera superior fija con el logo y el enlace al carrito */}
      <Header />
      {/* Contenedor principal de la página */}
      <main>
        {/* Aquí es donde React Router inyecta la pantalla actual (Catálogo, Detalle de producto o Carrito) */}
        <Outlet />
      </main>
    </div>
  )
}

// Exportamos el Layout para que Routes.jsx lo use como marco base
export default Layout

// Importamos Link para poder regresar a la tienda sin recargar el navegador
import { Link } from 'react-router-dom'

// Componente NotFound: se muestra automáticamente si la URL introducida no existe (Error 404)
const NotFound = () => {
  return (
    <div data-testid="not-found">
      {/* Título de error 404 */}
      <h1>404</h1>
      {/* Mensaje de ruta no encontrada */}
      <p>Oh no, this route doesn't exist!</p>
      {/* Enlace para volver a la tienda principal ("/") */}
      <Link to="/">Go back to the shop</Link>
    </div>
  )
}

// Exportamos NotFound para conectarlo en el archivo Routes.jsx
export default NotFound

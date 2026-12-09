// Página 404 para rutas que no existen
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Esta página no existe.</p>
      <Link className="button" to="/">Volver al inicio</Link>
    </div>
  )
}

export default NotFound

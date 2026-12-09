// Página de inicio (pública)
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const Home = () => {
  const { user } = useContext(AuthContext)

  return (
    <section className="home">
      <h1>Tu biblioteca personal</h1>
      <p className="home-text">
        Guarda los libros que quieres leer, los que estás leyendo y los que ya has
        terminado. Valóralos y lleva la cuenta de tus lecturas.
      </p>

      {user ? (
        <Link className="button" to="/books">Ir a mis libros</Link>
      ) : (
        <div className="home-actions">
          <Link className="button" to="/register">Crear cuenta</Link>
          <Link className="button button-secondary" to="/login">Ya tengo cuenta</Link>
        </div>
      )}
    </section>
  )
}

export default Home

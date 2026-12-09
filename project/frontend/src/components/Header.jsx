// Cabecera con la navegación; cambia según haya sesión o no
import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const Header = () => {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  // Cerrar sesión y volver a la pantalla de login
  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="header">
      <Link to="/" className="logo">📚 Mi Biblioteca</Link>

      <nav className="nav">
        {user ? (
          <>
            <Link to="/books">Mis libros</Link>
            <span className="nav-user">{user.username}</span>
            <button className="button button-light" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Iniciar sesión</Link>
            <Link to="/register">Registrarse</Link>
          </>
        )}
      </nav>
    </header>
  )
}

export default Header

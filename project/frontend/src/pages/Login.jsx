// Página de inicio de sesión
import { useContext, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import Notification from '../components/Notification'
import { validateLogin } from '../utils/validation'
import { getErrorMessage } from '../utils/books'

const Login = () => {
  const { user, login } = useContext(AuthContext)
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [errorMessage, setErrorMessage] = useState(null)
  const [loading, setLoading] = useState(false)

  // Si ya hay sesión no tiene sentido ver el login
  if (user) {
    return <Navigate to="/books" replace />
  }

  // Enviar: validar → login → ir a mis libros
  const handleLogin = async (event) => {
    event.preventDefault()
    setErrorMessage(null)

    const validationErrors = validateLogin({ username, password })
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setLoading(true)
    try {
      await login({ username: username.trim(), password })
      navigate('/books')
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
      setLoading(false)
    }
  }

  return (
    <section className="auth card">
      <h1>Iniciar sesión</h1>
      <Notification message={errorMessage} type="error" />

      <form className="form" onSubmit={handleLogin} noValidate>
        <label>
          Usuario
          <input value={username} onChange={({ target }) => setUsername(target.value)} />
          {errors.username && <span className="field-error">{errors.username}</span>}
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
          {errors.password && <span className="field-error">{errors.password}</span>}
        </label>

        <button className="button" type="submit" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <p className="auth-switch">
        ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </section>
  )
}

export default Login
